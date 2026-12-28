"""Sinh test cho các bài chưa có bộ test (kèm test lớn) và đồng bộ ví dụ với đề. Chạy: python scripts/gen_tests.py"""
import json, os, random, heapq
from collections import deque, Counter, defaultdict
from itertools import permutations, combinations, product
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', 'docs', 'data')
P = {p['code']: p for p in json.load(open(os.path.join(ROOT, 'de.json'), encoding='utf8'))}
R = random.Random(2026); ri = R.randint
J = lambda a, s=' ': s.join(map(str, a))
def rows(s): return [l.split() for l in s.strip().split('\n')]
def ints(s): return iter(map(int, s.split()))

# ---------- lời giải chuẩn: nhận input dạng chuỗi, trả output ----------
def bins(s): return J((J(format(i, f'0{n}b') for i in range(2**n)) for n in list(ints(s))[1:]), '\n')
def perms(s): return J((f'{i}: {J(p)}' for i, p in enumerate(permutations(range(1, int(s)+1)), 1)), '\n')
def prime_comb(s):
    n, k = map(int, s.split()); C = list(combinations(range(1, n+1), k)); sv = bytearray([1])*(len(C)+1); sv[:2] = b'\0\0'[:len(sv[:2])]
    for i in range(2, int(len(C)**.5)+1):
        if sv[i]: sv[i*i::i] = bytes(len(range(i*i, len(sv), i)))
    return J((f'{i}: {J(c)}' for i, c in enumerate(C, 1) if sv[i]), '\n')
QUEENS = [q for q in permutations(range(8)) if len({q[i]+i for i in range(8)}) == 8 == len({q[i]-i for i in range(8)})]
def queens(s):
    it = ints(s); out = []
    for t in range(1, next(it)+1):
        a = [[next(it) for _ in range(8)] for _ in range(8)]; out.append(f'Test {t}: {max(sum(a[i][q[i]] for i in range(8)) for q in QUEENS)}')
    return J(out, '\n')
def tsp_path(s):
    it = ints(s); out = []
    for _ in range(next(it)):
        n = next(it); c = [[next(it) for _ in range(n)] for _ in range(n)]; INF = 10**9; f = [[INF]*n for _ in range(1 << n)]
        for i in range(n): f[1 << i][i] = 0
        for m in range(1 << n):
            for i in range(n):
                v = f[m][i]
                if v < INF:
                    for j in range(n):
                        if not m >> j & 1 and v+c[i][j] < f[m | 1 << j][j]: f[m | 1 << j][j] = v+c[i][j]
        out.append(min(f[-1]))
    return J(out, '\n')
def tour(s):
    it = ints(s); n, m, k = next(it), next(it), next(it); S = [next(it) for _ in range(k)]; g = defaultdict(list)
    for _ in range(m): u, v, c = next(it), next(it), next(it); g[u].append((v, c))
    INF = float('inf')
    def dij(a):
        d = [INF]*(n+1); d[a] = 0; h = [(0, a)]
        while h:
            x, u = heapq.heappop(h)
            if x > d[u]: continue
            for v, c in g[u]:
                if x+c < d[v]: d[v] = x+c; heapq.heappush(h, (x+c, v))
        return d
    d0 = dij(1); D = [dij(x) for x in S]; f = [[INF]*k for _ in range(1 << k)]
    for i in range(k): f[1 << i][i] = d0[S[i]]
    for M in range(1 << k):
        for i in range(k):
            v = f[M][i]
            if v < INF:
                for j in range(k):
                    if not M >> j & 1: f[M | 1 << j][j] = min(f[M | 1 << j][j], v+D[i][S[j]])
    r = min(f[-1][i]+D[i][1] for i in range(k)); return str(-1 if r == INF else r)
def assign(s):  # Hungarian, tối đa
    it = ints(s); out = []
    for _ in range(next(it)):
        n = next(it); a = [[-next(it) for _ in range(n)] for _ in range(n)]; u = [0]*(n+1); v = [0]*(n+1); p = [0]*(n+1); w = [0]*(n+1)
        for i in range(1, n+1):
            p[0] = i; j0 = 0; mn = [10**18]*(n+1); us = [False]*(n+1)
            while True:
                us[j0] = True; i0 = p[j0]; dl = 10**18
                for j in range(1, n+1):
                    if not us[j]:
                        c = a[i0-1][j-1]-u[i0]-v[j]
                        if c < mn[j]: mn[j] = c; w[j] = j0
                        if mn[j] < dl: dl = mn[j]; j1 = j
                for j in range(n+1):
                    if us[j]: u[p[j]] += dl; v[j] -= dl
                    else: mn[j] -= dl
                j0 = j1
                if not p[j0]: break
            while j0: p[j0] = p[w[j0]]; j0 = w[j0]
        out.append(v[0])
    return J(out, '\n')
