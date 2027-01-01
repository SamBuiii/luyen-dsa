# Đồ dùng chung để sinh input cho các bài Python. Mỗi bài khai báo một dòng bằng B(chủ đề, số bài, độ khó, [input tự chọn], hàm sinh, số test sinh)
import random
r = random.Random(28)
BANG = {}
def B(ch, n, lv, E=(), g=None, k=6, ms=2000, so=None, nho=False):
    """E: các input viết tay (số biên, trường hợp dễ sai). g(i): sinh input thứ i, i tăng thì số liệu lớn dần.
    ms: giới hạn giờ. so: 'dong' là so từng dòng, giữ cả dấu cách đầu dòng. nho: test chưa chạm giới hạn của đề"""
    assert (ch, n) not in BANG, (ch, n)
    BANG[ch, n] = dict(lv=lv, E=[str(x) for x in E], g=g, k=k, ms=ms, so=so, nho=nho)
R = lambda a, b: r.randint(int(a), int(b))
def T(*a): return ' '.join(map(str, a))                     # một dòng
def L(*a): return '\n'.join(map(str, a))                     # nhiều dòng
def A(n, a, b): return [R(a, b) for _ in range(n)]           # mảng ngẫu nhiên
def N(a): return f'{len(a)}\n{T(*a)}'                        # n rồi mảng
def tests(a): return L(len(a), *a)                           # T rồi T bộ test
def cap(i, k, lo, hi): return max(lo, min(hi, int(lo * (hi / lo) ** (i / max(1, k - 1))))) # cỡ lớn dần từ lo đến hi
def sang(n):
    p = bytearray([1]) * (n + 1); p[0:2] = b'\0\0'
    for i in range(2, int(n ** .5) + 1):
        if p[i]: p[i * i::i] = bytes(len(range(i * i, n + 1, i)))
    return [i for i in range(n + 1) if p[i]]
P = sang(1000000)
CH = 'abcdefghijklmnopqrstuvwxyz'
def W(n, s=CH): return ''.join(r.choice(s) for _ in range(n)) # chuỗi ngẫu nhiên
