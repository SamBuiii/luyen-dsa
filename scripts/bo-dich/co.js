// Cờ biên dịch. dong-goi.mjs dùng để dịch sẵn header rồi ghi luôn vào goi.json cho lúc chấm đọc: lệch một cờ là clang không nhận header
const CHUNG = ['-O2', '-DONLINE_JUDGE', '-D_WASI_EMULATED_PROCESS_CLOCKS', '-D_WASI_EMULATED_SIGNAL', '-w', '-fno-strict-return', '-fno-finite-loops', '-fsanitize=null', '-fsanitize-trap=null'];
const BO = ['17_REMOVED_AUTO_PTR', '17_REMOVED_BINDERS', '17_REMOVED_RANDOM_SHUFFLE', '17_REMOVED_UNARY_BINARY_FUNCTION', '20_REMOVED_BINDER_TYPEDEFS', '20_REMOVED_NEGATORS', '20_REMOVED_TYPE_TRAITS'].map(x => `-D_LIBCPP_ENABLE_CXX${x}`); // g++ vẫn giữ những thứ chuẩn mới đã bỏ, như random_shuffle
export const CO = {
  cpp17: ['-std=gnu++17', ...CHUNG, ...BO, '-Wno-c++11-narrowing'],
  cpp20: ['-std=gnu++20', ...CHUNG, ...BO, '-Wno-c++11-narrowing'],
  c11: ['-std=gnu11', ...CHUNG, ...['implicit-function-declaration', 'implicit-int', 'int-conversion', 'incompatible-pointer-types', 'return-mismatch'].map(x => '-Wno-' + x)], // gcc đời cũ chỉ cảnh báo mấy lỗi này
};
