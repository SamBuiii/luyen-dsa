# Sàng số nguyên tố và mảng cộng dồn
chủ đề: Cộng dồn, sàng nguyên tố

## Ý tưởng chung: tính sẵn một lần
Đề hỏi hàng nghìn câu trên cùng một dữ liệu thì đừng tính lại từ đầu cho từng câu. Tính sẵn một mảng, sau đó mỗi câu chỉ tra một hai ô.

## Sàng Eratosthenes
Muốn biết mọi số nguyên tố tới n: coi tất cả là nguyên tố, rồi gạch bỏ các bội của từng số nguyên tố.
```py
def sang(n):
    p = [True] * (n + 1)
    p[0] = p[1] = False
    i = 2
    while i * i <= n:
        if p[i]:
            for j in range(i * i, n + 1, i):
                p[j] = False
        i += 1
    return p

p = sang(50)
print([x for x in range(51) if p[x]])
```
Bắt đầu gạch từ i × i, vì các bội nhỏ hơn đã bị số nhỏ hơn gạch rồi. Với n = 10⁶ chỉ mất chưa tới một giây, sau đó hỏi số nào cũng trả lời ngay.
> Mảng phải có n + 1 ô để dùng được chỉ số n.

## Mảng cộng dồn
F[i] là tổng các phần tử từ đầu tới vị trí i. Tổng đoạn từ l tới r bằng F[r] trừ F[l - 1]. Thêm một ô 0 ở đầu thì khỏi phải xét riêng l = 0.
```py
a = [3, 1, 4, 1, 5, 9]
F = [0]
for x in a:
    F.append(F[-1] + x)
print(F)
def tong(l, r):              # l, r tính từ 1
    return F[r] - F[l - 1]
print(tong(1, 3), tong(2, 5), tong(6, 6))
```

## Kết hợp cả hai
Có bao nhiêu số nguyên tố trong đoạn [L, R]? Sàng trước, rồi cộng dồn số lượng.
```py
N = 1000
p = [True] * (N + 1)
p[0] = p[1] = False
for i in range(2, int(N ** 0.5) + 1):
    if p[i]:
        for j in range(i * i, N + 1, i):
            p[j] = False
F = [0] * (N + 1)
for i in range(1, N + 1):
    F[i] = F[i - 1] + p[i]   # True tính là 1
for L, R in [(1, 10), (10, 100), (0, 1000)]:
    print(L, R, F[R] - (F[L - 1] if L > 0 else 0))
```
> L = 0 thì `F[L - 1]` là `F[-1]`, tức phần tử cuối mảng. Python không báo lỗi nhưng kết quả sai.

## Mảng hiệu
Ngược lại với cộng dồn: cần cộng k vào cả đoạn [l, r] nhiều lần thì chỉ đánh dấu hai đầu, cuối cùng cộng dồn một lượt.
```py
n = 6
D = [0] * (n + 2)
for l, r, k in [(1, 3, 5), (2, 6, 1)]:
    D[l] += k
    D[r + 1] -= k
kq, t = [], 0
for i in range(1, n + 1):
    t += D[i]
    kq.append(t)
print(kq)
```
