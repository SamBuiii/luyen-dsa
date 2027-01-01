// Bàn tự xếp: bản đồ 12 dạng bài (mountMap), cửa sổ kéo thả lúc làm bài (mountWindows), nút Nộp bài (submitButton)
import { esc } from './md.js';
import { hinh, hue } from './hinh.js';
// Độ giãn của trang so với màn laptop, lấy từ cỡ chữ gốc đặt ở style.css
const scale = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (a, v, b) => Math.max(a, Math.min(b, v));
const SPRING = 'linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)';
const anim = (el, kf, o) => (RM || !el ? null : el.animate(kf, { fill: 'none', ...o }));
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
export const IC = { x: svg('M6 6l12 12M18 6 6 18'), max: svg('M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7'), prev: svg('m14 6-6 6 6 6'), next: svg('m10 6 6 6-6 6'), back: svg('M20 12H5m6-6.500L4.500 12 11 18.500'), luu: svg('M12 4v10m-4.500-4L12 14.500 16.500 10M5 15v3.500a1.500 1.500 0 0 0 1.500 1.500h11a1.500 1.500 0 0 0 1.500-1.500V15'), sach: svg('M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.500 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500ZM12 6.500v13'), find: svg('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l4.500 4.500') };
// Logo: ba nút của đồ thị nối thành dấu tích AC
export const LOGO = `<svg class="lo" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8.5" fill="var(--ac)"/><path d="M8 16.600 13.500 22.600 23.500 10.200" fill="none" stroke="var(--on)" stroke-width="2.4"/><g fill="var(--on)"><circle cx="8" cy="16.600" r="2.800"/><circle cx="13.500" cy="22.600" r="2.800"/><circle cx="23.500" cy="10.200" r="3.800"/></g></svg>`;
// Ngôi nhà ở nút về trang chủ
export const HOME = `<svg class="lo" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8.5" fill="var(--ac)"/><path d="M16 8 7.500 15.200H10V23.500H14V18.500H18V23.500H22V15.200H24.500Z" fill="var(--on)" stroke="var(--on)" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
// Trạng thái một bài: AC là trình chấm báo đúng, tay là tự đánh dấu đã làm, bad là nộp rồi nhưng chưa đúng, no là chưa làm. AC và tay đều tính là đã làm
export const state = p => (p.status === 'AC' ? 'AC' : p.done ? 'tay' : p.status ? 'bad' : 'no'), isDone = p => p.status === 'AC' || !!p.done, inState = (p, f) => !f || (f === 'AC' ? isDone(p) : f === 'sao' ? !!p.star : state(p) === f);
export const STATES = '<option value="">Mọi trạng thái</option><option value="no">Chưa làm</option><option value="AC">Đã làm</option><option value="bad">Đang sai</option><option value="sao">Đã gắn sao</option>';
const MARK = { AC: '<svg class="mk AC" viewBox="0 0 16 16" role="img" aria-label="Đã AC"><circle cx="8" cy="8" r="7.5"/><path d="m4.800 8.200 2.200 2.200 4.200-4.500"/></svg>', no: '<svg class="mk" viewBox="0 0 16 16" role="img" aria-label="Chưa làm"><circle cx="8" cy="8" r="6.500"/><circle class="dt" cx="8" cy="8" r="3.500"/><path class="pv" d="m4.800 8.200 2.200 2.200 4.200-4.500"/></svg>', tay: '<svg class="mk tay" viewBox="0 0 16 16" role="img" aria-label="Đã làm, tự đánh dấu"><circle cx="8" cy="8" r="6.750"/><path d="m4.800 8.200 2.200 2.200 4.200-4.500"/></svg>', bad: '<svg class="mk WA" viewBox="0 0 16 16" role="img" aria-label="Đang sai"><circle cx="8" cy="8" r="7.500"/><path d="m5.500 5.500 5 5m0-5-5 5"/></svg>' };
export const mark = p => MARK[state(p)];
// Ô đánh dấu đã làm (class ck), app.js bắt cú bấm. Bài đã AC thì luôn tính là đã làm nên ô bị khóa
const TIP = { AC: 'Đã AC nên tự tính là đã làm', tay: 'Bỏ đánh dấu đã làm', bad: 'Đánh dấu đã làm', no: 'Đánh dấu đã làm' }, WORD = p => (isDone(p) ? 'Đã làm' : 'Đánh dấu đã làm'), face = p => (isDone(p) ? mark(p) : MARK.no); // ở thanh dưới, dấu X đỏ cạnh chữ này dễ hiểu nhầm nên bài đang sai dùng vòng tròn trống
export const tickRow = p => `<button type="button" class="ck" data-ck="${p.code}" data-s="${state(p)}" title="${TIP[state(p)]}" aria-label="Đã làm bài ${esc(p.title)}" aria-pressed="${isDone(p)}" ${state(p) === 'AC' ? 'disabled' : ''}>${mark(p)}</button>`;
export const tickFind = p => `<span class="ck" data-ck="${p.code}" data-s="${state(p)}" title="${TIP[state(p)]}">${mark(p)}</span>`; // trong bảng tìm cả dòng đã là một liên kết nên không lồng nút vào được
export const tickBar = p => `<button type="button" class="btn dn" data-ck="${p.code}" data-s="${state(p)}" title="${TIP[state(p)]}" ${state(p) === 'AC' ? 'disabled' : ''}>${face(p)}<span>${WORD(p)}</span></button>`;
export function tick(b, p) {
  const s = state(p); if (b.dataset.s === s) return; b.dataset.s = s; b.title = TIP[s]; if (b.matches('button')) b.disabled = s === 'AC'; if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', isDone(p));
  const bar = b.matches('.dn'); $('.mk', b).outerHTML = bar ? face(p) : mark(p); if (bar) $('span', b).textContent = WORD(p); anim($('.mk', b), [{ transform: 'scale(.4)' }, { transform: 'none' }], { duration: 420, easing: SPRING });
}
// Nút gắn sao (class sk), để dành bài muốn làm lại. Tách hẳn với dấu đã làm. app.js bắt cú bấm
const SAO = '<svg class="st5" viewBox="0 0 16 16" aria-hidden="true"><path d="m8 1.900 1.850 3.850 4.200.550-3.050 2.950.750 4.200L8 11.450 4.250 13.450 5 9.250 1.950 6.300l4.200-.550Z"/></svg>', STIP = p => (p.star ? 'Bỏ sao' : 'Gắn sao để dành làm lại');
export const starRow = p => `<button type="button" class="sk" data-sk="${p.code}" title="${STIP(p)}" aria-label="Gắn sao bài ${esc(p.title)}" aria-pressed="${!!p.star}">${SAO}</button>`;
export const starFind = p => `<span class="sk" data-sk="${p.code}" title="${STIP(p)}" aria-pressed="${!!p.star}">${SAO}</span>`;
export const starBar = p => `<button type="button" class="btn ic sk" data-sk="${p.code}" title="${STIP(p)}" aria-label="Gắn sao bài này" aria-pressed="${!!p.star}">${SAO}</button>`;
export function star(b, p) { if ((b.getAttribute('aria-pressed') === 'true') === !!p.star) return; b.setAttribute('aria-pressed', !!p.star); b.title = STIP(p); if (p.star) anim($('svg', b), [{ transform: 'scale(.4) rotate(-40deg)' }, { transform: 'none' }], { duration: 520, easing: SPRING }); }
// Độ khó thang 1 đến 5, lấy từ dữ liệu đề hoặc do web đặt ở scripts/do-kho.mjs (own)
export const LV = ['Chưa rõ', 'Rất dễ', 'Dễ', 'Vừa', 'Khó', 'Rất khó'];
export const level = (d = 0, own) => `<div class="lv" data-l="${d}" style="--n:${d}" title="Độ khó: ${d ? d + '/5' + (own ? ', web tự đặt' : '') : 'chưa rõ'}"><i></i><b>${LV[d]}</b></div>`;

/* ---------- Bản đồ ---------- */
const W = 640, H = 470, G = 60; let seen = false; // cỡ một khung và khoảng cách, tính theo đơn vị bản đồ
// mon: nút chọn phần luyện. hoc: các bài lí thuyết { ma, ten, topic }, phần DSA thì rỗng. last: mã bài mở gần nhất. moi: vừa đổi phần nên cho các khung hiện dần như lúc mới vào
export function mountMap(app, { problems, topicName, F, save, back, canBack, next, random, tools, brand, mon, hoc, last, moi }) {
  const T = [...new Set(problems.map(p => p.topic))].map(t => ({ t, list: problems.filter(p => p.topic === t) })), LABEL = { no: 'bài chưa làm', AC: 'bài đã làm', bad: 'bài đang sai', sao: 'bài gắn sao' }, by = new Map(problems.map(p => [p.code, p]));
  app.innerHTML = `<div class="map"><div class="cv"><div class="wd">${T.map(({ t }) => `<section class="fr" data-t="${esc(t)}" style="--h:${hue(t)};--mf:${Math.round(1200 / topicName(t).length)}px"><h2><button type="button">${esc(topicName(t))}</button><small></small></h2><div class="far">${hinh(t)}<p><b></b> <span></span></p></div><div class="near" inert></div></section>`).join('')}</div></div>
  <div class="dock"><div class="bar"><button type="button" class="btn bk" data-up title="Quay lại (Esc)" aria-label="Quay lại">${IC.back}<span>Quay lại</span></button><i class="cut"></i>${brand}${mon}</div><div class="bar find"><button type="button" class="btn fi" data-find title="Phím /">${IC.find}<span>Tìm bài theo tên, chủ đề</span></button><select aria-label="Trạng thái">${STATES}</select>${hoc.length ? '<a class="btn lh" href="#/ly-thuyet">Lí thuyết</a>' : ''}<button type="button" class="btn" data-rand>Ngẫu nhiên</button><a class="btn main" data-next>Làm tiếp</a></div>
  <div class="bar zoom"><button type="button" class="btn ic" data-z="-1" aria-label="Thu nhỏ">${svg('M5 12h14')}</button><output aria-label="Độ phóng"></output><button type="button" class="btn ic" data-z="1" aria-label="Phóng to">${svg('M5 12h14M12 5v14')}</button><button type="button" class="btn" data-z="0">Xem hết</button>${tools}<button type="button" class="btn ic lb" data-luu title="Dữ liệu của bạn: sao lưu, chuyển sang máy khác" aria-label="Dữ liệu của bạn">${IC.luu}</button></div></div></div>`;
  const root = $('.map', app), cv = $('.cv', app), wd = $('.wd', app), dock = $('.dock', app), fr = $$('.fr', app), off = [], on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); off.push(() => el.removeEventListener(ev, fn, o)); };
  let s = 1, x = 0, y = 0, z = 1, tw = W, th = H, vw, vh, sAll, sOpen, sel = null, timer;

  // Vẽ lại vị trí nhìn. Khi đứng yên thì bỏ will-change để chữ nét ở mọi độ phóng
  const view = t => {
    clearTimeout(timer); root.classList.add('mv'); timer = setTimeout(() => root.classList.remove('mv'), 800);
    wd.style.transition = t && !RM ? 'transform .75s cubic-bezier(.25,.9,.2,1)' : 'none'; wd.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    cv.style.setProperty('--gs', 26 * s * (s < .5 ? 2 : 1) + 'px'); cv.style.backgroundPosition = `${x}px ${y}px`; $('output', app).textContent = Math.round(s / sAll * 100) + '%';
    root.classList.toggle('in', !!sel); fr.forEach(f => { $('.near', f).inert = f !== sel; }); $('[data-up]', app).disabled = !sel && !canBack(); $('[data-z="1"]', app).disabled = !!sel;
  };
  const shut = () => { sel = null; F.topic = ''; save(); dice(); glow(null); fr.forEach(f => { f.classList.remove('sel', 'wide', 'mot'); f.style.height = th + 'px'; f.style.width = tw + 'px'; }); };
  const layout = () => {
    const r = cv.getBoundingClientRect(), n = T.length; z = scale(); vw = r.width; vh = r.height - dock.offsetHeight - 22 * z;
    const fit = c => (vw < 700 ? vw / (c * (W + G) + G) : Math.min(vw / (c * (W + G) + G), vh / (Math.ceil(n / c) * (H + G) + G))), C = vw < 700 ? 2 : [2, 3, 4, 6].reduce((a, c) => (fit(c) > fit(a) ? c : a));
    sAll = Math.min(1.500, fit(C)); sOpen = Math.min(1.350, vw / (W + (vw < 700 ? 40 : 90))); const R = Math.ceil(n / C); tw = vw < 700 ? W : clamp(W, (vw / sAll - G) / C - G, W * 1.400); th = vw < 700 ? H : clamp(H, (vh / sAll - G) / R - G, H * 1.400); // thừa chiều nào thì khung giãn thêm chiều đó cho kín màn
    wd.style.width = C * (tw + G) + G + 'px'; wd.style.height = R * (th + G) + G + 'px';
    root.style.setProperty('--k', z / sOpen); root.style.setProperty('--kz', z / sOpen); root.style.setProperty('--ft', Math.max(44, 14.500 * z / sAll) + 'px'); root.style.setProperty('--fs', 12 * z / sAll + 'px'); // --fs: số bài không nhỏ hơn 12px trên màn hình
    fr.forEach((f, i) => { f.style.left = G + (i % C) * (tw + G) + 'px'; f.style.top = G + Math.floor(i / C) * (th + G) + 'px'; });
  };
  const all = t => { shut(); s = sAll; x = (vw - wd.offsetWidth * s) / 2; y = Math.max(vw < 700 ? -G * s + 12 : 0, (vh - wd.offsetHeight * s) / 2); view(t); };
  // Chọn số cột, cỡ chữ (f) và chiều cao dòng (rh) sao cho danh sách n bài lấp đầy khung w x h. Màn rộng thì bớt một cột bên trái (side) cho tên, hình và số bài
  const plan = (n, w, h, them) => { // them: số dòng cho hàng lí thuyết nằm trên danh sách
    const s0 = w < 1060 * z ? 0 : 270 * z, top = s0 ? 0 : 54 * z, pad = 28 * z, gap = 16 * z, H = h - top - pad; let best;
    for (let c = 1; c < 5; c++) {
      const rows = Math.ceil(n / c) + them, room = w - s0 - pad - (c - 1) * gap; if (c > 1 && room / c < (s0 ? 455 : 330)) break;
      const f = clamp(1, Math.min(H / rows / 34, room / c / (s0 ? 500 : 330)), 1.250 * z), rh = clamp(30 * f, H / rows, 54 * f), need = c * 680 * f, over = rows * rh > H + 1, pt = f / z - (over ? .5 : 0) + .5 * Math.min(1, rows * rh / H) + .2 * Math.min(1, need / room);
      if (!best || pt > best.pt) best = { pt, c, f, rh, top, side: s0 && clamp(s0, w - pad - (c - 1) * gap - need, w * .46), used: Math.min(h, rows * rh + top + pad) };
    }
    return best;
  };
  // Mở một chủ đề: chỉ còn khung đó trên màn hình, giãn ra cho kín màn
  const open = (f, t) => {
    root.classList.toggle('still', !t); sel = f; F.topic = f.dataset.t; save(); dice(); glow(null); fill(f); const m = vw < 700 ? 8 : 14 * z, ph = vh - 18 * z, pw = Math.min(vw - 2 * m, 2.400 * ph), g = plan(Math.max(1, L[fr.indexOf(f)].length), pw, ph, lt(f.dataset.t) ? 1 : 0), hh = g.side ? ph : Math.max(200, g.used);
    fr.forEach(q => { q.classList.toggle('sel', q === f); q.style.width = (q === f ? pw / sOpen : tw) + 'px'; q.style.height = (q === f ? hh / sOpen : th) + 'px'; }); f.classList.toggle('wide', !!g.side); f.classList.toggle('mot', g.c === 1);
    for (const [k, v] of [['--k', g.f / sOpen], ['--nc', g.c], ['--q', clamp(.850, g.side / (360 * z), 2)], ['--rh', g.rh / sOpen + 'px'], ['--sw', g.side / sOpen + 'px'], ['--top', g.top / sOpen + 'px']]) f.style.setProperty(k, v);
    s = sOpen; x = Math.round((vw - pw) / 2) - f.offsetLeft * s; y = Math.round(m + (ph - hh) / 2) - f.offsetTop * s; view(t); if (!t) { root.offsetWidth; root.classList.remove('still'); }
  };
  const deep = () => Math.max(sOpen * .6, sAll * 1.150), under = (cx, cy) => { const d = f => Math.hypot(f.offsetLeft + tw / 2 - (cx - x) / s, f.offsetTop + th / 2 - (cy - y) / s); return fr.reduce((a, f) => (d(f) < d(a) ? f : a)); };
  const zoom = (k, cx = vw / 2, cy = vh / 2, t) => { if (sel) { if (k < 1) all(true); return; } const n = Math.max(sAll * .7, s * k); if (n > deep()) return open(under(cx, cy), true); x = cx - (cx - x) * n / s; y = cy - (cy - y) * n / s; s = n; view(t); };

  // Rê chuột trong danh sách: màu của chủ đề quét vào dòng theo đúng hướng chuột đi, dòng vừa rời thì màu chạy tiếp ra. Chữ đứng yên nên luôn nét
  const WIPE = { d: '0 0 100% 0', u: '100% 0 0 0', r: '0 100% 0 0', l: '0 0 0 100%' }, BACK = { d: 'u', u: 'd', r: 'l', l: 'r' };
  let hot = null; const glow = r => {
    if (r === hot) return; const dx = r && hot ? r.offsetLeft - hot.offsetLeft : 1, dy = r && hot ? r.offsetTop - hot.offsetTop : 0, way = dx && !dy ? (dx > 0 ? 'r' : 'l') : dy > 0 ? 'd' : 'u';
    if (hot) { hot.style.setProperty('--cl', WIPE[BACK[way]]); hot.classList.remove('hot'); } hot = r; if (!r) return;
    r.style.setProperty('--dur', '0s'); r.style.setProperty('--cl', WIPE[way]); r.offsetWidth; r.style.removeProperty('--dur'); r.classList.add('hot');
  };
  on(cv, 'pointermove', e => { if (e.pointerType === 'mouse') glow(e.target.closest('.sel .r')); }); on(cv, 'pointerleave', () => glow(null)); on(cv, 'focusin', e => { if (e.target.matches(':focus-visible')) glow(e.target.closest('.sel .r')); });
  const wrong = p => (state(p) === 'bad' ? p.status : ''), item = p => `<div class="r">${tickRow(p)}<a href="#/${p.code}"><span>${esc(p.title)}</span><em class="${wrong(p)}">${wrong(p)}</em>${level(p.difficulty, p.levelOwn)}<small>${p.code}</small></a>${starRow(p)}</div>`;
  // Chỉ dựng dòng bài của chủ đề đang mở. Dựng sẵn cả 383 bài thì mỗi lần về trang chủ bị khựng gần nửa giây
  const lt = t => { const a = hoc.filter(x => x.topic === t); return a.length ? `<div class="lt">${IC.sach}${a.map(x => `<a href="#/ly-thuyet/${x.ma}">${esc(x.ten)}</a>`).join('')}</div>` : ''; };
  let L = [], lit = null; const empty = () => { if (lit) $('.near', lit).innerHTML = ''; lit = hot = null; };
  const fill = f => { if (lit === f) return; empty(); lit = f; $('.near', f).innerHTML = lt(f.dataset.t) + (L[fr.indexOf(f)].map(item).join('') || '<p>Không có bài nào ở trạng thái này.</p>'); };
  const dice = () => { const b = $('[data-rand]', app); b.disabled = !random(); b.title = b.disabled ? 'Không có bài nào ở trạng thái này' : ''; };
  // Số đếm, nút Làm tiếp và chữ WA, TLE… ở từng dòng. Gọi lại mỗi khi trạng thái bài đổi. Dòng bài giữ nguyên chỗ dù không còn khớp bộ lọc, để tích liền nhiều bài không bấm nhầm dòng
  const sync = () => {
    dice(); $('.brand b', app).textContent = problems.filter(isDone).length; const n = next(), go = $('[data-next]', app); go.href = '#/' + n.code; go.title = n.title;
    fr.forEach((f, i) => {
      const a = T[i].list, n = a.filter(p => inState(p, F.status)).length, d = a.filter(isDone).length;
      $('.far b', f).textContent = F.status ? n : d; $('.far span', f).textContent = F.status ? LABEL[F.status] : `trên ${a.length} bài`; $('h2 small', f).textContent = `${d}/${a.length} đã làm`; f.classList.toggle('none', !n);
    });
    if (lit) $$('.r', lit).forEach(r => { const w = wrong(by.get($('.ck', r).dataset.ck)), e = $('em', r); if (e.textContent !== w) e.textContent = e.className = w; });
  };
  const draw = () => { empty(); L = T.map(t => t.list.filter(p => inState(p, F.status))); sync(); };

  // Kéo để di chuyển, chụm hai ngón hoặc lăn chuột để phóng
  const ptr = new Map(); let moved = false, g0;
  const mid = () => { const a = [...ptr.values()], b = a[1] || a[0]; return { x: (a[0].x + b.x) / 2, y: (a[0].y + b.y) / 2, d: Math.hypot(a[0].x - b.x, a[0].y - b.y) || 1 }; }, grab = () => { if (ptr.size) g0 = { ...mid(), vx: x, vy: y, s }; };
  on(cv, 'pointerdown', e => { if (!ptr.size) moved = false; if (sel || e.button) return; const r = cv.getBoundingClientRect(); ptr.set(e.pointerId, { x: e.clientX - r.x, y: e.clientY - r.y }); grab(); });
  on(window, 'pointermove', e => { if (!ptr.has(e.pointerId)) return; const r = cv.getBoundingClientRect(); ptr.set(e.pointerId, { x: e.clientX - r.x, y: e.clientY - r.y }); const m = mid(); if (!moved && Math.hypot(m.x - g0.x, m.y - g0.y) < 6 && ptr.size < 2) return; moved = true; root.classList.add('pan'); const n = ptr.size > 1 ? Math.max(sAll * .7, g0.s * m.d / g0.d) : g0.s; if (n > deep() && ptr.size > 1) { ptr.clear(); root.classList.remove('pan'); open(under(m.x, m.y), true); return; } x = m.x - (g0.x - g0.vx) * n / g0.s; y = m.y - (g0.y - g0.vy) * n / g0.s; s = n; view(); });
  ['pointerup', 'pointercancel'].forEach(k => on(window, k, e => { if (ptr.delete(e.pointerId)) { grab(); if (!ptr.size) root.classList.remove('pan'); } }));
  on(cv, 'wheel', e => { if (sel && !e.ctrlKey) return; e.preventDefault(); // đang mở một chủ đề thì lăn chuột chỉ để cuộn danh sách
    const r = cv.getBoundingClientRect(); zoom(Math.exp(-clamp(-240, e.deltaY, 240) * .0015), e.clientX - r.x, e.clientY - r.y); }, { passive: false });
  on(cv, 'dragstart', e => e.preventDefault());
  on(cv, 'click', e => { if (e.detail && moved) { e.preventDefault(); return; } const f = e.target.closest('.fr'); if (!f) all(true); else if (!e.target.closest('.r') && f !== sel) open(f, true); });
  $('.zoom', app).onclick = e => { const z = e.target.closest('[data-z]')?.dataset.z; if (z === '0') all(true); else if (z) zoom(z > 0 ? 1.350 : 1 / 1.350, undefined, undefined, true); };

  const up = () => { if (sel) all(true); else back(); }; $('[data-up]', app).onclick = up;
  on(window, 'keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]') && sel) all(true); });

  const sl = $('.find select', app); sl.value = F.status; sl.onchange = () => { F.status = sl.value; save(); draw(); if (sel) open(sel, true); else view(); };
  $('[data-rand]', app).onclick = () => { const c = random(); if (c) location.hash = '#/' + c; };
  const again = () => { layout(); if (sel) open(sel); else all(); }; let vw0 = innerWidth; on(window, 'resize', () => { if (innerWidth !== vw0 || !document.activeElement.matches('input')) { vw0 = innerWidth; again(); } });
  draw(); layout(); const f0 = fr.find(f => f.dataset.t === F.topic);
  if (f0) { open(f0); const r = $(`.r a[href="#/${CSS.escape(last || '')}"]`, f0)?.parentNode; if (r) { r.parentNode.scrollTop = r.offsetTop - r.parentNode.clientHeight / 2; } }
  else { all(); if (!seen || moi) fr.forEach((f, i) => anim(f, [{ transform: 'scale(.86) translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: i * 35, easing: SPRING, fill: 'backwards' })); }
  seen = true;
  document.fonts.ready.then(() => { if (root.isConnected && !moved) again(); });
  return { sync, leave() { clearTimeout(timer); off.forEach(f => f()); } };
}

/* ---------- Cửa sổ ---------- */
// Các cửa sổ luôn lát kín bàn: kéo đường giữa hai cửa sổ thì bên này rộng ra, bên kia hẹp lại. Kéo tiêu đề thì nhấc cửa sổ sang chỗ khác, các ô còn lại tự dồn vào.
// Cách chia là một cây: lá là tên cửa sổ, nút { d, r, q, a, b } chia ngang ('h') hoặc dọc ('v'), a chiếm phần r. q là tỉ lệ ngang riêng cho lúc mở trợ giảng
const BASE = () => ({ d: 'h', r: .38, q: .29, a: 'de', b: { d: 'h', r: .62, a: { d: 'v', r: .55, a: 'ed', b: 'kq' }, b: 'ai' } });
const MIN = { h: 270, v: 140 }, NAME = { de: 'Đề bài', ed: 'Code', kq: 'Kết quả', ai: 'Trợ giảng AI' };
const leaves = n => (typeof n === 'string' ? [n] : [...leaves(n.a), ...leaves(n.b)]), okTree = n => typeof n === 'string' || (!!n && /^[hv]$/.test(n.d) && n.r > 0 && n.r < 1 && (n.q === undefined || (n.q > 0 && n.q < 1)) && okTree(n.a) && okTree(n.b));
const without = (n, k) => (typeof n === 'string' ? n : n.a === k ? n.b : n.b === k ? n.a : { ...n, a: without(n.a, k), b: without(n.b, k) }), shape = v => (typeof v === 'string' ? v : `(${shape(v.a)}${v.d}${shape(v.b)})`);
export function mountWindows(dk) {
  const win = Object.fromEntries($$('.win', dk).map(w => [w.dataset.w, w])), on = { de: true, ed: true, kq: false, ai: false }; let T = BASE(), V, R = {}, z = scale(), timer, ready = false, busy = false;
  try { const t = JSON.parse(localStorage.win || '{}').t; if (t && okTree(t) && leaves(t).sort().join() === 'ai,de,ed,kq') T = t; } catch { /* dữ liệu hỏng thì xếp mặc định */ }
  const save = () => { localStorage.win = JSON.stringify({ t: T }); }, phone = () => innerWidth <= 900, narrow = () => dk.clientWidth < 1080 * z, three = () => on.ai && !narrow();
  const get = n => (n.d === 'h' && three() ? n.q ?? n.r : n.r), set = (n, v) => { n[n.d === 'h' && three() ? 'q' : 'r'] = v; };
  // Màn hẹp thì trợ giảng không chiếm một cột riêng: cột đề cao thì nằm dưới đề, thấp thì đè lên đề
  const seen = k => on[k] && !(k === 'ai' && narrow());
  // Bỏ các cửa sổ đang đóng khỏi cây, rồi tính chỗ của từng cửa sổ bằng pixel
  const view = (n, no) => { if (typeof n === 'string') return seen(n) && n !== no ? n : null; const a = view(n.a, no), b = view(n.b, no); return a && b ? { n, d: n.d, a, b } : a || b; };
  const least = (v, d) => (typeof v === 'string' ? MIN[d] * z : v.d === d ? least(v.a, d) + least(v.b, d) : Math.max(least(v.a, d), least(v.b, d)));
  const lay = (v, x, y, w, h, out) => {
    if (typeof v === 'string') { out[v] = [x, y, w, h]; return out; } const H = v.d === 'h', L = H ? w : h, m = least(v.a, v.d), n = least(v.b, v.d), s = m + n > L ? L * m / (m + n) : clamp(m, get(v.n) * L, L - n); Object.assign(v, { x, y, w, h, L, s });
    lay(v.a, x, y, H ? s : w, H ? h : s, out); return lay(v.b, H ? x + s : x, H ? y : y + s, H ? w - s : w, H ? h : h - s, out);
  };
  const calc = v => lay(v, 0, 0, dk.clientWidth, dk.clientHeight, {}), splits = v => (typeof v === 'string' ? [] : [v, ...splits(v.a), ...splits(v.b)]);
  const put = (el, [x, y, w, h]) => Object.assign(el.style, { left: `${x + 4}px`, top: `${y + 4}px`, width: `${w - 8}px`, height: `${h - 8}px` });

  // Tay nắm: mỗi đường chia một cái, thêm một chấm ở chỗ hai đường gặp nhau để kéo cả ngang lẫn dọc
  const pool = { dv: [], jn: [] }, grip = (c, i) => pool[c][i] || (pool[c][i] = dk.appendChild(Object.assign(document.createElement('i'), { className: c }))), hole = dk.appendChild(Object.assign(document.createElement('div'), { className: 'hole', hidden: true }));
  const grips = () => {
    const D = splits(V), J = []; D.forEach((v, i) => {
      const g = grip('dv', i), H = v.d === 'h'; g.v = v; g.dataset.d = v.d; g.tabIndex = 0; const t = `Kéo để đổi cỡ ${leaves(v.a).map(k => NAME[k]).join(', ')} và ${leaves(v.b).map(k => NAME[k]).join(', ')}`;
      for (const [a, b] of [['role', 'separator'], ['aria-orientation', H ? 'vertical' : 'horizontal'], ['aria-valuenow', Math.round(v.s / v.L * 100)], ['aria-label', t]]) g.setAttribute(a, b); g.title = 'Kéo để đổi cỡ, bấm đúp để chia đôi';
      Object.assign(g.style, H ? { left: `${v.x + v.s - 7}px`, top: `${v.y + 4}px`, width: '14px', height: `${v.h - 8}px` } : { left: `${v.x + 4}px`, top: `${v.y + v.s - 7}px`, width: `${v.w - 8}px`, height: '14px' });
      if (H) for (const u of D) if (u.d === 'v') { const X = v.x + v.s, Y = u.y + u.s; if ((Math.abs(X - u.x) < 1 || Math.abs(X - u.x - u.w) < 1) && Y > v.y && Y < v.y + v.h) J.push([v, u, X, Y]); }
    });
    J.forEach(([v, u, X, Y], i) => { const g = grip('jn', i); g.v = v; g.u = u; g.title = 'Kéo để đổi cỡ cả ngang lẫn dọc'; g.style.left = `${X - 11}px`; g.style.top = `${Y - 11}px`; });
    pool.dv.forEach((g, i) => { g.hidden = i >= D.length; }); pool.jn.forEach((g, i) => { g.hidden = i >= J.length; });
  };
  const place = () => {
    z = scale();
    for (const k in win) win[k].classList.toggle('on', on[k]); if (phone() || !dk.clientWidth) return; V = view(T); R = calc(V); if (on.ai && narrow()) { const [x, y, w, h] = R.de, t = h < 600 * z ? 0 : h * .42; if (t) R.de = [x, y, w, t]; R.ai = [x, y + t, w, h - t]; }
    for (const k in R) { put(win[k], R[k]); win[k].style.zIndex = k === 'ai' && narrow() ? 2 : 1; } grips();
  };
  const ease = f => { if (ready && !RM) { dk.classList.add('ez'); clearTimeout(timer); timer = setTimeout(() => dk.classList.remove('ez'), 400); dk.offsetWidth; } f(); };
  const setMax = (w, v) => { w.classList.toggle('max', v); const b = $('[data-max]', w); b.title = v ? 'Thu về chỗ cũ' : 'Phóng to'; b.setAttribute('aria-label', b.title); }, noMax = () => $$('.max', dk).forEach(w => setMax(w, false));
  const show = (k, v = true) => { if (on[k] === v) return; noMax(); on[k] = v; ease(place); if (v && ready) anim(win[k], [{ transform: 'scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: SPRING }); };
  const toMax = w => ease(() => { const v = !w.classList.contains('max'); noMax(); setMax(w, v); });

  // Dời một đường chia đi n pixel. Chỉ cửa sổ sát đường kéo co giãn, cửa sổ xa hơn giữ nguyên cỡ
  const give = (v, d, first, A) => (typeof v === 'string' ? A[v][d === 'h' ? 2 : 3] - MIN[d] * z : v.d === d ? give(first ? v.a : v.b, d, first, A) : Math.min(give(v.a, d, first, A), give(v.b, d, first, A)));
  const fit = (v, d, first, L) => { if (typeof v === 'string') return; if (v.d !== d) { fit(v.a, d, first, L); fit(v.b, d, first, L); return; } const s = first ? v.s + L - v.L : v.s; set(v.n, s / L); fit(first ? v.a : v.b, d, first, first ? s : L - s); };
  const shift = (v, n, A) => { const s = v.s + clamp(-Math.max(0, give(v.a, v.d, false, A)), n, Math.max(0, give(v.b, v.d, true, A))); set(v.n, s / v.L); fit(v.a, v.d, false, s); fit(v.b, v.d, true, v.L - s); };
  const track = (el, e, mv, end) => { el.setPointerCapture(e.pointerId); const up = q => { el.removeEventListener('pointermove', mv); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => el.removeEventListener(t, up)); end(q); }; el.addEventListener('pointermove', mv); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => el.addEventListener(t, up)); };
  const resize = (g, e) => {
    const { v, u } = g, A = R, x0 = e.clientX, y0 = e.clientY; g.classList.add('act'); dk.classList.remove('ez'); busy = true;
    track(g, e, q => { shift(v, v.d === 'h' ? q.clientX - x0 : q.clientY - y0, A); if (u) shift(u, q.clientY - y0, A); place(); }, () => { g.classList.remove('act'); busy = false; save(); });
  };

  // Nhấc cửa sổ k lên: các ô khác dồn lại, chỗ trống đứt nét là nơi nó sẽ nằm khi thả
  const biggest = (n, k) => { if (typeof n === 'string') return n; const l = leaves(n).filter(seen); return l.length === 1 && l[0] === k ? n : biggest(leaves(n.a).includes(k) ? n.a : n.b, k); };
  const graft = (n, at, make) => (n === at ? make(n) : typeof n === 'string' ? n : { ...n, a: graft(n.a, at, make), b: graft(n.b, at, make) });
  const move = (w, e) => {
    const k = w.dataset.w, x0 = e.clientX, y0 = e.clientY, T0 = T, B = dk.getBoundingClientRect(), head = $('header', w), A = R; let go = false, rest, Q, key = '', quit = false; if (k === 'ai' && narrow()) return;
    const begin = () => { go = busy = true; rest = without(T0, k); const v = view(rest); Q = calc(v); const b = w.getBoundingClientRect(); w.style.transformOrigin = `${x0 - b.left}px ${y0 - b.top}px`; w.classList.add('mv'); dk.classList.add('lift'); hole.hidden = false; put(hole, A[k]); };
    // Con trỏ sát mép bàn: chiếm trọn cạnh đó. Còn lại tính theo tâm cửa sổ đang nhấc, tâm chưa rời chỗ cũ thì chưa đổi gì
    const target = q => {
      let X = q.clientX - B.left, Y = q.clientY - B.top; const near = o => Object.entries(o).sort((a, b) => a[1] - b[1])[0]; if (X < -30 || Y < -30 || X > B.width + 30 || Y > B.height + 30) return null;
      const [side, far] = near({ l: X, r: B.width - X, t: Y + 50, b: B.height - Y }); if (far < 56 && Math.hypot(q.clientX - x0, q.clientY - y0) > 40) return { at: rest, side, box: [0, 0, B.width, B.height] };
      const O = A[k]; X = clamp(1, X + .6 * (O[0] + O[2] / 2 - x0 + B.left), B.width - 1); Y = clamp(1, Y + .6 * (O[1] + O[3] / 2 - y0 + B.top), B.height - 1); if (Math.abs(X - O[0] - O[2] / 2) < O[2] * .36 && Math.abs(Y - O[1] - O[3] / 2) < O[3] * .36) return null;
      const at = Object.keys(Q).find(j => { const [a, b, c, d] = Q[j]; return X >= a && X < a + c && Y >= b && Y < b + d; }) || Object.keys(Q)[0], [a, b, c, d] = Q[at]; return { at: biggest(rest, at), side: near({ l: (X - a) / c, r: 1 - (X - a) / c, t: (Y - b) / d, b: 1 - (Y - b) / d })[0], box: Q[at] };
    };
    const mv = q => {
      if (quit) return; if (!go) { if (Math.hypot(q.clientX - x0, q.clientY - y0) < 6) return; begin(); } w.style.translate = `${q.clientX - x0}px ${q.clientY - y0}px`;
      const t = target(q); let N = T0; if (t) { const H = 'lr'.includes(t.side), f = clamp(.3, A[k][H ? 2 : 3] / t.box[H ? 2 : 3], .5), first = 'lt'.includes(t.side); N = graft(rest, t.at, n => ({ d: H ? 'h' : 'v', r: first ? f : 1 - f, a: first ? k : n, b: first ? n : k })); if (shape(view(N)) === shape(view(T0))) N = T0; }
      const s = shape(view(N)); if (s === key) return; key = s; T = N; ease(() => { const P = calc(view(N)); for (const j in P) put(j === k ? hole : win[j], P[j]); });
    };
    const esc = q => { if (q.key === 'Escape' && go) { q.preventDefault(); q.stopPropagation(); quit = true; end(true); } };
    const end = undo => {
      removeEventListener('keydown', esc, true); if (!go) return; go = busy = false; if (undo === true) T = T0; const b = w.getBoundingClientRect(); w.classList.remove('mv'); dk.classList.remove('lift'); hole.hidden = true; w.style.translate = w.style.transformOrigin = ''; w.style.transition = 'none'; ease(place); const c = w.getBoundingClientRect(); w.offsetWidth; w.style.transition = '';
      anim(w, [{ transformOrigin: '0 0', transform: `translate(${b.left - c.left}px,${b.top - c.top}px) scale(${b.width / c.width})`, zIndex: 50 }, { transformOrigin: '0 0', transform: 'none', zIndex: 50 }], { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' }); save();
    };
    addEventListener('keydown', esc, true); track(head, e, mv, q => end(q.type === 'pointercancel'));
  };
  dk.addEventListener('pointerdown', e => {
    if (e.button || phone() || busy) return; const g = e.target.closest('.dv,.jn'); if (g) { e.preventDefault(); resize(g, e); return; }
    const h = e.target.closest('.win > header'), w = h?.parentNode; if (!h || w.classList.contains('max') || e.target.closest('button,select,input,a,label')) return; e.preventDefault(); move(w, e);
  });
  dk.addEventListener('keydown', e => { const v = e.target.closest?.('.dv')?.v, n = v && (v.d === 'h' ? { ArrowLeft: -24, ArrowRight: 24 } : { ArrowUp: -24, ArrowDown: 24 })[e.key]; if (n) { e.preventDefault(); shift(v, n, R); place(); save(); } });
  dk.addEventListener('dblclick', e => { const v = e.target.closest('.dv')?.v; if (v) { ease(() => { shift(v, v.L / 2 - v.s, R); place(); }); save(); return; } if (e.target.closest('.win > header') && !e.target.closest('button,select,input,a') && !phone()) toMax(e.target.closest('.win')); });
  dk.addEventListener('click', e => { const b = e.target.closest('[data-max]'); if (b) toMax(b.closest('.win')); }); const ro = new ResizeObserver(() => { if (ready && !busy) place(); }); ro.observe(dk);
  return {
    show, isOn: k => on[k], el: win,
    // Gọi khi nội dung các cửa sổ đã có: gắn nút phóng to
    start() { for (const k in win) { const h = $('header', win[k]), b = document.createElement('button'); Object.assign(b, { type: 'button', className: 'btn ic', title: 'Phóng to', innerHTML: IC.max }); b.dataset.max = ''; b.setAttribute('aria-label', 'Phóng to'); h.insertBefore(b, $('[data-close]', h)); } place(); ready = true; },
    reset() { T = BASE(); save(); noMax(); ease(place); }, leave() { clearTimeout(timer); ro.disconnect(); },
  };
}

/* ---------- Nút Nộp bài ---------- */
export const submitHTML = `<button class="sub" id="sub" type="button" data-s="idle" title="Ctrl + Shift + Enter"><svg class="ants" aria-hidden="true"><rect width="100%" height="100%" rx="3" pathLength="100"/></svg><i></i><i></i><i></i><i></i><span class="lb">Nộp bài</span></button>`;
export function submitButton(el) {
  const lb = $('.lb', el); let timer;
  const say = t => { if (lb.textContent === t) return; lb.textContent = t; anim(lb, [{ transform: 'translateY(70%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }); }, idle = () => { el.dataset.s = 'idle'; say('Nộp bài'); };
  if (!RM) { el.onpointermove = e => { if (e.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(); el.style.translate = `${((e.clientX - r.left) / r.width - .5) * 12}px ${((e.clientY - r.top) / r.height - .5) * 10}px`; }; el.onpointerleave = () => { el.style.translate = ''; }; }
  return {
    start() { clearTimeout(timer); el.dataset.s = 'run'; el.setAttribute('aria-busy', 'true'); say('Đang chấm'); }, count: (i, n) => { lb.textContent = `Đang chấm ${i}/${n}`; },
    done(ok, t) { el.dataset.s = ok ? 'AC' : 'WA'; el.removeAttribute('aria-busy'); say(t); if (ok) anim(el, [{ scale: 1 }, { scale: 1.060 }, { scale: 1 }], { duration: 520, easing: SPRING }); else anim(el, [0, -7, 6, -4, 3, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: 'ease-out' }); timer = setTimeout(idle, 3200); },
    idle() { clearTimeout(timer); el.removeAttribute('aria-busy'); idle(); }, leave: () => clearTimeout(timer),
  };
}
