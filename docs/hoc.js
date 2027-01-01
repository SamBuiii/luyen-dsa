// Trang lí thuyết Python: mục lục bên trái, bài học ở giữa với các khối code sửa và chạy được ngay, bài tập cùng chủ đề (và slide, nếu xem trên máy có slide) bên phải
import { md, esc } from './md.js';
import { IC, HOME, tickFind, starFind, level, isDone } from './ban.js';
import { hue } from './hinh.js';
import * as C from './cham/cham.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Tô màu code Python chỉ để đọc, dùng luôn bộ tô màu của khung soạn code
export function to(src) {
  const m = CodeMirror.getMode({ indentUnit: 4 }, 'text/x-python'), st = CodeMirror.startState(m);
  return src.split('\n').map(l => { const s = new CodeMirror.StringStream(l); let h = ''; if (!l) m.blankLine?.(st); while (!s.eol()) { const c = m.token(s, st), t = esc(s.current()); h += c ? `<span class="${c.split(' ').map(x => 'cm-' + x).join(' ')}">${t}</span>` : t; s.start = s.pos; } return h; }).join('\n');
}

const khoi = (b, i) => `<div class="fm chay" data-k="${i}"><h4><span>Code</span><span class="nut"><button type="button" data-goc hidden>Trả lại</button><button type="button" class="chinh" data-chay>Chạy</button></span></h4><div class="cm"></div>${b.i === undefined ? '' : `<label><small>Nhập</small><textarea spellcheck="false" rows="${Math.min(8, b.i.split('\n').length)}">${esc(b.i)}</textarea></label>`}<div class="ra${b.e ? ' loi' : ''}"><small>Kết quả</small><pre>${esc(b.o)}</pre></div></div>`;
// Chữ đi kèm code nào thì nằm cạnh code đó: gom thành từng cặp để màn rộng xếp hai cột. Câu cuối mục, sau code thì nằm dưới phần chữ của cặp ngay trước
function than(nd) {
  const out = []; let chu = [], ma = []; const xa = cuoi => { if (cuoi && chu.length && !ma.length && out.at(-1)?.startsWith('<div class="cap">')) { out.push(out.pop().replace('"cap"', '"cap ba"').replace(/<\/div>$/, `<div class="st">${chu.join('')}</div></div>`)); chu = []; } if (chu.length || ma.length) out.push(`<div class="cap${ma.length ? chu.length ? '' : ' chi' : ' doc'}">${chu.length ? `<div class="st">${chu.join('')}</div>` : ''}${ma.length ? `<div>${ma.join('')}</div>` : ''}</div>`); chu = []; ma = []; };
  nd.forEach((b, i) => { if (b.t === 'c') ma.push(khoi(b, i)); else if (b.t === 'n') chu.push(`<div class="luu">${md(b.s)}</div>`); else { if (ma.length) xa(); if (b.t === 'h') { xa(1); chu.push(`<h2 id="m${i}">${esc(b.s)}</h2>`); } else chu.push(md(b.s)); } });
  xa(1); return out.join('');
}

