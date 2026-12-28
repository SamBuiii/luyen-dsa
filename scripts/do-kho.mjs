// Độ khó của từng bài, thang 1 đến 5. Nguồn stupid-DSA có sẵn mức cho đa số bài; bảng dưới là các bài nguồn không ghi hoặc ghi chưa hợp lý, web tự đặt lại.
// Muốn đổi mức: thêm hoặc sửa mã bài ở đây rồi chạy node scripts/build.mjs và khởi động lại web.
// 1 Rất dễ: làm thẳng theo đề, vài vòng lặp hoặc một lệnh sắp xếp
// 2 Dễ:     một kỹ thuật cơ bản, nhận ra ngay từ đề
// 3 Vừa:    một thuật toán chuẩn, hoặc phải nghĩ thêm một bước để chạy kịp
// 4 Khó:    ghép vài kỹ thuật, hoặc cài đặt dài và dễ sai
// 5 Rất khó: cỡ đề thi, phải ghép thuật toán nâng cao
const MUC = {}, them = (muc, ds) => { MUC[muc] = `${MUC[muc] || ''} ${ds}`; };
// Sinh kế tiếp
them(1, 'DSA11046 DSA_P002');
them(2, 'DSA01010 DSA01015 DSA01018 DSA01019');
// Quay lui
them(2, 'DSA_P023 DSA02012 DSA02036 DSA02037 DSA02038 DSA02041 DSA02045');
them(3, 'DSA_P016 DSA02014 DSA02018 DSA02019 DSA02021 DSA02026 DSA02028');
// Tham lam
them(2, 'DSA03019 DSA03025 DSA03027');
them(3, 'DSA03026 DSA03035');
// Chia và trị: 04023 cùng đề với 06049; Fibonacci và lũy thừa ma trận cùng một mức
them(1, 'DSA04015 DSA04018 DSA04020');
them(2, 'DSA04007 DSA04011 DSA04012 DSA04023');
them(3, 'DSA04024 DSA04025');
them(4, 'DSA04019 DSA04030');
// Quy hoạch động: 05007 cùng đề với KT110; 05043 và 05018 cùng là xâu con đối xứng dài nhất; P296 là dãy con không cần liền nhau nên chỉ cần cộng dồn số dương
them(2, 'DSA_P296 DSA05007 DSA05020 DSA05045');
them(3, 'DSA05003 DSA05018 DSA05023 DSA05041 DSA05043');
them(4, 'DSA_P029 DSA_P039 DSA_P040');
them(5, 'DSA_P035');
// Sắp xếp, tìm kiếm
them(1, 'DSA06016 DSA06017 DSA06018 DSA06020 DSA06022 DSA06048');
them(2, 'DSA_P200 DSA06007 DSA06009 DSA06011 DSA06014');
them(3, 'DSA_P011 DSA06003 DSA06008 DSA06031 DSA06032 DSA06033 DSA06036');
them(4, 'DSA06038 DSA06045');
// Ngăn xếp, hàng đợi
them(3, 'DSA07018 DSA07025 DSA07029 DSA07031');
them(2, 'DSA08012'); them(3, 'DSA08015'); them(4, 'DSADQ01 DSADQ02 DSA_P097');
// Đồ thị
them(1, 'DSA09001 DSA09002 DSA09003 DSA09020 DSA09021');
them(3, 'DSA09028 DSA09029 DSA09030 DSA09033 DSA09037 DSA09049 DSA10008 DSA10009 DSA10015');
them(5, 'OLP299');
// Cây
them(2, 'DSA_P213 DSA11004 DSA11011 DSA11012 DSA11028 DSA11029');
them(3, 'DSA11003 DSA11006 DSA11014 DSA11016 DSA11030');
// Chưa phân loại
them(3, 'OLP287'); them(4, 'OLP048 OLP294 OLP298 OLP301');

const BANG = new Map();
for (const [muc, ds] of Object.entries(MUC)) for (const ma of ds.trim().split(/\s+/)) {
  if (BANG.has(ma)) throw new Error(`${ma} được đặt mức hai lần`);
  BANG.set(ma, +muc);
}
export const maDat = () => [...BANG.keys()];
// Trả về mức cuối cùng; levelOwn đánh dấu mức do web đặt, không phải của nguồn
export const doKho = (ma, goc) => BANG.has(ma) ? { difficulty: BANG.get(ma), levelOwn: true } : { difficulty: goc };
