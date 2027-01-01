from chung import *
# ---- 10. Sắp xếp và tìm kiếm
V=1000000000; BG=50000
S=lambda n,a,b:sorted(A(n,a,b))
B(10,1,1,['1\n5','4\n7 7 7 7'],lambda i:N(A(cap(i,5,5,BG),1,[5,1000,V,V,2000][i])),5)
B(10,2,2,['1\n-5','6\n-1 1 -1 0 1 0'],lambda i:N(A(cap(i,5,5,BG),-[5,50,V,V,1000][i],[5,50,V,V,1000][i])),5)
B(10,3,2,['1\n0','5\n100 10 1 0 1000','4\n21 12 111 3'],lambda i:N(A(cap(i,5,5,BG),0,[50,1000,V,V,9999][i])),5)
B(10,4,2,['2\n0 1000000000','2\n5 5','3\n10 1 6'],lambda i:N(r.sample(range(V),cap(i,5,5,BG))),5)
B(10,5,2,['1\n-5','4\n3 1 3 1','4\n-1 -1 -2 -2'],lambda i:N(A(cap(i,5,5,BG),-[3,20,V,V,5000][i],[3,20,V,V,5000][i])),5)
def tk(i):
    n=cap(i,5,5,BG); a=S(n,0,[20,1000,V,V,V][i])[::-1]; m=[5,20,200,1000,1000][i]
    return L(N(a),m,*[r.choice(a) if R(0,1) else R(0,[20,1000,V,V,V][i]) for _ in range(m)])
