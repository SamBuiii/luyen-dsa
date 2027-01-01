// Kiểm tra trình chấm trong trình duyệt thật (Edge hoặc Chrome chạy ngầm): node scripts/kiem-tra.mjs [địa chỉ web]. Không ghi địa chỉ thì tự mở docs ở cổng 3581
import { spawn } from 'child_process'; import path from 'path'; import { moTrang } from './trinh-duyet.mjs';
const U = process.argv[2] || 'http://localhost:3581/'; let srv; if (!process.argv[2]) { srv = spawn(process.execPath, ['server.mjs'], { cwd: path.join(import.meta.dirname, '..'), env: { ...process.env, PORT: 3581 }, stdio: ['ignore', 'pipe', 'inherit'] }); await new Promise(r => srv.stdout.once('data', r)); }
const H = '#include <bits/stdc++.h>\nusing namespace std;\n', py = s => s.trim().replace(/^\n/, '');
const next = `int main(){int t;cin>>t;while(t--){string s;cin>>s;int i=s.size()-1;while(i>=0&&s[i]=='1')s[i--]='0';if(i>=0)s[i]='1';cout<<s<<"\\n";}}`;
const C = [
  ['AC C++', 'DSA01001', 'cpp17', H + next, 'AC'],
  ['AC C++20', 'DSA01001', 'cpp20', H + next.replace('int t;', 'vector<int> q{3,1};ranges::sort(q);int t;'), 'AC'],
  ['AC Python', 'DSA01001', 'py', 'for _ in range(int(input())):\n    s=input().strip(); n=len(s); print(format((int(s,2)+1)%2**n,f"0{n}b"))', 'AC'],
  ['AC C', 'DSA_P200', 'c11', '#include <stdio.h>\n#include <stdlib.h>\nint c(const void*a,const void*b){return *(int*)a-*(int*)b;}int a[5000000];int main(){int t,n;scanf("%d",&t);while(t--){scanf("%d",&n);for(int i=0;i<n;i++)scanf("%d",a+i);qsort(a,n,4,c);for(int i=0;i<n;i++)printf("%d ",a[i]);puts("");}}', 'AC'],
  ['WA', 'DSA01001', 'cpp17', H + 'int main(){int t;cin>>t;while(t--){string s;cin>>s;cout<<s<<"\\n";}}', 'WA'],
  ['TLE lặp vô hạn', 'DSA01001', 'cpp17', H + 'int main(){volatile int x=0;while(1)x=x+1;}', 'TLE'],
  ['TLE vòng lặp rỗng', 'DSA01001', 'cpp17', H + 'int main(){while(1);}', 'TLE'],
  ['TLE thuật toán O(n^2)', 'DSA_P200', 'cpp17', H + 'int main(){int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(int&x:a)cin>>x;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(a[j]<a[i])swap(a[i],a[j]);for(int x:a)cout<<x<<" ";cout<<"\\n";}}', 'TLE'],
  ['TLE Python', 'DSA01001', 'py', 'while True: pass', 'TLE'],
  ['MLE', 'DSA01001', 'cpp17', H + 'int main(){vector<int>a(55000000,1);cout<<a[5];}', 'MLE'],
  ['MLE cấp phát quá lớn', 'DSA01001', 'cpp17', H + 'int main(){vector<long long>a(1000000000LL,1);cout<<a[5];}', 'MLE'],
  ['MLE cấp phát dần', 'DSA01001', 'cpp17', H + 'int main(){vector<int*>v;while(1){int*p=new int[250000];for(int i=0;i<250000;i++)p[i]=i;v.push_back(p);}}', 'MLE'],
  ['Mảng lớn không dùng tới vẫn AC', 'DSA01001', 'cpp17', H + 'int big[50000000];' + next, 'AC'],
  ['RTE con trỏ null', 'DSA01001', 'cpp17', H + 'int main(){int t,*p=0;cin>>t;if(t>1000)p=&t;*p=1;cout<<t;}', 'RTE'],
  ['RTE nút NULL của cây', 'DSA01001', 'cpp17', H + 'struct N{int v;N*l,*r;};N*f(int x){return x>5?new N{x,0,0}:0;}int main(){int t;cin>>t;N*p=f(t);cout<<p->l;}', 'RTE'],
  ['RTE chia 0', 'DSA01001', 'cpp17', H + 'int main(){volatile int a=0;cout<<5/a;}', 'RTE'],
  ['RTE mảng ra ngoài', 'DSA01001', 'cpp17', H + 'int a[10];int main(){volatile int i=900000000;a[i]=5;cout<<a[i];}', 'RTE'],
  ['RTE exception', 'DSA01001', 'cpp17', H + 'int main(){vector<int>a;a.at(3)=1;}', 'RTE'],
  ['RTE throw', 'DSA01001', 'cpp17', H + 'int main(){throw runtime_error("hong");}', 'RTE'],
  ['RTE mã thoát', 'DSA01001', 'cpp17', H + 'int main(){return 3;}', 'RTE'],
  ['RTE Python', 'DSA01001', 'py', 'print([][1])', 'RTE'],
  ['Đệ quy vô hạn', 'DSA01001', 'cpp17', H + 'int f(int x){volatile char b[64];b[0]=x;return x<0?0:f(x+1)+b[0];}int main(){cout<<f(1);}', ['RTE', 'MLE', 'TLE']],
  ['Đệ quy vô hạn, khung nhỏ', 'DSA01001', 'cpp17', H + 'volatile int g;int f(int x){g=x;int r=f(x+1);g=r;return r+x;}int main(){cout<<f(1);}', ['RTE', 'MLE', 'TLE']],
  ['Đệ quy vô hạn Python', 'DSA01001', 'py', 'def f(n):\n    return f(n+1)\nf(0)', 'RTE'],
  ['CE C++', 'DSA01001', 'cpp17', H + 'int main(){int x=;}', 'CE'],
  ['CE thiếu main', 'DSA01001', 'cpp17', H + 'int mian(){}', 'CE'],
  ['CE Python', 'DSA01001', 'py', 'def f(:', 'CE'],
  ['In vô hạn', 'DSA01001', 'cpp17', H + 'int main(){while(1)puts("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");}', ['OLE', 'TLE']],
  ['Bỏ qua khoảng trắng', 'DSA11001', 'py', 'for _ in range(int(input())):\n    s=[]\n    for c in input().strip():\n        if c in "+-*/": b=s.pop();a=s.pop();s.append(a+c+b)\n        else: s.append(c)\n    print(s[0])', 'AC'],
  ['Đáp án khác mẫu (OLP294)', 'OLP294', 'py', 'n=int(input());used={0};r=0;s=""\nwhile n:\n    k=1\n    while (k+1)*(k+2)//2<=n: k+=1\n    n-=k*(k+1)//2\n    s="7"*k+s\n    if n:\n        for d in "123456":\n            v=(int(d)*pow(10,len(s),7)+r)%7\n            if v not in used: break\n        else: raise SystemExit(1)\n        used.add(v);r=v;s=d+s\nprint(s)', 'AC'],
  // Những thứ g++ cho phép mà clang mặc định không cho
  ['Mảng độ dài biến gán {0}', 'DSA01001', 'cpp17', H + 'int main(){int n=5;int a[n]={0},b[n+1][n]={0};cout<<a[4]+b[5][4];}', 'WA'],
  ['Hàm thiếu return', 'DSA01001', 'cpp17', H + 'int in(string s){cout<<s<<"\\n";}' + next.replace('cout<<s<<"\\n";', 'in(s);'), 'AC'],
  ['Biến toàn cục tên count, y1', 'DSA01001', 'cpp17', '#include <iostream>\n#include <string>\nusing namespace std;\nint count,y1;' + next.replace('int t;', 'int t;count=y1=1;'), 'AC'],
  ['Tự viết struct stack', 'DSA01001', 'cpp17', '#include <iostream>\n#include <algorithm>\nusing namespace std;\nstruct stack{int a[9],n;};stack q;' + next.replace('int t;', 'int t;q.n=0;'), 'AC'],
  ['Mảng tên link, read, pipe', 'DSA01001', 'cpp17', H + 'int link[5],read[5],write,pipe,access,pause,nice,dup,select,poll,kill,bind,connect,send,close,open,sleep;' + next, 'AC'],
  ['random_shuffle, __gcd, __lg, pause', 'DSA01001', 'cpp17', H + next.replace('int t;', 'int t;vector<int>q{1,2};random_shuffle(q.begin(),q.end());t=__gcd(4,6)+__lg(8);system("pause");clock();'), 'AC'],
  ['pragma, register, long double', 'DSA01001', 'cpp17', '#pragma GCC optimize("O3")\n#pragma GCC target("avx2")\n' + H + next.replace('int t;', 'int t;long double L=1.5L;char b[9];sprintf(b,"%.1Lf",L);if(string(b)!="1.5")return 1;'), 'AC'],
  ['C cũ: không khai báo hàm', 'DSA01001', 'c11', '#include <stdio.h>\nint main(){int t;scanf("%d",&t);while(t--){char s[2000];scanf("%s",s);int i=strlen(s)-1;while(i>=0&&s[i]==\'1\')s[i--]=\'0\';if(i>=0)s[i]=\'1\';puts(s);}return 0;}', 'AC'],
];
const b = await moTrang(U + 'cham/goi/giay-phep.txt'); let bad = 0; const say = (ok, n, v) => { bad += !ok; console.log(ok ? 'ok ' : 'SAI', n.padEnd(36), v ?? ''); };
await b.js(async U => { window.C = await import(U + 'cham/cham.js'); window.DE = new Map((await (await fetch(U + 'data/de.json')).json()).map(p => [p.code, { ...p, limits: { ms: p.timeLimitMs || 2000, mb: p.memoryLimitMb || 195.3 } }])); window.T = async c => (await fetch(U + `data/tests/${c}.json`)).json(); }, U);
for (const l of ['cpp17', 'py']) { const [ms, tai] = await b.js(async l => { const t = performance.now(); let tai; await C.chuanBi(l, x => { tai = x; }); return [Math.round(performance.now() - t), tai]; }, l); say(tai[0] === tai[1], 'Nạp ' + l, `${ms} ms, ${(tai[1] / 1e6).toFixed(1)} MB`); }
const nop = (code, lang, source) => b.js(async (code, lang, source) => { const r = [], t = performance.now(); try { const d = await C.nop(DE.get(code), { lang, source }, () => T(code), m => r.push(m), new AbortController().signal); delete d.source; return { d, note: r.find(x => x.note)?.note || d.error || '', giay: Math.round(performance.now() - t) }; } catch (e) { return { note: String(e.stack) }; } }, code, lang, source);
const CHI = process.env.CHI; // CHI=chữ trong tên: chỉ chạy các phép thử đó
const LOC = new RegExp(CHI || '', 'i');
for (const [name, code, lang, source, want] of C.filter(x => LOC.test(x[0]))) { const { d, note, giay } = await nop(code, lang, source).catch(e => ({ note: e.message })); say([want].flat().includes(d?.verdict), name, d ? `${d.verdict} ${d.passed}/${d.total} ${d.ms}ms ${(d.kb / 1024).toFixed(1)}MB [${giay}ms] ${note.split('\n')[0].slice(0, 110)}` : note); }
// Chạy thử: đệ quy sâu, đọc nhiều, thứ tự cin với scanf, mã lạ
const thu = (lang, source, input, ms = 2000, mb = 256) => b.js(async (lang, source, input, ms, mb) => { const r = await C.chayThu({ code: 'X', samples: [], limits: { ms, mb } }, { lang, source, input }, new AbortController().signal); return r; }, lang, source, input, ms, mb);
const X = [
  ['DFS sâu 1.000.000 tầng', 'cpp17', H + 'vector<int> g[1000005];bool v[1000005];int d;void f(int u,int k){v[u]=1;d=max(d,k);for(int w:g[u])if(!v[w])f(w,k+1);}int main(){int n;cin>>n;for(int i=1;i<n;i++){g[i].push_back(i+1);g[i+1].push_back(i);}f(1,1);cout<<d;}', '1000000', '1000000'],
  ['Đệ quy sâu nhiều kiểu tham số', 'cpp17', H + 'double g(int n,double x,long long y,float z){if(!n)return x+y+z;double a[3]={x,1,2};return g(n-1,x+a[n%3]*1e-300,y+1,z)+1;}int main(){cout<<fixed<<setprecision(1)<<g(300000,.5,1LL<<40,.25f);function<int(int)>h=[&](int k){return k?h(k-1)+1:0;};cout<<" "<<h(200000);string s(100000,\'(\');}', '', '1099512227776.8 200000'],
  ['Đệ quy sâu trong C', 'c11', '#include <stdio.h>\nint f(int n){volatile int a=n;return n?f(n-1)+(a==n):0;}int main(){printf("%d",f(500000));}', '', '500000'],
  ['cin lẫn scanf, getline, unget', 'cpp17', H + 'int main(){int a;char c;string s;double d;cin>>a;scanf("%d",&a);cout<<a<<"|";getline(cin,s);getline(cin,s);cout<<s<<"|";cin>>c;cin.unget();cin>>s>>d;printf("%s ",s.c_str());cout<<d<<setw(5)<<a<<hex<<255<<dec;int x;cin>>x;cout<<" "<<x;unsigned long long u;cin>>u;cout<<" "<<u<<" ";cin>>x;cout<<x<<cin.fail();cin.clear();cin>>s;cout<<s;if(!(cin>>x))cout<<" het";}', '7 8 9\nxin chào bạn\nabc 3.25 -2147483648 18446744073709551615 99999999999 cuối', '8|xin chào bạn|abc 3.25    8ff -2147483648 18446744073709551615 21474836471cuối het'],
  ['Đọc 500.000 số bằng cin', 'cpp17', H + 'int main(){int n;cin>>n;long long s=0,x;while(n--){cin>>x;s+=x;}cout<<s;}', '500000\n' + Array.from({ length: 500000 }, (_, i) => i * 7919 % 1000003).join(' '), '249986389805'],
  ['Python: open(0), buffer, đệ quy', 'py', 'import sys\nsys.setrecursionlimit(10**6)\ndef f(n): return n and 1+f(n-1)\nprint(sum(map(int,open(0).read().split())),f(20000))', '1 2\n3', '6 20000'],
  ['Python xin 300 MB', 'py', 'a=[0]*40000000\nprint(len(a))', '', '40000000', 512],
  ['Python: đọc lại stdin lần sau', 'py', 'import sys\nd=sys.stdin.buffer.read().split()\nprint(len(d),"chào")', '1 2\n3', '3 chào'],
  ['Python: Thread, os.read, exit', 'py', 'import threading,os,sys\nthreading.stack_size(1<<26)\ndef m():\n    print(os.read(0,100).split())\nt=threading.Thread(target=m);t.start();t.join()\nexit()', '5 6', "[b'5', b'6']"],
];
for (const [n, l, s, i, want, mb] of X.filter(x => LOC.test(x[0]))) { const r = await thu(l, s, i, 2000, mb || (l === 'py' ? 64 : 256)).catch(e => ({ status: e.message, ms: 0 })); say(r.status === 'OK' && r.output.trim() === want, n, `${r.status} ${r.ms}ms ${(r.kb / 1024 || 0).toFixed(1)}MB ${String(r.output ?? r.error).trim().slice(0, 90)} ${r.stderr || ''} ${r.reason || ''}`); }
// Dừng giữa chừng: thoát ngay, bài sau vẫn chấm được
const [d1, d2] = await b.js(async H => { const c = new AbortController(), t = performance.now(); setTimeout(() => c.abort(), 4000); const p = { code: 'X', samples: [], limits: { ms: 20000, mb: 256 } }; const a = await C.chayThu(p, { lang: 'cpp17', source: 'int main(){while(1);}', input: '' }, c.signal).then(() => 'xong', e => e.name), t1 = Math.round(performance.now() - t); const r = await C.chayThu(p, { lang: 'cpp17', source: H + 'int main(){cout<<1;}', input: '' }, new AbortController().signal); return [[a, t1], r.output]; }, H); say(d1[0] === 'AbortError' && d1[1] < 4300 && d2 === '1', 'Dừng giữa chừng', `${d1}, bài sau in ${d2}`);
// Bài nào cũng có đề và test đọc được, số test khớp
const thieu = [await b.js(() => DE.size), []]; for (let i = 0; i < thieu[0]; i += 60) thieu[1].push(...await b.js(async i => (await Promise.all([...DE.values()].slice(i, i + 60).map(async p => { const t = await T(p.code); return p.statement && t.length && t.length === p.tests ? '' : p.code; }))).filter(Boolean), i)); // từng nhóm 60 bài để mạng chậm cũng không quá giờ say(!thieu[1].length, 'Đề và test', `${thieu[0]} bài ${thieu[1]}`);
say(!b.loi.length, 'Lỗi trong trang', b.loi.join('\n')); console.log(bad ? bad + ' LỖI' : 'TẤT CẢ ĐẠT'); await b.dong(); srv?.kill(); process.exit(bad ? 1 : 0);