def pick4(s):
    it = ints(s); out = []; ms = [m for m in range(16) if not m & m >> 1]
    for _ in range(next(it)):
        n = next(it); a = [[next(it) for _ in range(n)] for _ in range(4)]; f = {0: 0}; best = max(map(max, a))  # phải chọn ít nhất 1 ô
        for j in range(n): f = {m: sum(a[i][j] for i in range(4) if m >> i & 1)+max(v for q, v in f.items() if not q & m) for m in ms}
        r = max(f.values()); out.append(r if r > 0 else min(0, best) if best < 0 else max(r, best))
    return J(out, '\n')
def possum(s):
    it = ints(s); n, q = next(it), next(it); p = [0]
    for _ in range(n): p.append(p[-1]+max(0, next(it)))
    return J((-p[next(it)-1]+p[next(it)] for _ in range(q)), '\n')
def comps(s):
    r = rows(s); n, m = map(int, r[0]); g = [list(x[0]) for x in r[1:]]; c = 0
    for i in range(n):
        for j in range(m):
            if g[i][j] == '#':
                c += 1; st = [(i, j)]; g[i][j] = '.'
                while st:
                    x, y = st.pop()
                    for X, Y in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)):
                        if 0 <= X < n and 0 <= Y < m and g[X][Y] == '#': g[X][Y] = '.'; st.append((X, Y))
    return str(c)
def sort4(s):
    it = ints(s); return J((J(sorted(next(it) for _ in range(next(it)))) for _ in range(next(it))), '\n')
def ap(o, a, b):
    if o == '/': q = abs(a)//abs(b); return q if (a < 0) == (b < 0) else -q
    return a+b if o == '+' else a-b if o == '-' else a*b
def expr(s, pre):
    r = rows(s); out = []
    for e in r[2::2]:
        st = []
        for x in (reversed(e) if pre else e):
            if x in '+-*/':
                b, a = st.pop(), st.pop(); 
                if pre: a, b = b, a
                x = ap(x, a, b)
                if abs(x) > 10**18: raise ZeroDivisionError
            st.append(int(x))
        out.append(st[0])
    return J(out, '\n')
def balanced(s):
    it = ints(s); t, n = next(it), next(it); a = [next(it) for _ in range(n)]; mx, mn = deque(), deque(); l = b = 0
    for i, x in enumerate(a):
        while mx and a[mx[-1]] <= x: mx.pop()
        while mn and a[mn[-1]] >= x: mn.pop()
        mx.append(i); mn.append(i)
        while a[mx[0]]-a[mn[0]] > t:
            l += 1
            if mx[0] < l: mx.popleft()
            if mn[0] < l: mn.popleft()
        b = max(b, i-l+1)
    return str(b)
def venus(s):
    it = ints(s); n = next(it); p, d = zip(*((next(it), next(it)) for _ in range(n)))
    def ok(g):  # g[i]: lượng xăng dư khi rời trạm i tới trạm kế tiếp
        S = [0]
        for x in g+g: S.append(S[-1]+x)
        q = deque(); r = [False]*n
        for i in range(2*n, 0, -1):
            while q and S[q[-1]] >= S[i]: q.pop()
            q.append(i)
            if q[0] > i+n-1: q.popleft()
            if i <= n: r[i-1] = S[q[0]] >= S[i-1]
        return r
    A = ok([p[i]-d[i] for i in range(n)]); B = ok([p[i]-d[i-1] for i in range(n-1, -1, -1)])[::-1]
    return J(('YES' if x or y else 'NO' for x, y in zip(A, B)), '\n')
def robot(s):
    it = ints(s); out = []
    for _ in range(next(it)):
        a = (next(it), next(it)); b = (next(it), next(it)); c = {}
        for _ in range(next(it)):
            x, l, r = next(it), next(it), next(it)
            for y in range(l, r+1): c[x, y] = -1
        c[a] = 0; q = deque([a])
        while q:
            x, y = q.popleft()
            for X, Y in product((x-1, x, x+1), (y-1, y, y+1)):
                if c.get((X, Y)) == -1: c[X, Y] = c[x, y]+1; q.append((X, Y))
        out.append(c.get(b, -1))
    return J(out, '\n')
