# Các hàm toán học hay dùng
chủ đề: Rẽ nhánh
slide: các toán học phổ biến

## Có sẵn, không cần import
```py
print(abs(-7), max(3, 9, 5), min(3, 9, 5))
print(pow(2, 10), pow(2, 100, 1000000007))
print(round(3.7), round(3.14159, 2))
print(divmod(17, 5))
```
`pow(a, b, m)` tính a mũ b chia dư cho m rất nhanh, kể cả khi b là hàng tỉ tỉ.
> `round` làm tròn số nằm giữa về số chẵn gần nhất: `round(2.5)` là 2, `round(3.5)` là 4. Đề bắt làm tròn kiểu thường gặp thì dùng `int(x + 0.5)` với số không âm.

## Thư viện math
```py
import math
print(math.sqrt(50), math.isqrt(50))
print(math.ceil(3.2), math.floor(3.8))
print(math.gcd(12, 18), math.lcm(4, 6))
print(math.factorial(10), math.comb(5, 2))
print(math.pi)
```
| Hàm | Trả về |
| --- | --- |
| `math.sqrt(x)` | căn bậc hai, số thực |
| `math.isqrt(n)` | căn bậc hai làm tròn xuống, số nguyên |
| `math.ceil(x)`, `math.floor(x)` | làm tròn lên, làm tròn xuống |
| `math.gcd(a, b)`, `math.lcm(a, b)` | ước chung lớn nhất, bội chung nhỏ nhất |
| `math.factorial(n)` | n giai thừa |

## Vì sao nên dùng isqrt
`sqrt` tính bằng số thực nên với số rất lớn sẽ lệch. Kiểm tra số chính phương thì dùng `isqrt` cho chính xác.
```py
import math
n = (10**17 + 1) ** 2
print(int(math.sqrt(n)) ** 2 == n)
print(math.isqrt(n) ** 2 == n)
```

## Chia làm tròn lên
Muốn biết cần bao nhiêu thùng, mỗi thùng chứa b món, để đựng a món: đó là a chia b làm tròn lên. Viết bằng số nguyên thì không lo sai số.
```py
a, b = 17, 5
print((a + b - 1) // b)
```
