# Đệ quy
chủ đề: Đệ quy
slide: đệ quy

## Hàm gọi lại chính nó
Một hàm đệ quy luôn có hai phần: **điểm dừng** (bài toán nhỏ nhất, trả lời được ngay) và **lời gọi** với bài toán nhỏ hơn.
```py
def tong(n):
    if n == 0:                # điểm dừng
        return 0
    return n + tong(n - 1)    # bài toán nhỏ hơn
print(tong(5), tong(100))
```
Cách nghĩ: tin rằng `tong(n - 1)` đã đúng, rồi chỉ lo từ đó làm sao ra `tong(n)`.

## Chuyện gì xảy ra bên trong
Mỗi lời gọi được xếp chồng lên nhau trong ngăn xếp, chờ lời gọi bên trên xong mới chạy tiếp. Lệnh đặt **trước** lời gọi chạy lúc đi xuống, lệnh đặt **sau** chạy lúc quay về.
```py
def di(n):
    if n == 0:
        return
    print("xuống", n)
    di(n - 1)
    print("   về", n)
di(3)
```
Nhờ vậy, muốn in các chữ số từ trái sang phải chỉ cần đặt `print` sau lời gọi.
```py
def in_chu_so(n):
    if n >= 10:
        in_chu_so(n // 10)
    print(n % 10, end=" ")
in_chu_so(20735)
```

## Giới hạn độ sâu
Python chỉ cho gọi lồng khoảng 1000 tầng. Sâu hơn thì báo `RecursionError`.
```py lỗi
def tong(n):
    return 0 if n == 0 else n + tong(n - 1)
print(tong(5000))
```
Bài cần sâu hơn thì nới giới hạn ở đầu chương trình.
```py
import sys
sys.setrecursionlimit(10000)
def tong(n):
    return 0 if n == 0 else n + tong(n - 1)
print(tong(5000))
```
> Thiếu điểm dừng cũng báo đúng lỗi này. Trước khi nới giới hạn, hãy chắc là hàm có dừng.

## Lũy thừa nhanh
Thay vì nhân b lần, chia đôi số mũ: a mũ b bằng bình phương của a mũ b // 2, lẻ thì nhân thêm a. Số mũ 10¹⁸ chỉ cần khoảng 60 bước.
```py
def luy_thua(a, b, mod):
    if b == 0:
        return 1
    x = luy_thua(a, b // 2, mod)
    x = x * x % mod
    return x * a % mod if b % 2 else x
print(luy_thua(2, 10, 10**9 + 7), luy_thua(3, 10**18, 10**9 + 7))
```
> Tính `luy_thua(a, b // 2)` **một lần** rồi dùng lại. Gọi hai lần là mất hết cái nhanh.

## Khi đệ quy tính lại quá nhiều
Fibonacci viết thẳng theo công thức sẽ tính đi tính lại cùng một giá trị. Nhớ kết quả đã tính thì nhanh hẳn.
```py
dem = 0
def fibo(n):
    global dem
    dem += 1
    return n if n < 2 else fibo(n - 1) + fibo(n - 2)
print(fibo(20), "gọi", dem, "lần")

from functools import lru_cache
@lru_cache(None)
def fibo2(n):
    return n if n < 2 else fibo2(n - 1) + fibo2(n - 2)
print(fibo2(90))
```
