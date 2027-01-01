// Trình chấm chạy hẳn trong trình duyệt: gọi luồng biên dịch (dich.js), luồng chạy (chay.js, py.js), canh giờ và so kết quả. Không gửi gì ra ngoài
export const LANGS = { cpp17: { name: 'C++17' }, cpp20: { name: 'C++20' }, c11: { name: 'C11' }, py: { name: 'Python 3' } };
// Chạy trong trình duyệt chậm hơn chạy thẳng trên máy, nên cho thêm giờ so với giới hạn của đề
const RONG = l => (l === 'py' ? 2 : 1.5), MANG = 'Chưa tải được trình chấm. Kiểm tra mạng rồi bấm lại.';
const SAU = typeof WebAssembly === 'object' && 'promising' in WebAssembly && 'Suspending' in WebAssembly;

// Một luồng phụ. hoi() gửi một việc và chờ { xong }; { tai } là đang tải, { go } là chương trình vừa bắt đầu chạy. Quá han (ms) kể từ go thì tắt luồng, trả về null
class Luong {
  constructor(file) { this.file = file; }
  tat() { this.w?.terminate(); this.w = null; const f = this.bo; this.bo = null; f?.(new Error('đã tắt')); }
  mo() { if (!this.w) { this.w = new Worker(new URL(this.file, import.meta.url), { type: 'module' }); this.san = false; } return this.w; }
  hoi(viec, { chuyen = [], han, signal, bao, choSan } = {}) {
    const w = this.mo();
    return new Promise((ok, no) => {
      let timer; const xong = (f, v) => { clearTimeout(timer); signal?.removeEventListener('abort', ngat); w.removeEventListener('message', nghe); w.removeEventListener('error', hu); if (this.bo === no) this.bo = null; f(v); };
      const ngat = () => { xong(no, signal.reason); this.tat(); }, hu = e => { e.preventDefault?.(); xong(no, new Error(e.message ? 'Trình chấm bị lỗi: ' + e.message : MANG)); this.tat(); };
      const gui = () => w.postMessage(viec, chuyen), nghe = ({ data: m }) => {
        if (viec?.id !== undefined && m.id !== viec.id) return;
        if (m.tai) bao?.(m.tai); else if (m.san) { this.san = true; if (choSan) viec ? gui() : xong(ok); } else if (m.go) { if (han) timer = setTimeout(() => { xong(ok, null); this.tat(); }, han + 150); }
        else if (m.hong) { xong(no, new Error(m.hong === 'mang' ? MANG : 'Trình chấm bị lỗi: ' + m.hong)); if (choSan) this.tat(); } else if (m.xong) xong(ok, m.xong);
      };
      this.bo = no; w.addEventListener('message', nghe); w.addEventListener('error', hu); signal?.addEventListener('abort', ngat, { once: true }); if (!choSan) gui(); else if (this.san) viec ? gui() : xong(ok);
    });
  }
}
const D = new Luong('dich.js'), C = new Luong('chay.js'), P = new Luong('py.js'); let so = 0;

// Nạp sẵn trình biên dịch lúc rảnh để lần nộp đầu khỏi chờ
export const chuanBi = (lang, bao) => (lang === 'py' ? P.hoi(null, { choSan: true, bao }) : D.hoi({ id: ++so, lang }, { bao }));
// Trình duyệt đã nhớ sẵn trình chấm cho ngôn ngữ này chưa
export async function coSan(lang) { try { const { danhSach } = await import('./tai.js'), { goi } = await danhSach(), c = await caches.open('luyen-dsa-goi'), co = new Set((await c.keys()).map(r => r.url.split('/').pop())); return (lang === 'py' ? ['python.wasm', 'python.zip'] : ['clang.wasm', 'thu-vien.tar', ...(lang === 'c11' ? [] : [lang + '.pch'])]).every(t => co.has(goi[t].f)); } catch { return false; } }

