// Chạy trước khi trang hiện ra: đặt màu giao diện, xin font, và báo khi web không tải được thay vì để màn trắng
try { document.documentElement.dataset.theme = localStorage.color || 'light'; } catch { document.documentElement.dataset.theme = 'light'; }
document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap' }));
addEventListener('error', e => {
  const app = document.querySelector('#app'); if (!app || app.childElementCount || (e.target !== window && e.target.tagName !== 'SCRIPT')) return; let luu = true; try { localStorage.length; } catch { luu = false; }
  app.innerHTML = `<div class="empty">${luu ? 'Web chưa tải được. Kiểm tra mạng rồi bấm Ctrl + F5.<br>Vẫn vậy thì mở bằng Chrome hoặc Edge bản mới.' : 'Trình duyệt đang chặn web lưu dữ liệu. Mở cài đặt, cho phép cookie với trang này rồi tải lại.'}</div>`;
}, true);
