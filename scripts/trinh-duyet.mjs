// Lái Edge hoặc Chrome chạy ngầm qua cổng gỡ lỗi (CDP), để kiem-tra.mjs thử trình chấm trong trình duyệt thật
import { spawn } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path';
const MAY = [process.env.TRINH_DUYET, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => f && fs.existsSync(f));
const nghi = ms => new Promise(r => setTimeout(r, ms));
export async function moTrang(url, cong = 9471) {
  if (!MAY) throw new Error('Không thấy Edge hay Chrome. Đặt biến TRINH_DUYET là đường dẫn tới trình duyệt.');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsa-web-')), b = spawn(MAY, ['--headless=new', `--remote-debugging-port=${cong}`, `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
  let t; for (let i = 0; i < 80 && !t; i++) { await nghi(250); try { t = (await (await fetch(`http://127.0.0.1:${cong}/json/list`)).json()).find(x => x.type === 'page'); } catch { /* chưa mở xong */ } }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; }); let id = 0; const cho = new Map(), loi = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { cho.get(m.id)(m); cho.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') loi.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
  const gui = (method, params = {}) => new Promise(r => { cho.set(++id, r); ws.send(JSON.stringify({ id, method, params })); }); await gui('Runtime.enable'); await gui('Page.enable'); await gui('Page.navigate', { url }); await nghi(800);
  return { loi, async js(f, ...a) { const m = await Promise.race([gui('Runtime.evaluate', { expression: `(${f})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true }), nghi(60000)]); if (!m) throw new Error('quá 60 giây chưa xong'); const r = m.result; if (!r || r.exceptionDetails) throw new Error(r?.exceptionDetails?.exception?.description || r?.exceptionDetails?.text || 'mất trang'); return r.result.value; }, async dong() { await Promise.race([gui('Browser.close'), nghi(2000)]); b.kill(); await nghi(500); fs.rm(dir, { recursive: true, force: true, maxRetries: 5 }, () => {}); } };
}
