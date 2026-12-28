// Hình nhỏ minh họa từng dạng thuật toán. Phần tử .a hiện lần lượt theo --i, .h là phần được tô nhấn
const R = (x, y, w, h, i, c = '', r = 3) => `<rect class="a ${c}" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const C = (x, y, r, i, c = '') => `<circle class="a ${c}" style="--i:${i}" cx="${x}" cy="${y}" r="${r}"/>`;
const L = (d, i, c = '') => `<path class="a ln ${c}" style="--i:${i}" pathLength="1" d="${d}"/>`;
const T = (x, y, t, i) => `<text class="a" style="--i:${i}" x="${x}" y="${y}">${t}</text>`;
const row = (s, y, k, hi) => [...s].map((c, i) => R(9 + i * 21, y, 18, 24, k + i, hi.includes(i) ? 'h' : '') + T(18 + i * 21, y + 17, c, k + i)).join('');
const V = [[20, 45], [48, 17], [48, 73], [84, 17], [84, 73], [106, 45]];
const DRAW = [
  () => row('01011', 14, 0, []) + row('01100', 52, 5, [2, 3, 4]),
  () => [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => R(23 + c * 19, 7 + r * 19, 17, 17, r + c, [1, 3, 0, 2][r] === c ? 'h' : '', 2) + ([1, 3, 0, 2][r] === c ? C(31.5 + c * 19, 15.5 + r * 19, 3.5, r + 6, 'f') : '')).join('')).join(''),
  () => C(25, 57, 21, 0, 'h') + C(64, 63, 15, 2) + C(91, 68, 10, 4) + C(109, 72, 6, 6),
  () => R(8, 10, 104, 16, 0) + [0, 1].map(i => R(8 + i * 54, 37, 50, 16, 2 + i)).join('') + [0, 1, 2, 3].map(i => R(8 + i * 27, 64, 23, 16, 5 + i, i === 2 ? 'h' : '')).join(''),
  () => [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => R(13 + c * 19, 7 + r * 19, 17, 17, r + c, ['00', '01', '11', '12', '22', '23', '24', '34'].includes(`${r}${c}`) ? 'h' : '', 2)).join('')).join(''),
  () => [16, 27, 38, 50, 62, 74].map((h, i) => R(10 + i * 17, 82 - h, 13, h, i, i === 3 ? 'h' : '')).join(''),
  () => L('M34 22v58h52V22', 0) + [0, 1, 2].map(i => R(40, 63 - i * 15, 40, 11, 1 + i)).join('') + R(40, 8, 40, 11, 6, 'h'),
  () => L('M22 26h76M22 64h76', 0) + [0, 1, 2, 3].map(i => R(26 + i * 18, 33, 14, 24, 1 + i, i === 3 ? 'h' : '')).join('') + L('M4 45h14m-5-5 5 5-5 5', 0) + L('M102 45h14m-5-5 5 5-5 5', 7),
  () => L('M20 45 48 17M20 45 48 73M48 17 84 17M48 73 84 73M48 17 48 73M84 17 106 45M84 73 106 45', 2) + V.map(([x, y], i) => C(x, y, 9, i * 2, i < 3 ? 'h' : 'b')).join(''),
  () => L('M16 68 46 20M46 20 72 66M16 68 72 66M72 66 106 24M46 20 106 24', 1) + L('M16 68 46 20 72 66 106 24', 4, 'w') + [[16, 68], [46, 20], [72, 66], [106, 24]].map(([x, y], i) => C(x, y, 8, i * 2, i % 3 ? 'b' : 'h')).join('') + T(22, 42, 2, 5) + T(68, 40, 1, 6) + T(97, 52, 3, 7),
  () => L('M60 16 32 44M60 16 88 44M32 44 16 74M32 44 48 74M88 44 104 74', 1) + [[60, 16], [32, 44], [88, 44], [16, 74], [48, 74], [104, 74]].map(([x, y], i) => C(x, y, 9, i * 2, i === 0 || i === 1 || i === 4 ? 'h' : 'b')).join(''),
  () => [0, 1, 2].map(i => R(14 + i * 33, 32, 26, 26, i * 2, 'ds')).join('') + T(60, 50, '?', 6),
];
// Thứ tự trùng với DRAW. Dạng lạ dùng hình cuối
const NAME = ['Sinh kế tiếp', 'Quay lui - Nhánh cận', 'Giải thuật tham lam', 'Chia và trị', 'Quy hoạch động', 'Sắp xếp - Tìm kiếm', 'Ngăn xếp', 'Hàng đợi', 'Duyệt đồ thị', 'Đồ thị nâng cao', 'Cây nhị phân', '—'], HUE = [22, 250, 85, 150, 300, 200, 45, 130, 340, 270, 170, 0];
const at = t => (NAME.includes(t) ? NAME.indexOf(t) : DRAW.length - 1);
export const hue = t => HUE[at(t)];
export const hinh = t => `<svg class="hz" viewBox="0 0 120 90" aria-hidden="true">${DRAW[at(t)]()}</svg>`;
