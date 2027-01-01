# Đọc và ghi file
chủ đề: Đọc ghi file

## Mở file
`open(tên, kiểu)`: `"r"` để đọc, `"w"` để ghi (xóa nội dung cũ), `"a"` để ghi nối vào cuối. Dùng `with` thì file tự đóng khi xong khối lệnh.
```py
with open("diem.txt", "w") as f:
    f.write("Lan 9\n")
    f.write("An 7\n")
with open("diem.txt", "a") as f:
    f.write("Binh 8\n")
with open("diem.txt", "r") as f:
    print(f.read())
```
> `write` không tự xuống dòng, phải tự thêm `\n`. Nó cũng chỉ nhận xâu: ghi số thì viết `f.write(str(x))`.

## Đọc từng dòng
Mỗi dòng đọc được còn dấu xuống dòng ở cuối, nên gọi `strip()`.
```py
with open("ten.txt", "w") as f:
    f.write("  le van an \ntran  binh\n")
with open("ten.txt") as f:
    for dong in f:
        print(" ".join(dong.split()).title())
```
| Viết | Được gì |
| --- | --- |
| `f.read()` | cả file thành một xâu |
| `f.readline()` | một dòng, hết file thì ra xâu rỗng |
| `f.readlines()` | list các dòng |
| `for dong in f` | lần lượt từng dòng, không tốn bộ nhớ |

## Đọc file này, ghi file kia
Khung cho hầu hết bài: đọc hết vào list, xử lý, rồi ghi ra.
```py
with open("so.txt", "w") as f:
    f.write("5 3 8\n1 9\n")

with open("so.txt") as f:
    a = list(map(int, f.read().split()))
a.sort()
with open("kq.txt", "w") as f:
    f.write(" ".join(map(str, a)))

print(open("kq.txt").read())
```
In thẳng vào file bằng `print` cũng được, khỏi lo đổi sang xâu.
```py
with open("kq.txt", "w") as f:
    print("Tổng", 1 + 2, file=f)
    print(*[1, 2, 3], file=f)
print(open("kq.txt").read())
```

## File không tồn tại
Mở để đọc một file không có thì báo `FileNotFoundError`. Muốn chương trình không dừng thì bắt lỗi bằng `try`.
```py
try:
    with open("khong_co.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("Không thấy file")
```

## Nộp bài đọc ghi file trên web này
Trình chấm đặt sẵn file dữ liệu cạnh chương trình, chạy code, rồi lấy file kết quả ra so. Vì vậy phải mở **đúng tên file** trong đề, và nhớ đóng file (dùng `with` là chắc nhất). Phần in ra màn hình không được tính, nhưng vẫn hiện ở tab Chạy thử để bạn kiểm tra.