B(10,6,2,['1\n5\n3\n5\n4\n6','4\n9 7 5 1\n4\n9\n1\n0\n6'],tk,5)
B(10,7,2,['1 1\n5\n5','2 3\n1 2\n3 4 5','3 2\n3 4 5\n1 2','3 3\n2 2 2\n2 2 2'],lambda i:(lambda n,m,b:L(T(n,m),T(*S(n,0,b)),T(*S(m,0,b))))(cap(i,5,4,20000),cap(i,5,6,18000),[10,100,10**6,10**6,1000][i]),5)
B(10,8,3,['1 5\n5','1 5\n4','1 5\n6','5 2\n2 2 2 2 2','4 3\n1 2 4 5','4 0\n1 2 4 5'],lambda i:(lambda a:L(T(len(a),r.choice(a) if i%2==0 else R(0,a[-1])),T(*a)))(S(cap(i,5,6,BG),0,[8,30,500,10**6,2000][i])),5)
B(10,9,2,['1 1\n5\n5','1 1\n6\n5','3 3\n1 2 3\n1 2 3','2 4\n9 9\n1 1 1 1'],lambda i:(lambda n,m,b:L(T(n,m),T(*A(n,1,b)),T(*A(m,1,b))))(cap(i,5,5,30000),cap(i,5,6,30000),[10,100,10**6,10**6,1000][i]),5)
B(10,10,3,['1\n0','3\n0 0 0','5\n0 1 1 2 2','4\n5 5 5 5'],lambda i:N(A(cap(i,5,6,BG),0,[6,40,3000,10**6,60000][i])),5)
B(10,11,2,['1\n1','4\n1 1 1 1','5\n5 1 2 3 1'],lambda i:N(A(cap(i,5,6,BG),1,[6,40,3000,10**6,60000][i])),5)
def cs(i): n=cap(i,5,6,BG); b=[8,50,500,10**6,2000][i]; return L(T(n,R(1,min(2*b,10**6))),T(*A(n,0,b)))
for n,lv in ((12,3),(13,3),(14,3)): B(10,n,lv,['2 5\n2 3','2 5\n3 3','3 1\n0 0 0','5 4\n2 2 2 1 3','6 10\n5 5 5 1 9 9'],cs,5)
B(10,15,1,['1\n5','3\n7 7 7','2\n0 1000000'],lambda i:N(A(cap(i,5,5,BG),0,[20,300,10**6,10**6,60000][i])),5)
B(10,16,2,['1 1\n5','3 1\n5 5 5','3 4\n9 5 1','2 99999\n1 100000','2 99998\n1 100000'],lambda i:(lambda n,b:L(T(n,R(1,b//2)),T(*A(n,1,b))))(cap(i,5,5,30000),[40,10**4,10**5,10**5,10**5][i]),5)
B(10,17,3,['1 10\n0','1 10\n10','1 10\n3','2 5\n2 5','3 1000000000\n0 0 1000000000'],lambda i:(lambda n,l:L(T(n,l),T(*A(n,0,l))))(cap(i,5,4,30000),[30,1000,V,V,V][i]),5)
def rong(i):
    n=cap(i,6,3,20000); s0=s=R(1,100); d=[]
    for _ in range(n):
        x=min(10**4,R(max(1,s-30),s-1) if s>1 else 1); y=R(0,10 if i<4 else 3); d.append((x,y)); s+=y
    if i%2: k=max(d)[1]; d.append((min(10**4,s+5),0))
    r.shuffle(d); return L(T(len(d),s0+1),*[T(*x) for x in d])
B(10,18,2,['1 1\n1 5','1 2\n1 0','3 5\n5 1\n4 1\n6 0','2 10\n9 0\n10 100'],rong,6)
B(10,19,3,['1 5\n5','2 5\n2 3','2 5\n3 3','5 10\n10 10 10 10 10','6 10\n5 5 5 5 5 5'],lambda i:(lambda n,x:L(T(n,x),T(*A(n,1,x))))(cap(i,5,6,BG),[10,100,V,V,1000][i]),5)
B(10,20,3,['2 1\n3 4','3 1\n5 5 5','4 3\n1 2 3 4','3 1\n0 0 9'],lambda i:(lambda n:L(T(n,R(1,n-1)),T(*A(n,0,1e6))))(cap(i,5,5,BG)),5)
# ---- 11. Set và dictionary
B(11,1,1,['1\n-5','4\n7 7 7 7'],lambda i:N(A(cap(i,5,5,BG),-[3,1000,V,V,2000][i],[3,1000,V,V,2000][i])),5)
B(11,2,1,['1\n5\n3\n5\n4\n6','4\n9 7 9 1\n4\n9\n1\n0\n6'],lambda i:(lambda a,m,b:L(N(a),m,*[r.choice(a) if R(0,1) else R(0,b) for _ in range(m)]))(A(cap(i,5,5,BG),0,[20,1000,V,V,V][i]),[5,20,200,1000,1000][i],[20,1000,V,V,V][i]),5)
B(11,3,2,['1\n0','5\n3 3 3 3 3','4\n4 3 2 1'],lambda i:N(A(cap(i,5,5,BG),0,[5,100,V,V,5000][i])),5)
B(11,4,3,['1\n5\n4\n2 5\n3 5\n2 5\n3 5','2\n5 5\n4\n2 5\n3 5\n2 5\n3 5','1\n1\n5\n1 2\n1 2\n2 2\n3 2\n3 9'],lambda i:(lambda a,m,b:L(N(a),m,*[T(R(1,3),R(0,b)) for _ in range(m)]))(A(cap(i,5,5,20000),0,[8,60,300,20000,10000][i]),cap(i,5,10,10000),[8,60,300,20000,10000][i]),5)
def hai(i,b=None,lo=None,mx=BG//2): b=b or [9,60,V,V,20000][i]; lo=-b if lo is None else lo; n,m=cap(i,5,6,mx),cap(i,5,5,mx); return L(T(n,m),T(*A(n,lo,b)),T(*A(m,lo,b)))
B(11,5,2,['1 1\n5\n5','2 3\n-1 0\n0 -1 7'],hai,5)
B(11,6,2,['2 2\n1 2\n2 1','3 1\n4 4 4\n4'],lambda i:hai(i,[9,60,30000,10000,20000][i]),5)
B(11,7,2,['2 2\n1 2\n1 3','3 1\n4 5 4\n9'],hai,5)
B(11,8,2,['2 2\n1 2\n1 3','3 1\n4 5 4\n9'],hai,5)
B(11,9,2,['2 2\n1 2\n1 3','3 1\n4 5 4\n9'],hai,5)
B(11,10,3,['1\n5\n1\n0','4\n7 7 7 7\n4\n0\n1\n2\n3'],lambda i:(lambda n,m:L(N(A(n,1,[5,50,1000,V,20000][i])),m,*A(m,0,n-1)))(cap(i,5,6,BG),[3,20,500,10000,10000][i]),5)
B(11,11,2,['2\n0 0','3\n3 2 1'],lambda i:N(A(cap(i,5,6,20000),0,[5,30,500,10**7,3000][i])),5)
B(11,12,2,['2 2\n1 2\n2 3','3 1\n4 4 4\n4'],lambda i:hai(i,[9,60,30000,10**4,20000][i],0),5)
B(11,13,2,['2 2\n1 2\n2 3','3 1\n4 4 4\n4'],lambda i:hai(i,[9,60,30000,10**4,20000][i],0),5)
def dong(a,k=12):
    o=[]
    while a: j=R(1,k); o.append(T(*a[:j])); a=a[j:]
    return L(*o)
B(11,14,3,['2','0 1 2\n2 1 0','999999937 999999937\n1000000000 4'],lambda i:dong([r.choice(P[:[10,50,500,3000][i]]) if R(0,1) else R(0,[30,1000,10**5,10**6][i]) for _ in range([8,100,2000,10000][i])]),4)
B(11,15,3,['1','11 1 11 1','21 12\n12 321 9','123456789 999999999'],lambda i:dong([int(''.join(sorted(str(R(1,10**R(1,9)-1))))) if R(0,1) else R(1,[30,1000,10**6,999999999][i]) for _ in range([8,100,2000,20000][i])]),4)
# ---- 12. Mảng 2 chiều
MT=lambda n,m,a,b:[T(*A(m,a,b)) for _ in range(n)]
VU=lambda sz,a,b,duoi=None:(lambda i:(lambda n:L(n,*MT(n,n,a,b[i] if isinstance(b,list) else b),*([duoi(n)] if duoi else [])))(sz[i]))
CN=lambda sz,a,b:(lambda i:(lambda n,m:L(T(n,m),*MT(n,m,a,b[i] if isinstance(b,list) else b)))(*sz[i]))
D4=[(2,5),(5,2),(12,15),(60,70)]; K4=[3,6,15,70]; X4=[20,200,V,V]
def nt(n,m,i): return [T(*[r.choice(P[:[10,100,5000,78000][i]]) if R(0,2)==0 else R(1,X4[i]) for _ in range(m)]) for _ in range(n)]
B(12,1,2,['1 1\n2','1 1\n1','2 2\n4 6\n3 999999937'],lambda i:L(T(*D4[i]),*nt(*D4[i],i)),4,ms=3000)
B(12,2,1,['1 1\n5','1 3\n1 2 3','3 1\n1\n2\n3'],CN([(2,5),(5,2),(12,15),(100,110)],1,X4),4)
B(12,3,2,['1 1\n5','2 2\n7 7\n7 7'],CN([(2,5),(5,2),(12,15),(100,110)],1,[9,9,300,5000]),4)
B(12,4,2,['1\n11','2\n12 11\n11 10'],lambda i:(lambda n:L(n,*[T(*[int((lambda s:s+s[::-1])(str(R(1,999)))) if R(0,1) else R(1,X4[i]) for _ in range(n)]) for _ in range(n)]))([3,6,15,80][i]),4)
B(12,5,2,['1\n5','2\n1 2\n3 4'],VU(K4,1,X4),4); BANG[12,5]['E'].pop()
B(12,6,2,['1\n5','2\n1 2\n3 4'],VU([3,6,15,80],1,X4),4)
for n in (7,8): B(12,n,1,['1\n5\n1 1','2\n1 2\n3 4\n2 1','2\n1 2\n3 4\n2 2'],VU([3,6,15,80],1,X4,lambda n:T(R(1,n),R(1,n))),4)
for n in (9,10): B(12,n,2,['1\n7','2\n2 2\n2 2','3\n1 2 3\n2 2 2\n3 2 1'],lambda i:L([3,6,15,80][i],*nt([3,6,15,80][i],[3,6,15,80][i],i)),4)
for n in (11,12): B(12,n,1+(n==12),['1\n5','2\n4 3\n2 1'],VU([3,6,15,80],1,X4),4)
B(12,13,3,['1 1 1\n3\n4','1 2 1\n1 2\n3\n4','2 1 2\n1\n2\n3 4'],lambda i:(lambda n,m,p:L(T(n,m,p),*MT(n,m,1,[9,100,10**5,10**5][i]),*MT(m,p,1,[9,100,10**5,10**5][i])))(*[(2,3,2),(5,4,6),(20,15,25),(50,50,50)][i]),4)
B(12,14,3,[1,2,4,5,10,37])
B(12,15,3,[1,2,4,5,8,9])
def dao(i,p=None,sz=((4,6),(8,8),(20,25),(50,50),(50,50))): n,m=sz[i]; q=p or [.5,.4,.55,.5,.62][i]; return L(T(n,m),*[T(*[int(r.random()<q) for _ in range(m)]) for _ in range(n)])
DD=['1 1\n0','1 1\n1','3 3\n1 0 1\n0 1 0\n1 0 1','2 2\n1 1\n1 1']
B(12,16,3,DD,dao,5); B(12,17,3,DD,lambda i:dao(i,[.3,.25,.3,.25,.35][i]),5)
B(12,18,2,['1 1\n5','2 2\n5 5\n5 5','3 3\n1 2 1\n2 9 2\n1 2 1','1 3\n3 1 2'],CN([(3,4),(6,6),(20,25),(100,100)],1,[5,20,V,V]),4)
B(12,19,3,['1 1\n5','1 3\n1 2 3','3 1\n1\n2\n3','2 2\n1 9\n1 1'],CN([(3,4),(6,6),(20,25),(100,100)],1,[5,20,V,V]),4)
def duong(i,ma=False):
    n,m=[(4,4),(6,8),(20,20),(50,40),(100,100),(100,100)][i]; m=n if ma else m; q=([.5,.45,.4,.35,.3,.4] if ma else [.6,.65,.62,.7,.68,.6])[i]
    a=[[int(r.random()<q) for _ in range(m)] for _ in range(n)]; s,t,u,v=R(1,max(1,n//3)),R(1,max(1,m//3)),R(n-n//3,n),R(m-m//3,m); a[s-1][t-1]=a[u-1][v-1]=1
    return L(n if ma else T(n,m),T(s,t,u,v),*[T(*x) for x in a])
B(12,20,3,['1 1\n1 1 1 1\n1','1 3\n1 1 1 3\n1 0 1','1 3\n1 1 1 3\n1 1 1','2 2\n1 1 2 2\n1 0\n0 1'],duong,6)
B(12,21,3,['1\n1 1 1 1\n1','2\n1 1 2 2\n1 1\n1 1','3\n1 1 2 2\n1 1 1\n1 1 1\n1 1 1'],lambda i:duong(i,True),6)
B(12,22,1,['1\n5','2\n1 2\n3 4'],VU([3,5,16,100],0,[9,99,10**6,1000]),4)
B(12,23,2,['1\n5','2\n1 2\n3 4'],VU([4,5,16,100],0,[9,99,10**6,1000]),4)
B(12,24,2,['1\n5','2\n1 2\n3 4','2\n1 1\n1 1','3\n5 1 9\n1 9 5\n9 5 1'],VU([4,10,30,100],0,[4,12,40,40]),4)
B(12,25,3,DD,lambda i:dao(i,[.5,.45,.55,.5,.58][i],((4,6),(8,8),(30,35),(120,120),(200,200))),5)
# ---- 13. Xâu ký tự
HT=CH+CH.upper(); SO='0123456789'
def cau(n,k,d=None,s=CH,ds=None): d=d or [W(R(1,k),s) for _ in range(max(2,n//3))]; return ' '.join(r.choice(d) for _ in range(n))
TU='lap trinh python java php code web data list set dict tuple for while if else class def return hoc sinh vien truong lop mon toan tin ly hoa aba pop level madam abba'.split()
B(13,1,1,['a','7','#@!','ABC xyz 019'],lambda i:'a'+W([8,40,300,998][i],HT+SO+' !@#$%^&*()_+-=.,?/')+'z',4)
B(13,2,1,['a','123','Ab1 cD#'],lambda i:'a'+W([8,40,300,998][i],HT+SO+'  .,!?')+'z',4)
B(13,3,2,['a','aaaa','Zz','zZaA'],lambda i:W([8,50,2000,100000][i],[CH[:4],HT,HT,HT][i]),4)
B(13,4,2,['a','ab','aabb','zZzZ'],lambda i:W([8,50,2000,100000][i],[CH[:4],CH[:9],HT,HT][i]),4)
for n in (5,6): B(13,n,2,['a\na','ab\ncd','Aa\naA'],lambda i:L(W([6,20,40,100000][i],[CH[:8],HT,HT,CH][i]),W([5,25,50,100000][i],[CH[3:11],HT,HT,CH[5:]+'ABC'][i])),4)
def dxx(i,s=CH):
    a=W([2,5,50,400,499][i%5],s); m=a+(r.choice(s) if i%2 else '')+a[::-1]
    if i%3==2: k=R(0,len(a)-1); c=r.choice([x for x in s if x!=m[k] and x!='0']); m=m[:k]+c+m[k+1:]
    return m
B(13,7,1,['a','ab','aa','abca','Aba'],lambda i:dxx(i),6)
B(13,8,2,['TheQuickBrownFoxJumpsOverTheLazyDog','abc','ABCDEFGHIJKLMnopqrstuvwxy','ABCDEFGHIJKLMnopqrstuvwxyz'],lambda i:W([30,120,300,100000][i],[HT,HT,CH,HT.replace('q','').replace('Q','')][i]),4)
B(13,9,1,['a','  a  b  ','abc   def'],lambda i:re_kc(cau([5,30,500,15000][i],6)),4)
def re_kc(s): return ''.join(c if c!=' ' else ' '*r.choice([1,1,1,2,3]) for c in s)
B(13,10,2,['a','b a b a','B a A b'],lambda i:cau([5,30,500,15000][i],5,TU if i<2 else None),4)
B(13,11,2,['a','b a b a','bb a aa b'],lambda i:cau([5,30,500,15000][i],6,TU if i<2 else None),4)
def tn(i): d=[(lambda a:a+r.choice(['',r.choice(CH)])+a[::-1])(W(R(1,3),'abcde')) for _ in range([3,6,40,500][i])]+[W(R(2,6)) for _ in range(10)]; return cau([6,30,400,12000][i],5,d)
B(13,12,3,['a','aba aba aba','abc aba a'],tn,4)
B(13,13,2,['a','b a b a','B a A b'],lambda i:cau([5,30,500,15000][i],5,TU if i<2 else None),4)
B(13,14,2,['a','b a','b a b a c'],lambda i:cau([8,40,500,15000][i],5,TU if i<2 else None),4)
B(13,15,1,['a\na','a\nb','abc\nabcd','lap trinh python\nh p','abab\nbab'],lambda i:(lambda s:L(s,s[len(s)//3:len(s)//3+R(2,len(s)//2)].strip() if i%2==0 else s[len(s)//3:len(s)//2].strip()+'zz'))(cau([6,30,300,10000][i],6)),4)
HO='nguyen tran le pham hoang huynh phan vu vo dang bui do ho ngo duong ly'.split(); DEM='van thi duc minh ngoc quoc thanh xuan thu huu dinh gia bao hoai phuong anh'.split(); TEN='an binh cuong dung giang ha hai hoa hung huong khanh lan linh long mai nam nga phong quang son tam thao trang tuan tung vy'.split()
def ten(k=None): return [r.choice(HO)]+[r.choice(DEM) for _ in range(k or R(1,2))]+[r.choice(TEN)]
def loan(a): return ''.join(c.upper() if R(0,1) else c for c in (' '*1).join(a)).replace(' ',' '*R(1,3))
def ngay(y0=1995,y1=2006,ng=False): d,m,y=R(1,28),R(1,12),R(y0,y1); return f'{d}/{m}/{y}' if ng else f'{d:02d}/{m:02d}/{y}'
B(13,16,2,['a\n1/1/2000','  TRAN   van  B \n12/12/1999','le thi c\n09/5/2001','le thi c\n9/05/2001'],lambda i:L(loan(ten()),ngay(ng=True)),5)
B(13,17,2,['nguyen an','  TRAN   van  B '],lambda i:loan(ten([1,2,3,8,2][i])),5)
B(13,18,2,['1\nLe An 01/01/2000','2\nnguyen thi  thu  HA   10/10/2010\nbui BINH 09/12/1999'],lambda i:tests([loan(ten())+' '*R(1,4)+ngay() for _ in range([3,20,300,2000][i])]),4)
B(13,19,3,['1\nLe An 01/01/2000','4\nLe An 01/01/2000\nLy AN 2/2/2001\nLe an 03/10/2000\nVo An 04/11/2002'.replace('2/2/2001','02/02/2001')],lambda i:tests([loan(ten())+' '*R(1,4)+ngay() for _ in range([10,60,500,2000][i])]),4)
B(13,20,2,['python','pythn','Python','nohtyp','ppyytthhoonn','pythhhhh','p'],lambda i:W([10,60,200,1000][i],'python'+CH[:5*i]),4)
B(13,21,2,['a\nA','a\nb','Ab cD ab\nAB Cd EF'],lambda i:L(*(cau([5,30,300,1800][i],5,[x.title() if R(0,1) else x for x in TU] if i<2 else None,HT if i==2 else 'abcAB') for _ in range(2))),4)
B(13,22,2,['a\nA','a\nb','Ab cD ab\nAB Cd EF'],lambda i:L(*(cau([5,30,300,1800][i],5,[x.title() if R(0,1) else x for x in TU] if i<2 else None,HT if i==2 else 'abcAB') for _ in range(2))),4)
B(13,23,4,['1\na','2\nb ba','3\nba b bab','2\nab aba','3\nc cb cba','2\nZ a'],lambda i:(lambda n:L(n,' '.join(W(R(1,[3,3,4,8][i]),['ab','abc','abAB',HT][i]) for _ in range(n))))([4,12,100,1000][i]),4)
B(13,24,2,['a','aa','aaaa','abcdef'],lambda i:W([8,60,3000,100000][i],['ab',CH,CH,CH][i]),4)
B(13,25,3,['3 0','1 10','1 9','2 1','3 27','3 28','5 1','100 1','100 900','100 899'],lambda i:T([2,5,20,100][i],[R(1,18),R(5,40),R(10,170),R(100,800)][i]),4)
B(13,26,2,['a','ab','aabbcc','zza'],lambda i:W([10,80,3000,100000][i],['ab','abc','ab',CH][i]),4)
B(13,27,3,['a','aaa','abab','aabbcc','abccba'],lambda i:W([10,80,3000,60000][i],['ab','abc','abcd',CH][i]),4)
def xs(n,k): return ''.join(W(R(1,4))+('0'*R(0,2) if R(0,2)==0 else '')+str(R(0,10**R(1,k))) for _ in range(n))
B(13,28,3,['0','a000b','x007y7z','99a100b099','abc18446744073709551616x9'],lambda i:xs([3,15,300,6000][i],[3,5,25,12][i])+W(2),4)
B(13,29,2,['0','a000b1','x007y7z','1a2b3c'],lambda i:xs([3,15,300,6000][i],[3,5,9,12][i])+r.choice(['','ab']),4)
B(13,30,4,['7','a3b30','3a30b34','a9b98c989','x012y12'],lambda i:xs([3,12,100,800][i],[3,4,5,5][i]),4)
B(13,31,1,[0,9,10**999,10**20],lambda i:str(R(1,9))+W([10,50,400,999][i],SO),4)
def td(i):
    while 1:
        s=W([2,8,100,1000][i%4],'2357')
        if i>3: return s
        if sum(map(int,s)) in PS: return s
PS=set(P[:2000])
B(13,32,2,[2,1,11,22,23,237,2357],td,6)
B(13,33,2,[6,1,66,16,161,123321,1661,1000001],lambda i:(lambda s:s if s[0]!='0' else '6'+s[1:-1]+'6')(dxx(i,SO if i%2==0 else '6123')),6)
B(13,34,2,[5,55,12,21,121,998,889,1223,3221],lambda i:(''.join(sorted(W([9,60,500,1000][i],SO[1:]),reverse=i%2)) if i<3 else '9'+W(999,SO)),4)
ln=lambda k:(lambda i:(lambda n:n-n%k+(0 if i%2==0 else R(1,k-1)))(int(str(R(1,9))+W([12,60,300,999][i%4]-1,SO))))
B(13,35,2,[6,3,2,12,10**50,9],ln(6),6)
B(13,36,2,[0,4,8,5,100,10**500,14],ln(4),6)
B(13,37,2,[15,5,3,30,45,10],ln(15),6)
B(13,38,1,[0,25,5,75,100,10**900,175,50],ln(25),6)
B(13,39,2,[0,11,10,99,110,209,909],ln(11),6)
B(13,40,2,[0,1,101,1010,111,1111],lambda i:f'{ln(5)(i) % 2**[20,100,500,999][i%4]:b}',5)
