# Dựng dữ liệu phần Python: chạy bộ sinh input, lấy output từ lời giải, ghi docs/data/python/. Chạy: python scripts/python/dung.py [chu] [chủ đề[.bài] ...]
# Đề thô lấy từ data/raw/python/tho.json (do tach.py tách ra từ PDF, không đưa lên mạng)
import sys, os, json, re, math, subprocess, tempfile, time, shutil, concurrent.futures as cf
sys.stdout.reconfigure(encoding='utf-8'); D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(os.path.dirname(D)); sys.path.insert(0, D)
from chung import BANG, r
import b03_04, b05_08, b10_13, b14_15
from loi import NOTE, GOI, THEM, sach, dong, ma
THO = json.loads(open(G + '/data/raw/python/tho.json', encoding='utf-8').read().replace('\u00a0', ' ')); RA = G + '/docs/data/python'; os.makedirs(RA + '/tests', exist_ok=True)
CO = {(o['ch'], o['n']) for o in THO}; TD = {o['ch']: {8: 'Cộng dồn, sàng nguyên tố'}.get(o['ch'], o['topic']) for o in THO}; chon = [x for x in sys.argv[1:] if x != 'chu']; CHU = 'chu' in sys.argv # chu: chỉ viết lại đề, gợi ý, lời dặn; giữ nguyên bộ test đã có
GH = {(14, 13): ['1 ≤ N ≤ 40'], (14, 30): ['1 ≤ N ≤ 1000']} # giới hạn bổ sung cho đề thiếu
def chay(src, inp, tep, han=40):
    with tempfile.TemporaryDirectory() as w:
        open(w + '/main.py', 'w', encoding='utf-8').write(src)
        if tep: open(w + '/' + tep[0], 'w', encoding='utf-8', newline='\n').write(inp + '\n')
        t = time.perf_counter(); p = subprocess.run([sys.executable, '-X', 'utf8', 'main.py'], cwd=w, input='' if tep else inp + '\n', capture_output=True, text=True, encoding='utf-8', timeout=han); t = time.perf_counter() - t
        out = p.stdout
        if tep and os.path.exists(w + '/' + tep[1]): out = open(w + '/' + tep[1], encoding='utf-8').read()
        return re.sub(r'[ \t]+$', '', out, flags=re.M).strip('\n'), p.stderr if p.returncode else '', t
def y(a): return a[0] if len(a) == 1 and not a[0].startswith('- ') else '\n'.join('- ' + x.removeprefix('- ') for x in a)
def de(o):
    k = o['ch'], o['n']; f = lambda a: [dong(x, o, CO, TD) for x in a]; s = ['\n\n'.join(f(o['de']))]
    gh = GH.get(k) or [x for x in o['Giới hạn'] if not re.search(r'Video|không ghi giới hạn', x)]
    s.append('**Input:**\n' + y(f(o['Nhập']) + [f'**Ràng buộc:** {x}' for x in f(gh)][:1] + f(gh)[1:])); s.append('**Output:**\n' + y(f(o['Xuất']) + ([THEM[k]] if k in THEM else [])))
    return '\n\n'.join(s)
def lam(o):
    k = o['ch'], o['n']; b = BANG[k]
    if CHU: b['ms'] = CU[ma(*k)]['timeLimitMs']; return o, [dict(x, t=0) for x in json.load(open(f'{RA}/tests/{ma(*k)}.json', encoding='utf-8'))], []
    tep = None if o['cot'][0] == 'Nhập mẫu' else o['cot']; loi = []; bo = []
    for i, x in enumerate(o['samples'] and [s[0] for s in o['samples']] + b['in']):
        x = '\n'.join(l.rstrip() if b['so'] != 'dong' else l for l in str(x).strip('\n').split('\n'))
        if x in [t['input'] for t in bo]: continue
        try: out, err, t = chay(o['sol'][0], x, tep)
        except subprocess.TimeoutExpired: loi.append(f'test {i}: QUÁ 40 GIÂY'); continue
        if err: loi.append(f'test {i} lỗi: {err[-250:]}\n   input: {x[:150]!r}'); continue
        if not out: loi.append(f'test {i} không in gì, input {x[:100]!r}')
        for j, s in enumerate(o['sol'][1:], 2):
            try: o2, e2, t2 = chay(s, x, tep)
            except subprocess.TimeoutExpired: loi.append(f'cách {j} test {i}: QUÁ 40 GIÂY'); continue
            if o2.split() != out.split(): loi.append(f'cách {j} test {i} LỆCH: input {x[:200]!r}\n   1: {out[:150]!r}\n   2: {o2[:150]!r} {e2[-150:]}')
        bo.append(dict(sample=i < len(o['samples']), input=x, output=out, t=t))
    return o, bo, loi
