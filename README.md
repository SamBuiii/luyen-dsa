# Luyện DSA

**Mở web: https://sambuiii.github.io/luyen-dsa/**

383 bài Cấu trúc dữ liệu và giải thuật, 293 bài Python theo 12 chủ đề kèm 25 bài lí thuyết, làm và chấm ngay trong trình duyệt. Không cần đăng nhập, không cần cài gì, không có máy chủ: code của bạn được biên dịch và chạy trên chính máy bạn.

## Cách dùng

- Nút **DSA / Python** ở thanh dưới trang chủ đổi phần luyện. Mỗi phần đếm bài đã làm riêng.
- Mở web, chọn dạng bài, viết code rồi bấm **Nộp bài**. Có C++17, C++20, C và Python 3.
- Lần đầu chấm C++ web tải khoảng 38 MB, C++20 khoảng 42 MB, Python khoảng 6 MB. Những lần sau dùng lại, không tải nữa.
- Nên dùng Chrome hoặc Edge bản mới trên máy tính. Trình duyệt cũ có thể báo tràn stack với bài đệ quy rất sâu.
- Phần Python chỉ nộp Python 3. Mỗi bài có **Gợi ý** ở cuối đề và tab **Lời giải** trong khung kết quả. Nút **Lí thuyết** mở bài học, code trong đó sửa và chạy được ngay.
- Phím `/` hoặc Ctrl + K mở bảng tìm bài. Ctrl + Enter chạy thử, Ctrl + Shift + Enter nộp bài.
- Vòng tròn đầu dòng: đánh dấu đã làm. Bài AC tự được tính. Ngôi sao: để dành bài muốn làm lại, lọc bằng **Đã gắn sao**.

## Lịch sử là của riêng từng máy

Lịch sử nộp, dấu đã làm, sao, test tự thêm, code viết dở và khóa AI chỉ nằm trong trình duyệt của bạn, không gửi đi đâu. Xóa dữ liệu duyệt web là mất, Safari còn có thể tự xóa sau 7 ngày không mở web. Bấm nút mũi tên xuống ở góc phải trang chủ để tải bản sao lưu hoặc nhập sang máy khác.

## Điều cần biết khi chấm

- Test là tự sinh, không phải test thật của trường. Bài ghi "test nhỏ" chưa thử số lớn, AC ở đây chưa chắc đã đúng hẳn.
- Trình duyệt chạy chậm hơn máy chấm thật nên giới hạn giờ được nới 1,5 lần với C và C++, 2 lần với Python. Chạy quá giờ của đề mà vẫn qua thì web có nhắc.
- Bài Python so output từng dòng, kể cả dấu cách đầu dòng; dấu cách thừa cuối dòng thì bỏ qua.
- Ba test liền chạy mãi không xong thì web dừng chấm sớm, các test sau không tính.
- `try/catch` không bắt được exception, `long` và `size_t` rộng 32 bit (dùng `long long` cho số lớn), không có `ext/pb_ds`.

## Trợ giảng AI

Tùy chọn. Mỗi người dùng khóa Gemini API riêng: mở https://aistudio.google.com/apikey, tạo khóa rồi dán vào khung **Trợ giảng AI**. Khóa chỉ lưu trong trình duyệt và chỉ gửi tới Google. Ở bậc miễn phí, Google được dùng đề và code bạn gửi để cải thiện sản phẩm. Chưa có khóa thì bấm **Copy câu hỏi** rồi dán vào ChatGPT, Gemini hoặc Claude.

## Sửa web

Web nằm trọn trong `docs/`, GitHub Pages phát thẳng thư mục này. Xem thử trên máy: `node server.mjs --open` (cần Node.js).

| Đường dẫn | Nội dung |
|---|---|
| `docs/data/` | Đề, ảnh và bộ test |
| `docs/data/python/` | Đề, test, lời giải và lí thuyết Python, do `scripts/python/` tạo |
| `docs/cham/` | Trình chấm: tải gói, biên dịch C/C++, chạy, Python |
| `docs/cham/goi/` | Trình biên dịch đã đóng gói, do `scripts/dong-goi.mjs` tạo |
| `docs/kho.js`, `docs/sao-luu.js` | Dữ liệu trong trình duyệt, sao lưu |
| `docs/hoc.js` | Trang lí thuyết |
| `docs/index.html`, `docs/dau.js` | Khung trang, danh sách nơi web được phép gọi tới (Content-Security-Policy), báo lỗi khi không tải được |
| `docs/ai.js`, `docs/chat.js` | Trợ giảng AI |
| `docs/app.js`, `docs/ban.js`, `docs/tim.js` | Trang bài, trang chủ, bảng tìm |
| `scripts/sua-de.mjs`, `scripts/do-kho.mjs` | Chỗ sửa chữ trong đề, độ khó |
| `scripts/python/ly-thuyet/*.md` | Chỗ sửa bài lí thuyết, sửa xong chạy `python scripts/python/bai-hoc.py` |

- Đóng gói lại trình biên dịch: `npm install` rồi `npm run goi`
- Kiểm tra trình chấm bằng Edge chạy ẩn: `npm test`, thêm địa chỉ web phía sau để thử bản trên mạng. Riêng phần Python: `npm run test:py`

## Nguồn

Đề bài thuộc về tác giả gốc trên hệ thống luyện tập CodePTIT, ở đây chỉ để tự học. Đề và lời giải Python viết lại theo bài tập khóa Python của 28TECH, test và bài lí thuyết tự soạn. Tác giả muốn gỡ thì mở issue. Giấy phép của trình biên dịch và Python: `docs/cham/goi/giay-phep.txt`. CodeMirror: `docs/vendor/LICENSE-codemirror.txt`. Font Onest: `docs/vendor/fonts/LICENSE-Onest.txt`.
