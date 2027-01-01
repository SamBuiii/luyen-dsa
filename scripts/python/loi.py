# Câu chữ: bỏ những câu nhắc tới video, bài gốc trên web khác, đổi "bài 7" thành mã bài của web này
import re
NOTE = { # viết lại những câu bỏ đi thì mất ý
 (3,19):'Mỗi thanh phủ 2 ô nên đáp án là `n * m // 2`, không cần xét hàng chẵn hay lẻ.',
 (3,26):'Nên tự viết thêm cách không dùng `max`, `min`. Cách đó là nền cho bài tìm lớn nhất trong mảng sau này.',
 (3,30):'Nhớ luôn công thức n × (n − 1) / 2 vì số cặp trong n phần tử gặp rất nhiều.',
 (3,31):'Cả 6 số nằm trên một dòng. Hãy nhìn ví dụ trước khi viết phần nhập.',
 (3,35):'Quên `.split()` khi nhập thì báo lỗi `ValueError`.',
 (4,8):'Quên `+ 1` trong `range` thì mất số cuối.',
 (4,23):'Cách làm chung: đếm số dòng, tìm số đầu dòng, tìm quy luật tăng trong dòng, rồi mới viết code.',
 (5,2):'Viết `for i in range(2, isqrt(n) + 1)` thì cận chỉ được tính một lần nên bị quá thời gian. Vòng `while` tính lại cận mỗi khi N giảm nên chạy nhanh hơn nhiều.',
 (5,6):'Vòng lặp phải bắt đầu từ 1, bắt đầu từ 2 là thiếu ước 1 và N. Số chính phương phải tránh cộng căn hai lần.',
 (5,8):'Nếu a không phải số chính phương thì phải tăng căn dưới lên 1. Quên bước này thì đoạn 10 đến 100 in thừa số 9.',
 (5,12):'Kiểm tra thuận nghịch trước vì nhanh hơn kiểm tra nguyên tố.',
 (5,15):'Với N lớn cách này chạy rất lâu. Học xong sàng số nguyên tố thì quay lại làm lại bài này.',
 (5,24):'Công thức làm tròn lên: `(a + b - 1) // b * b` là bội nhỏ nhất của b không nhỏ hơn a. Viết `/` thay cho `//` thì ra số thực và sai.',
 (5,25):"Dùng `sep=''` để bỏ dấu cách giữa các phần.",
 (6,1):'Hàm đệ quy luôn có hai phần: điểm dừng và lời gọi với bài toán nhỏ hơn. Python mặc định chỉ cho gọi lồng khoảng 1000 lần, nên n = 1000 sẽ báo lỗi nếu thiếu dòng `setrecursionlimit`.',
 (6,4):'Phải viết `(-1) ** n` có ngoặc. `-1 ** n` luôn ra −1. Cách thứ hai là dùng `if` xét n chẵn, lẻ.',
 (6,5):'Điểm dừng nên là n = 0, vì đề cho phép n = 0.',
 (6,12):"Mã ASCII của A là 65, nên 10 + 55 = 65 ra A, 11 + 55 = 66 ra B. Nhánh in chữ cũng cần `end=''`, quên là kết quả bị xuống dòng.",
 (6,17):'Đổi chỗ hai dòng lệnh là đổi chiều in. Hãy tự vẽ sơ đồ 1234, 123, 12, 1.',
 (6,24):'Hai số 1 bằng nhau nên không tính là tăng dần.',
 (7,2):'Mảng có số âm, mà `isqrt` của số âm báo ValueError. Phải có dòng `if n < 2: return False`.',
 (7,12):'Đọc kỹ đề bắt in cái nào trước.',
 (7,14):'Khởi tạo bằng 0 vì `gcd(0, x) = x`.',
 (7,24):'Có N − K + 1 cửa sổ. Với N lớn thì dùng cửa sổ trượt: cộng phần tử vào, trừ phần tử ra.',
 (7,25):'Chạy trên máy thì bấm Ctrl + Z rồi Enter (Windows) để báo hết dữ liệu.',
 (7,26):'Duyệt cả mảng `cnt` một triệu ô để đếm cũng đúng. Cách này chỉ duyệt N phần tử nên nhanh hơn.',
 (7,29):'Viết `>=` thì ra giá trị lớn nhất, bỏ dấu bằng mới đúng đề.',
 (8,5):'Trường hợp L = 0 phải xét riêng, vì `F[-1]` trong Python là phần tử cuối mảng chứ không báo lỗi.',
 (10,5):'Hai lỗi hay gặp: nhóm cuối cùng bị bỏ sót nếu không thêm phần tử canh `10 ** 18`, và quên đưa `cnt` về 1 khi sang nhóm mới.',
 (10,8):'Bốn hàm này là nền cho bài 12, 13, 14, nên thuộc khung rồi hãy làm tiếp.',
 (10,13):'Quên kiểm tra `p1 != -1` thì kết quả bị trừ oan.',
 (10,16):'Nhớ `a.sort()` trước: tìm kiếm nhị phân bắt buộc mảng phải được sắp xếp.',
 (10,18):'Đề gốc trên Codeforces (230A) cho S trước N sau, ở đây N đứng trước.',
 (10,20):'Lỗi hay gặp là sắp xếp luôn cả số đầu tiên.',
 (11,5):'Viết tắt được là `s1 | s2`.',
 (11,6):'Nên giữ nguyên set khi duyệt, đừng đổi sang list, vì `in` và `remove` trên set nhanh hơn nhiều.',
 (11,11):'Phải có `.items()`: `list(Counter(a))` chỉ trả về key.',
 (11,14):'Dữ liệu có thể nằm trên nhiều dòng nên đọc bằng `stdin`.',
 (12,21):'Trong ví dụ, con mã đi qua (1, 1), (3, 2), (1, 3).',
 (12,22):'Muốn lật ngược cả hàng có thể viết `print(*a[i][::-1])`.',
 (12,23):'In tất cả trên một dòng, không gọi `print()` sau mỗi hàng.',
 (12,24):'Mảng đánh dấu dùng được vì giá trị chỉ từ 0 đến 100. Giá trị lớn thì dùng dictionary. Lấy giao các `set` của từng hàng cũng ra.',
 (12,25):'Phải có `global dem` trong hàm, thiếu dòng này là báo lỗi UnboundLocalError. Hàm chỉ đọc hoặc sửa phần tử của list `a` thì không cần global.',
 (13,5):'Các ký tự in liền nhau, không có dấu cách. Cách hai là dùng hai mảng đánh dấu, mỗi mảng cho một xâu.',
 (13,10):'Không in thẳng set ở dòng 2 được, vì set không giữ thứ tự. `dict.fromkeys(a)` cũng bỏ trùng mà vẫn giữ thứ tự xuất hiện.',
 (13,35):'Nhập số nguyên rồi kiểm tra `n % 6 == 0` cũng đúng. Cách dùng xâu là để biết dấu hiệu chia hết, dùng được cho số rất dài.',
 (13,37):'Ví dụ chạy đúng chưa chắc code đã hết lỗi: tự thử thêm một test đi vào nhánh `return False` trước khi nộp.',
 (14,1):'Có `__str__` thì gọi thẳng `print(p)`. Muốn thuộc tính thành private đúng như đề thì thêm hai dấu gạch dưới: `self.__tu`.',
 (14,3):'Viết hàm chuẩn hóa xong nhớ gọi nó trước khi in.',
 (14,5):'Đọc kỹ đề: có hai ngày cần chuẩn hóa.',
 (14,7):'Nhân với 0.2 hoặc 0.1 ra số thực, phải ép về int.',
 (14,8):'Đọc kỹ xâu phải in: là TRUNG TUYEN chứ không phải DO.',
 (14,9):'Khi hai tiêu chí ngược chiều nhau, ví dụ lợi nhuận giảm mà mã cũng giảm, thì dùng `cmp_to_key`.',
 (14,12):'Trong lambda phải dùng `x`, không phải `a`.',
 (14,13):'Nạp chồng toán tử nhập xuất là cách làm của C++. Trong Python chỉ cần `__str__`. Nhớ chuẩn hóa ngày.',
 (14,14):'Duyệt chỉ số -1, -2, -3 thì mới đúng thứ tự năm, tháng, ngày. Cách 2: đảo ngày thành (năm, tháng, ngày) rồi sort bằng key.',
 (14,16):'Quên `from functools import cmp_to_key` là chương trình lỗi ngay.',
 (14,17):'Chạy mà không in ra gì thì xem lại đã `append` chưa.',
 (14,21):'Ngày sinh dính liền với địa chỉ trên một dòng, phải tự tách ra.',
 (14,23):'Giáo viên in trước, sinh viên in sau.',
 (14,27):'Viết hàm `getHang` thì đúng tính đóng gói hơn là gọi thẳng `p.hang`.',
 (15,2):"Ghi mỗi tên kèm một dấu phẩy thì cuối file bị thừa một dấu. Gom vào list rồi nối bằng `','.join`. Cách 2 gọn hơn, dùng `split(',')`.",
 (15,3):'`write` chỉ nhận xâu nên phải `str(x)`. Đừng viết `b = [...].sort()`, vì `sort()` trả về None. Phải xét n < 2 lên đầu để số âm không làm `isqrt` báo lỗi.',
 (15,5):'`write` không nhận đối tượng, phải `str(sv)`. Điểm có phần thập phân thì đổi `int` thành `float`.',
}
GOI = {
 (5,31):'Nên làm bài này trước 30 bài kia. Mỗi hàm chỉ vài dòng và hầu hết dùng chung cách tách chữ số.',
 (6,25):'Mỗi lần so X với phần tử giữa rồi bỏ đi một nửa. Có thể sắp xếp mảng lại thành tăng dần cho quen tay.',
 (11,13):'Đổi thứ tự in của bài 12 là xong. Nên thử thêm cách trộn hai dãy như bài 7 của chủ đề 10.',
 (14,14):'Không so sánh trực tiếp xâu dd/mm/yyyy được, vì ngày đứng trước năm. Tách theo dấu / thành 3 số rồi so năm, tháng, ngày. Viết hàm so sánh và dùng `cmp_to_key`.',
}
THEM = {(15,5):'Bằng tổng điểm thì giữ thứ tự trong file.'} # câu thêm vào phần Output cho đề hết mập mờ
XAU = re.compile(r'video|\bthầy\b|trên web|hackerrank|khung hình|jupyter|của t\b|\bdo t\b|\bT (?:thêm|giữ)|(?:,|đây|phần|nên) t (?!=)[a-zđ]', re.I)
def cau(s): # tách câu, không cắt trong `code`
    o, b, code = [], '', False
    for i, c in enumerate(s):
        b += c; code ^= c == '`'
        if c in '.?!' and not code and (i + 1 == len(s) or s[i+1] == ' ') and len(b.strip()) > 3: o.append(b.strip()); b = ''
    return o + ([b.strip()] if b.strip() else [])