if __name__ == '__main__':
    CU = {p['code']: p for p in json.load(open(RA + '/de.json', encoding='utf-8'))} if CHU else {}
    viec = []
    for o in THO:
        k = o['ch'], o['n']; b = BANG[k]; r.seed(f'{k[0]}-{k[1]}')
        if chon and not any(c in (str(k[0]), f'{k[0]}.{k[1]}') for c in chon): continue
        try: b['in'] = b['E'] + ([str(b['g'](i)) for i in range(b['k'])] if b['g'] else [])
        except Exception as e: print('SINH HỎNG', k, type(e).__name__, e); b['in'] = b['E']
        viec.append(o)
    bai, giai, cham, nang = [], {}, [], []
    with cf.ThreadPoolExecutor(8) as ex:
        for n, (o, bo, loi) in enumerate(ex.map(lam, viec), 1):
            k = o['ch'], o['n']; b = BANG[k]; c = ma(*k)
            if loi: print('==', c, o['title'], *loi[:6], sep='\n')
            if n % 50 == 0: print(f'... {n}/{len(viec)} bài', flush=True)
            t = max([x.pop('t') for x in bo], default=0); b['ms'] = max(b['ms'], math.ceil(t * 2) * 1000); cham.append((t, c, b['ms'])); z = sum(len(x['input']) + len(x['output']) for x in bo); nang.append((z, c))
            json.dump(bo, open(f'{RA}/tests/{c}.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
            p = dict(code=c, title=o['title'], topic=TD[k[0]], statement=de(o), samples=[dict(input=x['input'], output=x['output']) for x in bo if x['sample']], difficulty=b['lv'], levelOwn=True, timeLimitMs=b['ms'], memoryLimitMb=256, tests=len(bo), full=not b['nho'])
            if b['so']: p['so'] = b['so']
            if o['cot'][0] != 'Nhập mẫu': p['tep'] = o['cot']
            bai.append(p); g = [dong(x, o, CO, TD) for x in ([GOI[k]] if k in GOI else o['Gợi ý'])]
            nh = [NOTE[k]] if k in NOTE else [sach(x.removeprefix('Cần nhớ: ')) for x in o['note'] if not x.startswith('Cách khác')]
            giai[c] = dict(goi=g, code=o['sol'], nho=[dong(x, o, CO, TD) for x in nh if x])
    print('Chậm nhất:', *[f'{c} {t:.1f}s/{ms}' for t, c, ms in sorted(cham, reverse=True)[:25]]); print('Nặng nhất:', *[f'{c} {z/1e6:.1f}MB' for z, c in sorted(nang, reverse=True)[:12]], f'| tổng {sum(z for z, _ in nang)/1e6:.0f} MB, {sum(p["tests"] for p in bai)} test, {len(bai)} bài')
    thu = list(TD.values()); bai.sort(key=lambda p: (thu.index(p['topic']), p['difficulty'])) # trong một chủ đề: dễ trước, khó sau; cùng độ khó thì giữ thứ tự của khóa học
    if not chon:
        for t, x in (('de', bai), ('loi-giai', giai)): json.dump(x, open(f'{RA}/{t}.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
