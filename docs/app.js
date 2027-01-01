import { de, md, esc } from './md.js';
import { mountChat } from './chat.js';
import { mountMap, mountWindows, submitButton, submitHTML, state, isDone, inState, tick, tickBar, star, starBar, IC, LV, LOGO, HOME } from './ban.js';
import { mountFind } from './tim.js';
import { swap } from './chuyen.js';
import { mountLuu } from './sao-luu.js';
import { mountHoc, to } from './hoc.js';
import * as K from './kho.js';
import * as C from './cham/cham.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const LANGS = Object.entries(C.LANGS).map(([id, l]) => ({ id, name: l.name }));
const NAME = { AC: 'Đúng', WA: 'Sai kết quả', TLE: 'Quá thời gian', MLE: 'Quá bộ nhớ', RTE: 'Lỗi khi chạy', CE: 'Lỗi biên dịch', OLE: 'In quá nhiều' };
const topicName = t => (t === '—' ? 'Chưa phân loại' : t);
const mem = kb => (kb / 1024).toFixed(1) + ' MB';
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
// Đề gốc viết hoa cả tên bài. Đưa về chữ thường, giữ tên viết tắt
const SYL = /^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnpqrstvx])?[aeiouy]{1,3}(ng|nh|ch|[cmnpt])?$/;
function nice(t) {
  t = t.normalize('NFC'); if ((t.match(/\p{Ll}/gu) || []).length > .3 * (t.match(/\p{L}/gu) || []).length) return t; let first = true;
  return t.replace(/\p{L}+/gu, w => { const ascii = /^[A-Za-z]+$/.test(w), keep = ascii && (w.length === 1 || !SYL.test(w.toLowerCase())); let r = keep ? (w.length > 4 ? w[0] + w.slice(1).toLowerCase() : w) : w.toLowerCase(); if (first) { r = r[0].toUpperCase() + r.slice(1); first = false; } return r; });
}
const noi = h => h.replace(/\bPY\d{4}\b/g, c => { const p = find(c); return p ? `<a class="lk" href="#/${c}" title="${esc(p.title)}">${c}</a>` : c; }); // mã bài trong đề, gợi ý của phần Python thành liên kết
const TEMPLATE = { cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n', c: '#include <stdio.h>\n\nint main() {\n    \n    return 0;\n}\n', py: '' };
const kind = l => (l === 'py' ? 'py' : l === 'c11' ? 'c' : 'cpp');
const F = { topic: '', status: '', ...JSON.parse(sessionStorage.filter || '{}') };
let DB, editor, leave, sync, here, moi = false; // sync: trang chủ tính lại số đếm. here: bài đang hiện, null là trang chủ, undefined là chưa hiện gì
const warmed = new Set(), loadText = (a, b) => (a < b ? `Đang tải trình chấm, chỉ lần đầu: ${Math.floor(a / b * 100)}% của ${Math.round(b / 1e6)} MB` : ''); // warmed: ngôn ngữ đã nạp trình chấm
const trail = [], back = () => { if (trail.length > 1) history.back(); else location.hash = '#/bai'; }; // các trang đã qua, để nút Quay lại không bao giờ ra khỏi web
const COLORS = [['light', 'Xám sáng'], ['green', 'Bảng xanh'], ['dark', 'Xám đậm']], colors = () => `<div class="colors" role="group" aria-label="Màu giao diện">${COLORS.map(([k, t]) => `<button type="button" data-color="${k}" data-theme="${k}" title="Màu ${t.toLowerCase()}" aria-label="Màu ${t.toLowerCase()}" aria-pressed="${document.documentElement.dataset.theme === k}"></button>`).join('')}</div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-color]'); if (!b) return; localStorage.color = document.documentElement.dataset.theme = b.dataset.color; $$('[data-color]').forEach(x => x.setAttribute('aria-pressed', x === b)); });

async function load() { const [a, hoc] = await Promise.all([K.tai(), K.mucLuc()]); a.forEach(p => { p.title = nice(p.title); }); DB = { problems: a, hoc }; }
// Hai phần luyện tách nhau: bản đồ, bảng tìm, Ngẫu nhiên, Làm tiếp, số đếm đều chỉ tính phần đang chọn
let phan = sessionStorage.mon || localStorage.mon; // mỗi tab một phần: tab này đang DSA thì tab kia sang Python cũng không đổi theo. Mở tab mới thì theo phần chọn gần nhất
const MON = { dsa: 'DSA', py: 'Python' }, mon = () => (Object.hasOwn(MON, phan || '') ? phan : 'dsa'), ds = () => DB.problems.filter(p => p.mon === mon()), LAST = { dsa: 'last', py: 'lastPy' }, hocTheo = t => DB.hoc.filter(x => x.topic === t);
const doiMon = m => { if (m === mon()) return false; phan = sessionStorage.mon = localStorage.mon = m; F.topic = ''; sessionStorage.filter = JSON.stringify({ topic: '', status: F.status }); finder.moi(); return true; };
const chonMon = () => `<div class="seg" role="group" aria-label="Chọn phần luyện">${Object.entries(MON).map(([k, t]) => `<button type="button" data-mon="${k}" title="Luyện ${t}" aria-pressed="${k === mon()}">${t}</button>`).join('')}</div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-mon]'); if (b && doiMon(b.dataset.mon)) { moi = true; route(); } });
const find = code => DB.problems.find(p => p.code === code), redraw = () => { $$('[data-ck]').forEach(b => tick(b, find(b.dataset.ck))); $$('[data-sk]').forEach(b => star(b, find(b.dataset.sk))); sync?.(); };
const fault = e => (/quota/i.test(e.name + e.message) ? 'trình duyệt hết chỗ lưu' : e.message);
// Báo ngắn ở giữa màn, nằm trên cả bảng tìm
const toast = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'ts', popover: 'manual' })); toast.setAttribute('role', 'alert'); let gone;
const notify = t => { clearTimeout(gone); toast.hidePopover(); toast.textContent = t; toast.showPopover(); gone = setTimeout(() => toast.hidePopover(), 5000); };
// Bấm ô đánh dấu đã làm hoặc ngôi sao: ở danh sách, bảng tìm, thanh dưới của trang làm bài
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-ck],[data-sk]'), sao = b && 'sk' in b.dataset, p = b && find(b.dataset.sk || b.dataset.ck); if (!p || (!sao && state(p) === 'AC')) return; e.preventDefault();
  try { await K.danhDau(p.code, sao ? 'sao' : 'xong', sao ? !p.star : !p.done); redraw(); } catch (x) { notify(`Chưa lưu được ${sao ? 'sao' : 'dấu đã làm'}: ${fault(x)}.`); }
});
K.ngheTab(() => redraw());
const luu = mountLuu({ xong: () => redraw(), dem: () => ({ nop: K.soNop(), xong: DB.problems.filter(isDone).length, sao: DB.problems.filter(p => p.star).length }) });
document.addEventListener('click', e => { if (e.target.closest('[data-luu]')) luu.open(); });
const finder = mountFind({ list: ds, topicName, plain });
document.addEventListener('click', e => { if (e.target.closest('[data-find]')) finder.open(); else if (e.target.closest('[data-back]')) back(); });
addEventListener('keydown', e => { const k = e.key === '/' && !e.target.closest('input,textarea,select') && !e.ctrlKey && !e.altKey; if (DB && !finder.isOpen && !luu.isOpen && (k || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) { e.preventDefault(); finder.open(); } });
const nextUp = () => { const a = ds(), i = Math.max(0, a.findIndex(p => p.code === localStorage[LAST[mon()]])); return [...a.slice(i), ...a.slice(0, i)].find(p => !isDone(p)) || a[i]; }; // bài mở gần nhất, xong rồi thì bài chưa làm kế sau nó
const pickRandom = a => { const b = a.filter(p => !isDone(p)), c = b.length ? b : a; return c.length ? c[Math.floor(Math.random() * c.length)].code : ''; };
function listView() {
  const a = ds(); document.title = `Trang chủ - Luyện ${MON[mon()]}`;
  ({ leave, sync } = mountMap(app, { problems: a, mon: chonMon(), hoc: mon() === 'py' ? DB.hoc : [], last: localStorage[LAST[mon()]], moi, topicName, F, back, next: nextUp, tools: colors(), canBack: () => trail.length > 1, brand: `<span class="brand">${LOGO}<span><b></b>/${a.length}<i> bài đã làm</i></span></span>`,
    save: () => { sessionStorage.filter = JSON.stringify({ topic: F.topic, status: F.status }); }, random: () => pickRandom(a.filter(p => (!F.topic || p.topic === F.topic) && inState(p, F.status))) })); moi = false;
}

// Khung input/output: tiêu đề và nút Copy nằm trong khung
const COPY = '<button type="button" data-copy>Copy</button>', frame = (t, body, right = '', cls = '') => `<div class="fm ${cls}"><h4><span>${t}</span>${right}</h4>${body}</div>`, box = (t, s, right, cls) => frame(t, `<pre>${esc(s)}</pre>`, right, cls);
const wide = s => `${s.input}\n${s.output}`.split('\n').some(l => l.length > 24); // dòng dài thì xếp chồng hai khung, hàng ma trận không bị cắt
function problemView(p) {
  const code = p.code;
  document.title = `${p.code} ${p.title}`; localStorage[LAST[p.mon]] = p.code; const PY = p.mon === 'py', VAO = p.tep ? `File ${p.tep[0]}` : 'Input', RA = p.tep ? `File ${p.tep[1]}` : 'Output'; // bài đọc ghi file: input, output là hai file
  const sib = DB.problems.filter(x => x.mon === p.mon && x.topic === p.topic), at = sib.findIndex(x => x.code === code);
  const next = sib[at + 1], nav = (x, t, d) => (x ? `<a class="btn go" href="#/${x.code}" title="${t}: ${esc(x.title)}" aria-label="${t}">${d === 'prev' ? IC.prev : ''}<span>${t}</span>${d === 'next' ? IC.next : ''}</a>` : '');
  const about = [p.code, p.difficulty && `độ khó ${p.difficulty}/5 (${LV[p.difficulty].toLowerCase()})`, `${p.limits.ms / 1000} giây`, `${p.limits.mb} MB`, `${p.tests} test${p.smallTests ? ' nhỏ' : ''}`].filter(Boolean);
  app.innerHTML = `<div class="solve"><div class="dk">
  <article class="win" data-w="de" aria-label="Đề bài"><header><button class="btn bk" type="button" data-back title="Về trang vừa xem" aria-label="Quay lại">${IC.back}<span>Quay lại</span></button><a class="btn tpc" href="#/bai" title="Xem các bài cùng chủ đề"><span>${esc(topicName(p.topic))}</span></a><span class="sp"></span><button class="btn" type="button" data-find title="Phím / hoặc Ctrl + K" aria-label="Tìm bài">${IC.find}<span>Tìm bài</span></button></header><div class="bd"><h1>${esc(p.title)}</h1><p class="meta">${about.map(esc).join(', ')}.${PY ? '<span class="vd"></span>' : ''}</p>${PY && hocTheo(p.topic).length ? `<p class="lq">${IC.sach}<span>Lí thuyết: ${hocTheo(p.topic).map(x => `<a href="#/ly-thuyet/${x.ma}">${esc(x.ten)}</a>`).join(', ')}</span></p>` : ''}<div class="st">${PY ? noi(de(p.statement)) : de(p.statement)}</div>${p.samples.map((s, i) => `<h3>Ví dụ${p.samples.length > 1 ? ' ' + (i + 1) : ''}</h3><div class="io${p.tep || wide(s) ? ' one' : ''}">${box(VAO, s.input, COPY)}${box(RA, s.output, COPY)}</div>${s.own ? '<p class="note">Đề gốc không có ví dụ. Đây là một test nhỏ web tự thêm.</p>' : ''}`).join('')}${PY ? '<details class="goi"><summary>Gợi ý</summary><div></div></details>' : ''}</div></article>
  <section class="win" data-w="ed" aria-label="Code"><header class="bar2"><select aria-label="Ngôn ngữ"${PY ? ' hidden' : ''}>${LANGS.filter(l => !PY || l.id === 'py').map(l => `<option value="${l.id}">${l.name}</option>`).join('')}</select>${PY ? '<b class="nn">Python 3</b>' : ''}<button class="btn" type="button" id="file">Mở file</button><input type="file" accept="${PY ? '.py,.txt' : '.cpp,.cc,.c,.py,.txt'}" hidden><span class="sp"></span></header><div class="ed"></div></section>
  <section class="win" data-w="kq" aria-label="Chạy và chấm"><header><div class="tabs" role="tablist"><button type="button" role="tab" data-tab="run">Chạy thử</button><button type="button" role="tab" data-tab="res">Kết quả</button><button type="button" role="tab" data-tab="mine">Test của tôi</button><button type="button" role="tab" data-tab="his">Lịch sử nộp</button>${PY ? '<button type="button" role="tab" data-tab="giai">Lời giải</button>' : ''}</div><span class="sp"></span><button class="btn ic" type="button" data-close title="Đóng" aria-label="Đóng cửa sổ kết quả">${IC.x}</button></header><div class="tab"></div></section>
  <aside class="win chat" data-w="ai" aria-label="Trợ giảng AI"></aside></div>
  <div class="dock"><div class="bar"><a class="btn hm" href="#/bai" title="Về trang chủ, chọn chủ đề khác">${HOME}<span>Trang chủ</span></a>${nav(sib[at - 1], 'Bài trước', 'prev')}${nav(next, 'Bài sau', 'next')}${tickBar(sib[at])}${starBar(sib[at])}</div><div class="bar mid"><button class="btn wide" id="re" type="button" title="Đưa các cửa sổ về cỡ và chỗ mặc định">Xếp lại</button>${colors()}</div><div class="bar"><button class="btn" id="kq" type="button" aria-pressed="false" title="Kết quả, test của tôi, lịch sử nộp">Kết quả</button><button class="btn" id="ai" type="button" aria-pressed="false" aria-label="Trợ giảng AI"><span class="lg">Trợ giảng</span> AI</button><button class="btn" id="run" type="button" title="Ctrl + Enter">Chạy thử</button>${submitHTML}</div></div></div>`;
  // Từ đây chỉ tìm trong trang của bài này. Chấm xong khi đã sang bài khác thì kết quả không hiện nhầm sang đó
  const page = app.firstElementChild, $ = (s, r = page) => r.querySelector(s), $$ = (s, r = page) => [...r.querySelectorAll(s)];
  const wm = mountWindows($('.dk')), sub = submitButton($('#sub')), lang = $('.bar2 select'), tab = $('.tab'), S = { input: p.samples[0]?.input || '', out: '', res: '<p class="note">Chưa nộp bài. Bấm Nộp bài để chấm với toàn bộ test.</p>', newIn: '', newOut: '' };
  const key = () => `draft:${code}:${kind(lang.value)}`;
  const last = p.submissions[0];
  lang.value = PY ? 'py' : last?.lang || localStorage.lang || 'cpp17'; if (!lang.value) lang.value = 'cpp17';
  const mode = () => (kind(lang.value) === 'py' ? 'text/x-python' : kind(lang.value) === 'c' ? 'text/x-csrc' : 'text/x-c++src');
  const code0 = () => localStorage[key()] ?? (last && kind(last.lang) === kind(lang.value) ? last.source : TEMPLATE[kind(lang.value)]);
  editor = CodeMirror($('.ed'), { value: code0(), mode: mode(), lineNumbers: true, indentUnit: 4, matchBrackets: true, autoCloseBrackets: true, extraKeys: { Tab: c => (c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    ')), 'Shift-Tab': 'indentLess', 'Ctrl-Enter': () => $('#run').click(), 'Shift-Ctrl-Enter': () => $('#sub').click() } });
  let loading = false, shown = kind(lang.value);
  editor.on('change', () => { if (loading) return; try { localStorage[key()] = editor.getValue(); } catch { notify('Trình duyệt hết chỗ lưu nên code này chưa được giữ lại.'); } warm(); });
  // Nạp sẵn trình chấm: đã có trong máy thì nạp ngay lúc mở bài, chưa có thì đợi tới lúc bắt đầu gõ code mới tải
  const warm = () => { const l = lang.value; if (warmed.has(l)) return; warmed.add(l); C.chuanBi(l).catch(() => warmed.delete(l)); }, ready = () => innerWidth > 900 && C.coSan(lang.value).then(v => { if (v && page.isConnected) warm(); }); setTimeout(ready, 700);
  lang.onchange = () => { localStorage.lang = lang.value; ready(); if (kind(lang.value) === shown) return; shown = kind(lang.value); loading = true; editor.setOption('mode', mode()); editor.setValue(code0()); editor.clearHistory(); loading = false; }; // xóa lịch sử để Ctrl+Z không đưa code của ngôn ngữ cũ vào nháp của ngôn ngữ mới
  $('#file').onclick = () => $('.bar2 input').click();
  $('.bar2 input').onchange = async e => { const f = e.target.files[0]; if (!f) return; const x = f.name.split('.').pop().toLowerCase(), l = PY || x === 'py' ? 'py' : x === 'c' ? 'c11' : 'cpp17'; if (kind(l) !== kind(lang.value)) { lang.value = l; lang.onchange(); } editor.setValue(await f.text()); e.target.value = ''; };
  app.onclick = e => { if (e.target.closest('.tpc')) F.topic = p.topic; else if (e.target.closest('.hm')) F.topic = ''; const b = e.target.closest('[data-copy]'); if (b) navigator.clipboard.writeText(b.closest('h4').nextElementSibling.textContent).then(() => { b.textContent = 'Đã copy'; setTimeout(() => b.textContent = 'Copy', 1200); }, () => { b.textContent = 'Không copy được'; }); };

  if (PY) {
    K.rieng().then(r => { const v = r.video?.[code]; if (v && page.isConnected) $('.vd').innerHTML = ` <a href="${esc(v[1])}" target="_blank" rel="noopener">${esc(v[0])}</a>.`; });
    const g = $('.goi'); g.ontoggle = async () => { if (!g.open) return; const d = $('div', g); try { const x = await K.loiGiai(code); d.innerHTML = noi(md(x.goi.join('\n\n'))); } catch { d.innerHTML = '<p class="WA">Chưa tải được gợi ý. Kiểm tra mạng rồi mở lại.</p>'; g.open = false; } };
  }
  const chat = mountChat(page, { p, editor, lang, onOpen: v => wm.show('ai', v) }); $('#ai').onclick = chat.toggle;
  const kq = v => { wm.show('kq', v); $('#kq').setAttribute('aria-pressed', v); if (v && innerWidth <= 900) setTimeout(() => wm.el.kq.scrollIntoView({ block: 'start' }), 30); };
  $('#kq').onclick = () => kq(!wm.isOn('kq')); $('[data-w=kq] [data-close]').onclick = () => kq(false); $('#re').onclick = wm.reset; wm.start();
  const seen = new ResizeObserver(() => editor.refresh()); seen.observe($('.ed')); leave = () => { removeEventListener('keydown', press); S.running?.abort(); chat.leave(); wm.leave(); sub.leave(); seen.disconnect(); };

  const TABS = {
    run() { tab.innerHTML = `<div class="try">${frame(VAO, `<textarea spellcheck="false" aria-label="Input chạy thử">${esc(S.input)}</textarea>`)}<div id="ro">${S.out || frame(RA, '<p class="note">Bấm Chạy thử để chạy code với input này.</p>')}</div></div>`; $('textarea', tab).oninput = e => S.input = e.target.value; },
    res() { tab.innerHTML = `<div id="rs">${S.res}</div>`; if (S.tests) drawRes(); },
    mine() {
      tab.innerHTML = `<p class="note">Test bạn tự thêm sẽ được chấm cùng mỗi lần nộp. Nên thêm test lớn để thử code có chạy kịp không.</p>${p.myTests.map((t, i) => `<div class="io">${box('Input', t.input.slice(0, 400))}${box('Output đúng', t.output.slice(0, 400), `<button type="button" data-del="${i}">Xóa</button>`)}</div>`).join('')}<div class="io">${frame('Input mới', '<textarea aria-label="Input mới"></textarea>')}${frame('Output đúng', '<textarea aria-label="Output đúng"></textarea>')}</div><button class="btn" type="button" id="add">Thêm test</button><p class="WA" id="ter" role="alert"></p>`;
      const [i, o] = $$('textarea', tab); i.value = S.newIn; o.value = S.newOut; i.oninput = o.oninput = () => { S.newIn = i.value; S.newOut = o.value; }; // giữ phần gõ dở khi sang tab khác
      const say = m => { const e = $('#ter'); if (e) e.textContent = m; };
      const save = async (t, added) => { // lưu hỏng thì báo và giữ nguyên phần vừa gõ
        try { p.myTests = await K.luuTest(code, t); if (added) S.newIn = S.newOut = ''; if (S.tab === 'mine') TABS.mine(); }
        catch (e) { say(`Chưa lưu được: ${fault(e)}`); }
      };
      $('#add').onclick = () => { if (!o.value.trim()) { say('Cần nhập output đúng để có cái mà so.'); o.focus(); return; } save([...p.myTests, { input: i.value, output: o.value }], true); };
      $$('[data-del]', tab).forEach(b => b.onclick = () => save(p.myTests.filter((_, i) => i !== +b.dataset.del)));
    },
    his() {
      tab.innerHTML = p.submissions.length ? `<table class="hist">${p.submissions.map((s, i) => `<tr><td class="v ${s.verdict}">${s.verdict}</td><td>${s.passed}/${s.total} test</td><td>${s.ms} ms</td><td>${mem(s.kb)}</td><td>${esc(C.LANGS[s.lang]?.name || s.lang)}</td><td>${new Date(s.at).toLocaleString('vi-VN')}</td><td><button class="btn" type="button" data-i="${i}">Lấy lại code</button></td></tr>`).join('')}</table>` : '<p class="note">Chưa có lần nộp nào.</p>';
      $$('[data-i]', tab).forEach(b => b.onclick = () => { const s = p.submissions[b.dataset.i]; if (lang.value !== s.lang) { lang.value = s.lang; lang.onchange(); } editor.setValue(s.source); });
    },
  };
  TABS.giai = async () => {
    if (!S.giai && !isDone(find(code))) { tab.innerHTML = '<p>Nên tự làm trước, bí thì mở Gợi ý ở cuối đề. Xem lời giải xong hãy đóng lại và tự gõ từ đầu.</p><p><button class="btn main" type="button" id="xem">Xem lời giải</button></p>'; $('#xem').onclick = () => { S.giai = true; TABS.giai(); }; return; }
    tab.innerHTML = '<p class="note">Đang tải…</p>'; let x; try { x = await K.loiGiai(code); } catch { if (S.tab === 'giai') tab.innerHTML = '<p class="WA">Chưa tải được lời giải. Kiểm tra mạng rồi mở lại tab này.</p>'; return; }
    if (S.tab !== 'giai') return; tab.innerHTML = `${x.nho.length ? `<div class="nho"><b>Cần nhớ</b>${noi(md(x.nho.join('\n\n')))}</div>` : ''}${x.code.map((c, i) => `<div class="fm ma"><h4><span>${x.code.length > 1 ? 'Cách ' + (i + 1) : 'Lời giải'}</span>${COPY}</h4><pre class="cm-s-default">${to(c)}</pre></div>`).join('')}`;
  };
  const show = t => { S.tab = t; $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); TABS[t](); };
  $$('.tabs button').forEach(b => b.onclick = () => show(b.dataset.tab));
  const STOP = '<button class="btn" type="button" data-stop>Dừng</button>'; tab.onclick = e => { if (e.target.closest('[data-stop]')) S.job?.abort(); };
  const busy = b => { $('#run').disabled = $('#sub').disabled = b; };
  // Ctrl + Enter chạy thử, thêm Shift thì nộp. Khung code có phím riêng, ô chat và ô nhập test mới thì để yên
  const press = e => { if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey) || e.defaultPrevented || finder.isOpen) return; const box = e.target.closest('input,textarea'); if (box && !box.closest('.try')) return; e.preventDefault(); $(e.shiftKey ? '#sub' : '#run').click(); }; addEventListener('keydown', press);

  $('#run').onclick = async () => {
    const { signal } = S.job = S.running = new AbortController(); S.out = frame(RA, '<p class="note">Đang chạy…</p>', STOP); kq(true); if (S.tab === 'run') $('#ro').innerHTML = S.out; else show('run'); busy(true); // đang ở sẵn tab này thì giữ nguyên ô input và con trỏ
    try {
      const r = await C.chayThu(p, { lang: lang.value, source: editor.getValue(), input: S.input }, signal, ([a, b]) => { S.out = frame(RA, `<p class="note">${loadText(a, b)}</p>`, STOP); if ($('#ro')) $('#ro').innerHTML = S.out; });
      const v = r.status !== 'OK' ? [r.status, NAME[r.status] + (r.reason ? ': ' + esc(r.reason) : '')] : r.match === undefined ? ['', 'Đã chạy xong'] : r.match ? ['AC', 'Khớp ví dụ'] : ['WA', 'Khác ví dụ'], say = `<span class="rs"><b class="${v[0]}">${v[1]}</b>${r.status === 'CE' ? '' : `, ${r.ms} ms, ${mem(r.kb)}`}</span>`;
      S.out = r.status === 'CE' ? box(RA, r.error, say, 'wr') : box(RA, r.output || (p.tep ? '(file trống hoặc chưa có)' : '(không in gì)'), say) + (r.man ? box('In ra màn hình', r.man) : '') + (r.stderr ? box('stderr', r.stderr, '', 'wr') : '');
    } catch (e) { S.out = signal.aborted ? frame(RA, '<p class="note">Đã dừng.</p>') : `<p class="WA">Không chạy được: ${esc(e.message)}</p>`; }
    if ($('#ro')) $('#ro').innerHTML = S.out; busy(false);
  };

  function drawRes() {
    const el = $('#rs'); if (!el) return; const d = S.done, f = S.tests[S.sel];
    const bad = S.tests.findIndex(t => t.verdict !== 'AC'), what = (t, i) => `${t.mine ? 'Test của tôi' : t.sample ? 'Ví dụ' : 'Test ' + (i + 1)}: ${NAME[t.verdict].toLowerCase()}, ${t.ms} ms`;
    const head = !d ? `<h2>${S.total ? 'Đang chấm' : 'Đang biên dịch'}</h2><span>${S.total ? `${S.tests.length}/${S.total} test` : S.load || ''}</span>${STOP}` : `<h2 class="${d.verdict}">${d.verdict === 'AC' ? `Đúng cả ${d.total} test` : d.verdict === 'CE' ? NAME.CE : `${NAME[d.verdict]} ở test ${bad + 1}`}</h2>${d.verdict === 'CE' ? '' : `<span>${d.verdict === 'AC' ? '' : `${d.passed}/${d.total} test đúng, `}${d.ms} ms, ${mem(d.kb)}</span>`}${d.verdict === 'AC' ? '' : '<button class="btn main" type="button" id="why">Hỏi AI sai ở đâu</button>'}`;
    const chips = S.tests.map((t, i) => `<button type="button" class="${t.verdict}${i < S.shown ? '' : ' nw'}" data-k="${i}" aria-pressed="${i === S.sel}" title="${what(t, i)}" aria-label="${what(t, i)}" ${t.verdict === 'AC' ? 'disabled' : ''}>${i + 1}</button>`).join('') + '<i></i>'.repeat(d && !d.som ? 0 : Math.max(0, S.total - S.tests.length));
    S.shown = S.tests.length; el.innerHTML = `<div class="sum" aria-live="polite">${head}</div>${d?.error ? `<pre>${esc(d.error)}</pre>` : ''}${chips && `<div class="chips">${chips}</div>`}${d?.som ? `<p class="warn">Ba test liền chạy mãi không xong nên web dừng sớm, còn ${d.total - S.tests.length} test chưa chấm. Xem lại vòng lặp có lúc nào không kết thúc không.</p>` : ''}${d?.verdict === 'AC' && p.smallTests ? `<p class="warn">Bài này mới có test nhỏ, chưa thử số lớn hay dữ liệu sát giới hạn đề. Muốn chắc hơn thì thêm test lớn ở tab Test của tôi.</p>` : ''}${d?.verdict === 'AC' && d.ms > p.limits.ms ? `<p class="warn">Test lâu nhất chạy ${d.ms} ms, quá ${p.limits.ms / 1000} giây của đề. Web vẫn cho qua vì chạy trong trình duyệt chậm hơn máy chấm, nhưng nên tìm cách nhanh hơn.</p>` : ''}${d?.verdict === 'AC' && next ? `<p>Bài tiếp theo: <a class="lk" href="#/${next.code}">${esc(next.title)}</a></p>` : ''}${f ? `<p class="note">${what(f, S.sel)}</p>${f.note ? `<pre class="${f.verdict}">${esc(f.note)}</pre>` : ''}<div class="io three">${box(VAO, f.input, /… \(còn \d+ ký tự\)$/.test(f.input) ? '' : COPY)}${code === 'OLP298' && !f.sample ? box('Tổng chữ số nhỏ nhất', f.expected) : box('Output đúng', f.expected)}${box('Output của bạn', f.output || '(không in gì)', '', 'yours')}</div>` : ''}`;
    $$('[data-k]', el).forEach(b => b.onclick = () => { S.sel = +b.dataset.k; drawRes(); });
    if ($('#why')) $('#why').onclick = chat.why;
  }
  $('#sub').onclick = async () => {
    Object.assign(S, { tests: [], done: null, sel: -1, total: 0, shown: 0, load: '' }); const { signal } = S.job = new AbortController(); kq(true); show('res'); busy(true); sub.start(); chat.stop();
    try {
      drawRes(); let frame = 0; const later = () => { frame ||= requestAnimationFrame(() => { frame = 0; if (!S.done && S.tests) { drawRes(); if (S.total) sub.count(S.tests.length, S.total); } }); }; // test nhỏ chấm xong trong chớp mắt, gộp lại mỗi khung hình vẽ một lần
      const rec = await C.nop(p, { lang: lang.value, source: editor.getValue() }, () => K.test(code), m => { if (m.type === 'start') S.total = m.total; else { S.tests.push(m); if (S.sel < 0 && m.verdict !== 'AC') S.sel = S.tests.length - 1; } later(); }, signal, ([a, b]) => { S.load = loadText(a, b); later(); });
      S.done = rec; p.submissions.unshift(rec); await K.luuNop(rec).catch(e => notify(`Chấm xong nhưng chưa lưu được vào lịch sử: ${fault(e)}.`)); drawRes();
      const v = S.done.verdict, i = S.tests.findIndex(t => t.verdict !== 'AC') + 1; sub.done(v === 'AC', v === 'AC' ? 'Đúng hết' : v === 'CE' ? NAME.CE : `${v === 'WA' ? 'Sai' : v} test ${i}`);
      chat.done(S.done, S.tests); redraw();
    } catch (e) { sub.idle(); S.tests = null; S.res = signal.aborted ? '<p class="note">Đã dừng chấm. Lần nộp này không lưu vào lịch sử.</p>' : `<p class="WA">Không chấm được: ${esc(e.message)}</p>`; if ($('#rs')) $('#rs').innerHTML = S.res; }
    busy(false);
  };
  show('run');
}

// Trang lí thuyết. here bỏ trống vì giữa nó và trang khác không có khung nào để nối
async function baiHoc(ma, stale) {
  const x = DB.hoc.find(x => x.ma === ma) || DB.hoc.find(x => x.ma === localStorage.lastHoc) || DB.hoc[0]; if (x.ma !== ma) { trail.pop(); location.replace('#/ly-thuyet/' + x.ma); return; } // thay địa chỉ thì bỏ trang này khỏi trail, không thì nút Quay lại đếm thừa một bước và ra khỏi web
  const [nd, r] = await Promise.all([K.baiHoc(ma), K.rieng()]); if (stale()) return; localStorage.lastHoc = ma; document.title = `${x.ten} - Lí thuyết Python`; here = undefined;
  ({ leave, sync } = mountHoc(app, { x, nd, hoc: DB.hoc, bai: DB.problems.filter(p => p.mon === 'py' && p.topic === x.topic), slide: r.slide?.[ma] || [], tools: colors(), onHome: () => { F.topic = ''; }, onTopic: () => { F.topic = x.topic; } }));
}

// Đổi trang qua hiệu ứng chuyển trang. at là thứ tự trong danh sách, để biết đang tiến hay lùi
const spot = p => p && { code: p.code, title: p.title, topic: p.topic, name: topicName(p.topic), at: DB.problems.findIndex(x => x.code === p.code) };
const go = (p, stale) => { const to = spot(p) || null; return swap(() => { if (stale()) return; here = to; if (p) problemView(p); else listView(); }, here, to); };
let turn = 0;
async function route() {
  let c, p; try { c = decodeURIComponent(location.hash.slice(2)); } catch { c = ''; } // địa chỉ gõ hỏng thì về trang chủ
  const h = location.hash, my = ++turn, hoc = c.match(/^ly-thuyet(?:\/([\w-]+))?$/), stale = () => my !== turn; if (!c) return location.replace('#/bai'); // stale: đã bấm sang trang khác trong lúc chờ tải
  if (trail.at(-2) === h) trail.pop(); else if (trail.at(-1) !== h) trail.push(h); finder.close(); app.onclick = null; leave?.(); leave = sync = null;
  const fail = t => { here = undefined; if (!stale()) app.innerHTML = `<div class="empty">${t}</div>`; };
  try { if (!DB) await load(); if (stale()) return; if (find(c)) doiMon(find(c).mon); if (hoc) { doiMon('py'); await baiHoc(hoc[1], stale); return; } if (find(c)) { p = { ...find(c), submissions: K.lichSu(c), myTests: await K.testRieng(c) }; if (stale()) return; } }
  catch (e) { fail(`Chưa tải được danh sách bài: ${esc(e.message)}<br>Kiểm tra mạng rồi tải lại trang.`); return; }
  try { await go(p, stale); } catch (e) { console.error(e); fail(`Trang bị lỗi: ${esc(e.message)}<br>Tải lại trang để thử lại.`); }
}
addEventListener('hashchange', route); route();