// Biên dịch. Trả về { loi } hoặc một bài sẵn sàng chạy
export async function dich(lang, source, mb, signal, bao) {
  if (lang === 'py') { const r = await P.hoi({ dich: source }, { choSan: true, signal, bao }); if (r.to) P.tat(); return r.loi ? { loi: r.loi.trim() } : { lang, source }; } // to: bài trước xin nhiều bộ nhớ, mở Python mới để bài này không bị tính oan
  const id = ++so, r = await new Promise((ok, no) => { signal?.addEventListener('abort', () => no(signal.reason), { once: true }); let timer; const canh = () => { clearTimeout(timer); timer = setTimeout(() => { D.tat(); ok({ loi: 'Biên dịch quá 30 giây.' }); }, 30000); }; canh(); D.hoi({ id, lang, source, mb }, { bao: t => { canh(); bao?.(t); } }).then(ok, no).finally(() => clearTimeout(timer)); }); // bấm Dừng thì bỏ kết quả chứ không tắt luồng: nạp lại trình biên dịch lâu hơn
  return r.loi ? { loi: r.loi } : { lang, wasm: r.wasm, mod: await WebAssembly.compile(r.wasm) };
}
const MA = new TextEncoder(), GIAI = new TextDecoder(), TT = new Set(['OK', 'TLE', 'MLE', 'RTE', 'OLE']), so0 = x => (Number.isFinite(x) ? x : 0); // code của người dùng chạy trong luồng phụ nên không tin kiểu dữ liệu nó gửi về
export async function chay(b, input, lim, signal) {
  signal?.throwIfAborted(); const han = lim.ms * RONG(b.lang), vao = () => MA.encode(input.endsWith('\n') ? input : input + '\n'), tle = { status: 'TLE', ms: han, kb: 0, output: '', stderr: '', reason: '' }; let r;
  if (b.lang === 'py') { const i = vao(); r = await P.hoi({ source: b.source, input: i, mb: lim.mb, tep: lim.tep }, { choSan: true, chuyen: [i.buffer], han, signal }); if (r?.chet) P.tat(); }
  else for (;;) {
    const i = vao(); r = await C.hoi({ mod: b.sau || b.mod, sau: !!b.sau, input: i, mb: lim.mb }, { chuyen: [i.buffer], han, signal }); if (r?.st !== 'SAU') break;
    if (!SAU) { r.st = 'RTE'; r.ly = 'đệ quy sâu quá mức trình duyệt này chịu được, thử Chrome hoặc Edge bản mới'; break; }
    const { dao } = await import('./sau.js'); b.sau = await WebAssembly.compile(await dao(b.wasm)); // từ test này trở đi chạy bản đệ quy sâu
  }
  if (!r) return { ...tle, cat: true }; if (r.st === 'OK' && r.ms > han) return { ...tle, ms: r.ms, kb: r.kb };
  return { status: TT.has(r.st) ? r.st : 'RTE', ms: so0(r.ms), kb: so0(r.kb), output: r.out instanceof Uint8Array ? GIAI.decode(r.out) : '', stderr: String(r.err ?? ''), reason: String(r.ly ?? ''), man: r.man && String(r.man) };
}

// ---- So kết quả: bỏ qua khác biệt khoảng trắng và xuống dòng ----
const tok = s => s.split(/\s+/).filter(Boolean), same = (a, b) => { if (a === b) return true; a = tok(a); b = tok(b); return a.length === b.length && a.every((x, i) => x === b[i]); }, digits = s => [...s].sort().join('');
const CHECKERS = {
  DSA11001: (i, exp, out) => exp.replace(/\s/g, '') === out.replace(/\s/g, ''),
  // Xâu bất kì có đúng N đoạn con chia hết cho 7
  OLP294: (inp, _, out) => {
    const s = out.trim(); if (!/^[1-9]{1,1000000}$/.test(s)) return false;
    const c = [1, 0, 0, 0, 0, 0, 0]; let r = 0, p = 1, n = 0;
    for (let k = s.length - 1; k >= 0; k--) { r = (r + +s[k] * p) % 7; p = p * 10 % 7; n += c[r]++; }
    return n === +inp;
  },
  // Hoán vị bất kì của A, B có tổng chữ số của A+B nhỏ nhất (đáp án lưu giá trị nhỏ nhất)
  OLP298: (inp, exp, out) => {
    const [a, b] = tok(inp), t = tok(out);
    if (t.length !== 2 || digits(t[0]) !== digits(a) || digits(t[1]) !== digits(b)) return false;
    let sum = 0, carry = 0;
    for (let k = 1; k <= Math.max(a.length, b.length); k++) { const v = +(t[0].at(-k) || 0) + +(t[1].at(-k) || 0) + carry; sum += v % 10; carry = v > 9 ? 1 : 0; }
    return sum + carry === +exp;
  },
};
export const check = (code, input, expected, output) => (CHECKERS[code] ? CHECKERS[code](input, expected, output) : same(expected, output));

