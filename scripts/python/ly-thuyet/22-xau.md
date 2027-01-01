# Xâu ký tự
chủ đề: Xâu ký tự
slide: string

## Xâu không sửa được
Xâu truy cập và cắt như list, nhưng không gán được từng ký tự. Muốn sửa thì tạo xâu mới, hoặc đổi sang list rồi ghép lại.
```py
s = "python"
print(s[0], s[-1], s[1:4], s[::-1], len(s))
s = "P" + s[1:]
print(s)
a = list(s)
a[-1] = "N"
print("".join(a))
```

## Chữ hoa, chữ thường, loại ký tự
| Hàm | Làm gì |
| --- | --- |
| `s.upper()`, `s.lower()` | viết hoa, viết thường tất cả |
| `s.title()` | viết hoa chữ đầu mỗi từ |
| `s.isdigit()`, `s.isalpha()`, `s.isalnum()` | toàn số, toàn chữ, chữ hoặc số |
| `s.isupper()`, `s.islower()` | đang là hoa, đang là thường |

```py
s = "Ha Noi 36 pho"
print(s.upper(), s.lower(), s.title(), sep=" | ")
print(sum(c.isdigit() for c in s), sum(c.isalpha() for c in s))
```

## Tìm, thay, bỏ
```py
s = "xin chao chao"
print("chao" in s, s.find("chao"), s.find("zz"), s.count("chao"))
print(s.replace("chao", "hello"))
print("[" + "  a b  ".strip() + "]")
print(s.startswith("xin"), s.endswith("o"))
```
> Các hàm này trả về xâu mới chứ không đổi s. Muốn đổi thì gán lại: `s = s.replace(...)`.

## Tách và ghép
`split()` không ghi gì thì cắt theo mọi khoảng trắng và tự bỏ khoảng trắng thừa. `"x".join(a)` ghép các xâu trong a, đặt x ở giữa.
```py
s = "  nguyen   van  a "
a = s.split()
print(a, " ".join(a), len(a))
print("2024-05-17".split("-"), "a,b,,c".split(","))
print(" ".join(w.capitalize() for w in a))
```
Một dòng `" ".join(s.split())` là đủ để chuẩn hóa khoảng trắng.

## Mã của ký tự
Máy lưu ký tự bằng số. `ord` lấy số đó, `chr` làm ngược lại. Chữ `a` là 97, `A` là 65, `0` là 48.
```py
print(ord("a"), ord("A"), ord("0"), chr(98))
print(chr((ord("z") - 97 + 1) % 26 + 97))
print(int("7") + 1, ord("7") - ord("0") + 1)
```

## Đếm ký tự
```py
s = "abracadabra"
d = {}
for c in s:
    d[c] = d.get(c, 0) + 1
for c in sorted(d):
    print(c, d[c])
```

## Số rất lớn là xâu
Số vài trăm chữ số thì đọc vào dạng xâu rồi dùng dấu hiệu chia hết: chia hết cho 3 xét tổng chữ số, chia hết cho 4 xét hai chữ số cuối.
```py
s = "123456789012345678901234567890"
print(sum(map(int, s)) % 3 == 0, int(s[-2:]) % 4 == 0)
```
> Python đổi được số rất dài bằng `int(s)`, nhưng quá 4300 chữ số thì báo lỗi.

## Ghép xâu trong vòng lặp dài
`s += c` mỗi lần tạo một xâu mới. Xâu dài thì gom vào list rồi `join` một lần cho nhanh.
```py
a = []
for i in range(1, 11):
    a.append(str(i))
print("".join(a))
```
