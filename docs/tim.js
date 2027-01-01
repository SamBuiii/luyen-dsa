// Bảng tìm bài: gõ tên, mã hoặc chủ đề, lọc theo chủ đề và trạng thái. Bản đồ và trang làm bài dùng chung
import { esc } from './md.js';
import { tickFind, starFind, inState, STATES, level, LV, IC } from './ban.js';
export function mountFind({ list, topicName, plain }) {
  const d = document.createElement('dialog'), $ = s => d.querySelector(s), S = { q: '', t: '', st: '', lv: '' }; let at = 0, rows = [];
  d.className = 'fd'; d.setAttribute('aria-label', 'Tìm bài');
  d.innerHTML = `<div class="fq">${IC.find}<input type="search" placeholder="Tên bài, mã bài hoặc chủ đề" aria-label="Tìm bài" role="combobox" aria-expanded="true" aria-controls="fl" autocomplete="off" spellcheck="false"><select class="ft" aria-label="Chủ đề"></select><select class="fs" aria-label="Trạng thái">${STATES}</select><select class="fk" aria-label="Độ khó"><option value="">Mọi độ khó</option>${[1, 2, 3, 4, 5].map(i => `<option value="${i}">${LV[i]}</option>`).join('')}</select><button class="btn ic" type="button" data-x title="Đóng" aria-label="Đóng">${IC.x}</button></div><div class="fc" role="group" aria-label="Chủ đề"></div><div class="fl" id="fl" role="listbox" aria-label="Kết quả tìm"></div>`;
  document.body.append(d); const inp = $('input'), box = $('.fl');

  const key = new Map(), topicKey = t => { const s = plain(topicName(t)); return `${s} ${s.split(/[^a-z]+/).map(w => w[0] || '').join('')}`; }; // "qhd" cũng ra Quy hoạch động
  const K = p => { if (!key.has(p.code)) key.set(p.code, { c: p.code.toLowerCase(), t: plain(p.title.normalize('NFC')), k: topicKey(p.topic) }); return key.get(p.code); };
  const rank = (p, q, w) => { const { c, t, k } = K(p); return !q ? 1 : c.includes(q) ? 5 : t.startsWith(q) ? 4 : t.includes(q) ? 3 : w.every(x => t.includes(x)) ? 2 : w.every(x => `${c} ${t} ${k}`.includes(x)) ? 1 : 0; };
  const okSt = p => inState(p, S.st), okLv = p => S.lv === '' || (p.difficulty || 0) === +S.lv;
  // Tô chỗ khớp trong tên. Tên đã gộp dấu nên vị trí ở bản bỏ dấu trùng vị trí ở bản gốc
  const hit = (p, w) => { const a = [...p.title.normalize('NFC')], t = K(p).t, on = new Set(); for (const x of w) for (let i = t.indexOf(x); i >= 0; i = t.indexOf(x, i + 1)) for (let j = 0; j < x.length; j++) on.add(i + j); return a.map((c, i) => (on.has(i) ? `<mark>${esc(c)}</mark>` : esc(c))).join('').replace(/<\/mark><mark>/g, ''); };

  const pick = (i, block = 'nearest') => { at = Math.max(0, Math.min(rows.length - 1, i)); const a = box.querySelectorAll('a'); a.forEach((x, k) => x.setAttribute('aria-selected', k === at)); if (a[at]) { inp.setAttribute('aria-activedescendant', a[at].id); a[at].scrollIntoView({ block }); } else inp.removeAttribute('aria-activedescendant'); };
  const draw = keep => {
    const q = plain(S.q.trim()), w = q.split(/\s+/).filter(Boolean), all = list(), m = all.map(p => [p, okSt(p) && okLv(p) ? rank(p, q, w) : 0]).filter(x => x[1]), n = {}; m.forEach(([p]) => { n[p.topic] = (n[p.topic] || 0) + 1; });
    const T = [['', 'Mọi chủ đề', m.length], ...[...new Set(all.map(p => p.topic))].map(t => [t, topicName(t), n[t] || 0])];
    $('.fc').innerHTML = T.map(([t, s, c]) => `<button type="button" data-t="${esc(t)}" aria-pressed="${S.t === t}" ${c || S.t === t ? '' : 'class="no"'}><span>${esc(s)}</span><small>${c}</small></button>`).join(''); $('.ft').innerHTML = T.map(([t, s, c]) => `<option value="${esc(t)}">${esc(s)} (${c})</option>`).join(''); $('.ft').value = S.t; $('.fs').value = S.st; $('.fk').value = S.lv;
    rows = m.filter(([p]) => !S.t || p.topic === S.t).sort((a, b) => b[1] - a[1]).map(x => x[0]); const here = location.hash.slice(2);
    box.innerHTML = rows.map((p, i) => `<a role="option" tabindex="-1" id="fr${i}" href="#/${p.code}"${p.code === here ? ' class="cur"' : ''}>${tickFind(p)}<b>${hit(p, w)}</b><small>${esc(topicName(p.topic))}</small>${level(p.difficulty, p.levelOwn)}<small>${p.code}</small>${starFind(p)}</a>`).join('') || `<p>Không có bài nào khớp${S.t || S.st || S.lv ? ' với bộ lọc này. <button type="button" data-all>Tìm trong mọi bài</button>' : '. Thử gõ ít chữ hơn, không cần gõ dấu.'}</p>`;
    const i = keep ? rows.findIndex(p => p.code === here) : -1; box.scrollTop = 0; pick(Math.max(0, i), i > 0 ? 'center' : 'nearest');
  };
  const set = x => { Object.assign(S, x); draw(); }; // moi(): đổi phần luyện thì bỏ chủ đề đang lọc
  inp.oninput = () => set({ q: inp.value }); $('.ft').onchange = e => set({ t: e.target.value }); $('.fs').onchange = e => set({ st: e.target.value }); $('.fk').onchange = e => set({ lv: e.target.value });
  inp.onkeydown = e => { const go = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8 }[e.key]; if (go) { e.preventDefault(); pick(at + go); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); d.close(); } else if (e.key === 'Enter') { e.preventDefault(); box.querySelectorAll('a')[at]?.click(); } };
  d.onclick = e => { if (e.target.closest('.ck:not([data-s=AC]),.sk')) return; const b = e.target.closest('[data-t]'); // bấm ô đánh dấu, ngôi sao thì ở nguyên trong bảng tìm
    if (e.target === d || e.target.closest('[data-x],.fl a')) d.close(); else if (b) { set({ t: b.dataset.t }); if (matchMedia('(hover:hover)').matches) inp.focus(); } else if (e.target.closest('[data-all]')) set({ t: '', st: '', lv: '' }); };
  return { moi: () => set({ q: '', t: '' }), open(x) { if (d.open) return; Object.assign(S, x); d.showModal(); inp.value = S.q; draw(true); inp.focus(); inp.select(); }, close: () => d.close(), get isOpen() { return d.open; } };
}