def inorder(s):
    out = []
    for a in rows(s)[2::2]:
        r, st, i = [], [], 0
        while st or i < len(a):
            while i < len(a): st.append(i); i = 2*i+1
            i = st.pop(); r.append(a[i]); i = 2*i+2
        out.append(J(r))
    return J(out, '\n')
def upto(S, K):
    if K < 0: return 0
    f = {0: 1}
    for ch in S:
        g = defaultdict(int)
        for h, v in f.items():
            if ch != ')' and h < K: g[h+1] += v
            if ch != '(' and h: g[h-1] += v
        f = g
    return f.get(0, 0)
def depthk(s): k, S = s.split(); return str(upto(S, int(k))-upto(S, int(k)-1))
def anyk(s): return str(upto(s.strip(), 999))
def div7(s):  # tham lam: khối toàn 7 dài k cho k(k+1)/2 cặp, ngăn cách bằng tiền tố dư mới -> chỉ để in 1 đáp án mẫu
    n = int(s); return next(x for L in range(1, 8) for x in map(''.join, product('123456789', repeat=L)) if cnt7(x) == n) if n < 12 else str(n)
def cnt7(x):
    c = Counter([0]); r = 0; p = 1; t = 0
    for ch in reversed(x): r = (r+int(ch)*p) % 7; p = p*10 % 7; t += c[r]; c[r] += 1
    return t
