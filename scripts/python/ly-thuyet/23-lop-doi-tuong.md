# Lớp và đối tượng
chủ đề: Lập trình hướng đối tượng

## Vì sao cần lớp
Một sinh viên có mã, tên, điểm. Để ba list riêng thì sắp xếp một cái là hai cái kia lệch. Lớp gom dữ liệu của một sinh viên và các việc làm với nó vào một chỗ.
```py
class SinhVien:
    def __init__(self, ma, ten, diem):
        self.ma = ma
        self.ten = ten
        self.diem = diem

    def xep_loai(self):
        return "Đỗ" if self.diem >= 5 else "Trượt"

a = SinhVien("SV01", "Lan", 8.5)
b = SinhVien("SV02", "An", 4)
print(a.ten, a.xep_loai(), b.ten, b.xep_loai())
```
- **Lớp** là bản thiết kế, **đối tượng** là thứ làm ra từ bản đó.
- `__init__` tự chạy khi tạo đối tượng, dùng để gán thuộc tính.
- `self` là chính đối tượng đang xét. Mọi hàm trong lớp đều có `self` đứng đầu.

> Trong hàm của lớp phải viết `self.ten`. Viết `ten` không là báo lỗi, hoặc dùng nhầm biến ở ngoài.

## In đối tượng
Viết hàm `__str__` trả về xâu, từ đó `print(x)` in ra theo ý mình.
```py
class PhanSo:
    def __init__(self, tu, mau):
        self.tu, self.mau = tu, mau
    def __str__(self):
        return f"{self.tu}/{self.mau}"
p = PhanSo(3, 4)
print(p, "là", str(p))
```
> `__str__` phải `return`, không được `print`.

## Phép toán giữa các đối tượng
Đặt đúng tên hàm là dùng được dấu: `__add__` cho `+`, `__eq__` cho `==`, `__lt__` cho `<`. Có `__lt__` thì `sort()` chạy được luôn.
```py
from math import gcd
class PhanSo:
    def __init__(self, tu, mau):
        g = gcd(tu, mau)
        self.tu, self.mau = tu // g, mau // g
    def __add__(self, o):
        return PhanSo(self.tu * o.mau + o.tu * self.mau, self.mau * o.mau)
    def __lt__(self, o):
        return self.tu * o.mau < o.tu * self.mau
    def __str__(self):
        return f"{self.tu}/{self.mau}"
print(PhanSo(1, 6) + PhanSo(1, 3))
a = [PhanSo(3, 4), PhanSo(1, 2), PhanSo(2, 3)]
a.sort()
print(*a)
```

## Danh sách đối tượng
Khung của hầu hết bài quản lý: đọc n đối tượng, sắp xếp, in ra.
```py
class SV:
    def __init__(self, ma, ten, diem):
        self.ma, self.ten, self.diem = ma, ten, diem
    def __str__(self):
        return f"{self.ma} {self.ten} {self.diem:.1f}"

ds = []
for i in range(int(input())):
    ten = input()
    diem = float(input())
    ds.append(SV(f"SV{i + 1:02d}", ten, diem))
ds.sort(key=lambda x: (-x.diem, x.ma))
for x in ds:
    print(x)
```
```in
3
Nguyen Lan
8
Tran An
9.5
Le Binh
8
```

## Đóng gói
Thuộc tính bắt đầu bằng hai dấu gạch dưới thì bên ngoài không đụng trực tiếp được, phải qua hàm. Nhờ vậy lớp giữ được dữ liệu luôn hợp lệ.
```py
class TaiKhoan:
    def __init__(self):
        self.__so_du = 0
    def nap(self, tien):
        if tien > 0:
            self.__so_du += tien
    def so_du(self):
        return self.__so_du
t = TaiKhoan()
t.nap(500)
t.nap(-100)
print(t.so_du())
```

## Biến chung của cả lớp
Khai báo ngoài `__init__` thì mọi đối tượng dùng chung. Hợp để đếm số đối tượng hoặc cấp mã tự tăng.
```py
class Ve:
    dem = 0
    def __init__(self):
        Ve.dem += 1
        self.so = Ve.dem
a, b, c = Ve(), Ve(), Ve()
print(a.so, b.so, c.so, Ve.dem)
```
