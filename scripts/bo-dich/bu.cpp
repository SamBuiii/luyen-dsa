// Phần bù cho thư viện C++ khi chạy trong trình duyệt: throw, hết bộ nhớ, cin và cout nhanh
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <iostream>
#include <limits>
#include <locale>
#include <new>
#include <streambuf>
#include <typeinfo>
using namespace std;
// Mã thoát riêng để trang biết vì sao chương trình dừng: 134 là exception không ai bắt, 135 là xin bộ nhớ không được
[[noreturn]] static void het() { fflush(stdout); fputs("terminate called after throwing an instance of 'std::bad_alloc'\n", stderr); _Exit(135); }
void* operator new(size_t n) { if (void* p = malloc(n ? n : 1)) return p; het(); }
extern "C" {
// Bộ thư viện này chưa bắt được exception: đã throw thì dừng chương trình, kể cả khi có try/catch
void* __cxa_allocate_exception(size_t n) { return malloc(n + 128); }
void __cxa_free_exception(void*) {}
[[noreturn]] void __cxa_throw(void* e, void* type, void (*)(void*)) {
  const char* n = ((type_info*)type)->name(); if (!strcmp(n, "St9bad_alloc") || !strcmp(n, "St12length_error")) het();
  fflush(stdout); bool lib = !strncmp(n, "St", 2); const char* s = n + (lib ? 2 : 0); while (*s >= '0' && *s <= '9') s++;
  fprintf(stderr, "terminate called after throwing an instance of '%s%s'\n", lib ? "std::" : "", *s ? s : n); if (lib) fprintf(stderr, "  what():  %s\n", ((exception*)e)->what()); _Exit(134);
}
void* __cxa_begin_catch(void* p) { return p; }
void __cxa_end_catch() {}
[[noreturn]] void __cxa_rethrow() { _Exit(134); }
}
namespace {
// cin, cout đi thẳng qua stdin, stdout của C nên trộn với scanf, printf vẫn đúng thứ tự
struct In : streambuf {
  struct F { unsigned flags; unsigned char *rpos, *rend; }; F* f = (F*)stdin; int last = EOF; // phần đầu của FILE trong wasi-libc: nhìn thẳng vào bộ đệm của stdin
  int_type underflow() override { if (f->rpos != f->rend) return *f->rpos; int c = getc(stdin); if (c != EOF) --f->rpos; return c; }
  int_type uflow() override { return last = f->rpos != f->rend ? *f->rpos++ : getc(stdin); }
  int_type pbackfail(int_type c) override { if (c == EOF) c = last; return c == EOF ? EOF : ungetc(c, stdin); }
  streamsize xsgetn(char* s, streamsize n) override { n = fread(s, 1, n, stdin); if (n) last = (unsigned char)s[n - 1]; return n; }
};
struct Out : streambuf {
  FILE* f; Out(FILE* f) : f(f) {}
  int_type overflow(int_type c) override { return c == EOF ? 0 : putc_unlocked(c, f); }
  streamsize xsputn(const char* s, streamsize n) override { return fwrite(s, 1, n, f); }
  int sync() override { return fflush(f); }
};
// Đọc, ghi số nguyên hệ 10 theo đường ngắn, nhanh gấp ba bản gốc. Các kiểu khác (hex, setw, showpos…) dùng lại bản gốc
struct Get : num_get<char> {
  template <class T, class U> iter_type rd(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, T& v) const {
    if ((s.flags() & ios_base::basefield) != ios_base::dec) return num_get<char>::do_get(i, e, s, st, v);
    bool neg = false, any = false, over = false; U x = 0; const U hi = numeric_limits<U>::max();
    if (i != e && (*i == '-' || *i == '+')) { neg = *i == '-'; ++i; }
    for (; i != e; ++i) { unsigned d = (unsigned char)*i - '0'; if (d > 9) break; any = true; if (x > (hi - d) / 10) over = true; x = x * 10 + d; }
    if (i == e) st |= ios_base::eofbit;
    if (!any) { v = 0; st |= ios_base::failbit; return i; }
    if constexpr (is_signed_v<T>) { const U top = (U)numeric_limits<T>::max() + neg; if (over || x > top) { v = neg ? numeric_limits<T>::min() : numeric_limits<T>::max(); st |= ios_base::failbit; } else v = neg ? (T)(0 - x) : (T)x; }
    else if (over) { v = hi; st |= ios_base::failbit; } else v = neg ? 0 - x : x;
    return i;
  }
  iter_type do_get(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, long& v) const override { return rd<long, unsigned long>(i, e, s, st, v); }
  iter_type do_get(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, long long& v) const override { return rd<long long, unsigned long long>(i, e, s, st, v); }
  iter_type do_get(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, unsigned short& v) const override { return rd<unsigned short, unsigned short>(i, e, s, st, v); }
  iter_type do_get(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, unsigned& v) const override { return rd<unsigned, unsigned>(i, e, s, st, v); }
  iter_type do_get(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, unsigned long& v) const override { return rd<unsigned long, unsigned long>(i, e, s, st, v); }
  iter_type do_get(iter_type i, iter_type e, ios_base& s, ios_base::iostate& st, unsigned long long& v) const override { return rd<unsigned long long, unsigned long long>(i, e, s, st, v); }
  using num_get<char>::do_get;
};
struct Put : num_put<char> {
  template <class T> iter_type wr(iter_type o, ios_base& s, char f, T v) const {
    if ((s.flags() & ios_base::basefield) != ios_base::dec || (s.flags() & ios_base::showpos) || s.width()) return num_put<char>::do_put(o, s, f, v);
    char b[24], *p = b + 24; bool neg = v < 0; unsigned long long x = neg ? 0ull - (unsigned long long)v : (unsigned long long)v;
    if (x >> 32) { do { *--p = '0' + x % 10; x /= 10; } while (x); } else { unsigned y = x; do { *--p = '0' + y % 10; y /= 10; } while (y); }
    if (neg) *--p = '-';
    for (; p < b + 24; ++p) *o = *p, ++o; return o;
  }
  iter_type do_put(iter_type o, ios_base& s, char f, long v) const override { return wr(o, s, f, v); }
  iter_type do_put(iter_type o, ios_base& s, char f, long long v) const override { return wr(o, s, f, v); }
  iter_type do_put(iter_type o, ios_base& s, char f, unsigned long v) const override { return wr(o, s, f, v); }
  iter_type do_put(iter_type o, ios_base& s, char f, unsigned long long v) const override { return wr(o, s, f, v); }
  using num_put<char>::do_put;
};
struct Init {
  ios_base::Init i;
  Init() {
    static In a; static Out b(stdout), c(stderr); cin.rdbuf(&a); cout.rdbuf(&b); cerr.rdbuf(&c); clog.rdbuf(&c);
    locale::global(locale(locale(locale::classic(), new Get), new Put)); cin.imbue(locale()); cout.imbue(locale()); cerr.imbue(locale());
  }
};
[[gnu::init_priority(102)]] Init init;
}
