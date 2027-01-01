# Kế thừa và đa hình
chủ đề: Lập trình hướng đối tượng
slide: kế thừa và đa hình

## Dùng lại lớp đã có
Sinh viên và giáo viên đều có tên, tuổi. Viết phần chung ở lớp cha `Nguoi`, lớp con chỉ thêm phần riêng.
```py
class Nguoi:
    def __init__(self, ten, tuoi):
        self.ten, self.tuoi = ten, tuoi
    def chao(self):
        print("Mình là", self.ten)

class SinhVien(Nguoi):
    def __init__(self, ten, tuoi, lop):
        super().__init__(ten, tuoi)   # để lớp cha gán phần chung
        self.lop = lop

a = SinhVien("Lan", 19, "CNTT1")
a.chao()                              # hàm của lớp cha
print(a.ten, a.lop, isinstance(a, Nguoi))
```
> Lớp con có `__init__` riêng thì phải gọi `super().__init__(...)`. Quên là thiếu `ten`, `tuoi`.

## Ghi đè
Lớp con viết lại hàm cùng tên thì bản của lớp con được dùng. Vẫn gọi được bản của cha qua `super()`.
```py
class Nguoi:
    def __init__(self, ten):
        self.ten = ten
    def __str__(self):
        return self.ten

class GiaoVien(Nguoi):
    def __init__(self, ten, luong):
        super().__init__(ten)
        self.luong = luong
    def __str__(self):
        return super().__str__() + f" {self.luong}"

print(Nguoi("An"), "|", GiaoVien("Hoa", 15000000))
```

## Đa hình
Cùng một lời gọi, mỗi đối tượng làm theo cách của lớp mình. Nhờ vậy gom được nhiều loại vào một list và xử lý chung.
```py
class Hinh:
    def dien_tich(self):
        return 0
class Vuong(Hinh):
    def __init__(self, a):
        self.a = a
    def dien_tich(self):
        return self.a ** 2
class Tron(Hinh):
    def __init__(self, r):
        self.r = r
    def dien_tich(self):
        return 3.14 * self.r ** 2

ds = [Vuong(3), Tron(2), Vuong(5)]
for h in ds:
    print(type(h).__name__, h.dien_tich())
print("Lớn nhất:", max(h.dien_tich() for h in ds))
```

## Đọc nhiều loại đối tượng
Dạng bài hay gặp: mã bắt đầu bằng SV là sinh viên, GV là giáo viên. Nhìn mã để biết tạo đối tượng nào và đọc tiếp bao nhiêu dòng.
```py
class SV:
    def __init__(self, ma, gpa):
        self.ma, self.gpa = ma, gpa
    def __str__(self):
        return f"{self.ma} GPA {self.gpa:.2f}"
class GV:
    def __init__(self, ma, luong):
        self.ma, self.luong = ma, luong
    def __str__(self):
        return f"{self.ma} lương {self.luong}"

ds = []
for _ in range(int(input())):
    ma = input()
    if ma.startswith("SV"):
        ds.append(SV(ma, float(input())))
    else:
        ds.append(GV(ma, int(input())))
for x in ds:
    if isinstance(x, GV):
        print(x)
for x in ds:
    if isinstance(x, SV):
        print(x)
```
```in
3
SV01
3.2
GV07
12000000
SV02
2.75
```
