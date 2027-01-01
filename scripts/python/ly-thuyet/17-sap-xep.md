# Sắp xếp
chủ đề: Sắp xếp và tìm kiếm
slide: sắp xếp trong python

## sort và sorted
`a.sort()` sắp xếp ngay trên list và trả về `None`. `sorted(a)` giữ nguyên a, trả về list mới, dùng được cho cả xâu, set, tuple.
```py
a = [5, 2, 8, 1]
b = sorted(a)
print(a, b)
a.sort(reverse=True)
print(a, sorted("python"))
```
> Đừng viết `a = a.sort()`. Lệnh đó biến a thành `None`.

## Sắp xếp theo tiêu chí riêng
`key` là hàm trả về thứ dùng để so sánh.
```py
a = [-9, 4, -2, 7]
print(sorted(a, key=abs))
ten = ["Lan", "bình", "An"]
print(sorted(ten), sorted(ten, key=str.lower))
```
Nhiều tiêu chí thì trả về tuple. Muốn một tiêu chí giảm dần thì đổi dấu số đó.
```py
sv = [("An", 8), ("Lan", 9), ("Bình", 9), ("Chi", 8)]
sv.sort(key=lambda x: (-x[1], x[0]))
for ten, diem in sv:
    print(ten, diem)
```

## Giữ thứ tự khi bằng nhau
`sort` của Python **ổn định**: hai phần tử có key bằng nhau thì giữ nguyên thứ tự ban đầu. Đề nói "bằng nhau thì ai xuất hiện trước in trước" thì không phải làm gì thêm.
```py
a = ["cam", "táo", "nho", "xoài", "ổi"]
print(sorted(a, key=len))
```

## Hàm so sánh
Khi không đổi dấu được (ví dụ xâu giảm dần) hoặc luật so sánh phức tạp thì viết hàm hai tham số: trả về số âm nếu x đứng trước, số dương nếu y đứng trước.
```py
from functools import cmp_to_key
def ss(x, y):                 # ghép thành số lớn nhất
    return -1 if x + y > y + x else 1
a = ["3", "30", "34", "5", "9"]
a.sort(key=cmp_to_key(ss))
print("".join(a))
```

## Tự viết để hiểu
Sắp xếp chọn: mỗi lượt tìm số nhỏ nhất trong phần còn lại rồi đưa lên đầu. Mất O(n²), chỉ dùng để học.
```py
a = [29, 10, 14, 37, 13]
for i in range(len(a)):
    k = i
    for j in range(i + 1, len(a)):
        if a[j] < a[k]:
            k = j
    a[i], a[k] = a[k], a[i]
    print(a)
```
