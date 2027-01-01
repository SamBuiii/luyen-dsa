# Hàm
chủ đề: Hàm và lý thuyết số
slide: hàm

## Viết một hàm
Hàm gom một việc lại và đặt tên cho nó, để gọi lại nhiều lần. `return` trả kết quả ra ngoài và kết thúc hàm ngay.
```py
def la_nguyen_to(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

print(la_nguyen_to(97), la_nguyen_to(91))
print([x for x in range(30) if la_nguyen_to(x)])
```
> `return` khác `print`. Hàm chỉ `print` mà không `return` thì trả về `None`, đem đi tính tiếp sẽ báo lỗi.

## Trả về nhiều giá trị
```py
def dem_chu_so(n):
    chan = le = 0
    for c in str(n):
        if int(c) % 2 == 0:
            chan += 1
        else:
            le += 1
    return chan, le

c, l = dem_chu_so(1234567)
print(c, l)
```

## Các kiểu tham số
Tham số có giá trị mặc định thì gọi thiếu cũng được. Gọi kèm tên thì không cần đúng thứ tự.
```py
def gioi_thieu(ten, nghe="sinh viên", tuoi=19):
    print(ten, nghe, tuoi)

gioi_thieu("Lan")
gioi_thieu("Minh", "lập trình viên")
gioi_thieu(tuoi=25, ten="Hà")
```
`*args` gom mọi giá trị thừa thành một tuple, `**kwargs` gom các cặp tên và giá trị thành một dictionary.
```py
def tong(*args):
    s = 0
    for x in args:
        s += x
    return s

def in_ra(**kwargs):
    for ten, gia_tri in kwargs.items():
        print(ten, "=", gia_tri)

print(tong(1, 2, 3), tong(5, 5))
in_ra(lop="CNTT1", diem=9)
```

## Truyền list vào hàm
List truyền vào là chính list đó, không phải bản sao. Hàm sửa phần tử thì bên ngoài cũng đổi. Số và xâu thì không.
```py
def tang(a, n):
    a[0] += 100
    n += 100

ds, so = [1, 2, 3], 1
tang(ds, so)
print(ds, so)
```

## Khung chương trình
Nên viết các hàm ở trên, phần chạy ở dưới. Dòng `if __name__ == "__main__":` nghĩa là chỉ chạy phần này khi mở trực tiếp file. Bài nhỏ thì bỏ dòng đó cũng được.
```py
def binh_phuong(x):
    return x * x

if __name__ == "__main__":
    print(binh_phuong(12))
```
