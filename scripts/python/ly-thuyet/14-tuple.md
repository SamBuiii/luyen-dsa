# Tuple
chủ đề: Mảng 1 chiều
slide: tuple

## Giống list nhưng không sửa được
Tuple viết bằng ngoặc tròn. Truy cập, cắt, duyệt y như list, nhưng tạo xong là cố định.
```py
t = (3, 5, 7)
print(t[0], t[-1], t[1:], len(t), 5 in t)
don = (4,)           # một phần tử thì phải có dấu phẩy
print(type(don), type((4)))
```
```py lỗi
t = (3, 5, 7)
t[0] = 10
```

## Gói và mở gói
Viết nhiều giá trị cách nhau dấu phẩy là Python tự gói thành tuple. Gán tuple cho nhiều biến là mở gói.
```py
diem = 2, 9
x, y = diem
print(diem, x, y)
dau, *giua, cuoi = [1, 2, 3, 4, 5]
print(dau, giua, cuoi)
```

## Khi nào dùng
Gom vài thông tin của cùng một thứ lại với nhau: tọa độ, cặp (tên, điểm), (giá trị, vị trí).
```py
a = [40, 10, 30]
cap = [(x, i) for i, x in enumerate(a)]
cap.sort()
print(cap)
for gia_tri, vi_tri in cap:
    print(gia_tri, "ở vị trí", vi_tri)
```

## So sánh tuple
So phần tử đầu trước, bằng nhau mới so tới phần tử sau. Nhờ vậy sắp xếp theo nhiều tiêu chí rất gọn.
```py
print((2, 9) < (3, 1), (2, 9) < (2, 10))
print(max([(8, "An"), (9, "Lan"), (9, "Bình")]))
```

## Làm khóa của dictionary
List không làm khóa được, tuple thì được, vì nó không thay đổi.
```py
o = {(0, 0): "gốc", (1, 2): "A"}
print(o[(1, 2)], (5, 5) in o)
```
