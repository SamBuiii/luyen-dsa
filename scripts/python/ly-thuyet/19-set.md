# Set
chủ đề: Set và dictionary
slide: set

## Tập hợp không trùng
Set giữ các giá trị khác nhau, không có thứ tự, không có chỉ số. Kiểm tra `x in s` nhanh gần như tức thì, dù set có cả triệu phần tử.
```py
a = [3, 1, 3, 2, 1]
s = set(a)
print(len(s), 3 in s, 9 in s)
print(sorted(s))
rong = set()          # {} là dictionary rỗng
print(type(rong), type({}))
```
> Thứ tự in ra của set không đáng tin. Đề cần tăng dần thì in `sorted(s)`.

## Thêm, xóa
`discard` xóa êm nếu không có phần tử đó, `remove` thì báo lỗi.
```py
s = {1, 2, 3}
s.add(10)
s.add(2)
s.discard(99)
s.remove(1)
print(sorted(s))
```

## Hợp, giao, hiệu
- **Hợp** `a | b`: có ở ít nhất một bên.
- **Giao** `a & b`: có ở cả hai.
- **Hiệu** `a - b`: có ở a, không có ở b. Đổi thứ tự là ra kết quả khác.
- **Hiệu đối xứng** `a ^ b`: có ở đúng một bên.

```py
a, b = {1, 2, 3, 4}, {3, 4, 5}
print(a | b, a & b, a - b, b - a, a ^ b)
print({3, 4} <= a, a.isdisjoint({7, 8}))
```

## Bỏ trùng mà giữ thứ tự
Duyệt lần lượt, gặp cái mới thì ghi vào set để nhớ là đã thấy.
```py
a = [5, 3, 5, 1, 3, 8]
da_thay, kq = set(), []
for x in a:
    if x not in da_thay:
        da_thay.add(x)
        kq.append(x)
print(kq, list(dict.fromkeys(a)))
```

## Cái gì bỏ vào set được
Số, xâu, tuple thì được. List thì không, vì nó thay đổi được.
```py lỗi
s = {(1, 2), "abc"}
s.add([1, 2])
```
