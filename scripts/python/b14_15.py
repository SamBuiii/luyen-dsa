from chung import *
from b10_13 import ten, loan, ngay
# ---- 14. Lập trình hướng đối tượng
HOA=lambda: ' '.join(w.title() for w in ten()); L1=lambda: ''.join(c.upper() if R(0,1) else c for c in ' '.join(ten())) # tên lẫn hoa thường, một dấu cách
NG=lambda a=1995,b=2006: ngay(a,b,ng=True)
def NGL(a=1995,b=2006): d,m,y=NG(a,b).split('/'); return f"{d if R(0,1) else d.zfill(2)}/{m if R(0,1) else m.zfill(2)}/{y}"
LOP=lambda: r.choice(['CNTT','ATTT','DTVT','KTPM'])+str(R(1,4)); GPA=lambda: f'{R(0,400)/100:.2f}'; TINH=['Ha Noi','Ha Nam','Nam Dinh','Bac Ninh','Hai Duong','Thai Binh','Hung Yen','Nghe An']; DC=lambda: r.choice(TINH)
CO=lambda i,a=(3,8,20,45):a[i]
B(14,1,2,['1 1','6 3','999999999999999999 111111111111111111','7 1','999999999999999989 2'],lambda i:(lambda g:T(g*R(1,10**(2*i+2)),g*R(1,10**(2*i+2))))(R(1,10**(2*i+1))),4)
B(14,2,2,['Le An\n01/01/2000\n0\n0\n0','Le An\n01/01/2000\n10\n10\n10'],lambda i:L(HOA(),ngay(),*(R(0,100)/10 for _ in range(3))),4)
B(14,3,2,['Le An\nCNTT1\n1/1/2000\n4.0','Le An\nCNTT1\n12/5/2000\n3.1','Le An\nCNTT1\n02/11/2000\n2'],lambda i:L(HOA(),LOP(),NGL(),R(0,40)/10),4)
NV=lambda t,d:[t(),r.choice(['Nam','Nu']),d(1970,2000),DC(),'0'*R(0,1)+str(R(10**9,10**10-1)),d(2015,2023)]
mst=lambda x:x[:4]+[x[4][:10]]+x[5:]
B(14,4,2,[],lambda i:L(*mst(NV(HOA,ngay))),5)
B(14,5,2,[],lambda i:L(*mst(NV(L1,NGL))),5)
B(14,6,2,['GV01\nLe An\n1000000','HT20\nLe An\n10000000','GV10\nLe An\n1390000'],lambda i:L(r.choice(['HT','HP','GV'])+f'{R(1,20):02d}',HOA(),R(100,9999)*1000),4)
B(14,7,2,['Le An\n100000\n25\nGD','Le An\n100000\n24\nNV','Le An\n100000\n22\nTP','Le An\n10000000\n31\nPGD','Le An\n50000\n0\nNV'],lambda i:L(HOA(),R(10,9999)*1000,R(15,31),r.choice(['GD','PGD','TP','NV'])),4)
def diem(i):
    while 1:
        kv=R(1,3); a=A(3,0 if i%2 else 60,100); s=sum(a)+{1:5,2:10,3:25}[kv]
        if s%10 and s!=240 or all(x%5==0 for x in a): return L(f'KV{kv}{r.choice("ABCD")}',HOA(),*(x//10 if x%10==0 else x/10 for x in a))
B(14,8,2,['KV1A\nLe An\n8\n8\n7.5','KV1A\nLe An\n8\n8\n7','KV3A\nLe An\n7\n7\n7.5','KV2C\nLe An\n10\n10\n10','KV3B\nLe An\n0\n0\n0'],diem,5)
HANG=['Ca phe','Dep','Giay Nguoi Lon','Vay Nu','Sua Tuoi','Banh Mi','Ao Khoac','But Chi']
def hang(i): n=[3,10,200,2500][i]; o=[n]; [o.extend([r.choice(HANG),r.choice(['Thung','Cai','Hop']),m,min(9999999,m+R(0,[3,9,300,900][i])*1000)]) for m in (R(100,8000)*1000 for _ in range(n))]; return L(*o)
B(14,9,3,['1\nDep\nCai\n1000\n900'],hang,4)
SV=lambda t,d=NGL:[t(),LOP(),d(),GPA()]
def ds(f,c): a=[f() for _ in range(c)]; return L(c,*(x for y in a for x in y))
B(14,10,2,[],lambda i:ds(lambda:SV(HOA),CO(i)),4)
B(14,11,2,[],lambda i:ds(lambda:SV(lambda:loan(ten())),CO(i)),4)
B(14,12,3,['3\nle an\nCNTT1\n1/1/2000\n2\nle binh\nCNTT1\n1/1/2000\n2.0\nle chi\nCNTT1\n1/1/2000\n3.5'],lambda i:ds(lambda:(lambda x:x[:3]+[f'{R(0,16)/4:.2f}'])(SV(lambda:loan(ten()))),CO(i)),4)
B(14,13,2,[],lambda i:ds(lambda:mst(NV(HOA,NGL)),CO(i,(1,3,15,40))),4)
B(14,14,3,['3\nLe An\nNam\n2/10/1999\nHa Noi\n0123456789\n1/1/2020\nLe Binh\nNam\n10/2/1999\nHa Noi\n0123456780\n1/1/2020\nLe Chi\nNu\n02/10/1999\nHa Noi\n0123456781\n1/1/2020'],lambda i:ds(lambda:mst(NV(HOA,NGL)),CO(i,(2,6,15,40))),4)
def net(i):
    o=[];n=[2,5,12,20][i]
    for k in range(n): a=R(0,1438); b=R(a+1,1439) if R(0,2) or not k else min(1439,a+60); o+=[W(R(4,10))+str(k),W(R(4,12),CH+'0123456789'),HOA(),f'{a//60:02d}:{a%60:02d}',f'{b//60:02d}:{b%60:02d}']
    return L(n,*o)
B(14,15,3,['1\nan\n1\nLe An\n00:00\n23:59','3\nbb\n1\nLe An\n01:00\n02:00\naa\n1\nLe An\n03:30\n04:30\ncc\n1\nLe An\n09:59\n10:00'],net,4)
def bang(i):
    n=[2,8,25,50][i]; o=[]; co=set()
    while len(o)<2*n:
        lo=R(0,9)*10; a=A(10,lo if R(0,1) else 0,100); s=sum(a)
        if s%10==5 or s in(500,700,800,900) or s in co: continue
        co.add(s); o+=[HOA(),T(*(x/10 for x in a))]
    if i: o[-2:]=[HOA(),o[1]]
    return L(n,*o)
B(14,16,3,['5\nLe An\n'+T(*[10]*10)+'\nLe Binh\n'+T(*[9]*10)+'\nLe Chi\n'+T(*[8]*10)+'\nLe Dung\n'+T(*[7]*10)+'\nLe Giang\n'+T(*[5]*10)],bang,4)
def sve(i,t=HOA,ma=lambda k:f'SV{k:03d}',c=(3,10,200,2500)): n=c[i]; m=[ma(k) for k in r.sample(range(1,10000),n)]; return n,[x for k in m for x in (k,t(),LOP(),f'{W(3)}{k[-4:].lower()}@g.vn')]
B(14,17,2,['3\nSV10\nLe An\nCNTT1\na@g.vn\nSV2\nLe Binh\nCNTT1\nb@g.vn\nSV3\nLe Chi\nATTT10\nc@g.vn'],lambda i:(lambda n,a:L(n,*a))(*sve(i)),4)
B(14,18,2,['SV10\nLe An\nCNTT1\na@g.vn\nSV2\nLe Binh\nCNTT1\nb@g.vn'],lambda i:L(*sve(i)[1]),4)
def lk(i,key):
    n,a=sve(i,lambda:loan(ten()),lambda k:f'{2010+k%8}{k:04d}',(3,10,100,1000)); q=[1,3,8,20][i]; cot=a[2::4] if key=='lop' else [x[:4] for x in a[0::4]]
    return L(n,*a,q,*[r.choice(cot+['CNTT9' if key=='lop' else '2030']) for _ in range(q)])
B(14,19,2,[],lambda i:lk(i,'lop'),4); B(14,20,2,[],lambda i:lk(i,'khoa'),4)
B(14,21,3,[],lambda i:ds(lambda:[L1(),NGL()+DC(),LOP(),GPA()],[2,8,60,1000][i]),4)
B(14,22,3,['3\nle an\n1/1/2000\nHa Noi\nCNTT1\n2.5\nBUI AN\n11/1/2000\nHa Noi\nCNTT1\n2.5\nle an\n1/11/2000\nHa Nam\nCNTT2\n3.5'],lambda i:ds(lambda:[L1(),NGL(),DC(),LOP(),GPA()],[2,8,60,1000][i]),4)
def nguoi(i,lop=False,cuoi=None):
    n=[3,8,60,1000][i]; o=[]
    for k in r.sample(range(1,5*n),n):
        if R(0,2)==0: o+=[f'GV{k}',L1(),NGL(1960,1985),DC(),r.choice(['CNTT','ATTT','DTVT','Co khi']),R(8,30)*10**6]+([LOP()] if lop else [])
        else: o+=[f'SV{k}',L1(),NGL(2002,2005),DC(),LOP(),f'{R(0,40)/10:.2f}']
    return L(n,*o,*([cuoi()] if cuoi else []))
B(14,23,3,[],lambda i:nguoi(i),4); B(14,24,3,[],lambda i:nguoi(i,True,DC),4); B(14,25,3,[],lambda i:nguoi(i),4); B(14,26,3,[],lambda i:nguoi(i,True,LOP),4)
HX=['HONDA','YAMAHA','TOYOTA','NISSAN','SYM','SUZUKI']; TX=['SH','VISION','EX','CITY','TU2','TOY555','HON112','Z1000']
def xe(i,cuoi=None):
    n=[3,8,60,1000][i]; o=[]
    for k in r.sample(range(1,5*n),n): x=R(0,1); o+=[('XM' if x else 'OTO')+str(k),r.choice(TX),r.choice(HX),r.choice(['Den','Do','Trang','Xanh','Vang']),R(8,22)*10,R(20,100) if x else R(5,25)*100]
    return L(n,*o,*([cuoi()] if cuoi else []))
B(14,27,3,[],lambda i:xe(i,lambda:r.choice(HX)),4); B(14,28,3,[],lambda i:xe(i),4); B(14,29,3,[],lambda i:xe(i,lambda:T(*sorted([R(20,1500),R(20,2600)]))),4); B(14,30,3,[],lambda i:xe(i,lambda:r.choice(TX)),4)
# ---- 15. Đọc ghi file
B(15,1,2,['le an','  TRAN   van  B '],lambda i:L(*(loan(ten()) for _ in range([3,10,100,2000][i]))),4)
B(15,2,2,['le an','le an,  TRAN   van  B '],lambda i:','.join(loan(ten()) for _ in range([3,10,100,2000][i])),4)
B(15,3,2,['2','1 0 -7 7 2 2','4 6 2'],lambda i:T(*(r.choice(P[:[10,100,2000,70000][i]]) if R(0,3)==0 else R(0,[30,1000,20000,10**6][i]) for _ in range([8,50,1000,20000][i]))),4)
B(15,4,2,['Le An\n01/01/2000'],lambda i:L(*(x for _ in range([2,10,100,2000][i]) for x in (HOA(),ngay()))),4)
def thi(i): n=[3,10,60,1000][i]; return L(*(x for k in range(n) for x in (HOA(),f'{W(4)}{k}@gmail.com','0'+str(R(3*10**8,10**9-1)),T(*A(3,[7,6,7,7][i],10)))))
B(15,5,3,['Le An\na@g.vn\n0912345678\n9 9 9\nLe Binh\nb@g.vn\n0912345679\n9 9 8\nLe Chi\nc@g.vn\n0912345670\n10 10 10'],thi,4)