def sach(s):
    s = re.sub(r'Ngoài video: (.)', lambda m: m[1].upper(), s)
    return ' '.join(x for x in cau(s) if not XAU.search(re.sub(r'`[^`]*`', '', x)))
def dong(s, o, co, td): # một dòng chữ của đề hoặc gợi ý, lời dặn
    s = doi(s, o['ch'], co).replace('contest này', 'chủ đề này')
    return re.sub(r'chủ đề (\d+)', lambda m: 'chủ đề ' + td[int(m[1])], s)
ma = lambda ch, n: f'PY{int(ch):02d}{int(n):02d}'
def doi(s, ch, co): # "bài 7 của chủ đề 10" -> PY1007, "bài 12, 13, 14" -> PY1012, PY1013, PY1014
    def f(m):
        c = int(m[2] or ch); a = re.split(r'(\D+)', m[1])
        if any(x.isdigit() and (c, int(x)) not in co for x in a): return m[0]
        return ('Bài ' if m[0][0] == 'B' else 'bài ') + ''.join(ma(c, x) if x.isdigit() else x.replace('bài ', '') for x in a)
    return re.sub(r'[Bb]ài (\d+(?:(?:, | và | đến |, bài | và bài | đến bài | hoặc )\d+)*)(?:,? (?:của |ở |\()?chủ đề (\d+)\)?)?(?!\d|\.\d)', f, s)
