// Đệ quy sâu. Trình duyệt chỉ cho mỗi luồng khoảng 1 MB ngăn xếp nên DFS chừng chục nghìn tầng là tràn. Bài nào bị tràn thì file wasm được viết lại rồi chạy lại:
// mỗi hàm F thành một vỏ mang số thứ tự cũ, thân thật dời xuống cuối. Vỏ cộng dồn cỡ ngăn xếp ước tính; sắp đầy thì cất tham số vào bộ nhớ rồi gọi hop ra JavaScript,
// chay.js gọi tiếp thân thật trên một ngăn xếp mới (WebAssembly.promising), xong thì quay lại như thường
const DAY = 360000; // dùng tới chừng này byte thì sang ngăn xếp mới
const LOAD = { 0x7f: [0x28, 2], 0x7e: [0x29, 3], 0x7d: [0x2a, 2], 0x7c: [0x2b, 3] }, STORE = { 0x7f: [0x36, 2], 0x7e: [0x37, 3], 0x7d: [0x38, 2], 0x7c: [0x39, 3] }; // i32, i64, f32, f64
const U = n => { const o = []; do { const x = n & 127; n >>>= 7; o.push(n ? x | 128 : x); } while (n); return o; }, I = n => { const o = []; for (;;) { const x = n & 127; n >>= 7; if ((n === 0 && !(x & 64)) || (n === -1 && x & 64)) { o.push(x); return o; } o.push(x | 128); } };
export function dao(b) {
  let p = 8; const u = () => { let r = 0, s = 0, x; do { x = b[p++]; r |= (x & 127) << s; s += 7; } while (x & 128); return r >>> 0; }, chu = () => { const n = u(), s = String.fromCharCode(...b.subarray(p, p + n)); p += n; return s; };
  const S = []; while (p < b.length) { const id = b[p++], n = u(); S.push({ id, a: p, e: p + n }); p += n; } const muc = id => { p = S.find(x => x.id === id).a; };
  const kieu = []; muc(1); for (let n = u(); n--;) { if (b[p++] !== 0x60) throw new Error('kiểu lạ'); const P = [], R = []; for (let k = u(); k--;) P.push(b[p++]); for (let k = u(); k--;) R.push(b[p++]); kieu.push([P, R]); }
  let nIn = 0, hop = -1; muc(2); for (let n = u(); n--;) { const m = chu(), k = chu(); if (b[p++] !== 0) throw new Error('import lạ'); u(); if (m === 'dsa' && k === 'hop') hop = nIn; nIn++; } if (hop < 0) throw new Error('thiếu hop');
  const ham = []; muc(3); for (let n = u(); n--;) ham.push(u()); muc(6); const G = u(), gA = p; // biến toàn cục số 0 là con trỏ ngăn xếp của C, thêm biến G để cộng dồn
  muc(10); const n = u(), than = []; for (let i = 0; i < n; i++) { const k = u(); than.push([p, p + k]); p += k; }
  const F = nIn + n, vo = [], cau = [];
  than.forEach(([a, e], i) => {
    const [P, R] = kieu[ham[i]]; if (R.length > 1) throw new Error('nhiều kết quả'); p = a; let loc = 0; for (let k = u(); k--;) { loc += u(); p++; }
    const nang = 120 + 8 * (P.length + loc) + Math.min(400, (e - a) >> 3), cho = 8 * Math.max(P.length, 1) + 15 & ~15, me = U(F + i), L = U(P.length), M = U(P.length + 1), g = U(G); // L: chỗ cất tham số, M: số cộng dồn lúc vào
    vo.push([1, 2, 0x7f, 0x23, ...g, 0x22, ...M, 0x41, ...I(DAY), 0x49, 0x04, 0x40, 0x20, ...M, 0x41, ...I(nang), 0x6a, 0x24, ...g, ...P.flatMap((_, k) => [0x20, ...U(k)]), 0x10, ...me, 0x20, ...M, 0x24, ...g, 0x0f, 0x0b, // còn chỗ: gọi thẳng
      0x23, 0, 0x41, ...I(cho), 0x6b, 0x22, ...L, 0x24, 0, ...P.flatMap((t, k) => [0x20, ...L, 0x20, ...U(k), ...STORE[t], ...U(k * 8)]), 0x41, 0, 0x24, ...g, 0x41, ...I(i), 0x20, ...L, 0x10, ...U(hop), 0x20, ...M, 0x24, ...g, 0x20, ...L, 0x41, ...I(cho), 0x6a, 0x24, 0, ...R.flatMap(t => [0x20, ...L, ...LOAD[t], 0]), 0x0b]);
    cau.push([0, ...(R.length ? [0x20, 0] : []), ...P.flatMap((t, k) => [0x20, 0, ...LOAD[t], ...U(k * 8)]), 0x10, ...me, ...R.flatMap(t => [...STORE[t], 0]), 0x0b]); // cầu: lấy tham số từ bộ nhớ, gọi thân thật, cất kết quả
  });
  const out = [], bo = x => out.push(x instanceof Uint8Array ? x : Uint8Array.from(x)), ghi = (id, phan) => { bo([id, ...U(phan.reduce((s, x) => s + x.length, 0))]); phan.forEach(bo); }; bo(b.subarray(0, 8));
  for (const s of S) {
    p = s.a; if (s.id === 0) continue; const k = [1, 3, 6, 7].includes(s.id) ? u() : 0, con = b.subarray(p, s.e);
    if (s.id === 1) ghi(1, [U(k + 1), con, [0x60, 1, 0x7f, 0]]);
    else if (s.id === 3) ghi(3, [U(3 * n), con, ham.flatMap(U), Array(n).fill(U(kieu.length)).flat()]);
    else if (s.id === 6) ghi(6, [U(G + 1), b.subarray(gA, s.e), [0x7f, 1, 0x41, 0, 0x0b]]);
    else if (s.id === 7) ghi(7, [U(k + n), con, than.flatMap((_, i) => { const t = [...('~' + i)].map(c => c.charCodeAt(0)); return [t.length, ...t, 0, ...U(F + n + i)]; })]);
    else if (s.id === 10) ghi(10, [U(3 * n), ...vo.flatMap(c => [U(c.length), c]), ...than.flatMap(([a, e]) => [U(e - a), b.subarray(a, e)]), ...cau.flatMap(c => [U(c.length), c])]);
    else ghi(s.id, [con]);
  }
  return new Blob(out).arrayBuffer();
}
