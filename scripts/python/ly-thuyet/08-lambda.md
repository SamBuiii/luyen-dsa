# Hàm lambda
chủ đề: Hàm và lý thuyết số
slide: lambda function

## Viết gọn một hàm
`lambda` tạo một hàm không tên, chỉ gồm một biểu thức và tự trả về giá trị của biểu thức đó.
```py
def cong(a, b):
    return a + b

cong2 = lambda a, b: a + b
print(cong(3, 4), cong2(3, 4))
```
Gán lambda vào tên như trên chỉ để dễ hiểu. Thực tế lambda sinh ra để đưa thẳng vào hàm khác.

## Dùng làm khóa sắp xếp
Đây là chỗ dùng nhiều nhất: nói cho `sort` biết so sánh theo cái gì.
```py
a = ["banana", "kiwi", "apple", "fig"]
print(sorted(a, key=lambda s: len(s)))

sv = [("Lan", 8.5), ("An", 9.0), ("Bình", 8.5)]
sv.sort(key=lambda x: (-x[1], x[0]))   # điểm giảm dần, bằng điểm thì theo tên
print(sv)
```

## Với max, min
```py
a = [-9, 4, 7, -2]
print(max(a, key=lambda x: abs(x)))
print(min(["mèo", "hổ", "voi con"], key=len))
```

## Với map và filter
`map` áp một hàm lên từng phần tử, `filter` giữ lại phần tử làm hàm trả về đúng. Cả hai trả về đối tượng lười, muốn xem thì đổi sang list.
```py
a = [1, 2, 3, 4, 5, 6]
print(list(map(lambda x: x * x, a)))
print(list(filter(lambda x: x % 2 == 0, a)))
print([x * x for x in a if x % 2 == 0])   # thường dễ đọc hơn
```
> Trong `map(int, input().split())`, `int` cũng là một hàm được đưa vào `map`, giống hệt cách đưa lambda.
