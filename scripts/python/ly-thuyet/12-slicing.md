# Cắt list (slicing)
chủ đề: Mảng 1 chiều
slide: list slicing

## Cú pháp
`a[đầu:cuối:bước]` lấy từ chỉ số đầu tới **trước** chỉ số cuối. Bỏ trống đầu là từ đầu list, bỏ trống cuối là tới hết.
```py
a = [10, 20, 30, 40, 50, 60]
print(a[1:4])
print(a[:3], a[3:])
print(a[::2], a[1::2])
```
Kết quả là một list mới. `a[l:r + 1]` là đoạn từ l tới r, tính cả hai đầu.

## Chỉ số âm
Đếm từ cuối lên: -1 là phần tử cuối. Rất tiện để lấy k phần tử cuối hoặc bỏ phần tử cuối.
```py
a = [10, 20, 30, 40, 50, 60]
print(a[-3:], a[:-1], a[-4:-2])
```

## Lật ngược
```py
a = [1, 2, 3, 4]
print(a[::-1])
print(a == a[::-1], [1, 2, 1] == [1, 2, 1][::-1])
s = "madam"
print(s == s[::-1])
```
Xâu cũng cắt được y như list, nên kiểm tra đối xứng chỉ cần một dòng.

## Thay, chèn, xóa cả đoạn
```py
a = [1, 2, 3, 4, 5]
a[1:3] = [20, 30, 35]
print(a)
a[:0] = [0]          # chèn vào đầu
print(a)
a[2:4] = []          # xóa
print(a)
del a[-2:]
print(a)
```

## Cắt thì không báo lỗi
Chỉ số vượt quá độ dài khi cắt chỉ cho ra ít phần tử hơn. Còn `a[10]` thì báo lỗi.
```py
a = [1, 2, 3]
print(a[1:100], a[5:])
```
> Mỗi lần cắt là một lần sao chép. Cắt trong vòng lặp dài (`sum(a[i:i + k])` với mọi i) sẽ rất chậm, hãy dùng cửa sổ trượt hoặc mảng cộng dồn.
