# Phạm vi của biến
chủ đề: Hàm và lý thuyết số
slide: phạm vi của biến

## Biến cục bộ
Biến gán trong hàm chỉ sống trong hàm đó. Hết hàm là mất, và không đụng tới biến cùng tên ở ngoài.
```py
x = 10
def f():
    x = 99
    print("trong hàm", x)
f()
print("ngoài hàm", x)
```

## Đọc biến toàn cục
Hàm đọc được biến ở ngoài mà không cần khai báo gì.
```py
MOD = 1000000007
def nhan(a, b):
    return a * b % MOD
print(nhan(123456789, 987654321))
```

## Sửa biến toàn cục thì cần global
Chỉ cần trong hàm có một lệnh gán cho `dem`, Python coi `dem` là biến cục bộ ở cả hàm. Vì thế đoạn dưới báo lỗi.
```py lỗi
dem = 0
def tang():
    dem += 1
tang()
```
Thêm `global dem` là được.
```py
dem = 0
def tang():
    global dem
    dem += 1
for _ in range(5):
    tang()
print(dem)
```
> Sửa phần tử của list (`a[i] = 5`, `a.append(5)`) thì không cần `global`, vì biến `a` vẫn trỏ tới list cũ. Chỉ khi gán lại cả biến (`a = []`) mới cần.

## Hàm trong hàm
Hàm con đọc được biến của hàm bao ngoài. Muốn sửa biến đó thì dùng `nonlocal`.
```py
def dem_buoc():
    buoc = 0
    def di():
        nonlocal buoc
        buoc += 1
        return buoc
    di()
    di()
    return di()
print(dem_buoc())
```
