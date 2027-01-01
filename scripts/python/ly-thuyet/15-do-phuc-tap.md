# Độ phức tạp của thuật toán
chủ đề: Cộng dồn, sàng nguyên tố
slide: phức tạp của thuật toán

## Đếm số bước
Độ phức tạp cho biết số bước tăng thế nào khi dữ liệu lớn lên. Viết là O(...), chỉ giữ phần lớn nhất và bỏ hằng số: 3n² + 5n + 10 là O(n²).
```py
def dem(n):
    a = b = 0
    for i in range(n):          # n bước
        a += 1
    for i in range(n):          # n * n bước
        for j in range(n):
            b += 1
    return a, b
for n in (10, 100, 1000):
    print(n, dem(n))
```

## Nhìn code đoán độ phức tạp
| Dạng code | Độ phức tạp |
| --- | --- |
| một vòng lặp tới n | O(n) |
| hai vòng lặp lồng nhau | O(n²) |
| mỗi bước chia đôi n | O(log n) |
| `while i * i <= n` | O(căn n) |
| `sort` | O(n log n) |
| hai vòng lặp nối tiếp nhau | O(n), vẫn là n |

```py
n, buoc = 1000000000, 0
while n > 0:
    n //= 2
    buoc += 1
print(buoc)
```
Một tỉ chia đôi 30 lần là hết. Đó là lý do tìm kiếm nhị phân nhanh.

## Giới hạn của đề nói gì
Python chạy được khoảng 10 triệu bước đơn giản mỗi giây. Nhìn giới hạn n để biết cần thuật toán cỡ nào.

| n tới | Cần cỡ |
| --- | --- |
| 20 | O(2ⁿ) cũng được |
| 1 000 | O(n²) |
| 100 000 | O(n log n) |
| 1 000 000 | O(n) |
| 10⁹ trở lên | O(căn n), O(log n) hoặc công thức |

## Vòng lặp ẩn
Nhiều lệnh trông như một bước nhưng bên trong là cả vòng lặp: `x in a` với list, `a.count(x)`, `sum(a)`, `max(a)`, `a[l:r]`, `a.insert(0, x)`. Đặt chúng trong vòng `for` là thành O(n²).
```py
import time
n = 4000
a = list(range(n))
t = time.time()
d1 = sum(1 for x in range(2 * n) if x in a)          # list: dò từng phần tử
t1 = time.time() - t
s = set(a)
t = time.time()
d2 = sum(1 for x in range(2 * n) if x in s)          # set: một bước
t2 = time.time() - t
print(d1, d2, "set nhanh hơn nhiều lần" if t1 > 5 * t2 else "gần bằng nhau")
```
