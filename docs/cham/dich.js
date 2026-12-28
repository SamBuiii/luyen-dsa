// Luồng biên dịch C, C++ (clang bản WebAssembly). Nhận { lang, source, mb } trả về { wasm } hoặc { loi }. Trong lúc tải thì báo { tai: [đã tải, tổng] }
import { tai, byte, danhSach, dem, don } from './tai.js';
const GOI = { 'llvm.core.wasm': 'clang.wasm', 'llvm.core2.wasm': 'clang2.wasm', 'llvm.core3.wasm': 'clang3.wasm', 'llvm.core4.wasm': 'clang4.wasm', 'llvm-resources.tar': 'thu-vien.tar' }, NEN = [...Object.values(GOI), 'bu.json'];
const XEP = 64 << 20; // vùng ngăn xếp của C, nằm ở đầu bộ nhớ. chay.js cũng dùng số này
const LINK = ['-lc-printscan-long-double', '-lwasi-emulated-process-clocks', '-lwasi-emulated-signal', '-Wl,-s', '-Wl,--stack-first', `-Wl,-z,stack-size=${XEP}`];
let bao = () => {}, nen, pch = {}; const that = self.fetch.bind(self), b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
self.fetch = (u, o) => { const t = GOI[String(u.url || u).split('/').pop()]; return t ? tai(t, bao, t.endsWith('.wasm') ? 'application/wasm' : undefined) : that(u, o); }; // clang.js tự đi tìm file của nó, dẫn sang gói đã nén

const napNen = () => (nen ??= (async () => {
  const [{ runClang, runLLVM, Exit }, bu, { co }] = await Promise.all([import('./goi/clang.js'), tai('bu.json', bao).then(r => r.json()), danhSach()]);
  await runLLVM(['clang', '--version'], {}, { stdout() {}, stderr() {} }); don(); return { runClang, Exit, co, bits: bu.bits, ch: bu.ch, cpp: b64(bu.cpp), c: b64(bu.c) };
})().catch(e => { nen = null; throw e; }));
const napPch = lang => (lang === 'c11' ? null : (pch[lang] ??= byte(lang + '.pch', bao).catch(e => { delete pch[lang]; throw e; })));

async function dich({ lang, source, mb }) {
  const [N, h] = await Promise.all([napNen(), napPch(lang)]), c = lang === 'c11', ten = c ? 'main.c' : 'main.cpp';
  const max = Math.min(2047, Math.ceil(mb * 2) + 320) * 1048576; // chặn cứng ở mức cao hơn giới hạn đề. Phần vượt đề thì chay.js báo MLE
  const doi = new Set(), lan = async src => { // doi: những tên của bài làm phải đổi vì đụng thư viện
    const loi = [], ghi = b => b && loi.push(new TextDecoder().decode(b)), files = { [ten]: src, 'c.o': N.c, 'cpp.o': N.cpp, 'c.h': N.ch, 'doi.h': [...doi].map(x => `#define ${x} ${x}_\n`).join(''), inc: { bits: { 'stdc++.h': N.bits } }, ...(!c && { 'h.pch': h }) };
    try { return { wasm: (await N.runClang([c ? 'clang' : 'clang++', ...N.co[lang], '-isystem', 'inc', ...(c ? ['-include', 'c.h'] : ['-include-pch', 'h.pch']), ...(doi.size ? ['-include', 'doi.h'] : []), ten, 'c.o', ...(c ? [] : ['cpp.o']), ...LINK, `-Wl,--max-memory=${max}`, '-o', 'a.wasm'], files, { stdout: ghi, stderr: ghi }))['a.wasm'].slice() }; }
    catch (e) { if (!(e instanceof N.Exit)) throw e; return { loi: loi.join('') }; }
  };
  let r = await lan(source);
  // Header dịch sẵn nạp mọi thư viện, nên biến toàn cục tên count, stack, y1… bị đụng dù bài không hề include thư viện đó: đổi tên phía bài làm rồi thử lại. Bài include bits/stdc++.h thì g++ cũng báo lỗi nên để nguyên.
  // Biến tên read, open… thì trùng hàm của thư viện C lúc liên kết, đổi tên luôn
  const TEN = /bits\/stdc\+\+\.h/.test(source) ? /symbol type mismatch: (\w+)/g : /symbol type mismatch: (\w+)|(?:redefinition|declaration) of '(\w+)' (?:as|with a) different|(?:reference|call) to '(\w+)' is ambiguous/g;
  for (let i = 0, s = r; i < 4 && s.loi; i++) { const n = doi.size; for (const m of s.loi.matchAll(TEN)) doi.add(m[1] || m[2] || m[3]); if (doi.size === n) break; s = await lan(source); if (s.wasm) r = s; } if (!r.wasm) doi.clear();
  // g++ cho viết int a[n] = {0} với n là biến, clang thì không: tách thành khai báo rồi memset, vẫn trên dòng cũ để số dòng không lệch
  if (/variable-sized object may not be initialized/.test(r.loi)) {
    const L = source.split('\n'); for (const [, n] of r.loi.matchAll(/^main\.c(?:pp)?:(\d+):\d+: error: variable-sized object may not be initialized/gm)) L[n - 1] = L[n - 1].replace(/\b([A-Za-z_]\w*)((?:\s*\[[^\][]*(?:\[[^\][]*\][^\][]*)*\])+)\s*=\s*\{\s*(?:0|false|NULL)?\s*\}/g, '$1$2, $1_vla = (memset($1, 0, sizeof $1), 0)');
    const s = await lan(source = L.join('\n')); if (s.wasm || !/_vla/.test(s.loi)) r = s;
  }
  if (r.wasm) return /\bmain\b/.test(source) ? r : { loi: 'Chưa có hàm main().' }; const t = r.loi.replace(/^\d+ (?:warning|error)s?.* generated\.\n?/gm, '').replace(/^(?:clang(?:\+\+)?|wasm-ld): error: (?:linker command failed.*\n?)?/gm, '').trim();
  return { loi: t.slice(0, 6000) || 'Trình biên dịch dừng mà không nói lý do.' };
}

let hang = Promise.resolve(); // mỗi lúc biên dịch một bài
onmessage = ({ data }) => { hang = hang.then(async () => {
  const { id } = data, gui = m => postMessage({ id, ...m });
  try { bao = await dem([...NEN, ...(data.lang === 'c11' ? [] : [data.lang + '.pch'])], gui); if ('source' in data) { const r = await dich(data); postMessage({ id, xong: r }, r.wasm ? [r.wasm.buffer] : []); } else { await Promise.all([napNen(), napPch(data.lang)]); gui({ xong: {} }); } }
  catch (e) { gui({ hong: e instanceof TypeError || /^HTTP/.test(e.message) ? 'mang' : String(e?.message || e) }); }
}); };