def digsum(s):  # OLP298: tổng chữ số nhỏ nhất = tổng - 9 * số lần nhớ nhiều nhất
    A, B = s.split()
    if len(A) < len(B): A, B = B, A
    ca = [A.count(str(i)) for i in range(10)]; cb = [B.count(str(i)) for i in range(10)]; tot = sum(i*(ca[i]+cb[i]) for i in range(10)); best = 0; mk = min(ca[9], len(A)-len(B))
    for k in {0, mk, max(0, mk-1), mk//2}:
        for x, y in product(range(1, 10), repeat=2):
            a, b = ca[:], cb[:]; a[9] -= k; a[x] -= 1; b[y] -= 1
            if x+y < 10 or min(a) < 0 or min(b) < 0: continue
            m = 1
            for u in range(1, 10):  # ghép chữ số nhỏ của a với chữ số nhỏ nhất đủ dùng của b, xét a giảm dần
                u = 10-u
                for v in range(9-u, 10):
                    q = min(a[u], b[v]); m += q; a[u] -= q; b[v] -= q
            best = max(best, m+k)
    return str(tot-9*best)
def compl(s):
    it = ints(s); n, m = next(it), next(it); bad = defaultdict(set)
    for _ in range(m): u, v = next(it), next(it); bad[u].add(v); bad[v].add(u)
    left = set(range(2, n+1)); cur = {1: 1}
    while cur:
        nx = [v for v in left if len(bad[v]) < len(cur) or any(u not in bad[v] for u in cur)]; tot = sum(cur.values())
        new = {v: (tot-sum(cur.get(u, 0) for u in bad[v])) % (10**9+7) for v in nx}; left.difference_update(nx)
        if n in new: return str(new[n])
        cur = new
    return '-1'
def rot(s):
    it = ints(s); n = next(it); A = [complex(next(it), next(it)) for _ in range(n)]; B = [complex(next(it), next(it)) for _ in range(n)]
    if n == 1: return 'Yes'
    e = A[1]-A[0]; L = abs(e)**2
    for i, j in permutations(range(n), 2):
        z = B[j]-B[i]
        if round(abs(z)**2) == round(L):
            w = z*e.conjugate(); T = {(round((q-B[i]).real*L), round((q-B[i]).imag*L)) for q in B}
            if all((round(((p-A[0])*w).real), round(((p-A[0])*w).imag)) in T for p in A): return 'Yes'
    return 'No'

# ---------- sinh dữ liệu ----------
def T(cases): return f'{len(cases)}\n'+J(cases, '\n')
def arr(n, l, h): return J(ri(l, h) for _ in range(n))
def mat(n, m, l, h): return J((arr(m, l, h) for _ in range(n)), '\n')
def tree(ops, pre, lo=-20, hi=20):
    def go(k):
        if not k: return [str(ri(lo, hi) or 1)]
        l = ri(0, k-1); a, b = go(l), go(k-1-l); o = R.choice('+-*/' if k < 4 else '+-'); return [o]+a+b if pre else a+b+[o]
    while True:
        e = go(ops); s = f'1\n{len(e)}\n{J(e)}'
        try: expr(s, pre); return f'{len(e)}\n{J(e)}'
        except ZeroDivisionError: pass
def lines(k, X, Y, w): return J((f'{x} {l} {l+ri(0, w)}' for x, l in ((ri(0, X), ri(0, Y)) for _ in range(k))), '\n')
def rob(k, X, Y, w):
    L = lines(k, X, Y, w).split('\n'); a, b = (R.choice(L).split() for _ in '12'); return f'{a[0]} {a[1]} {b[0]} {b[2]}\n{k}\n'+J(L, '\n')
def graph(n, m, k, c): return f'{n} {m} {k}\n{J(R.sample(range(2, n+1), k))}\n'+J((f'{u} {v} {ri(1, c)}' for u, v in (R.sample(range(1, n+1), 2) for _ in range(m))), '\n')
def cut(n, m, extra=()):
    S = {tuple(sorted(e)) for e in extra}
    while len(S) < m: S.add(tuple(sorted(R.sample(range(1, n+1), 2))))
    return f'{n} {len(S)}\n'+J((J(e) for e in S), '\n')
def br(n, q):
    s = []; h = 0
    for i in range(n): o = h == 0 or (h < n-i and R.random() < .5); s.append('(' if o else ')'); h += 1 if o else -1
    for i in R.sample(range(n), min(q, n)): s[i] = '?'
    return J(s, '')
def pts(n, mode):
    A = set()
    while len(A) < n: A.add(complex(ri(-4, 4), ri(-4, 4)))
    A = list(A); B = [a*1j**ri(1, 1)+complex(2, -1) for a in A] if mode else [a.conjugate() for a in A]; R.shuffle(B)
    return f'{n}\n'+J((f'{int(z.real)} {int(z.imag)}' for z in A+B), '\n')
def dg(n, w='123456789'): return J(R.choices(w, k=n), '')
walk = [10**6]
for _ in range(199999): walk.append(max(1, walk[-1]+ri(-50, 50)))
def st(n, hi, bal):
    d = [ri(1, hi) for _ in range(n)]; p = [max(1, x+ri(-hi//4, hi//4)) for x in d]; p[ri(0, n-1)] += max(0, sum(d)-sum(p))+bal; return f'{n}\n'+J((f'{x} {y}' for x, y in zip(p, d)), '\n')
GEN = {
 'DSA11046': (bins, [T([1, 4]), T([5, 6, 7]), T([10]), T([15])]),
 'DSA_P002': (perms, ['2', '4', '5', '8']),
 'DSA_P023': (prime_comb, ['6 2', '7 4', '10 5', '3 2', '19 9']),
 'DSA_P016': (queens, [T([mat(8, 8, 0, 100) for _ in range(k)]) for k in (1, 3, 20)]),
 'DSA_P029': (tsp_path, [T([f'{n}\n{mat(n, n, 1, h)}' for n in ns]) for ns, h in (((5, 5, 6), 20), ((8, 9), 1000), ((15, 15), 10000))]),
 'DSA_P035': (tour, [graph(6, 15, 3, 20), graph(8, 9, 3, 10), graph(50, 400, 6, 1000), graph(1000, 20000, 12, 10**9), graph(1000, 100000, 14, 10**9)]),
 'DSA_P039': (assign, [T([f'{n}\n{mat(n, n, 1, h)}' for n in ns]) for ns, h in (((2, 3, 4), 9), ((7, 8), 1000), ((20,)*20, 10**6))]),
 'DSA_P040': (pick4, [T([f'{n}\n{mat(4, n, l, h)}' for n in ns]) for ns, l, h in (((1, 2, 5), -9, 9), ((3, 1), -9, -1), ((100, 200), -100, 100), ((10000,)*8, -10000, 10000))]),
 'DSA_P296': (possum, [f'{n} {q}\n{arr(n, -h, h)}\n'+J((J(sorted((ri(1, n), ri(1, n)))) for _ in range(q)), '\n') for n, q, h in ((1, 1, 5), (10, 8, 9), (1000, 1000, 10**5), (10**5, 10**5, 10**5))]),
 'DSA_P011': (comps, [f'{n} {m}\n'+J((J(R.choices('.#', (1-d, d), k=m), '') for _ in range(n)), '\n') for n, m, d in ((1, 1, 1), (4, 7, .5), (30, 40, .4), (700, 700, .6), (500, 900, .97))]),
 'DSA_P200': (sort4, [T([f'{n}\n{arr(n, l, 9999)}' for n in ns]) for ns, l in (((1, 5, 8), 1), ((1000, 777), 1000), ((10**5,)*2, 1000), ((3*10**5,), 1000))]),
 'DSA07025': (lambda s: expr(s, False), [T([tree(k, False) for k in ks]) for ks in ((0, 1, 2), (3, 4, 5, 6), (30, 60), (499,)*8)]),
 'DSA07031': (lambda s: expr(s, True), [T([tree(k, True) for k in ks]) for ks in ((0, 1, 2), (3, 4, 5, 6), (30, 60), (499,)*8)]),
 'DSADQ01': (balanced, ['3 9\n5 1 3 5 8 6 6 9 10', '0 5\n2 2 2 1 1', f'10 30\n{arr(30, 1, 30)}', f'100 2000\n{arr(2000, 1, 300)}', f'{2*10**9} 100000\n{arr(100000, 1, 2*10**9)}', f'3000 200000\n{J(walk)}']),
 'DSADQ02': (venus, ['5\n3 1\n1 2\n5 2\n0 1\n5 4', st(6, 9, 0), st(20, 30, 1), st(1000, 1000, 5), st(10**5, 9000, 0)]),
 'DSA_P097': (robot, [T([rob(6, 4, 6, 3), rob(8, 5, 6, 2)]), T([rob(40, 12, 12, 4) for _ in range(5)]), T([rob(300, 60, 60, 12) for _ in range(5)]), T([rob(2500, 200, 200, 20), f'{10**9} 0 {10**9} 60000\n1\n{10**9} 0 60000'])]),
 'DSA_P213': (inorder, [T([f'{n}\n{arr(n, 0, h)}' for n in ns]) for ns, h in (((1, 2, 3), 9), ((7, 12, 15), 99), ((10000, 9999, 8191, 8192), 10000))]),
 'OLP048': (depthk, ['1\n??', '3\n??????', '2\n(', f'3\n{br(12, 8)}', f'5\n{br(20, 14)}', f'12\n{br(200, 45)}', f'9\n{br(200, 60)}']),
 'OLP287': (anyk, ['??', ')(', '???', br(12, 8), br(20, 16), br(200, 50), br(200, 60)]),
 'OLP294': (div7, ['5', '10', '28', '999', '123456', '1000000']),
 'OLP298': (digsum, ['5\n5', '9\n1', '19\n9', '999\n1', f'{dg(6)}\n{dg(6)}', f'{dg(30, "1234")}\n{dg(25, "1259")}', f'{dg(1000)}\n{dg(700)}', f'{dg(10**5)}\n{dg(10**5)}', f'{dg(10**5, "12999")}\n{dg(6*10**4, "123459")}']),
 'OLP299': (compl, ['2 0', '2 1\n1 2', cut(5, 4, [(1, 5)]), cut(8, 16, [(1, 8)]), cut(700, 200000, [(1, 700)]), cut(200000, 200000, [(1, 200000)]), '200000 199998\n'+J((f'1 {i}' for i in range(3, 200001)), '\n')]),
 'OLP301': (rot, ['1\n0 0\n5 5', pts(4, 1), pts(5, 0), pts(30, 1), pts(30, 0), pts(80, 1), pts(80, 0)]),
}
nz = lambda s: s.split()
if __name__ == '__main__':
    for code, (sol, gens) in GEN.items():
        smp = [(s['input'], s['output']) for s in P[code]['samples']]
        for i, o in smp:
            got = sol(i)
            if code == 'OLP294': assert cnt7(o) == int(i) == cnt7(got)
            elif code == 'OLP298': x, y = map(int, o.split()); assert sum(map(int, str(x+y))) == int(got), (code, i, got)
            else: assert nz(got) == nz(o), (code, i, o, got)
        t = [dict(sample=True, input=i, output=sol(i) if code == 'OLP298' else o) for i, o in smp]+[dict(sample=False, input=g, output=sol(g)) for g in gens]
        json.dump(t, open(os.path.join(ROOT, 'tests', code+'.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
        print(code, len(t), 'test, ví dụ khớp', len(smp), '| input lớn nhất', max(len(x['input']) for x in t)//1024, 'KB', flush=True)
    json.dump(sorted(GEN), open(os.path.join(HERE, 'tests_full.json'), 'w'))  # các bài có test chạm giới hạn đề
    for code, p in P.items():  # ví dụ trong đề luôn là test đầu tiên
        f = os.path.join(ROOT, 'tests', code+'.json'); t = json.load(open(f, encoding='utf8')); miss = [s for s in p['samples'] if not any(nz(x['input']) == nz(s['input']) for x in t)]
        if miss:
            for x in t: x['sample'] = False
            json.dump([dict(sample=True, **s) for s in miss]+t, open(f, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print('đồng bộ ví dụ', code)
    print('bài có test:', len(os.listdir(os.path.join(ROOT, 'tests'))), '/', len(P))
