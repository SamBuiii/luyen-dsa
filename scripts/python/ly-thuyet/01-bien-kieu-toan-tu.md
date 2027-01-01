# Biến, kiểu dữ liệu, toán tử
chủ đề: Rẽ nhánh
slide: kiểu dữ liệu, biến, toán tử

## In ra màn hình
`print` in các giá trị ra một dòng, cách nhau một dấu cách rồi xuống dòng. Đổi hai thói quen đó bằng `sep` (chữ nằm giữa các giá trị) và `end` (chữ nằm ở cuối).
```py
print("Xin chào", 2024)
print(1, 2, 3, sep="-")
print("cùng", end=" ")
print("một dòng")
```
> Chữ sau dấu `#` là chú thích, Python bỏ qua. Python phân khối lệnh bằng thụt đầu dòng, nên đừng thụt dòng tùy ý.

## Biến
Gán là có biến, không cần khai báo kiểu. Cùng một biến có thể nhận giá trị kiểu khác về sau. Tên biến gồm chữ, số, dấu gạch dưới, không bắt đầu bằng số, phân biệt hoa thường.
```py
tuoi = 19
ten = "Lan"
diem = 8.5
dau = True
print(type(tuoi), type(ten), type(diem), type(dau))

a, b = 3, 5
a, b = b, a   # đổi chỗ hai biến trong một dòng
print(a, b)
```

## Các kiểu hay dùng
| Kiểu | Là gì | Ví dụ |
| --- | --- | --- |
| `int` | số nguyên, lớn bao nhiêu cũng được | `10**30` |
| `float` | số thực, đúng khoảng 15 chữ số | `3.14` |
| `str` | xâu ký tự | `"abc"` |
| `bool` | đúng hoặc sai | `True`, `False` |

Đổi kiểu bằng chính tên kiểu. `int("12")` ra số 12, `int(3.9)` cắt phần lẻ còn 3, `str(5)` ra xâu `"5"`.
```py
print(10**30 + 1)
print(int("12") + 1, int(3.9), float("2.5"), str(5) + "0")
print(0.1 + 0.2 == 0.3, abs(0.1 + 0.2 - 0.3) < 1e-9)
```
> Số thực chỉ gần đúng, đừng so sánh bằng `==`. Hãy xét hiệu đủ nhỏ, hoặc giữ mọi thứ ở số nguyên.

## Phép tính
Có ba phép chia, và đây là chỗ hay nhầm nhất: `/` luôn ra số thực, `//` lấy phần nguyên, `%` lấy số dư.
```py
print(17 / 5, 17 // 5, 17 % 5, 2 ** 10)
print(-17 // 5, -17 % 5)
n = 12345
print(n % 10, n // 10, n % 100)
```
Với số âm, `//` làm tròn xuống (về phía âm vô cùng) nên `-17 // 5` là -4, và số dư luôn cùng dấu với số chia.

## So sánh và logic
So sánh cho ra `True` hoặc `False`. Nối các điều kiện bằng `and`, `or`, `not`. Python cho viết liền kiểu toán học.
```py
x = 7
print(x == 7, x != 7, 1 <= x <= 10)
print(x % 2 == 1 and x > 5, x < 0 or x > 100, not x == 7)
```
> Thứ tự ưu tiên: `not` trước, rồi `and`, cuối cùng là `or`. Trộn `and` với `or` thì đặt ngoặc cho chắc.
