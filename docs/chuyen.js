// Chuyển trang: dòng bài vừa bấm nở thành cửa sổ đề, tên bài bay tới chỗ mới; về trang chủ thì ngược lại. Sang bài khác thì khung đứng yên, chữ bên trong trượt.
// Dùng View Transitions của trình duyệt, chuyển động nằm ở chuyen.css. Trình duyệt chưa có thì đổi trang ngay
const $ = (s, r = document) => r.querySelector(s), root = document.documentElement, RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
let now;

// from, to: bài đang mở và bài sắp mở, null là trang chủ, undefined là vừa vào web
export async function swap(paint, from, to) {
  if (RM || from === undefined || (!from && !to) || document.hidden || !document.startViewTransition) return paint(); // !from && !to: từ trang chủ về trang chủ, không có bài nào để nối
  const go = !from ? 'in' : !to ? 'out' : to.at < from.at ? 'prev' : 'next', clear = a => a.forEach(e => { e.style.viewTransitionName = ''; }), old = tag(go, from, to, true); let fresh = []; root.dataset.go = go;
  const t = now = document.startViewTransition(() => { clear(old); paint(); fresh = tag(go, from, to, false); });
  t.ready.catch(() => {}); t.finished.catch(() => {}).then(() => { clear(fresh); if (now === t) { now = null; delete root.dataset.go; } });
  await t.updateCallbackDone;
}

// Đặt tên cho những thứ là cùng một vật ở hai trang, trình duyệt tự nối chúng với nhau
function tag(go, from, to, before) {
  const out = [], name = (e, n) => { if (e) { e.style.viewTransitionName = n; out.push(e); } }, p = go === 'in' ? to : from;
  if (go === 'next' || go === 'prev') { name($('.bd'), 'bd'); name($('.ed'), 'edt'); return out; }
  if (before === (go === 'in')) { const r = $(`.sel .r a[href="#/${CSS.escape(p.code)}"]`)?.parentNode, f = $(`.fr[data-t="${CSS.escape(p.topic)}"]`); if (r) { name(r, 'khung'); name($('a > span', r), 'ten'); } else if (!$('.map.in') || f?.matches('.sel')) name(f, 'khung'); }
  else { const h = $('.bd h1'); name($('.win[data-w=de]'), 'khung'); if (h && h.getBoundingClientRect().top > $('.bd').getBoundingClientRect().top) name(h, 'ten'); }
  return out;
}