// x: bài đang xem { ma, ten, topic }. nd: nội dung. hoc: mục lục. bai: bài tập cùng chủ đề. slide: các slide có trên máy [{ ten, file }]
export function mountHoc(app, { x, nd, hoc, bai, slide, tools, onHome, onTopic }) {
  const at = hoc.indexOf(x), di = (y, t, d) => (y ? `<a class="btn go" href="#/ly-thuyet/${y.ma}" title="${esc(y.ten)}" aria-label="${t}: ${esc(y.ten)}">${d ? '' : IC.prev}<span>${t}</span>${d ? IC.next : ''}</a>` : ''), T = [...new Set(hoc.map(y => y.topic))], stop = new AbortController(), ed = [];
  app.innerHTML = `<div class="solve hoc${localStorage.slide === '1' && slide.length ? ' sl' : ''}"><div class="hk">
  <nav class="win on" data-w="ml" aria-label="Các bài lí thuyết"><header><b>Lí thuyết Python</b></header><div class="ds">${T.map(t => `<h3 style="--h:${hue(t)}">${esc(t)}</h3>${hoc.filter(y => y.topic === t).map(y => `<a href="#/ly-thuyet/${y.ma}"${y === x ? ' aria-current="page"' : ''}>${esc(y.ten)}</a>`).join('')}`).join('')}</div></nav>
  <article class="win on" data-w="bh"><header><button class="btn bk" type="button" data-back title="Về trang vừa xem" aria-label="Quay lại">${IC.back}<span>Quay lại</span></button><a class="btn tpc" href="#/bai" title="Xem bài tập của chủ đề này"><span>${esc(x.topic)}</span></a><select class="chon" aria-label="Chọn bài lí thuyết">${hoc.map(y => `<option value="${y.ma}"${y === x ? ' selected' : ''}>${esc(y.ten)}</option>`).join('')}</select><span class="sp"></span>${slide.length ? '<button class="btn" type="button" id="sl">Slide</button>' : ''}<button class="btn" type="button" data-find title="Phím / hoặc Ctrl + K" aria-label="Tìm bài">${IC.find}<span>Tìm bài</span></button></header><div class="bd"><h1>${esc(x.ten)}</h1>${than(nd)}</div></article>
  <aside class="win on" data-w="bt" aria-label="Bài tập cùng chủ đề"><header><b>Bài tập</b><span class="sp"></span><small></small></header><div class="fl">${bai.map(p => `<a href="#/${p.code}">${tickFind(p)}<b>${esc(p.title)}</b>${level(p.difficulty, p.levelOwn)}${starFind(p)}</a>`).join('')}</div></aside>
  ${slide.length ? `<section class="win" data-w="pdf" aria-label="Slide"><header>${slide.length > 1 ? `<select aria-label="Chọn slide">${slide.map(s => `<option value="${esc(s.file)}">${esc(s.ten)}</option>`).join('')}</select>` : `<b>${esc(slide[0].ten)}</b>`}<span class="sp"></span><a class="btn" target="_blank" rel="noopener">Mở riêng</a><button class="btn ic" type="button" data-dong title="Đóng slide" aria-label="Đóng slide">${IC.x}</button></header><div class="pdf"></div></section>` : ''}</div>
  <div class="dock"><div class="bar"><a class="btn hm" href="#/bai" title="Về trang chủ">${HOME}<span>Trang chủ</span></a>${di(hoc[at - 1], 'Bài trước', 0)}${di(hoc[at + 1], 'Bài sau', 1)}</div><div class="bar mid">${tools}</div><div class="bar"><a class="btn main" href="#/${(bai.find(p => !isDone(p)) || bai[0]).code}">Làm bài tập</a></div></div></div>`;
  const page = app.firstElementChild, demXong = () => { $('[data-w=bt] small', page).textContent = `${bai.filter(isDone).length}/${bai.length} đã làm`; }; demXong();
  app.onclick = e => { if (e.target.closest('.tpc')) onTopic(); else if (e.target.closest('.hm')) onHome(); };
  $('.chon', page).onchange = e => { location.hash = '#/ly-thuyet/' + e.target.value; }; const ht = $('[aria-current]', page), hop = ht.parentNode; hop.scrollTop = ht.offsetTop - hop.clientHeight / 2;

  // Khối code: sửa thoải mái, Ctrl + Enter để chạy. Kết quả in sẵn là kết quả chạy thật lúc soạn bài
  $$('.chay', page).forEach(k => {
    const b = nd[k.dataset.k], out = $('.ra', k), pre = $('pre', out), go = $('[data-chay]', k), goc = $('[data-goc]', k), vao = $('textarea', k); let job = null;
    const cm = CodeMirror($('.cm', k), { value: b.s, mode: 'text/x-python', lineNumbers: false, indentUnit: 4, matchBrackets: true, autoCloseBrackets: true, viewportMargin: Infinity, extraKeys: { Tab: c => (c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    ')), 'Shift-Tab': 'indentLess', 'Ctrl-Enter': () => go.click() } }); ed.push(cm);
    const ghi = (t, loi) => { pre.textContent = t; out.classList.toggle('loi', !!loi); }, doi = () => { goc.hidden = cm.getValue() === b.s && (!vao || vao.value === b.i); }; cm.on('change', doi); if (vao) vao.oninput = doi;
    goc.onclick = () => { cm.setValue(b.s); if (vao) vao.value = b.i; ghi(b.o, b.e); goc.hidden = true; };
    go.onclick = async () => {
      if (job) { job.abort(); return; } job = new AbortController(); go.textContent = 'Dừng'; ghi('Đang chạy…');
      try {
        const r = await C.chayThu({ code: 'LT', samples: [], limits: { ms: 5000, mb: 256 } }, { lang: 'py', source: cm.getValue(), input: vao?.value || '' }, AbortSignal.any([job.signal, stop.signal]), ([a, n]) => { if (a < n) ghi(`Đang tải Python, chỉ lần đầu: ${Math.floor(a / n * 100)}%`); });
        ghi(r.status === 'CE' ? r.error : [r.output.trimEnd(), r.stderr.trim(), r.status === 'TLE' ? 'Chạy quá 10 giây nên bị dừng. Có vòng lặp nào không kết thúc không?' : r.reason].filter(Boolean).join('\n') || '(không in gì)', r.status !== 'OK');
      } catch (e) { ghi(job.signal.aborted ? 'Đã dừng.' : e.message, !job.signal.aborted); }
      job = null; go.textContent = 'Chạy';
    };
  });
  const ve = () => ed.forEach(c => c.refresh()); document.fonts.ready.then(() => { if (page.isConnected) ve(); });

  // Slide chiếm chỗ của mục lục và bài tập, bài học vẫn nằm cạnh để vừa xem vừa chạy code
  const pdf = $('[data-w=pdf]', page), mo = v => { page.classList.toggle('sl', v); pdf.classList.toggle('on', v); $('#sl', page).setAttribute('aria-pressed', v); localStorage.slide = v ? '1' : ''; if (v && !$('iframe', pdf)) xem(slide[0].file); ve(); }, xem = f => { const u = 'rieng/slide/' + encodeURIComponent(f); $('.pdf', pdf).innerHTML = `<iframe title="Slide" src="${u}#navpanes=0"></iframe>`; $('a', pdf).href = u; };
  if (pdf) { $('#sl', page).onclick = () => mo(!page.classList.contains('sl')); $('[data-dong]', pdf).onclick = () => mo(false); const s = $('select', pdf); if (s) s.onchange = () => xem(s.value); mo(page.classList.contains('sl')); }
  return { sync: demXong, leave() { stop.abort(); app.onclick = null; } };
}
