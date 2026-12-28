// Xem web ngay trên máy, không cần mạng: node server.mjs --open  ->  http://localhost:3579. Chỉ phát file trong docs, mọi việc chấm bài đều do trình duyệt làm
import http from 'http'; import fs from 'fs'; import path from 'path';
const PORT = +process.env.PORT || 3579, GOC = path.join(import.meta.dirname, 'docs'), BASE = process.env.BASE || '/', U = `http://localhost:${PORT}${BASE}`; // BASE=/ten-repo/ để thử đúng kiểu địa chỉ của GitHub Pages
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.gz': 'application/gzip', '.txt': 'text/plain' };
const mo = () => process.argv.includes('--open') && import('child_process').then(c => c.exec(`start "" ${U}`));
http.createServer((req, res) => {
  let p; try { p = decodeURI(req.url.split('?')[0]); } catch { p = ''; } const f = path.join(GOC, p.slice(BASE.length - 1).replace(/\/$/, '/index.html')), loai = MIME[path.extname(f)];
  if (!p.startsWith(BASE) || !f.startsWith(GOC + path.sep) || !loai || !fs.existsSync(f)) { res.writeHead(404); res.end('404'); return; }
  const text = /text|json/.test(loai), s = fs.statSync(f), tag = `"${s.size}-${s.mtimeMs}"`; if (req.headers['if-none-match'] === tag) { res.writeHead(304); res.end(); return; }
  res.writeHead(200, { 'Content-Type': loai + (text ? '; charset=utf-8' : ''), 'Content-Length': s.size, 'Cache-Control': 'no-cache', ETag: tag }); fs.createReadStream(f).pipe(res);
}).on('error', e => { if (e.code !== 'EADDRINUSE') throw e; console.log('Web đang chạy sẵn ở ' + U); mo(); }).listen(PORT, '127.0.0.1', () => { console.log('Mở ' + U); mo(); });
