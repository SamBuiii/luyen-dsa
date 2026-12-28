// Phần bù dùng chung cho C và C++
#include <stdio.h>
#include <stdlib.h>
static char ib[1 << 16], ob[1 << 16];
// Bộ đệm lớn: mỗi lần hết đệm là một lần gọi ra JavaScript, đệm nhỏ thì đọc ghi chậm
__attribute__((constructor(101))) static void dem(void) { setvbuf(stdin, ib, _IOFBF, sizeof ib); setvbuf(stdout, ob, _IOFBF, sizeof ob); }
int system(const char* s) { (void)s; return 0; } // system("pause") thì bỏ qua
// Đệ quy sâu: sau.js viết lại chương trình để gọi hop khi ngăn xếp sắp đầy. Hàm giu chỉ để hop không bị trình liên kết bỏ đi
__attribute__((import_module("dsa"), import_name("hop"))) void dsa_hop(int, int);
__attribute__((export_name("giu"))) void dsa_giu(int a, int b) { dsa_hop(a, b); }
