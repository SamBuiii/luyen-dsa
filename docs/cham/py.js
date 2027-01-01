// Luồng chạy Python (Pyodide: CPython bản WebAssembly). Nạp một lần, mỗi test chạy trong một không gian tên mới
import { tai, dem } from './tai.js';
const GOC = new URL('./goi/', import.meta.url).href, that = self.fetch.bind(self), MAX_OUT = 64 << 20; const gui = self.postMessage.bind(self); let bao, input = new Uint8Array(), p = 0, out = [], err = [], nOut = 0;
self.fetch = (u, o) => { const s = String(u.url || u); return s.endsWith('pyodide.asm.wasm') ? tai('python.wasm', bao, 'application/wasm') : s.endsWith('python_stdlib.zip') ? tai('python.zip', bao, 'application/zip') : that(u, o); };
const MAY = `
import sys, io, os, gc, traceback, threading, random, builtins, importlib
_fd = [os.dup(i) for i in range(3)]
# Trình duyệt không mở được luồng mới. Bài hay dùng Thread để tăng ngăn xếp thì cứ chạy thẳng
threading.Thread.start = lambda self: self.run()
threading.Thread.join = lambda self, timeout=None: None
threading.stack_size = lambda n=0: 0
_bi, _duong = dict(vars(builtins)), list(sys.path)
# Trả máy về như mới: bài trước có thể đã sửa hàm có sẵn, đổi cấu hình hoặc tự tạo module
def _sach(_b=builtins.__dict__):
    _b.update(_bi); sys.path[:] = _duong; gc.enable(); sys.set_int_max_str_digits(4300); d = sys.modules.get('decimal')
    if d: d.setcontext(d.Context())
    for k, m in list(sys.modules.items()):
        if str(getattr(m, '__file__', '')).startswith('/home/bai'): del sys.modules[k]
    importlib.invalidate_caches()
def _dich(src):
    try: compile(src, 'main.py', 'exec')
    except (SyntaxError, ValueError, OverflowError, MemoryError, RecursionError) as e: return ''.join(traceback.format_exception_only(type(e), e))
def _chay(src):
    for i, f in enumerate(_fd): os.dup2(f, i)
    sys.stdin = io.TextIOWrapper(io.BufferedReader(io.FileIO(0, closefd=False), 65536), encoding='utf-8', errors='surrogateescape')
    sys.stdout = io.TextIOWrapper(io.BufferedWriter(io.FileIO(1, 'w', closefd=False), 65536), encoding='utf-8', errors='surrogateescape')
    sys.stderr = io.TextIOWrapper(io.FileIO(2, 'w', closefd=False), encoding='utf-8', errors='backslashreplace', write_through=True)
    sys.__stdin__, sys.__stdout__ = sys.stdin, sys.stdout
    sys.setrecursionlimit(1000); sys.argv = ['main.py']; random.seed(); r = 0
    g = {'__name__': '__main__', '__builtins__': __builtins__, '__file__': 'main.py'}
    def loi(e):
        t = e.__traceback__
        while t and t.tb_frame.f_code.co_filename != 'main.py': t = t.tb_next
        traceback.print_exception(type(e), e, t)
    try:
        try: exec(compile(src, 'main.py', 'exec'), g)
        finally: _sach()
    except SystemExit as e:
        if isinstance(e.code, str): print(e.code, file=sys.stderr); r = 1
        else: r = e.code or 0
    except MemoryError as e: loi(e); r = 135
    except BaseException as e: loi(e); r = 1
    try: sys.stdout.flush()
    except Exception: pass
    g.clear(); gc.collect(); return r
`;
let py, chay, dich, dau; const nap = async () => {
  bao = await dem(['python.wasm', 'python.zip'], m => gui(m)); const { loadPyodide } = await import('./goi/pyodide.mjs');
  py = await loadPyodide({ indexURL: GOC, env: { HOME: '/home', PYTHONHASHSEED: '0' }, args: [] });
  py.setStdin({ read: b => { const s = input.subarray(p, p + b.length); b.set(s); p += s.length; return s.length; } });
  py.setStdout({ write: b => { if ((nOut += b.length) > MAX_OUT) throw new Error('OLE'); out.push(b.slice()); return b.length; } }); py.setStderr({ write: b => { if (err.length < 400) err.push(b.slice()); return b.length; } });
  py.runPython(MAY); chay = py.globals.get('_chay'); dich = py.globals.get('_dich'); dau = py._module.HEAP8.length; khoa();
};
// Python gọi được JavaScript (import js), mà code đem chạy có thể chép của người khác. Nạp xong thì gỡ mọi đường ra mạng, vào kho dữ liệu và ra trang chính
const CAM = ['fetch', 'XMLHttpRequest', 'WebSocket', 'WebSocketStream', 'WebTransport', 'EventSource', 'importScripts', 'indexedDB', 'caches', 'cookieStore', 'BroadcastChannel', 'Worker', 'SharedWorker', 'FontFace', 'Notification', 'postMessage', 'webkitRequestFileSystem', 'webkitRequestFileSystemSync'];
const go = (goc, ten) => { for (let o = goc; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) for (const k of ten) if (Object.hasOwn(o, k)) try { delete o[k]; } catch { /* không xóa được thì dòng dưới che lại */ } for (const k of ten) try { Object.defineProperty(goc, k, { value: undefined }); } catch { /* đã khóa */ } };
function khoa() { go(self, CAM); go(navigator, ['storage', 'serviceWorker', 'locks']); }
const san = nap(), gop = a => { const r = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of a) { r.set(x, i); i += x.length; } return r; };
// Bài đọc ghi file: mỗi test một thư mục sạch, input nằm trong file thứ nhất, kết quả lấy từ file thứ hai
const CHO = '/home/bai', don = tep => { const F = py.FS; if (!F.analyzePath(CHO).exists) F.mkdir(CHO); F.chdir('/'); const xoa = d => { for (const f of F.readdir(d)) if (f !== '.' && f !== '..') { const u = `${d}/${f}`; try { if (F.isDir(F.lstat(u).mode)) { xoa(u); F.rmdir(u); } else F.unlink(u); } catch { /* không xóa được thì kệ */ } } }; xoa(CHO); F.chdir(CHO); if (tep) F.writeFile(`${CHO}/${tep[0]}`, input); };
san.then(() => gui({ san: true }), e => gui({ hong: e instanceof TypeError || /^HTTP/.test(e.message) ? 'mang' : String(e?.message || e) }));
onmessage = ({ data }) => lam(data).catch(e => gui({ hong: String(e?.message || e?.name || e) }));
async function lam(data) {
  await san; if ('dich' in data) { gui({ xong: { loi: dich(data.dich), to: py._module.HEAP8.length > dau + 24e6 } }); return; }
  input = data.input; p = nOut = 0; out = []; err = []; let st = 'OK', ly = '', chet = false; const { tep } = data; let man = ''; don(tep); if (tep) input = new Uint8Array(); gui({ go: true }); const t = performance.now();
  try { const r = chay(data.source); if (r === 135) { st = 'MLE'; ly = 'xin quá nhiều bộ nhớ một lúc'; } else if (r) { st = 'RTE'; } }
  catch (e) { chet = true; st = nOut > MAX_OUT ? 'OLE' : 'RTE'; ly = /call stack|recursion/i.test(e.message) ? 'tràn stack (đệ quy quá sâu?)' : 'Python bị sập'; } // chet: bản Python này hỏng rồi, cham.js mở luồng khác
  const ms = Math.round(performance.now() - t), kb = Math.round((py._module.HEAP8.length - dau) / 1024) + 10240; if (nOut > MAX_OUT) { st = 'OLE'; chet = true; } else if (kb > data.mb * 1024) { st = 'MLE'; chet = true; } // bộ nhớ chỉ lớn lên, không nhỏ lại. Python vừa mở trên máy thật chiếm chừng 10 MB
  let o = st === 'OLE' ? new Uint8Array() : gop(out);
  if (tep && !chet) { man = new TextDecoder().decode(o.subarray(0, 2000)); try { const u = `${CHO}/${tep[1]}`; if (py.FS.stat(u).size > MAX_OUT) { o = new Uint8Array(); st = 'OLE'; } else o = py.FS.readFile(u); } catch { o = new Uint8Array(); if (st === 'OK') { st = 'RTE'; ly = `chương trình không tạo ra file ${tep[1]}`; } } } // man: phần in ra màn hình, chỉ để xem
  gui({ xong: { st, ly, ms, kb, man, out: o, err: chet && st !== 'RTE' ? '' : new TextDecoder().decode(gop(err)).slice(-2000), chet } }, [o.buffer]);
}