// Bài vẽ hình (so: 'dong'): so từng dòng, dấu cách đầu dòng cũng tính, chỉ bỏ dấu cách thừa cuối dòng và dòng trống cuối cùng
const dong = s => { const L = s.replace(/\r/g, '').split('\n').map(l => l.trimEnd()); let a = 0, b = L.length; while (a < b && !L[a]) a++; while (b > a && !L[b - 1]) b--; return L.slice(a, b).join('\n'); }, dung = (p, i, e, o) => (p.so === 'dong' ? dong(e) === dong(o) : check(p.code, i, e, o)), han = p => ({ ...p.limits, tep: p.tep });

// Mỗi lúc chỉ chấm một bài để đo giờ cho đúng
let hang = Promise.resolve(); const lanLuot = f => { const r = hang.then(f); hang = r.catch(() => {}); return r; };
const cut = s => (s.length > 1500 ? s.slice(0, 1500) + `\n… (còn ${s.length - 1500} ký tự)` : s);

export const chayThu = (p, { lang, source, input }, signal, bao) => lanLuot(async () => {
  signal.throwIfAborted(); const b = await dich(lang, source, p.limits.mb, signal, bao); if (b.loi) return { status: 'CE', error: b.loi };
  const r = await chay(b, input, han(p), signal), s = p.samples.find(x => x.input.trim() === input.trim());
  return { ...r, output: cut(r.output), match: s && r.status === 'OK' && p.code !== 'OLP298' ? dung(p, s.input, s.output, r.output) : undefined };
});
// tests: hàm lấy bộ test. send: báo từng bước ra trang. Bị dừng giữa chừng thì ném lỗi, không có kết quả.
// Ba test liền nhau chạy mãi không xong thì thôi chấm tiếp (rec.som): lặp vô hạn mà chờ đủ mọi test thì mất cả phút
export const nop = (p, { lang, source }, tests, send, signal, bao) => lanLuot(async () => {
  signal.throwIfAborted(); const [T, b] = await Promise.all([tests(), dich(lang, source, p.limits.mb, signal, bao)]), rec = { id: Date.now(), at: new Date().toISOString(), code: p.code, lang, source, verdict: 'AC', ms: 0, kb: 0, passed: 0, total: T.length };
  send({ type: 'start', total: T.length }); if (b.loi) return Object.assign(rec, { verdict: 'CE', error: b.loi });
  let cat = 0; for (const [i, t] of T.entries()) {
    const r = await chay(b, t.input, han(p), signal), v = r.status !== 'OK' ? r.status : dung(p, t.input, t.output, r.output) ? 'AC' : 'WA';
    if (v === 'AC') rec.passed++; else if (rec.verdict === 'AC') rec.verdict = v; rec.ms = Math.max(rec.ms, r.ms); rec.kb = Math.max(rec.kb, r.kb);
    send({ type: 'test', i, verdict: v, ms: r.ms, kb: r.kb, sample: t.sample, mine: t.mine, ...(v !== 'AC' && { input: cut(t.input), expected: cut(t.output), output: cut(r.output), note: [r.reason, r.stderr.trim()].filter(Boolean).join('\n') }) });
    cat = r.cat ? cat + 1 : 0; if (cat === 3 && i + 1 < T.length) { rec.som = true; break; }
  }
  return rec;
});
