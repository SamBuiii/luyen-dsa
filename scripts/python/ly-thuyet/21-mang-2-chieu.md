# Mảng hai chiều
chủ đề: Mảng 2 chiều
slide: mảng hai chiều

## List của các list
`a[i]` là cả hàng i, `a[i][j]` là ô ở hàng i, cột j, đều tính từ 0. Đoạn nhập dưới đây dùng lại ở mọi bài ma trận.
```py
n, m = map(int, input().split())
a = [list(map(int, input().split())) for _ in range(n)]
print(a)
print(a[0], a[1][2], len(a), len(a[0]))
for hang in a:
    print(*hang)
```
```in
2 3
1 2 3
4 5 6
```

## Theo hàng, theo cột
Hàng là một list nên dùng thẳng `sum`, `max`. Cột thì phải gom từng phần tử.
```py
a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print([sum(h) for h in a])
print([sum(a[i][j] for i in range(3)) for j in range(3)])
print(max(max(h) for h in a))
```

## Đường chéo ma trận vuông
| Vị trí | Điều kiện |
| --- | --- |
| đường chéo chính | i == j |
| đường chéo phụ | i + j == n - 1 |
| tam giác trên | i <= j |
| tam giác dưới | i >= j |

```py
a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
n = 3
print(sum(a[i][i] for i in range(n)), sum(a[i][n - 1 - i] for i in range(n)))
```
> n lẻ thì ô chính giữa nằm trên cả hai đường chéo. Cộng chung hai đường thì nhớ trừ đi một lần.

## Chuyển vị và nhân ma trận
Chuyển vị đổi hàng thành cột. Nhân A cỡ n × m với B cỡ m × p: ô (i, j) là tổng của A[i][k] × B[k][j].
```py
a = [[1, 2, 3], [4, 5, 6]]
t = [[a[i][j] for i in range(2)] for j in range(3)]
print(t, [list(c) for c in zip(*a)])

def nhan(a, b):
    n, m, p = len(a), len(b), len(b[0])
    return [[sum(a[i][k] * b[k][j] for k in range(m)) for j in range(p)] for i in range(n)]
print(nhan(a, t))
```

## Các ô xung quanh
Để sẵn độ dời của các ô kề, rồi kiểm tra không ra ngoài bảng.
```py
a = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
n = m = 3
KE = [(-1, 0), (1, 0), (0, -1), (0, 1)]
def ke(i, j):
    return [a[i + x][j + y] for x, y in KE if 0 <= i + x < n and 0 <= j + y < m]
print(ke(1, 1), ke(0, 0))
```
> Thiếu điều kiện `i + x >= 0` thì chỉ số -1 vẫn chạy, nhưng lấy nhầm ô ở cuối bảng.

## Loang
Đếm số miền gồm các ô 1 chung cạnh: gặp ô 1 thì tăng đếm, rồi lan ra xóa hết cả miền đó.
```py
import sys
sys.setrecursionlimit(20000)
a = [[1, 1, 0, 0], [0, 1, 0, 1], [0, 0, 0, 1], [1, 0, 0, 0]]
n, m = 4, 4
def loang(i, j):
    a[i][j] = 0
    for x, y in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        u, v = i + x, j + y
        if 0 <= u < n and 0 <= v < m and a[u][v] == 1:
            loang(u, v)
dem = 0
for i in range(n):
    for j in range(m):
        if a[i][j] == 1:
            dem += 1
            loang(i, j)
print(dem)
```

## Đường đi tốt nhất
Chỉ được đi sang phải hoặc xuống dưới: muốn tới ô (i, j) thì phải qua ô trên hoặc ô bên trái. Cộng dần từ góc trên.
```py
a = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
n = m = 3
d = [[0] * m for _ in range(n)]
for i in range(n):
    for j in range(m):
        tren = d[i - 1][j] if i else 0
        trai = d[i][j - 1] if j else 0
        d[i][j] = a[i][j] + max(tren, trai)
print(d[n - 1][m - 1], d)
```
