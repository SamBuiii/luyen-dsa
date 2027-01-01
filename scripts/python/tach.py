# Tách đề, ví dụ, gợi ý, lời giải từ các PDF bài tập Python. Ghi ra tho.json để bước sau dựng data
import sys, re, json, glob, os
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE+'/lib'); sys.stdout.reconfigure(encoding='utf-8')
import pymupdf
SRC=sys.argv[1]
def lines(doc):
    out=[]
    for pn,p in enumerate(doc):
        rows=[]
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines',[]):
                seg=[]
                for s in l['spans']:
                    k=(round(s['size'],1),f"{s['color']:06x}")
                    if seg and seg[-1][0]==k: seg[-1][1]+=s['text']
                    else: seg.append([k,s['text'],s['bbox'][0]])
                if seg: rows.append({'y':l['bbox'][1],'x':l['bbox'][0],'x1':l['bbox'][2],'seg':seg,'p':pn})
        rows=[r for r in rows if r['seg'][0][0][0]!=6.0]
        rows.sort(key=lambda r:(round(r['y']),r['x']))
        hl=sorted({round(d['rect'].y0,1) for d in p.get_drawings() if d['rect'].height<1.5 and 200<d['rect'].width<300 and d['rect'].x0<60})
        box=[tuple(round(v,1) for v in d['rect']) for d in p.get_drawings() if d['type']=='fs' and d['rect'].width>400]
        link=[(l['from'].y0,l['uri']) for l in p.get_links() if l.get('uri')]
        for r in rows:
            r['box']=next((i for i,b in enumerate(box) if b[1]-1<=r['y']<=b[3]+1),None)
            r['band']=sum(1 for h in hl if h<=r['y']+4)
            if r['seg'][0][0][0]==12.0:
                r['uri']=next((u for y,u in link if abs(y-r['y'])<8),None)
        out+=rows
    return out
def text(seg):
    t=''
    for (sz,co),s,_ in seg:
        if sz==9.0 and co=='1c2430':
            a=s.strip(); t=t.rstrip()+' `'+a+'` ' if a else t+s
        elif sz==8.7: t+=f'<sup>{s.strip()}</sup>'
        else: t+=s
    t=re.sub(r'` +([.,;:)?!”])',r'`\1',t); t=re.sub(r'([(“]) +`',r'\1`',t); return re.sub(r' {2,}',' ',t).strip()
def noi(a):
    o=[]; g=False
    for x in a: # dòng còn dấu cách ở cuối là dòng bị ngắt cho vừa khung
        if g: o[-1]+=x.lstrip()
        else: o.append(x)
        g=x.endswith(' ') and bool(x.strip())
    return '\n'.join(x.rstrip() for x in o)
def para(rows):
    out=[];last=None
    for r in rows:
        t=text(r['seg']); new= last is None or r['p']!=last['p'] or r['y']-last['y']>20 or (re.match(r'^(\d+\.|[•-]) ',t) and min(abs(r['x']-48),abs(r['x']-114))>.8)
        if new: out.append(t)
        else: out[-1]=re.sub(r' {2,}',' ',out[-1][:-1]+' '+t[1:] if last['x1']>520 and out[-1][-1]=='`'==t[0] else out[-1]+' '+t)
        last=r
    return [x for x in out if x]
res=[]
for f in sorted(glob.glob(SRC+'/*.pdf')):
    d=pymupdf.open(f); L=lines(d); ch=int(os.path.basename(f)[:2]); name=L[0]; i=0
    name=' '.join(text(r['seg']) for r in L if r['seg'][0][0][0]>=17); m=re.search(r'chủ đề \d+: (.+?)(?: Lời giải.*)?$',name); title=m[1]
    sol=next(k for k,r in enumerate(L) if r['seg'][0][0][0]>12.5 and text(r['seg']).startswith('Lời giải'))
    intro=' '.join(text(r['seg']) for r in L[1:next(k for k,r in enumerate(L) if r['seg'][0][0][0]==12.0)])
    def cut(part):
        o=[];c=None
        for r in part:
            if r['seg'][0][0][0]==12.0:
                t=''.join(s for k,s,_ in r['seg'] if k[0]==12.0).strip(); mm=re.match(r'^Bài (\d+)\. (.+)$',t)
                if mm: c={'n':int(mm[1]),'title':mm[2].strip(),'video':''.join(s for k,s,_ in r['seg'] if k[0]!=12.0).strip(),'uri':r.get('uri'),'rows':[]}; o.append(c); continue
                if c and not c['rows']: c['title']+=' '+t; continue
            if c: c['rows'].append(r)
        return o
    A=cut(L[:sol]); B={x['n']:x for x in cut(L[sol:])}
    if len(A)!=len(set(x['n'] for x in A)): print('TRÙNG SỐ',f)
    for a in A:
        b=B.get(a['n']); o={'ch':ch,'topic':title,'n':a['n'],'title':re.sub(r' \(web: .*?\)','',a['title']),'web':re.findall(r'\(web: (.*?)\)',a['title']),'video':a['video'],'uri':a['uri'],'de':[],'samples':[]}
        R=a['rows']; lab=None; buf=[]; seen=False; tab=[]
        def flush():
            global buf
        cur=('de',[]); parts=[cur]
        intable=False; labs=[(r['p'],r['y'],text(r['seg'])) for r in R if r['seg'][0][0]==(10.5,'55606f') and r['x']<60]
        for r in R:
            k=r['seg'][0][0]
            if k==(9.0,'55606f'): intable=True; tab.append(('H',r)); continue
            if intable: tab.append(('R',r)); continue
            if k==(10.5,'55606f') and r['x']<60: continue
            nm='de'
            for p,y,t in labs:
                if (r['p'],r['y'])>=(p,y-5) and r['x']>100: nm=t
            if nm!=parts[-1][0]: parts.append((nm,[]))
            parts[-1][1].append(r)
        for nm,rw in parts:
            p=para(rw)
            if nm=='de': o['de']=p
            else: o[nm]=o.get(nm,[])+p
        o['cot']=[text(r['seg']) for h,r in tab if h=='H'][:2]
        bands={}
        for h,r in tab:
            if h=='H': continue
            raw=''.join(s for _,s,_ in r['seg']); g=bands.setdefault((r['p'],r['band']),[[],[]]); g[0 if r['x']<300 else 1].append((r['y'],raw))
        for key in sorted(bands): o['samples'].append([noi([x[1] for x in c]) for c in bands[key]])
        o['sol']=[];o['note']=[]
        if b:
            last=None;nr=[]
            for r in b['rows']:
                if r['x']>=56 and all(k==(9.0,'1c2430') for k,_,_ in r['seg']):
                    key=(r['p'],r['box']); raw=''.join(s for _,s,_ in r['seg']); pad=round((r['x']-56.7)/5.42)
                    raw=' '*max(0,pad)+raw
                    if last is None: o['sol'].append([])
                    elif nr_since: o['sol'].append([])
                    o['sol'][-1].append((r['y'],raw,r['p'])); last=key; nr_since=False
                else: nr.append(r); nr_since=True
            o['note']=para(nr)
            def joincode(c):
                out=[];py=None
                for y,s,p in c:
                    if py is not None and p==py[1]:
                        gap=round((y-py[0])/12.6); out+=['']*(gap-1)
                    out.append(s); py=(y,p)
                return noi(out)
            o['sol']=[joincode(c) for c in o['sol']]
        else: print('THIẾU LỜI GIẢI',ch,a['n'])
        res.append(o)
    print(ch,title,len(A),len(B),'|',intro[:120])
json.dump(res,open(HERE+'/tho.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(res))
