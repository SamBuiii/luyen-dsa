# Chép slide và liên kết video của khóa học vào data/rieng để web mở trên máy này xem được. Thư mục đó không bao giờ đưa lên GitHub. Chạy: python scripts/python/rieng.py
import sys, os, re, json, glob, shutil
sys.stdout.reconfigure(encoding='utf-8'); D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(os.path.dirname(D)); RA = G + '/data/rieng'; os.makedirs(RA + '/slide', exist_ok=True)
co = {os.path.basename(f)[:-len('_nocopy.pdf')]: f for f in glob.glob(G + '/DATA python/**/*_nocopy.pdf', recursive=True)}; slide = {}; dung = set()
for f in sorted(glob.glob(D + '/ly-thuyet/*.md')):
    m = re.search(r'^slide: (.+)$', open(f, encoding='utf-8').read(), re.M)
    if not m: continue
    ten = m[1].strip(); k = next((c for c in co if c.strip().lower() == ten.lower()), None); ma = re.sub(r'^\d+-', '', os.path.basename(f)[:-3])
    if not k: print('Không thấy slide', ten); continue
    shutil.copyfile(co[k], f'{RA}/slide/{ma}.pdf'); dung.add(k); slide[ma] = [dict(ten='Slide: ' + ten, file=ma + '.pdf')]
video = {f"PY{o['ch']:02d}{o['n']:02d}": [o['video'], o['uri']] for o in json.loads(open(G + '/data/raw/python/tho.json', encoding='utf-8').read().replace('\u00a0', ' ')) if (o.get('uri') or '').startswith('https://drive.google.com/')}
json.dump(dict(slide=slide, video=video), open(RA + '/muc-luc.json', 'w', encoding='utf-8'), ensure_ascii=False); print(len(slide), 'slide,', len(video), 'video. Slide chưa dùng:', set(co) - dung or 'không')
