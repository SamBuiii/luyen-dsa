// Khung chat trợ giảng AI nằm cạnh code
import { md, esc } from './md.js';
import { IC } from './ban.js';
import * as AI from './ai.js';
const ASK = 'Bài này sai ở đâu?';
let models = AI.models(); // có khóa rồi thì có danh sách model, nhớ giữa các bài
// Đã dặn đừng dùng LaTeX nhưng thỉnh thoảng AI vẫn viết $10^{18}$, đổi sang chữ thường cho dễ đọc
const TEX = { le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', times: '×', cdot: '·', approx: '≈', dots: '…', ldots: '…', infty: '∞', to: '→', rightarrow: '→' };
const tex = s => s.replace(/(```[\s\S]*?(?:```|$)|`[^`\n]*`)|\$\$?([^$\n]{1,120}?)\$\$?/g, (all, code, t) => code ? all : t.replace(/\\(?:text|mathrm|mathbf)\{([^}]*)\}/g, '$1').replace(/\\([a-z]+)/gi, (_, w) => TEX[w] ?? w).replace(/\\[,;! ]/g, ' ').replace(/\^(?:\{([^}]*)\}|(\w))/g, (_, a, b) => `<sup>${a ?? b}</sup>`).replace(/_(?:\{([^}]*)\}|(\w))/g, (_, a, b) => `<sub>${a ?? b}</sub>`));

export function mountChat(solve, { p, editor, lang, onOpen }) {
  const el = solve.querySelector('.chat'), $ = s => el.querySelector(s), key = 'chat:' + p.code;
  let turns = JSON.parse(sessionStorage[key] || '[]'), result = null, busy = null, mark = null, dead = false, changing = false;
  el.innerHTML = `<header><h2>Trợ giảng AI</h2><select aria-label="Model AI" hidden></select><button class="btn" type="button" data-new title="Bắt đầu cuộc trò chuyện mới" aria-label="Cuộc trò chuyện mới">Mới</button><button class="btn ic" type="button" data-close title="Đóng" aria-label="Đóng khung chat">${IC.x}</button></header>
    <div class="log" tabindex="0" aria-label="Nội dung trò chuyện"></div>
    <form class="setup" hidden><h3>Dán khóa Gemini để bật trợ giảng</h3>
      <ol><li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">trang khóa API của Google</a> và đăng nhập.</li><li>Bấm <b>Create API key</b>, rồi copy khóa.</li><li>Dán vào ô dưới, bấm Lưu khóa.</li></ol>
      <input name="k" autocomplete="off" spellcheck="false" placeholder="Dán khóa vào đây" aria-label="Khóa Gemini"><p class="err" role="alert"></p>
      <div class="row"><button class="btn main">Lưu khóa</button><button class="btn" type="button" data-cancel>Hủy</button><button class="btn" type="button" data-delkey>Xóa khóa đang lưu</button></div>
      <p class="note">Khóa chỉ lưu trong trình duyệt này và chỉ gửi tới Google. Dùng máy chung thì nhớ bấm Xóa khóa khi xong. Ở bậc miễn phí, Google được dùng đề và code bạn gửi để cải thiện sản phẩm của họ.</p>
      <p class="note" data-nokey>Chưa có khóa vẫn dùng được nút Copy câu hỏi: nó gom sẵn đề, code và test sai để bạn dán vào Gemini hoặc ChatGPT.</p></form>
    <div class="quick"></div>
    <form class="ask"><textarea rows="2" placeholder="Hỏi về đề hoặc code của bạn" aria-label="Câu hỏi"></textarea><button class="btn main">Gửi</button></form>
    <div class="foot"><label class="auto"><input type="checkbox"> Tự xem lỗi mỗi khi nộp sai</label><button type="button" data-key>Đổi khóa</button></div>`;
  const log = $('.log'), box = $('textarea'), sel = $('select'), sendBtn = $('.ask button'), setup = $('.setup'), auto = $('.auto input');
  auto.checked = localStorage.aiAuto !== '0'; auto.onchange = () => { localStorage.aiAuto = auto.checked ? '1' : '0'; };

  const thread = () => { const i = turns.findLastIndex(t => t.fresh), a = turns.slice(Math.max(i, 0)).filter(t => !t.error).slice(-40); while (a[0]?.role === 'assistant') a.shift(); return a; }; // hỏi dài quá thì chỉ gửi 40 lượt cuối, bắt đầu từ câu của sinh viên
  const snapshot = () => ({ lang: lang.value, source: editor.getValue(), ...(result && result.source === editor.getValue() && { result: result.data }) });
  const save = () => { try { sessionStorage[key] = JSON.stringify(turns.slice(-40)); } catch { /* đầy bộ nhớ thì thôi */ } };
  const open = on => { solve.classList.toggle('chat-on', on); onOpen(on); localStorage.chat = on ? '1' : '0'; document.querySelector('#ai')?.setAttribute('aria-pressed', on); editor.refresh(); };
  const usable = () => models?.models.find(m => m.id === sel.value);

  // "Dòng 12" thành nút nhảy tới dòng đó
  const link = html => html.replace(/(dòng\s+(?:<code>)?)(\d{1,4})(?!\d)/gi, (m, a, n) => (+n >= 1 && +n <= editor.lineCount() ? `<button type="button" class="ln" data-l="${n}">${a.replace('<code>', '')}${n}</button>${a.includes('<code>') ? '<code>' : ''}` : m)).replace(/<code><\/code>/g, '');
  const unmark = () => { if (mark != null) editor.removeLineClass(mark, 'background', 'ai-line'); mark = null; };
  const goLine = (n, focus) => { unmark(); mark = editor.addLineClass(n - 1, 'background', 'ai-line'); editor.scrollIntoView({ line: n - 1, ch: 0 }, 80); if (focus) { editor.setCursor(n - 1, 0); editor.focus(); } };
  editor.on('change', unmark);

  const usage = u => (u ? `<small>${u.by ? esc(u.by) + ', ' : ''}${u.tin + u.tout} token</small>` : '');
  const bubble = (t, i) => (t.role === 'user' ? `${t.fresh && t.title ? `<div class="mark">${esc(t.title)}</div>` : ''}<div class="me">${esc(t.text)}</div>${t.error ? `<div class="err">${esc(t.error)} <button type="button" data-retry="${i}">Thử lại</button></div>` : ''}` : `<div class="ai">${link(md(tex(t.text)))}${t.stop === 'max_tokens' ? '<p class="note">Câu trả lời bị cắt vì quá dài. Nhắn "tiếp" để xem phần sau.</p>' : t.stop === 'refusal' ? '<p class="note">AI từ chối trả lời câu này.</p>' : t.stop === 'stopped' ? '<p class="note">Đã dừng.</p>' : ''}${usage(t.usage)}</div>`);
  const intro = () => (models.models.length
    ? '<p class="note">Nộp bài sai thì mình xem lỗi luôn. Bạn cũng có thể hỏi bất cứ lúc nào, mình đọc sẵn đề và code đang mở.</p>'
    : '');
  const quick = () => {
    const v = result?.source === editor.getValue() ? result.data.verdict : null, talking = thread().some(t => t.role === 'assistant');
    const q = v && v !== 'AC' ? [talking ? 'Gợi ý thêm chút nữa' : ASK, 'Viết giúp đoạn cần sửa'] : v === 'AC' ? ['Code này có chạy kịp với giới hạn lớn nhất của đề không?', 'Có cách nào hay hơn không?'] : ['Gợi ý hướng làm', 'Code này có chỗ nào sai không?'];
    $('.quick').innerHTML = (usable() && !changing ? q.map(x => `<button type="button" data-q>${x}</button>`).join('') : '') + '<button type="button" data-prompt>Copy câu hỏi</button>';
  };
  const draw = live => {
    const ask = models.models.length && !changing; setup.hidden = !!ask; log.hidden = $('.ask').hidden = $('.foot').hidden = !ask; $('[data-key]').hidden = !models?.key; $('[data-cancel]').hidden = !changing; $('[data-delkey]').hidden = !models?.key; $('[data-nokey]').hidden = changing; $('h3').textContent = changing ? 'Đổi khóa Gemini' : 'Dán khóa Gemini để bật trợ giảng';
    const stick = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
    log.innerHTML = (turns.length ? turns.map(bubble).join('') + (usable() || busy ? '' : intro()) : intro()) + (live == null ? '' : `<div class="ai">${live ? link(md(tex(live))) : `<p class="note">${busy?.to ? `Google trả lời chậm, đang hỏi thêm ${esc(busy.to)}…` : busy?.think ? 'Đang nghĩ…' : 'Đang đọc code…'}</p>`}</div>`);
    if (stick) log.scrollTop = log.scrollHeight; sendBtn.textContent = busy ? 'Dừng' : 'Gửi'; quick();
  };

  async function ask(text, { fresh, title } = {}) {
    busy?.stop.abort(); if (!usable()) { draw(); return; }
    const last = fresh ? null : thread().findLast(t => t.ctx)?.ctx, ctx = snapshot(), job = busy = { stop: new AbortController(), think: false };
    const turn = { role: 'user', text, title, fresh: fresh || !turns.length, ...(JSON.stringify(last) !== JSON.stringify(ctx) && { ctx }) };
    turns.push(turn); if (!thread().some(t => t.ctx)) turn.ctx = ctx; log.scrollTop = log.scrollHeight; let out = '', end = null, frame = 0, redo = false;
    draw(''); log.scrollTop = log.scrollHeight;
    try {
      await AI.hoi(p, sel.value, thread(), m => {
        if (m.type === 'text') { out = redo ? m.text : out + m.text; redo = false; } else if (m.type === 'think') job.think = true; else if (m.type === 'try') { redo = true; job.think = false; job.to = m.name; } else if (m.type === 'done') end = m;
        if (busy === job) { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => busy === job && draw(out)); }
      }, job.stop.signal); job.stop.signal.throwIfAborted();
      if (!out && end?.stop !== 'refusal') throw new Error(end ? 'AI không trả lời gì.' : 'Mất kết nối giữa chừng.');
    } catch (e) { if (job.stop.signal.aborted) end = { stop: 'stopped' }; else turn.error = e.message; }
    if (!turns.includes(turn)) { if (busy === job) { busy = null; if (!dead) draw(); } return; } // đã bấm Mới: bỏ câu trả lời dở của cuộc trò chuyện cũ
    if (out && !turn.error) { const t = { role: 'assistant', text: out, stop: end?.stop, usage: end?.tin ? { by: end.by, tin: end.tin, tout: end.tout } : undefined, thought: end?.thought }; turns.splice(turns.indexOf(turn) + 1, 0, t); } else if (!turn.error) turn.error = end?.stop === 'refusal' ? 'AI từ chối trả lời câu này.' : 'Đã dừng.';
    save(); if (dead) return; if (busy === job) { busy = null; draw(); }
    // Tô dòng đầu tiên AI nhắc tới, nếu code chưa bị sửa
    const n = +out.match(/dòng\s+`?(\d+)/i)?.[1]; if (title && n >= 1 && n <= editor.lineCount() && ctx.source === editor.getValue()) goLine(n);
  }

  const pickModel = () => { const m = models.models, want = localStorage.aiModel?.replace('gemini/', ''); sel.hidden = !m.length; sel.innerHTML = [...new Set(m.map(x => x.tag))].map(t => { const o = m.filter(x => x.tag === t).map(x => `<option value="${esc(x.id)}">${esc(x.name.replace(/^Gemini /, ''))}</option>`).join(''); return `<optgroup label="${esc(t)}">${o}</optgroup>`; }).join(''); sel.value = m.some(x => x.id === want) ? want : m[0]?.id || ''; draw(); };
  sel.onchange = () => { localStorage.aiModel = sel.value; draw(); };
  const submit = () => { if (busy) { busy.stop.abort(); return; } const t = box.value.trim(); if (!t) return; if (!usable()) { draw(); return; } box.value = ''; ask(t); };
  $('.ask').onsubmit = e => { e.preventDefault(); submit(); };
  const setKey = async v => {
    const msg = setup.querySelector('.err'), b = setup.querySelector('.main'); msg.textContent = ''; b.disabled = true; b.textContent = 'Đang thử khóa…';
    try { models = await AI.setKey(v); changing = false; setup.reset(); if (!dead) { pickModel(); if (models.models.length) box.focus(); } }
    catch (e) { msg.textContent = e.message; }
    b.disabled = false; b.textContent = 'Lưu khóa';
  };
  setup.onsubmit = e => { e.preventDefault(); const v = setup.k.value.trim(); if (v) setKey(v); else setup.k.focus(); };
  box.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) submit(); } };
  const copyPrompt = async b => { const t = [...thread(), { role: 'user', text: box.value.trim() || (result?.data.verdict && result.data.verdict !== 'AC' ? ASK : 'Gợi ý hướng làm bài này.'), ctx: snapshot() }]; await navigator.clipboard.writeText(AI.prompt(p, t)); b.textContent = 'Đã copy'; setTimeout(() => { if (!dead) quick(); }, 1500); };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if ('q' in d) ask(b.textContent); else if ('l' in d) goLine(+d.l, true); else if ('close' in d) open(false); else if ('key' in d) { changing = true; draw(); setup.k.focus(); } else if ('cancel' in d) { changing = false; setup.reset(); setup.querySelector('.err').textContent = ''; draw(); } else if ('delkey' in d) setKey('');
    else if ('new' in d) { busy?.stop.abort(); turns = []; save(); unmark(); draw(); box.focus(); } else if ('prompt' in d) copyPrompt(b).catch(() => { b.textContent = 'Không copy được'; });
    else if ('retry' in d) { const t = turns.splice(+d.retry, 1)[0]; ask(t.text, { fresh: t.fresh, title: t.title }); }
  };

  open(localStorage.chat ? localStorage.chat === '1' : innerWidth >= 1250); pickModel();
  const why = () => { open(true); ask(ASK, { fresh: true, title: `Lần nộp ${new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}: ${result.data.verdict}${result.data.verdict === 'CE' ? '' : ` ${result.data.passed}/${result.data.total} test`}` }); };
  return {
    toggle: () => open(!solve.classList.contains('chat-on')), why, stop: () => busy?.stop.abort(),
    // Gọi sau mỗi lần chấm xong. Nộp lại y nguyên code cũ thì không hỏi lại cho đỡ tốn token
    done(sub, tests) {
      if (dead) return;
      const bad = tests.filter(t => t.verdict !== 'AC').sort((a, b) => (a.verdict !== sub.verdict) - (b.verdict !== sub.verdict) || a.input.length - b.input.length)[0];
      const same = result?.source === sub.source && turns.some(t => t.role === 'assistant');
      result = { source: sub.source, data: { verdict: sub.verdict, passed: sub.passed, total: sub.total, ms: sub.ms, error: sub.error, test: bad && { verdict: bad.verdict, input: bad.input, expected: bad.expected, output: bad.output, note: bad.note } } };
      if (sub.verdict !== 'AC' && auto.checked && usable() && !same && (innerWidth > 900 || solve.classList.contains('chat-on'))) why(); else if (!busy) draw();
    },
    leave() { dead = true; busy?.stop.abort(); },
  };
}
