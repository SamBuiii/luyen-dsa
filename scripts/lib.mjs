// Đọc các nguồn thô và danh sách bài chuẩn của lớp PTIT.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA = path.join(ROOT, 'data'), WEB = path.join(ROOT, 'docs/data'); // DATA: nguồn thô, chỉ có trên máy. WEB: thứ trang web dùng
const read = p => fs.readFileSync(path.join(DATA, p), 'utf8').replace(/\r\n/g, '\n');

// Chủ đề trong repo nvbangg -> dạng bài trên PTIT
const TOPIC = { Generation: 'Sinh kế tiếp', Backtracking: 'Quay lui - Nhánh cận', Greedy: 'Giải thuật tham lam', 'Divide and Conquer': 'Chia và trị', 'Dynamic Programming': 'Quy hoạch động', 'Sort and Search': 'Sắp xếp - Tìm kiếm', Stack: 'Ngăn xếp', Queue: 'Hàng đợi', Graph: 'Duyệt đồ thị' };
// Tên trên PTIT khác tên trong repo
const RENAME = { DSA07013: 'TÍNH GIÁ TRỊ BIỂU THỨC HẬU TỐ - 1', DSA04005: 'DÃY XÂU FIBONACCI', DSA02003: 'DI CHUYỂN TRONG MÊ CUNG 1 -DR', DSA02004: 'DI CHUYỂN TRONG MÊ CUNG 2 - DLUR', DSA02012: 'SỐ CÁCH DI CHUYỂN TRONG MA TRẬN', DSA07045: 'GÕ BÀN PHÍM', DSA06010: 'CÁC CHỮ SỐ XUẤT HIỆN TRONG DÃY', DSA04030: 'TỔNG CHUỖI SỐ TRIBONACCI', DSA03034: 'DÃY CON CHUNG', DSA05027: 'CÁI TÚI' };
const NOT_IN_CLASS = new Set(['DSA05042', 'DSA06047']);

export function nvbangg() {
  const out = new Map(); let topic = '';
  for (const p of read('raw/nvbangg/README.md').split(/^(?=#{2,3} )/m)) {
    const h = p.match(/^(#{2,3}) (.+)/); if (!h) continue;
    if (h[1] === '##') { topic = TOPIC[h[2].trim()] || h[2]; continue; }
    const m = h[2].match(/^(\S+)\s*[-–]\s*(.+)$/); if (!m) continue;
    const body = p.slice(p.indexOf('\n') + 1).trim();
    out.set(m[1], { code: m[1], title: m[2].trim(), topic, body });
    const alias = m[2].match(/--\s*([A-Z_]+\d+)\s*-\s*(.+)$/);
    if (alias && !out.has(alias[1])) out.set(alias[1], { code: alias[1], title: alias[2].trim(), topic, body });
  }
  return out;
}
export const stupid = () => new Map(JSON.parse(read('raw/stupid-dsa/problems.json')).map(p => [p.code, p]));

export function ptitList() {
  const L = new Map(); let topic = '';
  for (const line of read('raw/ptit/bai-bo-sung.md').split('\n')) {
    const h = line.match(/^## (.+) \(\d+\)$/); if (h) { topic = h[1] === 'Chưa phân loại' ? '—' : h[1]; continue; }
    const i = line.indexOf('|'); if (i > 0) L.set(line.slice(0, i), { title: line.slice(i + 1), topic });
  }
  for (const [c, v] of nvbangg()) if (!L.has(c) && !NOT_IN_CLASS.has(c)) L.set(c, { title: RENAME[c] || v.title, topic: v.topic });
  return L;
}
