// Hộp "Dữ liệu của bạn": tải bản sao lưu, nhập bản sao lưu
import { xuat, nhap } from './kho.js';
export function mountLuu({ xong, dem }) {
  const d = document.createElement('dialog'), $ = s => d.querySelector(s); d.className = 'lu'; d.setAttribute('aria-labelledby', 'luh');
  d.innerHTML = `<h2 id="luh">Dữ liệu của bạn</h2><p class="so"></p><p>Lịch sử nộp, dấu đã làm, sao, test tự thêm và code viết dở chỉ nằm trong trình duyệt này, không ai khác thấy. Xóa dữ liệu duyệt web là mất, nên thỉnh thoảng hãy tải bản sao lưu.</p>
    <div class="row"><button class="btn main" type="button" data-tai>Tải bản sao lưu</button><button class="btn" type="button" data-nhap>Nhập bản sao lưu</button><button class="btn" type="button" data-dong>Đóng</button><input type="file" accept=".json,application/json" hidden></div><p class="kq" role="status"></p><p class="note">Đổi máy: tải file ở máy cũ, mở web ở máy mới rồi nhập file đó. Nhập là gộp thêm, không xóa gì. File không chứa khóa AI.</p>`;
  document.body.append(d); const say = (t, loi) => { $('.kq').textContent = t; $('.kq').className = 'kq' + (loi ? ' WA' : ''); }, ve = () => { const n = dem(); $('.so').textContent = `${n.nop} lần nộp, ${n.xong} bài đã làm, ${n.sao} bài gắn sao.`; };
  d.onclick = async e => {
    if (e.target === d || e.target.closest('[data-dong]')) d.close(); else if (e.target.closest('[data-nhap]')) $('input').click();
    else if (e.target.closest('[data-tai]')) {
      try { const o = await xuat(), a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })), t = new Date(), h = n => String(n).padStart(2, '0'); a.href = u; a.download = `luyen-dsa-${t.getFullYear()}-${h(t.getMonth() + 1)}-${h(t.getDate())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); say('Đã tải bản sao lưu.'); }
      catch (x) { say(`Chưa tải được: ${x.message}.`, true); }
    }
  };
  $('input').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try { let o; try { o = JSON.parse(await f.text()); } catch { throw new Error('file này không phải bản sao lưu của web'); } const n = await nhap(o); say(`Đã nhập ${n.nop} lần nộp, ${n.dau} bài có dấu, ${n.test} test, ${n.nhap} bài viết dở.`); ve(); xong(); }
    catch (x) { say(`Chưa nhập được: ${x.message}.`, true); }
  };
  return { open() { ve(); say(''); d.showModal(); }, get isOpen() { return d.open; } };
}
