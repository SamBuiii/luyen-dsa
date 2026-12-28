// Gộp 3 nguồn trong data/raw thành docs/data/de.json + docs/data/images. Chạy: node scripts/build.mjs
// Ưu tiên: trang PTIT > stupid-DSA (đã có cấu trúc) > nvbangg.
import fs from 'fs';
import path from 'path';
import { ROOT, DATA, WEB, nvbangg, stupid, ptitList } from './lib.mjs';
import { suaDe } from './sua-de.mjs';
import { doKho, maDat } from './do-kho.mjs';
const N = nvbangg(), S = stupid(), P = JSON.parse(fs.readFileSync(path.join(DATA, 'raw/ptit/pages.json'), 'utf8'));
const TOPICS = ['Sinh kế tiếp', 'Quay lui - Nhánh cận', 'Giải thuật tham lam', 'Chia và trị', 'Quy hoạch động', 'Sắp xếp - Tìm kiếm', 'Ngăn xếp', 'Hàng đợi', 'Duyệt đồ thị', 'Đồ thị nâng cao', 'Cây nhị phân', '—'];
const cell = s => s.split('\n').map(x => x.trim()).filter(Boolean).join('\n');
// Bỏ dấu cách thừa và nhãn "Ví dụ" bị bỏ trống ở cuối đề (phần ví dụ nằm trong samples)
const tidy = s => s.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/(\s*\*\*\s*(test )?ví dụ\s*:?\s*\*\*\s*(\*\*:\*\*)?\s*:?)+\s*$/i, '').trim();

function fromPtit(code) {
  const samples = [];
  let md = P[code].md.replace(/\n*@@TABLE (.+)\n*/g, (_, j) => {
    for (const [i, o] of JSON.parse(j)) if (!/^input:?$/i.test(i.trim())) samples.push({ input: cell(i), output: cell(o) });
    return '\n\n';
  });
  if (code === 'DSA07025') samples.forEach(s => s.input = s.input.replace(/–/g, '-')); // Word tự đổi dấu trừ
  if (code === 'OLP299') md = md.replace(/ à /g, ' → '); // mũi tên Wingdings bị hỏng
  if (samples.length) md = md.replace(/\n*\*\*(Test )?ví dụ\s*:?\*\*\s*(\*\*:\*\*)?/i, '\n\n');
  const [t, m] = P[code].l.match(/[\d.]+/g).map(Number);
  return { statement: tidy(md), samples, timeLimitMs: t * 1000, memoryLimitMb: m, source: 'ptit', imgDir: 'raw/ptit' };
}
// stupid-DSA đã đổi ví dụ của 3 bài này -> dùng đúng ví dụ trên PTIT
const SAMPLE_FIX = {
  DSA06026: { input: '4\n5 3 2 7', output: 'Buoc 1: 3 2 5 7\nBuoc 2: 2 3 5 7' },
  DSA06040: { input: '1\n6 5 8\n1 5 10 20 40 80\n6 7 20 80 100\n3 4 15 20 30 70 80 120', output: '20 80' },
  DSA08022: { input: '3\n3\n8 1 9\n5\n8 1 7 6 0\n2\n5 2', output: '981\n8760\n-1' },
};
// Đề gốc không có ví dụ: lấy test nhỏ đầu tiên của web, đánh dấu own để trang ghi rõ
const OWN = new Set(['DSADQ01', 'DSADQ02']), ownSample = code => { const t = JSON.parse(fs.readFileSync(path.join(WEB, `tests/${code}.json`), 'utf8'))[0]; return { input: t.input, output: t.output, own: true }; };
function fromStupid(code) {
  const p = S.get(code);
  let md = p.statement.replace(/\.\/images\/problems\//g, 'images/')
    .replace(/<img[^>]*src="([^"]+)"[^>]*>/g, '![]($1)')
    .replace(/<details>[\s\S]*?(<\/details>|$)/g, ''); // bỏ code giải lẫn trong đề
  // Không lấy hình công thức của DSA05014: hình ghi C(0) = 0, trái với đề và ví dụ
  return { statement: tidy(md), samples: SAMPLE_FIX[code] ? [SAMPLE_FIX[code]] : p.samples, difficulty: p.difficulty, timeLimitMs: p.timeLimitMs, memoryLimitMb: Math.round(p.memoryLimitKb / 1024), source: 'stupid-DSA', imgDir: 'raw/stupid-dsa' };
}
function fromNvbangg(code) {
  const samples = [], re = /\*\*in\w*put\s*:?\s*\*\*:?\s*```\w*\n([\s\S]*?)```\s*\*\*ou\w*put\s*:?\s*\*\*:?\s*```\w*\n([\s\S]*?)```/gi;
  const md = N.get(code).body.replace(re, (_, i, o) => (samples.push({ input: i.trimEnd(), output: o.trimEnd() }), ''))
    .replace(/<img[^>]*src="([^"]+)"[^>]*>/g, (_, u) => `![](${u.replace(/\\/g, '/')})`).replace(/!\[[^\]]*\]\(<?image\/([^>\n]+?\.png)>?\)/g, '![](images/$1)');
  return { statement: tidy(md), samples, source: 'nvbangg', imgDir: 'raw/nvbangg' };
}
fs.rmSync(path.join(WEB, 'images'), { recursive: true, force: true });
fs.mkdirSync(path.join(WEB, 'images'));
const out = [];
for (const [code, { title, topic }] of ptitList()) {
  const p = P[code] ? fromPtit(code) : S.has(code) ? fromStupid(code) : fromNvbangg(code), fixed = suaDe(code, title, p.statement); p.statement = fixed.statement; if (OWN.has(code) && !p.samples.length) p.samples = [ownSample(code)];
  for (const [, f] of p.statement.matchAll(/!\[[^\]]*\]\(images\/([^)]+)\)/g)) {
    const src = ['images', 'image'].map(d => path.join(DATA, p.imgDir, d, f)).find(fs.existsSync);
    if (!src) { console.log('THIẾU ẢNH', code, f); continue; }
    const name = f.replace(/[^\w.-]/g, '_'); fs.copyFileSync(src, path.join(WEB, 'images', name)); p.statement = p.statement.replace(`images/${f}`, `images/${name}`);
  }
  const { imgDir, source, ...rest } = p; Object.assign(rest, doKho(code, p.difficulty)); if (!rest.difficulty) console.log('CHƯA CÓ ĐỘ KHÓ', code);
  out.push({ code, title: fixed.title, topic, ...rest });
}
for (const ma of maDat()) if (!out.some(p => p.code === ma)) console.log('do-kho.mjs có mã lạ', ma);
// Trong mỗi chủ đề xếp từ dễ đến khó, cùng mức thì theo mã bài
out.sort((a, b) => TOPICS.indexOf(a.topic) - TOPICS.indexOf(b.topic) || a.difficulty - b.difficulty || (a.code < b.code ? -1 : 1));
const full = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/tests_full.json'), 'utf8')));
for (const p of out) { p.tests = JSON.parse(fs.readFileSync(path.join(WEB, `tests/${p.code}.json`), 'utf8')).length; if (full.has(p.code)) p.full = true; } // full: có test chạm giới hạn đề
fs.writeFileSync(path.join(WEB, 'de.json'), JSON.stringify(out, null, 1) + '\n');
console.log('Đã ghi', out.length, 'bài,', fs.readdirSync(path.join(WEB, 'images')).length, 'ảnh');
