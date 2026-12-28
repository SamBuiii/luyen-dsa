// Kho dữ liệu. Đề và test là file có sẵn của web. Lịch sử nộp, dấu đã làm, sao và test tự thêm nằm trong trình duyệt của từng người (IndexedDB), không gửi đi đâu
import { LANGS } from './cham/cham.js';
const KHO = 'luyen-dsa', VER = ['AC', 'WA', 'TLE', 'MLE', 'RTE', 'CE', 'OLE'], kenh = 'BroadcastChannel' in window ? new BroadcastChannel(KHO) : null;
let db, DE, subs = [], dau = new Map(); // subs: mọi lần nộp, cũ trước mới sau. dau: mã bài -> { xong, sao }, giá trị là lúc đánh dấu
const mo = () => (db ??= new Promise((ok, no) => {
  const r = indexedDB.open(KHO, 1); r.onupgradeneeded = () => { r.result.createObjectStore('nop', { keyPath: 'id' }); r.result.createObjectStore('dau'); r.result.createObjectStore('test'); };
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); db = null; }; ok(r.result); }; r.onerror = () => no(r.error);
}).catch(e => { db = null; throw e; }));
const lam = async (kho, f, ghi) => { const d = await mo(); return new Promise((ok, no) => { const t = d.transaction(kho, ghi ? 'readwrite' : 'readonly'), q = f(t.objectStore(kho)); t.oncomplete = () => { if (ghi) kenh?.postMessage(1); ok(q?.result); }; t.onerror = t.onabort = () => no(t.error || new Error('trình duyệt không cho lưu')); }); };
const lay = async u => { const r = await fetch(u); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };

async function docMay() {
  subs = (await lam('nop', s => s.getAll())).sort((a, b) => a.id - b.id); dau = new Map(await lam('dau', s => s.getAllKeys()).then(async k => { const v = await lam('dau', s => s.getAll()); return k.map((x, i) => [x, v[i]]); }));
}
function gan() { const st = {}; for (const s of subs) if (st[s.code] !== 'AC') st[s.code] = s.verdict; for (const p of DE) { p.status = st[p.code]; p.done = !!dau.get(p.code)?.xong; p.star = !!dau.get(p.code)?.sao; } return DE; }
// Danh sách bài kèm trạng thái. Trình duyệt chặn lưu (ẩn danh) thì vẫn dùng được, chỉ là đóng trang là mất
export async function tai() {
  DE ??= (await lay('data/de.json')).map(({ timeLimitMs, memoryLimitMb, full, ...p }) => ({ ...p, limits: { ms: timeLimitMs || 2000, mb: memoryLimitMb || 195.3 }, smallTests: !full }));
  try { await docMay(); } catch (e) { console.warn('Không đọc được dữ liệu trong trình duyệt', e); } return gan();
}
export const soNop = () => subs.length;
export const lichSu = code => subs.filter(s => s.code === code).reverse();
export const testRieng = async code => { try { return (await lam('test', s => s.get(code))) || []; } catch { return []; } };
export const test = async code => [...await lay(`data/tests/${encodeURIComponent(code)}.json`).catch(() => { throw new Error('Chưa tải được bộ test. Kiểm tra mạng rồi nộp lại'); }), ...(await testRieng(code)).map(t => ({ ...t, mine: true }))];
export async function luuTest(code, tests) { if (tests.length > 50) throw new Error('mỗi bài tối đa 50 test riêng, xóa bớt test cũ rồi thêm lại'); await lam('test', s => (tests.length ? s.put(tests, code) : s.delete(code)), true); return tests; }
export async function luuNop(rec) { subs.push(rec); gan(); await lam('nop', s => s.put(rec), true); navigator.storage?.persist?.().catch(() => {}); } // persist: xin trình duyệt đừng tự xóa khi đầy ổ
// loai: 'xong' (đã làm) hoặc 'sao'
export async function danhDau(code, loai, bat) { const d = { ...dau.get(code) }; if (bat) d[loai] ??= new Date().toISOString(); else delete d[loai]; const con = d.xong || d.sao; await lam('dau', s => (con ? s.put(d, code) : s.delete(code)), true); if (con) dau.set(code, d); else dau.delete(code); gan(); }
export const ngheTab = f => { if (kenh) kenh.onmessage = () => docMay().then(() => { gan(); f(); }).catch(() => {}); }; // tab khác vừa lưu gì thì tab này theo

// ---- Sao lưu: gộp mọi thứ thành một file để chuyển sang máy khác. Khóa AI không nằm trong file này
const NHAP = /^draft:([\w-]+):(cpp|c|py)$/;
export async function xuat() {
  const k = await lam('test', s => s.getAllKeys()), v = await lam('test', s => s.getAll());
  return { app: KHO, v: 1, luc: new Date().toISOString(), nop: subs, dau: Object.fromEntries(dau), test: Object.fromEntries(k.map((x, i) => [x, v[i]])), nhap: Object.fromEntries(Object.keys(localStorage).filter(x => NHAP.test(x)).map(x => [x, localStorage[x]])) };
}
// Nhập thì gộp vào chứ không xóa cái đang có. File có thể do người khác gửi nên chỉ nhận đúng kiểu dữ liệu, mã bài có thật
export async function nhap(o) {
  if (o?.app !== KHO || !Array.isArray(o.nop)) throw new Error('file này không phải bản sao lưu của web');
  const co = new Set(DE.map(p => p.code)), cu = new Set(subs.map(s => s.id)), so = x => (Number.isFinite(+x) ? Math.round(+x) : 0), gio = x => (Number.isNaN(Date.parse(x)) ? new Date().toISOString() : new Date(x).toISOString()), chu = x => typeof x === 'string', dem = { nop: 0, dau: 0, test: 0, nhap: 0 };
  const nop = o.nop.filter(s => s && co.has(s.code) && VER.includes(s.verdict) && Object.hasOwn(LANGS, s.lang) && chu(s.source) && Number.isSafeInteger(s.id) && !cu.has(s.id)).map(s => ({ id: s.id, at: gio(s.at), code: s.code, lang: s.lang, source: s.source, verdict: s.verdict, ms: so(s.ms), kb: so(s.kb), passed: so(s.passed), total: so(s.total), ...(chu(s.error) && { error: s.error }) }));
  await lam('nop', s => { nop.forEach(x => s.put(x)); }, true); dem.nop = nop.length;
  const moi = Object.entries(o.dau || {}).filter(([c, d]) => co.has(c) && d && (d.xong || d.sao)).map(([c, d]) => { const x = { ...(d.xong && { xong: gio(d.xong) }), ...(d.sao && { sao: gio(d.sao) }), ...dau.get(c) }; return [c, x]; });
  await lam('dau', s => { moi.forEach(([c, x]) => s.put(x, c)); }, true); dem.dau = moi.length;
  for (const [c, t] of Object.entries(o.test || {})) if (co.has(c) && Array.isArray(t)) { const cu = await testRieng(c), them = t.filter(x => chu(x?.input) && chu(x?.output) && !cu.some(y => y.input === x.input && y.output === x.output)).map(x => ({ input: x.input, output: x.output })); if (them.length) { await luuTest(c, [...cu, ...them].slice(0, 50)); dem.test += them.length; } }
  for (const [k, s] of Object.entries(o.nhap || {})) if (NHAP.test(k) && co.has(k.match(NHAP)[1]) && chu(s) && localStorage[k] === undefined) { localStorage[k] = s; dem.nhap++; } // bài đang viết dở trên máy này thì giữ nguyên
  await docMay(); gan(); return dem;
}
