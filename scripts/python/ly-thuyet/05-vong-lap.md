# Vòng lặp for và while
chủ đề: Vòng lặp
slide: vòng lặp

## for với range
`range` sinh ra một dãy số và **không lấy số cuối**.

| Viết | Ra dãy |
| --- | --- |
| `range(5)` | 0 1 2 3 4 |
| `range(2, 6)` | 2 3 4 5 |
| `range(1, 10, 3)` | 1 4 7 |
| `range(5, 0, -1)` | 5 4 3 2 1 |

```py
n = 5
for i in range(1, n + 1):
    print(i, end=" ")
print()
for i in range(n, 0, -1):
    print(i, end=" ")
```
> Muốn chạy tới n thì phải viết `n + 1`. Thiếu `+ 1` là lỗi phổ biến nhất khi mới học.

## Tính tổng, đếm
Khung chung: đặt biến kết quả trước vòng lặp, cập nhật bên trong, in sau vòng lặp.
```py
n = 10
tong = dem = 0
for i in range(1, n + 1):
    if i % 3 == 0:
        tong += i
        dem += 1
print(tong, dem)
```

## while
Dùng khi chưa biết phải lặp bao nhiêu lần, chỉ biết lặp tới khi nào. Khung tách chữ số dưới đây gặp lại rất nhiều.
```py
n = 20735
tong = 0
while n > 0:
    chu_so = n % 10
    tong += chu_so
    n //= 10
    print(chu_so, n)
print("Tổng", tong)
```
> Trong `while` phải có lệnh làm điều kiện tiến dần tới sai. Quên `n //= 10` là lặp mãi, trình chấm báo quá thời gian.

## break, continue, else
`break` thoát hẳn vòng lặp, `continue` bỏ qua lượt này sang lượt kế. Phần `else` gắn với vòng lặp chỉ chạy khi vòng lặp kết thúc mà không gặp `break`.
```py
n = 91
for i in range(2, int(n ** 0.5) + 1):
    if n % i == 0:
        print(n, "chia hết cho", i)
        break
else:
    print(n, "là số nguyên tố")
```

## Vòng lặp lồng nhau
Vòng ngoài chạy một lượt thì vòng trong chạy trọn từ đầu tới cuối. Vẽ hình thì vòng ngoài là dòng, vòng trong là cột.
```py
n = 4
for i in range(1, n + 1):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))
```

## Nhiều bộ test
Đề cho T bộ test thì viết lời giải cho một bộ rồi bọc cả đoạn vào vòng `for`.
```py
for _ in range(int(input())):
    a, b = map(int, input().split())
    print(a + b)
```
```in
3
1 2
10 20
7 8
```
