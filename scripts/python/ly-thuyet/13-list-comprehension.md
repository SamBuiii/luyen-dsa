# List comprehension
chủ đề: Mảng 1 chiều
slide: list comprehension

## Tạo list trong một dòng
Cú pháp: `[biểu thức for x in dãy]`. Đọc là: lấy biểu thức với mỗi x trong dãy.
```py
a = []
for i in range(1, 6):
    a.append(i * i)
b = [i * i for i in range(1, 6)]
print(a, b, a == b)
```

## Lọc bằng if
`if` đặt ở **cuối** dùng để chọn phần tử nào được giữ.
```py
a = [5, -2, 8, -7, 0]
print([x for x in a if x > 0])
print([c for c in "a1b22c" if c.isdigit()])
```

## Chọn giá trị bằng if else
`if else` đặt ở **đầu** dùng để quyết định ghi gì, không bỏ phần tử nào.
```py
a = [5, -2, 8, -7, 0]
print([x if x > 0 else 0 for x in a])
```
> Nhầm vị trí là lỗi cú pháp: `[x for x in a if x > 0 else 0]` không chạy được.

## Hai vòng for
Viết theo đúng thứ tự như khi lồng vòng lặp: vòng ngoài trước, vòng trong sau.
```py
print([(i, j) for i in range(1, 4) for j in range(i, 4)])
a = [[1, 2], [3, 4], [5]]
print([x for hang in a for x in hang])
```

## Tạo ma trận
```py
n, m = 2, 3
a = [[0] * m for _ in range(n)]
a[0][0] = 7
print(a)
sai = [[0] * m] * n
sai[0][0] = 7
print(sai)
```
Cách thứ hai lặp lại **cùng một** hàng, sửa một chỗ là mọi hàng đổi theo.

## Set, dictionary và biểu thức sinh
Đổi ngoặc vuông thành ngoặc nhọn thì ra set hoặc dictionary. Bỏ hẳn ngoặc vuông khi đưa vào `sum`, `any`, `all` để khỏi tạo list tạm.
```py
print({x % 3 for x in range(10)})
print({x: x * x for x in range(4)})
print(sum(x * x for x in range(1, 101)))
print(all(x > 0 for x in [1, 2, 3]), any(x < 0 for x in [1, 2, 3]))
```
