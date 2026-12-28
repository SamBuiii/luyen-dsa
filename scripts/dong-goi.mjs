// Dựng docs/cham/goi: trình biên dịch C++ và Python chạy ngay trong trình duyệt. Chỉ cần chạy lại khi đổi scripts/bo-dich hoặc bản trình biên dịch.
// npm install rồi node scripts/dong-goi.mjs
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { createHash } from 'crypto';
import { runClang } from '@yowasp/clang';
import { CO } from './bo-dich/co.js';
const HERE = import.meta.dirname, OUT = path.join(HERE, '../docs/cham/goi'), MOD = path.join(HERE, '../node_modules'), read = (...f) => fs.readFileSync(path.join(...f)), src = f => read(HERE, 'bo-dich', f).toString().replace(/\r/g, '');
const log = []; console.log = () => {}; const say = s => process.stdout.write(s + '\n'), opt = { stdout: b => b && log.push(Buffer.from(b).toString()), stderr: b => b && log.push(Buffer.from(b).toString()) };
const clang = async (args, files) => { log.length = 0; try { return await runClang(args, files, opt); } catch (e) { throw new Error(args.join(' ') + '\n' + log.join('') + e.message); } };
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const goi = {}; // tên -> { f: tên file, n: cỡ tải về, r: cỡ sau khi bung }
// Tên file có mã băm của nội dung: đổi nội dung là đổi tên, trình duyệt không bao giờ dùng nhầm bản cũ đang nhớ
const put = (name, data) => { data = Buffer.from(data); const gz = zlib.gzipSync(data, { level: 9 }); gz[9] = 255; const f = `${name}.${createHash('sha256').update(data).digest('hex').slice(0, 10)}.gz`; fs.writeFileSync(path.join(OUT, f), gz); goi[name] = { f, n: gz.length, r: data.length }; say(`${name.padEnd(22)} ${(data.length / 1e6).toFixed(1)} MB, nén còn ${(gz.length / 1e6).toFixed(1)} MB`); };

// Bỏ khỏi bộ header, thư viện những thứ không dùng tới: chỉ thị của chip khác, OpenCL, bản cho luồng, bản cho C++03
const tar = read(MOD, '@yowasp/clang/gen/llvm-resources.tar'), keep = []; let kept = 0;
const DROP = /^(share\/|include\/c\+\+\/v1\/(__cxx03|experimental|__pstl|__simd)\/|include\/(cuda_wrappers|openmp_wrappers|hlsl|llvm_offload_wrappers|llvm_libc_wrappers|sanitizer|fuzzer|orc|profile|xray|ppc_wrappers|zos_wrappers)\/|lib\/.*\.(so|json)$|lib\/.*(libc\+\+experimental|clang_rt\.profile|no-floating-point|libsetjmp|reactor))/;
const CHIP = /^include\/(?!__std|__float_|std|float|limits|iso646|tgmath|varargs|inttypes|unwind|builtins)[\w-]+\.(h|modulemap)$/;
for (let p = 0; p + 512 <= tar.length;) {
  const s = (a, n) => tar.subarray(p + a, p + a + n).toString().replace(/\0.*$/s, ''), name = [s(345, 155), s(0, 100)].filter(Boolean).join('/').replace(/^\.\//, ''); if (!name) break;
  const size = parseInt(s(124, 12), 8) || 0, end = p + 512 + Math.ceil(size / 512) * 512; if (!DROP.test(name) && !CHIP.test(name)) { keep.push(tar.subarray(p, end)); kept++; } p = end;
}
put('thu-vien.tar', Buffer.concat([...keep, Buffer.alloc(1024)])); say(`  giữ ${kept} file`);
for (const [k, f] of [['clang.wasm', 'llvm.core.wasm'], ['clang2.wasm', 'llvm.core2.wasm'], ['clang3.wasm', 'llvm.core3.wasm'], ['clang4.wasm', 'llvm.core4.wasm']]) put(k, read(MOD, '@yowasp/clang/gen', f));
// Bản gốc ghi file theo từng khúc 4 KB mà khúc nào cũng chép lại cả file. Bài khai báo mảng 100 MB thì file trung gian nặng đúng ngần ấy, chép kiểu đó là treo. Đổi sang nới bộ đệm gấp đôi
const cu = /    const newData = new Uint8Array\(Math\.max\(this\.file\.data\.length, offset \+ contents\.length\)\);\n    newData\.set\(this\.file\.data\);\n    newData\.subarray\(offset\)\.set\(contents\);\n    this\.file\.data = newData;\n/, bundle = read(MOD, '@yowasp/clang/gen/bundle.js').toString(); if (!cu.test(bundle)) throw new Error('clang.js đổi cách ghi file, xem lại chỗ vá');
fs.writeFileSync(path.join(OUT, 'clang.js'), bundle.replace(cu, `    const f = this.file, d = f.data, need = offset + contents.length;
    if (need > d.length) {
      if (f.own !== d.buffer || d.buffer.byteLength < need) { const b = new Uint8Array(Math.max(need, d.length * 2, 1 << 18)); b.set(d); f.own = b.buffer; f.data = b.subarray(0, need); }
      else f.data = new Uint8Array(d.buffer, 0, need);
    }
    f.data.set(contents, offset);
`));

const bits = src('bits.h'), inc = { bits: { 'stdc++.h': bits } };
for (const s of ['cpp17', 'cpp20']) put(s + '.pch', (await clang(['clang++', ...CO[s], '-Xclang', '-fno-pch-timestamp', '-x', 'c++-header', 'inc/bits/stdc++.h', '-o', 'h.pch'], { inc }))['h.pch']);
const o1 = (await clang(['clang++', '-std=gnu++17', '-O2', '-c', 'bu.cpp', '-o', 'bu.o'], { 'bu.cpp': src('bu.cpp') }))['bu.o'], o2 = (await clang(['clang', '-O2', '-c', 'bu.c', '-o', 'bu.o'], { 'bu.c': src('bu.c') }))['bu.o'];
// Gói nhỏ gộp chung một file JSON
put('bu.json', JSON.stringify({ bits, ch: src('c.h'), cpp: Buffer.from(o1).toString('base64'), c: Buffer.from(o2).toString('base64') }));

const PY = path.join(MOD, 'pyodide'); put('python.wasm', read(PY, 'pyodide.asm.wasm')); put('python.zip', read(PY, 'python_stdlib.zip')); fs.copyFileSync(path.join(PY, 'pyodide.mjs'), path.join(OUT, 'pyodide.mjs')); fs.copyFileSync(path.join(PY, 'pyodide.asm.mjs'), path.join(OUT, 'pyodide.asm.mjs')); fs.copyFileSync(path.join(PY, 'pyodide-lock.json'), path.join(OUT, 'pyodide-lock.json'));
fs.copyFileSync(path.join(HERE, 'bo-dich/giay-phep.txt'), path.join(OUT, 'giay-phep.txt'));
fs.writeFileSync(path.join(OUT, 'goi.json'), JSON.stringify({ co: CO, goi }, null, 1) + '\n'); say('Tổng ' + (Object.values(goi).reduce((a, x) => a + x.n, 0) / 1e6).toFixed(1) + ' MB');
