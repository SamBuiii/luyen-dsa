# Dựng phần lí thuyết: đọc ly-thuyet/*.md, chạy thật từng khối code để lấy kết quả in kèm, ghi docs/data/python/. Chạy: python scripts/python/bai-hoc.py
# Cú pháp: "# tên bài", dòng "chủ đề:", "slide:", "## mục", ```py là code chạy được, ```py lỗi là code cố ý báo lỗi, ```in ngay sau là dữ liệu nhập, "> " là lưu ý
import sys, os, re, json, glob, subprocess, tempfile, shutil
sys.stdout.reconfigure(encoding='utf-8'); D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(os.path.dirname(D)); RA = G + '/docs/data/python'; hong = 0
def chay(ma, vao, loi, ten):
    global hong
    with tempfile.TemporaryDirectory() as w:
        open(w + '/main.py', 'w', encoding='utf-8').write(ma); p = subprocess.run([sys.executable, '-X', 'utf8', 'main.py'], cwd=w, input=vao or '', capture_output=True, text=True, encoding='utf-8', timeout=20)
    if bool(p.returncode) != loi: hong += 1; print('HỎNG', ten, '\n' + ma, '\n', p.stderr[-400:])
    return p.stdout.rstrip('\n') + (('\n' if p.stdout else '') + p.stderr.strip().split('\n')[-1] if loi else '')
def doc(f):
    L = open(f, encoding='utf-8').read().split('\n'); x = dict(ma=re.sub(r'^\d+-', '', os.path.basename(f)[:-3]), ten=L[0][2:].strip()); o = []; m = []; i = 1
    def xa():
        if ''.join(m).strip(): o.append(dict(t='m', s='\n'.join(m).strip()))
        m.clear()
    while i < len(L):
        l = L[i]
        if l.startswith('chủ đề:'): x['topic'] = l[7:].strip()
        elif l.startswith('slide:'): x['slide'] = l[6:].strip()
        elif l.startswith('## '): xa(); o.append(dict(t='h', s=l[3:].strip()))
        elif l.startswith('```'):
            xa(); k = l[3:].strip(); b = []; i += 1
            while not L[i].startswith('```'): b.append(L[i]); i += 1
            b = '\n'.join(b)
            if k == 'in': o[-1]['i'] = b
            else: o.append(dict(t='c', s=b, **({'e': 1} if k.endswith('lỗi') else {})))
        elif l.startswith('> '): xa(); o.append(dict(t='n', s=l[2:]))
        else: m.append(l)
        i += 1
    xa()
    for b in o:
        if b['t'] == 'c': b['o'] = chay(b['s'], b.get('i'), bool(b.get('e')), x['ma'])
    return x, o
if __name__ == '__main__':
    shutil.rmtree(RA + '/ly-thuyet', ignore_errors=True); os.makedirs(RA + '/ly-thuyet'); ml = []; TD = {p['topic'] for p in json.load(open(RA + '/de.json', encoding='utf-8'))}
    for f in sorted(glob.glob(D + '/ly-thuyet/*.md')):
        x, o = doc(f); assert x['topic'] in TD, x; json.dump(o, open(f"{RA}/ly-thuyet/{x['ma']}.json", 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':')); ml.append({k: x[k] for k in ('ma', 'ten', 'topic')})
        if '-v' in sys.argv: [print(f"--- {x['ma']}\n{b['s']}\n=> {b['o']}") for b in o if b['t'] == 'c']
    json.dump(ml, open(RA + '/ly-thuyet.json', 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':')); print(len(ml), 'bài,', hong, 'khối hỏng'); sys.exit(bool(hong))
