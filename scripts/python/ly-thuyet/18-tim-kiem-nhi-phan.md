# Tìm kiếm nhị phân và hai con trỏ
chủ đề: Sắp xếp và tìm kiếm

## Chia đôi khoảng tìm
Mảng **đã sắp xếp** thì so với phần tử giữa là biết ngay cần tìm ở nửa nào. Một triệu phần tử chỉ mất khoảng 20 bước.
```py
def tim(a, x):
    l, r = 0, len(a) - 1
    while l <= r:
        m = (l + r) // 2
        if a[m] == x:
            return m
        if a[m] < x:
            l = m + 1
        else:
            r = m - 1
    return -1
a = [2, 5, 8, 12, 16, 23, 38]
print(tim(a, 23), tim(a, 7))
```
> Hai lỗi hay gặp: quên sắp xếp trước, và viết `l = m` thay cho `l = m + 1` nên lặp mãi.

## Vị trí đầu tiên, cuối cùng
Có nhiều phần tử bằng nhau thì gặp rồi vẫn tìm tiếp: muốn vị trí đầu thì đi tiếp sang trái, muốn vị trí cuối thì sang phải.
```py
def dau_tien(a, x):
    l, r, kq = 0, len(a) - 1, -1
    while l <= r:
        m = (l + r) // 2
        if a[m] >= x:
            if a[m] == x:
                kq = m
            r = m - 1
        else:
            l = m + 1
    return kq
a = [1, 3, 3, 3, 7, 9]
print(dau_tien(a, 3), dau_tien(a, 4))
```

## Dùng sẵn bisect
`bisect_left` cho vị trí đầu tiên có giá trị từ x trở lên, `bisect_right` cho vị trí đầu tiên lớn hơn x. Hiệu hai vị trí là số lần x xuất hiện.
```py
from bisect import bisect_left, bisect_right
a = [1, 3, 3, 3, 7, 9]
print(bisect_left(a, 3), bisect_right(a, 3))
print("số lần", bisect_right(a, 3) - bisect_left(a, 3))
print("số phần tử trong [3, 8]:", bisect_right(a, 8) - bisect_left(a, 3))
```

## Hai con trỏ
Mảng đã sắp xếp, tìm hai số có tổng bằng K: một con trỏ ở đầu, một ở cuối. Tổng nhỏ quá thì nhích bên trái, lớn quá thì lùi bên phải.
```py
a = sorted([8, 1, 5, 3, 11])
k = 13
l, r = 0, len(a) - 1
while l < r:
    t = a[l] + a[r]
    if t == k:
        print(a[l], a[r])
        break
    if t < k:
        l += 1
    else:
        r -= 1
```

## Trộn hai dãy tăng
Mỗi bước lấy số nhỏ hơn ở hai đầu dãy. Đây là bước chính của sắp xếp trộn.
```py
b, c = [1, 4, 6], [2, 3, 9, 10]
i = j = 0
kq = []
while i < len(b) and j < len(c):
    if b[i] <= c[j]:
        kq.append(b[i])
        i += 1
    else:
        kq.append(c[j])
        j += 1
print(kq + b[i:] + c[j:])
```
