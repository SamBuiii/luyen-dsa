# Lý thuyết số cơ bản
chủ đề: Hàm và lý thuyết số

## Duyệt ước tới căn
Ước của n đi theo cặp: i là ước thì n // i cũng là ước, và một trong hai số không vượt quá căn n. Vậy chỉ cần duyệt i tới căn n. Với n = 10⁹, số bước giảm từ một tỉ xuống khoảng ba mươi nghìn.
```py
def cac_uoc(n):
    nho, lon = [], []
    i = 1
    while i * i <= n:
        if n % i == 0:
            nho.append(i)
            if i != n // i:          # số chính phương: đừng tính căn hai lần
                lon.append(n // i)
        i += 1
    return nho + lon[::-1]

print(cac_uoc(36))
print(len(cac_uoc(1000000)))
```

## Kiểm tra nguyên tố
```py
from math import isqrt
def nguyen_to(n):
    if n < 2:
        return False
    for i in range(2, isqrt(n) + 1):
        if n % i == 0:
            return False
    return True
print(nguyen_to(1), nguyen_to(2), nguyen_to(1000000007))
```
> Nhớ trường hợp n < 2. Số 0 và 1 không phải nguyên tố, số âm thì `isqrt` báo lỗi.

## Phân tích thừa số nguyên tố
Chia n cho từng i tới khi không chia được nữa. Phần còn lại lớn hơn 1 thì chính nó là một thừa số nguyên tố.
```py
def phan_tich(n):
    kq = []
    i = 2
    while i * i <= n:
        mu = 0
        while n % i == 0:
            n //= i
            mu += 1
        if mu:
            kq.append((i, mu))
        i += 1
    if n > 1:
        kq.append((n, 1))
    return kq
print(phan_tich(360), phan_tich(97), phan_tich(2 * 1000003))
```
Từ kết quả này suy ra số ước: nhân các (số mũ + 1). 360 = 2³ × 3² × 5 có 4 × 3 × 2 = 24 ước.

## Ước chung, bội chung
Thuật toán Euclid: gcd(a, b) = gcd(b, a % b), tới khi b bằng 0. Bội chung nhỏ nhất là a × b chia cho gcd.
```py
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
print(gcd(48, 36), 48 * 36 // gcd(48, 36))
```

## Chia dư với số lớn
Đề hay bắt in kết quả chia dư cho 10⁹ + 7. Lấy dư ngay sau mỗi phép nhân thì số luôn nhỏ và chạy nhanh.
```py
MOD = 10**9 + 7
gt = 1
for i in range(1, 1001):
    gt = gt * i % MOD
print(gt, pow(2, 10**18, MOD))
```
