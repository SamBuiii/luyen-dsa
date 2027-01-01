# List, mảng một chiều
chủ đề: Mảng 1 chiều
slide: list

## Tạo và truy cập
List chứa nhiều giá trị theo thứ tự. Chỉ số bắt đầu từ 0, phần tử cuối là `a[-1]`.
```py
a = [4, 8, 15, 16, 23]
print(a[0], a[-1], a[-2], len(a))
a[1] = 100
print(a)
b = [0] * 5          # 5 số 0
c = list("abc")
print(b, c, list(range(3)))
```
> Chỉ số vượt quá độ dài báo `IndexError`. List n phần tử chỉ có chỉ số từ 0 tới n - 1.

## Duyệt list
Chỉ cần giá trị thì duyệt thẳng. Cần cả vị trí thì duyệt theo chỉ số hoặc dùng `enumerate`.
```py
a = [7, 2, 9]
for x in a:
    print(x, end=" ")
print()
for i in range(len(a)):
    print(i, a[i], end="; ")
print()
for i, x in enumerate(a):
    print(i, x, end="; ")
```

## Thêm, xóa, tìm
| Viết | Làm gì | Nhanh hay chậm |
| --- | --- | --- |
| `a.append(x)` | thêm vào cuối | nhanh |
| `a.pop()` | lấy ra phần tử cuối | nhanh |
| `a.insert(i, x)`, `a.pop(i)` | chèn, xóa ở giữa | chậm, phải dồn các phần tử |
| `a.remove(x)` | xóa x đầu tiên | chậm |
| `x in a`, `a.index(x)`, `a.count(x)` | tìm, đếm | chậm, phải duyệt cả list |

```py
a = [3, 1, 4]
a.append(1)
a.extend([5, 9])
print(a, a.count(1), a.index(4))
a.remove(1)
print(a, a.pop(), a)
print(5 in a, sum(a), max(a), min(a))
```
> Đang duyệt list thì đừng xóa phần tử của chính nó, sẽ bị bỏ sót. Tạo list mới gồm những phần tử muốn giữ.

## Tìm lớn nhất, lớn thứ hai
Khởi tạo bằng một giá trị chắc chắn nhỏ hơn mọi phần tử. Mảng có thể toàn số âm nên đừng khởi tạo bằng 0.
```py
a = [-5, -2, -9, -2]
m1 = m2 = -10**18
for x in a:
    if x > m1:
        m1, m2 = x, m1
    elif x > m2:
        m2 = x
print(m1, m2)
```

## Gán không phải là sao chép
`b = a` khiến hai tên cùng trỏ tới một list. Muốn có bản riêng thì viết `a[:]` hoặc `a.copy()`.
```py
a = [1, 2, 3]
b = a
c = a[:]
b[0] = 99
print(a, b, c)
```

## Đếm bằng mảng đánh dấu
Giá trị nhỏ (tới khoảng 10⁶) thì tạo mảng `cnt`, ô thứ x giữ số lần x xuất hiện. Nhanh hơn hẳn gọi `a.count(x)` trong vòng lặp.
```py
a = [3, 1, 3, 7, 1, 3]
cnt = [0] * 10
for x in a:
    cnt[x] += 1
for x in range(10):
    if cnt[x]:
        print(x, cnt[x])
```

## In list
```py
a = [1, 2, 3]
print(a)
print(*a)
print(*a, sep=", ")
```
