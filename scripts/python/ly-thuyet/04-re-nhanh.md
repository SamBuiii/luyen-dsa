# Câu lệnh rẽ nhánh
chủ đề: Rẽ nhánh
slide: cấu trúc rẽ nhánh

## if, else
Sau `if` là điều kiện rồi dấu hai chấm. Khối lệnh bên trong thụt vào 4 dấu cách. `else` chạy khi điều kiện sai.
```py
n = int(input())
if n % 2 == 0:
    print("chẵn")
else:
    print("lẻ")
```
```in
7
```
> So sánh bằng dùng hai dấu `==`. Viết `if n = 5` là lỗi cú pháp.

## Nhiều nhánh với elif
Python xét từ trên xuống, gặp điều kiện đúng đầu tiên thì chạy nhánh đó rồi bỏ qua phần còn lại. Vì vậy các nhánh sau không cần nhắc lại điều kiện của nhánh trước.
```py
diem = float(input())
if diem >= 8:
    print("Giỏi")
elif diem >= 6.5:
    print("Khá")
elif diem >= 5:
    print("Trung bình")
else:
    print("Yếu")
```
```in
7.5
```
Thử đổi `elif` thành `if` rồi chạy lại: một điểm sẽ bị in nhiều dòng, vì mỗi `if` là một lần xét riêng.

## Nối điều kiện
```py
nam = int(input())
if nam % 400 == 0 or (nam % 4 == 0 and nam % 100 != 0):
    print("năm nhuận")
else:
    print("không nhuận")
```
```in
2024
```
Phủ định một điều kiện dài thì nhớ quy tắc: `not (A and B)` là `not A or not B`. Ngoài đoạn [1, 12] nghĩa là `x < 1 or x > 12`.

## if viết gọn
Chọn một trong hai giá trị thì viết trên một dòng.
```py
a, b = 7, 12
lon = a if a > b else b
print(lon)
print("YES" if lon % 2 == 0 else "NO")
```

## Những giá trị coi như sai
Số 0, xâu rỗng `""`, list rỗng `[]`, `None` đều được coi là `False` khi đặt trong `if`.
```py
for x in [0, 5, "", "a", [], [0]]:
    print(repr(x), "đúng" if x else "sai")
```
