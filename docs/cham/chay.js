// Luồng chạy chương trình C, C++ đã biên dịch: mỗi lần nhận một input, tạo một bản chạy sạch, trả về trạng thái, giờ, bộ nhớ và những gì in ra.
// Lặp vô hạn thì cham.js tắt cả luồng này rồi mở luồng khác
const XEP = 64 << 20, MAX_OUT = 64 << 20, MAX_HOP = 700; // XEP giống dich.js. MAX_HOP: số ngăn xếp nối tiếp, mỗi cái chừng 0,4 MB
class Thoat extends Error { constructor(ma) { super('thoát ' + ma); this.ma = ma; } }
const LY = [ // câu báo lỗi của Chrome, Firefox, Safari
  [/out of bounds|index out of/i, 'truy cập bộ nhớ không hợp lệ (mảng ra ngoài phạm vi?)'], [/divi(de|sion) by zero|remainder by zero/i, 'chia cho 0'], [/integer overflow|unrepresentable|invalid conversion/i, 'phép chia bị tràn số'],
  [/indirect call|signature|null function|table/i, 'gọi hàm qua con trỏ hỏng'], [/unreachable/i, 'dùng con trỏ NULL, hoặc chương trình bị dừng (abort, assert)'],
];
const gop = a => { const r = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of a) { r.set(x, i); i += x.length; } return r; };

onmessage = ({ data }) => chay(data).catch(e => postMessage({ hong: String(e?.message || e) }));
async function chay({ mod, input, sau, mb }) {
  let inst, p = 0, nOut = 0, hops = 0; const out = [], err = [], d = () => new DataView(inst.exports.memory.buffer), m = () => new Uint8Array(inst.exports.memory.buffer);
  const ios = (iov, n, f) => { const v = d(); let t = 0; for (let i = 0; i < n; i++) { const a = v.getUint32(iov + i * 8, true), l = v.getUint32(iov + i * 8 + 4, true), k = l ? f(a, l) : 0; t += k; if (k < l) break; } return t; }, hai = (a, b) => { const v = d(); v.setUint32(a, 0, true); v.setUint32(b, 0, true); return 0; };
  const W = {
    fd_read(fd, iov, n, res) { if (fd) return 8; const b = m(), t = ios(iov, n, (a, l) => { const s = input.subarray(p, p + l); b.set(s, a); p += s.length; return s.length; }); d().setUint32(res, t, true); return 0; },
    fd_write(fd, iov, n, res) { if (fd !== 1 && fd !== 2) return 8; const b = m(), t = ios(iov, n, (a, l) => { if (fd === 1) out.push(b.slice(a, a + l)); else if (err.length < 200) err.push(b.slice(a, a + Math.min(l, 4000))); return l; }); if (fd === 1 && (nOut += t) > MAX_OUT) throw new Thoat('OLE'); d().setUint32(res, t, true); return 0; },
    fd_fdstat_get(fd, a) { if (fd > 2) return 8; const v = d(); v.setUint8(a, 2); v.setUint16(a + 2, 0, true); v.setBigUint64(a + 8, 0xffffffffffffffffn, true); v.setBigUint64(a + 16, 0n, true); return 0; },
    clock_time_get(id, _, a) { d().setBigUint64(a, BigInt(Math.round((id ? performance.now() : Date.now()) * 1e6)), true); return 0; }, clock_res_get(_, a) { d().setBigUint64(a, 1000n, true); return 0; },
    random_get(a, n) { for (let i = 0; i < n; i += 65536) crypto.getRandomValues(m().subarray(a + i, a + Math.min(n, i + 65536))); return 0; },
    proc_exit(ma) { throw new Thoat(ma); }, args_sizes_get: hai, environ_sizes_get: hai, args_get: () => 0, environ_get: () => 0, sched_yield: () => 0, fd_close: () => 0, fd_prestat_get: () => 8, fd_seek: () => 70, poll_oneoff: () => 58,
  };
  // await null: rời khỏi ngăn xếp đang đứng trước đã, không thì các lần nhảy lồng nhau lại làm tràn ngăn xếp của JavaScript
  const hop = sau ? new WebAssembly.Suspending(async (k, a) => { if (++hops > MAX_HOP) throw new Thoat('SAU'); await null; await WebAssembly.promising(inst.exports['~' + k])(a); hops--; }) : () => {};
  const all = {}; for (const i of WebAssembly.Module.imports(mod)) (all[i.module] ??= {})[i.name] = i.module === 'dsa' ? hop : W[i.name] || (() => 52);
  let st = 'OK', ly = '', ms = 0;
  try {
    inst = await WebAssembly.instantiate(mod, all); postMessage({ go: true }); const t = performance.now();
    try { await (sau ? WebAssembly.promising(inst.exports._start)() : inst.exports._start()); } finally { ms = Math.round(performance.now() - t); }
  } catch (e) {
    const s = String(e?.message || e);
    if (e instanceof Thoat) { if (e.ma === 'OLE') st = 'OLE'; else if (e.ma === 135) { st = 'MLE'; ly = 'xin quá nhiều bộ nhớ một lúc'; } else if (e.ma) { st = 'RTE'; ly = e.ma === 'SAU' ? 'tràn stack (đệ quy quá sâu?)' : e.ma === 134 ? 'exception không được bắt' : `mã thoát ${e.ma}`; } }
    else if (/call stack|too much recursion|stack overflow/i.test(s)) { st = sau ? 'RTE' : 'SAU'; ly = 'tràn stack (đệ quy quá sâu?)'; }
    else if (!inst) { st = 'MLE'; ly = 'không đủ bộ nhớ để nạp chương trình'; }
    else { st = 'RTE'; ly = LY.find(([r]) => r.test(s))?.[1] || s; }
  }
  // Bộ nhớ: phần ngoài vùng ngăn xếp. Vượt giới hạn đề thì mới đếm kỹ, chỉ tính trang đã ghi: mảng khai báo to mà không dùng tới thì không bị tính, giống Linux
  let kb = 0;
  if (inst) {
    const b = inst.exports.memory.buffer; kb = (b.byteLength - XEP) / 1024;
    if (kb > mb * 1024) { const w = new Int32Array(b, XEP); let n = 0; for (let i = 0; i < w.length; i += 1024) for (let j = i, e = i + 1024; j < e; j += 7) if (w[j]) { n++; break; } kb = n * 4; }
    if (kb > mb * 1024 && st !== 'OLE') { st = 'MLE'; ly = ''; }
  }
  const o = st === 'OLE' ? new Uint8Array() : gop(out); postMessage({ xong: { st, ly, ms, kb: Math.round(kb), out: o, err: new TextDecoder().decode(gop(err)).slice(-2000) } }, [o.buffer]);
}
