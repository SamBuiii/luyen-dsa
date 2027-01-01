# Nhập dữ liệu với input và map
chủ đề: Rẽ nhánh
slide: nhập input với hàm input và map

## Một dòng, một giá trị
`input()` đọc nguyên một dòng và luôn trả về xâu. Muốn tính toán thì phải đổi sang số.
```py
ten = input()
n = int(input())
print("Chào", ten)
print(n * 2)
```
```in
Lan
21
```
> Quên `int(...)` thì `n * 2` ra `2121`, vì đó là nhân đôi xâu chứ không phải nhân số.

## Một dòng, nhiều số
`split()` cắt dòng thành các mẩu theo dấu cách. `map(int, ...)` đổi từng mẩu sang số nguyên.
```py
a, b, c = map(int, input().split())
print(a + b + c)
```
```in
3 4 5
```
Số biến bên trái phải bằng đúng số giá trị trên dòng, thiếu hay thừa đều báo `ValueError`.

## Một dãy số
Không biết trước có bao nhiêu số thì đổi kết quả thành list.
```py
n = int(input())
a = list(map(int, input().split()))
print(n, len(a), sum(a), max(a))
```
```in
5
4 8 15 16 23
```

## Đọc tới khi hết dữ liệu
Có đề không cho biết số dòng. Lúc đó đọc tất cả từ `sys.stdin`. Cách này cũng nhanh hơn `input()` nhiều khi dữ liệu lớn.
```py
import sys
a = list(map(int, sys.stdin.read().split()))
print(len(a), sum(a))
```
```in
1 2 3
4 5
6
```
```py
import sys
for dong in sys.stdin:
    dong = dong.strip()      # bỏ dấu xuống dòng ở cuối
    print(len(dong), dong)
```
```in
xin chào
Python
```

## In số theo định dạng
Đề hay bắt in đúng hai chữ số sau dấu phẩy. Dùng f-string: thêm `:.2f` sau giá trị.
```py
x = 10 / 3
print(x)
print(f"{x:.2f}")
print(f"Tổng là {3 + 4}, số có 3 chữ số: {7:03d}")
```
