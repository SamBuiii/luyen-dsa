# Dictionary
chủ đề: Set và dictionary
slide: dictionary

## Cặp khóa và giá trị
Dictionary tra giá trị theo khóa, giống tra từ điển. Khóa không trùng nhau. Tra, thêm, xóa đều rất nhanh.
```py
diem = {"Lan": 9, "An": 7}
diem["Bình"] = 8      # thêm
diem["An"] = 10       # sửa
print(diem["Lan"], diem, len(diem))
del diem["Lan"]
print("Lan" in diem, "An" in diem)
```
Tra khóa không có sẽ báo `KeyError`. Dùng `get` để đưa ra giá trị thay thế.
```py
d = {"a": 1}
print(d.get("a", 0), d.get("z", 0))
```

## Đếm số lần xuất hiện
Đây là việc hay gặp nhất với dictionary, nên thuộc lòng đoạn này.
```py
a = [3, 1, 3, 7, 1, 3]
d = {}
for x in a:
    d[x] = d.get(x, 0) + 1
print(d)
for x in sorted(d):
    print(x, d[x])
```
`Counter` làm sẵn việc đó.
```py
from collections import Counter
c = Counter("mississippi")
print(c["s"], c["z"], c.most_common(2))
```

## Duyệt
Từ Python 3.7, dictionary giữ đúng thứ tự thêm vào. Muốn in theo thứ tự xuất hiện thì cứ duyệt thẳng.
```py
d = {"c": 3, "a": 1, "b": 2}
for k in d:
    print(k, d[k], end="; ")
print()
for k, v in d.items():
    print(k, v, end="; ")
print()
print(list(d.keys()), list(d.values()), sum(d.values()))
```
> Đang duyệt thì đừng thêm hay xóa khóa của chính nó. Duyệt trên bản sao: `for k in list(d)`.

## Sắp xếp và tìm lớn nhất
```py
d = {"táo": 3, "cam": 5, "nho": 3}
print(sorted(d.items(), key=lambda x: (-x[1], x[0])))
print(max(d, key=d.get))
```
Cần khóa nhỏ nhất trong số các khóa có tần suất lớn nhất thì sắp xếp như trên rồi lấy phần tử đầu.

## Gom nhóm
Giá trị có thể là list. `defaultdict(list)` tự tạo list rỗng khi gặp khóa mới.
```py
from collections import defaultdict
nhom = defaultdict(list)
for tu in ["an", "bình", "ánh", "bảo", "anh"]:
    nhom[len(tu)].append(tu)
print(dict(nhom))
```
