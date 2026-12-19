// Tý Ngọ Lưu Chú (Nạp Tý 12 kinh) & Linh Quy Bát Pháp (Châm Cứu Đại Thành)
// Dữ liệu học tập & minh hoạ giao diện — không thay thế chỉ định của thầy thuốc.

export const THIEN_CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const DIA_CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

// Khung giờ dương lịch tương ứng 12 canh giờ (Tý bắt đầu từ 23:00)
export const KHUNG_GIO = [
  '23:00–00:59',
  '01:00–02:59',
  '03:00–04:59',
  '05:00–06:59',
  '07:00–08:59',
  '09:00–10:59',
  '11:00–12:59',
  '13:00–14:59',
  '15:00–16:59',
  '17:00–18:59',
  '19:00–20:59',
  '21:00–22:59'
];

// Nhãn ngắn khung giờ để in gọn trên vành đĩa xoay
export const KHUNG_GIO_NGAN = [
  '23–01h',
  '01–03h',
  '03–05h',
  '05–07h',
  '07–09h',
  '09–11h',
  '11–13h',
  '13–15h',
  '15–17h',
  '17–19h',
  '19–21h',
  '21–23h'
];

// Lưu chú 12 kinh mạch theo canh giờ (Nạp Tý)
export const NAP_TY_KINH = [
  {
    chi: 0,
    tang: 'Đởm',
    kinh: 'Túc Thiếu Dương Đởm',
    nhom: 'Mộc',
    huyetGoiY: ['Túc Khiếu Âm (GB44)', 'Túc Lâm Khấp (GB41)'],
    ghiChu: 'Kinh khí bắt đầu chuyển sang thiếu dương; nên ngủ sâu trước giờ Tý để dưỡng đởm khí.'
  },
  {
    chi: 1,
    tang: 'Can',
    kinh: 'Túc Quyết Âm Can',
    nhom: 'Mộc',
    huyetGoiY: ['Đại Đôn (LR1)', 'Thái Xung (LR3)'],
    ghiChu: 'Thời điểm huyết quy về can để tàng huyết và sơ tiết, phục hồi sau ngày dài.'
  },
  {
    chi: 2,
    tang: 'Phế',
    kinh: 'Thủ Thái Âm Phế',
    nhom: 'Kim',
    huyetGoiY: ['Thiếu Thương (LU11)', 'Thái Uyên (LU9)'],
    ghiChu: 'Kinh khí mở đầu vòng tuần hoàn 12 kinh mạch (từ Phế đến Can); phân bố khí huyết ra toàn thân.'
  },
  {
    chi: 3,
    tang: 'Đại Trường',
    kinh: 'Thủ Dương Minh Đại Trường',
    nhom: 'Kim',
    huyetGoiY: ['Thương Dương (LI1)', 'Hợp Cốc (LI4)'],
    ghiChu: 'Phế và Đại Trường biểu lý với nhau; giờ thuận lợi cho nhu động ruột đào thải.'
  },
  {
    chi: 4,
    tang: 'Vị',
    kinh: 'Túc Dương Minh Vị',
    nhom: 'Thổ',
    huyetGoiY: ['Lệ Đoài (ST45)', 'Túc Tam Lý (ST36)'],
    ghiChu: 'Dương minh khí huyết thịnh; thích hợp ăn sáng ấm, dễ tiêu để dưỡng vị khí.'
  },
  {
    chi: 5,
    tang: 'Tỳ',
    kinh: 'Túc Thái Âm Tỳ',
    nhom: 'Thổ',
    huyetGoiY: ['Ẩn Bạch (SP1)', 'Thái Bạch (SP3)'],
    ghiChu: 'Tỳ chủ vận hoá thuỷ cốc, đưa tinh vi từ bữa sáng đi nuôi toàn thân.'
  },
  {
    chi: 6,
    tang: 'Tâm',
    kinh: 'Thủ Thiếu Âm Tâm',
    nhom: 'Hoả',
    huyetGoiY: ['Thiếu Xung (HT9)', 'Thần Môn (HT7)'],
    ghiChu: 'Chính ngọ dương cực sinh âm; nên nghỉ trưa ngắn để an tâm thần.'
  },
  {
    chi: 7,
    tang: 'Tiểu Trường',
    kinh: 'Thủ Thái Dương Tiểu Trường',
    nhom: 'Hoả',
    huyetGoiY: ['Thiếu Trạch (SI1)', 'Hậu Khê (SI3)'],
    ghiChu: 'Phân thanh giáng trọc sau bữa trưa, tách tinh chất hấp thu và cặn bã.'
  },
  {
    chi: 8,
    tang: 'Bàng Quang',
    kinh: 'Túc Thái Dương Bàng Quang',
    nhom: 'Thuỷ',
    huyetGoiY: ['Chí Âm (BL67)', 'Uỷ Trung (BL40)'],
    ghiChu: 'Đường kinh dài nhất, chủ khí hoá thuỷ dịch; thích hợp uống nước ấm và vận động nhẹ.'
  },
  {
    chi: 9,
    tang: 'Thận',
    kinh: 'Túc Thiếu Âm Thận',
    nhom: 'Thuỷ',
    huyetGoiY: ['Dũng Tuyền (KI1)', 'Thái Khê (KI3)'],
    ghiChu: 'Thời điểm thuận lợi để tàng tinh và thu liễm dương khí về hạ tiêu.'
  },
  {
    chi: 10,
    tang: 'Tâm Bào',
    kinh: 'Thủ Quyết Âm Tâm Bào',
    nhom: 'Hoả',
    huyetGoiY: ['Trung Xung (PC9)', 'Nội Quan (PC6)'],
    ghiChu: 'Bảo vệ tâm và điều hoà tình chí buổi tối; nên thư giãn, tránh căng thẳng mạnh.'
  },
  {
    chi: 11,
    tang: 'Tam Tiêu',
    kinh: 'Thủ Thiếu Dương Tam Tiêu',
    nhom: 'Hoả',
    huyetGoiY: ['Quan Xung (TE1)', 'Ngoại Quan (TE5)'],
    ghiChu: 'Khí cơ tam tiêu điều hoà toàn thân, chuẩn bị bước vào giấc ngủ sâu.'
  }
];

// Bát Pháp Trục Nhật Can Chi Ca (Châm Cứu Đại Thành)
const SO_CAN_NGAY = [10, 9, 7, 8, 7, 10, 9, 7, 8, 7]; // Giáp..Quý
const SO_CHI_NGAY = [7, 10, 8, 8, 10, 7, 7, 10, 9, 9, 10, 7]; // Tý..Hợi

// Bát Pháp Lâm Thời Can Chi Ca
const SO_CAN_GIO = [9, 8, 7, 6, 5, 9, 8, 7, 6, 5]; // Giáp..Quý
const SO_CHI_GIO = [9, 8, 7, 6, 5, 4, 9, 8, 7, 6, 5, 4]; // Tý..Hợi

// ---------------------------------------------------------------------------
// TÝ NGỌ LƯU CHÚ · NẠP GIÁP PHÁP (Từ Thị — Châm Cứu Đại Thành, Quyển 5 & 7)
// Khởi theo Can ngày (10 ngày × 6 huyệt mở = 60 giờ mở duy nhất, 60 giờ bế).
// Mỗi mục: [huyệt, mã, kinh, ngũ du/hành, huyệt nguyên phản bản (nếu có)]
// ---------------------------------------------------------------------------
const NAP_GIAP_GOC_NGAY = [
  'Giáp · Đởm',
  'Ất · Can',
  'Bính · Tiểu Trường',
  'Đinh · Tâm',
  'Mậu · Vị',
  'Kỷ · Tỳ',
  'Canh · Đại Trường',
  'Tân · Phế',
  'Nhâm · Bàng Quang',
  'Quý · Thận'
];

const NAP_GIAP_GIO_BAT_DAU = [10, 9, 8, 7, 6, 5, 4, 3, 2, 11]; // Giáp→Tuất..Quý→Hợi

const NAP_GIAP_CHUOI = [
  // 0: Giáp (Đởm)
  [
    ['Túc Khiếu Âm', 'GB44', 'Đởm', 'Tỉnh Kim', null],
    ['Tiền Cốc', 'SI2', 'Tiểu Trường', 'Huỳnh Thuỷ', null],
    ['Hãm Cốc', 'ST43', 'Vị', 'Du Mộc', 'Khâu Khư (GB40 · Nguyên Đởm)'],
    ['Dương Khê', 'LI5', 'Đại Trường', 'Kinh Hoả', null],
    ['Uỷ Trung', 'BL40', 'Bàng Quang', 'Hợp Thổ', null],
    ['Dịch Môn', 'TE2', 'Tam Tiêu', 'Huỳnh Thuỷ (Ký khí)', null]
  ],
  // 1: Ất (Can)
  [
    ['Đại Đôn', 'LR1', 'Can', 'Tỉnh Mộc', null],
    ['Thiếu Phủ', 'HT8', 'Tâm', 'Huỳnh Hoả', null],
    ['Thái Bạch', 'SP3', 'Tỳ', 'Du Thổ', 'Thái Xung (LR3 · Nguyên Can)'],
    ['Kinh Cừ', 'LU8', 'Phế', 'Kinh Kim', null],
    ['Âm Cốc', 'KI10', 'Thận', 'Hợp Thuỷ', null],
    ['Lao Cung', 'PC8', 'Tâm Bào', 'Huỳnh Hoả (Ký khí)', null]
  ],
  // 2: Bính (Tiểu Trường)
  [
    ['Thiếu Trạch', 'SI1', 'Tiểu Trường', 'Tỉnh Kim', null],
    ['Nội Đình', 'ST44', 'Vị', 'Huỳnh Thuỷ', null],
    ['Tam Gian', 'LI3', 'Đại Trường', 'Du Mộc', 'Uyển Cốt (SI4 · Nguyên Tiểu Trường)'],
    ['Côn Lôn', 'BL60', 'Bàng Quang', 'Kinh Hoả', null],
    ['Dương Lăng Tuyền', 'GB34', 'Đởm', 'Hợp Thổ', null],
    ['Trung Chử', 'TE3', 'Tam Tiêu', 'Du Mộc (Ký khí)', null]
  ],
  // 3: Đinh (Tâm)
  [
    ['Thiếu Xung', 'HT9', 'Tâm', 'Tỉnh Mộc', null],
    ['Đại Đô', 'SP2', 'Tỳ', 'Huỳnh Hoả', null],
    ['Thái Uyên', 'LU9', 'Phế', 'Du Thổ', 'Thần Môn (HT7 · Nguyên Tâm)'],
    ['Phục Lưu', 'KI7', 'Thận', 'Kinh Kim', null],
    ['Khúc Tuyền', 'LR8', 'Can', 'Hợp Thuỷ', null],
    ['Đại Lăng', 'PC7', 'Tâm Bào', 'Du Thổ (Ký khí)', null]
  ],
  // 4: Mậu (Vị)
  [
    ['Lệ Đoài', 'ST45', 'Vị', 'Tỉnh Kim', null],
    ['Nhị Gian', 'LI2', 'Đại Trường', 'Huỳnh Thuỷ', null],
    ['Thúc Cốt', 'BL65', 'Bàng Quang', 'Du Mộc', 'Xung Dương (ST42 · Nguyên Vị)'],
    ['Dương Phụ', 'GB38', 'Đởm', 'Kinh Hoả', null],
    ['Tiểu Hải', 'SI8', 'Tiểu Trường', 'Hợp Thổ', null],
    ['Chi Câu', 'TE6', 'Tam Tiêu', 'Kinh Hoả (Ký khí)', null]
  ],
  // 5: Kỷ (Tỳ)
  [
    ['Ẩn Bạch', 'SP1', 'Tỳ', 'Tỉnh Mộc', null],
    ['Ngư Tế', 'LU10', 'Phế', 'Huỳnh Hoả', null],
    ['Thái Khê', 'KI3', 'Thận', 'Du Thổ', 'Thái Bạch (SP3 · Nguyên Tỳ)'],
    ['Trung Phong', 'LR4', 'Can', 'Kinh Kim', null],
    ['Thiếu Hải', 'HT3', 'Tâm', 'Hợp Thuỷ', null],
    ['Giản Sử', 'PC5', 'Tâm Bào', 'Kinh Kim (Ký khí)', null]
  ],
  // 6: Canh (Đại Trường)
  [
    ['Thương Dương', 'LI1', 'Đại Trường', 'Tỉnh Kim', null],
    ['Túc Thông Cốc', 'BL66', 'Bàng Quang', 'Huỳnh Thuỷ', null],
    ['Túc Lâm Khấp', 'GB41', 'Đởm', 'Du Mộc', 'Hợp Cốc (LI4 · Nguyên Đại Trường)'],
    ['Dương Cốc', 'SI5', 'Tiểu Trường', 'Kinh Hoả', null],
    ['Túc Tam Lý', 'ST36', 'Vị', 'Hợp Thổ', null],
    ['Thiên Tỉnh', 'TE10', 'Tam Tiêu', 'Hợp Thổ (Ký khí)', null]
  ],
  // 7: Tân (Phế)
  [
    ['Thiếu Thương', 'LU11', 'Phế', 'Tỉnh Mộc', null],
    ['Nhiên Cốc', 'KI2', 'Thận', 'Huỳnh Hoả', null],
    ['Thái Xung', 'LR3', 'Can', 'Du Thổ', 'Thái Uyên (LU9 · Nguyên Phế)'],
    ['Linh Đạo', 'HT4', 'Tâm', 'Kinh Kim', null],
    ['Âm Lăng Tuyền', 'SP9', 'Tỳ', 'Hợp Thuỷ', null],
    ['Khúc Trạch', 'PC3', 'Tâm Bào', 'Hợp Thuỷ (Ký khí)', null]
  ],
  // 8: Nhâm (Bàng Quang)
  [
    ['Chí Âm', 'BL67', 'Bàng Quang', 'Tỉnh Kim', null],
    ['Hiệp Khê', 'GB43', 'Đởm', 'Huỳnh Thuỷ', null],
    ['Hậu Khê', 'SI3', 'Tiểu Trường', 'Du Mộc', 'Kinh Cốt (BL64 · Nguyên Bàng Quang)'],
    ['Giải Khê', 'ST41', 'Vị', 'Kinh Hoả', null],
    ['Khúc Trì', 'LI11', 'Đại Trường', 'Hợp Thổ', null],
    ['Quan Xung', 'TE1', 'Tam Tiêu', 'Tỉnh Kim (Ký khí)', null]
  ],
  // 9: Quý (Thận)
  [
    ['Dũng Tuyền', 'KI1', 'Thận', 'Tỉnh Mộc', null],
    ['Hành Gian', 'LR2', 'Can', 'Huỳnh Hoả', null],
    ['Thần Môn', 'HT7', 'Tâm', 'Du Thổ', 'Thái Khê (KI3 · Nguyên Thận)'],
    ['Thương Khâu', 'SP5', 'Tỳ', 'Kinh Kim', null],
    ['Xích Trạch', 'LU5', 'Phế', 'Hợp Thuỷ', null],
    ['Trung Xung', 'PC9', 'Tâm Bào', 'Tỉnh Mộc (Ký khí)', null]
  ]
];

// Dựng bảng tra duy nhất 60 giờ mở theo khoá `${dayCan}-${hourChi}` (0 xung đột)
const NAP_GIAP_MAP = new Map();
for (let d = 0; d < 10; d++) {
  let absChi = NAP_GIAP_GIO_BAT_DAU[d];
  NAP_GIAP_CHUOI[d].forEach(([huyet, ma, kinh, nguDu, nguyen], k) => {
    const dayOffset = Math.floor(absChi / 12);
    const dayCan = (d + dayOffset) % 10;
    const hourChi = absChi % 12;
    NAP_GIAP_MAP.set(`${dayCan}-${hourChi}`, {
      mo: true,
      huyet,
      ma,
      kinh,
      nguDu,
      nguyen,
      gocNgay: NAP_GIAP_GOC_NGAY[d],
      tuHomTruoc: dayOffset > 0,
      buoc: k + 1
    });
    absChi += 2;
  });
}

export function getNapGiap(dayCan, hourChi) {
  return (
    NAP_GIAP_MAP.get(`${dayCan}-${hourChi}`) ?? {
      mo: false,
      huyet: null,
      ma: null,
      kinh: null,
      nguDu: null,
      nguyen: null,
      gocNgay: NAP_GIAP_GOC_NGAY[dayCan],
      tuHomTruoc: false,
      buoc: 0
    }
  );
}

// ---------------------------------------------------------------------------
// QUẢN CHÍNH TRAI (管正齋《五環子午流注環周圖》) — BỔ SUNG 60 HUYỆT KHAI
// 60 giờ chính khai (Nạp Giáp) + 36 giờ Phu Thê hỗ dụng (hợp nhật)
// + 24 giờ Mẫu Tử điền sung (Nạp Tý: Hư bổ Mẫu, Thực tả Tử) = 120/120 giờ mở.
// ---------------------------------------------------------------------------
const HOP_NHAT_TEN = [
  'Giáp – Kỷ (Thổ)',
  'Ất – Canh (Kim)',
  'Bính – Tân (Thuỷ)',
  'Đinh – Nhâm (Mộc)',
  'Mậu – Quý (Hoả)',
  'Kỷ – Giáp (Thổ)',
  'Canh – Ất (Kim)',
  'Tân – Bính (Thuỷ)',
  'Nhâm – Đinh (Mộc)',
  'Quý – Mậu (Hoả)'
];

// Huyệt Mẫu (hư bổ) & Huyệt Tử (thực tả) của 12 đường kinh theo thứ tự Chi giờ Tý..Hợi
export const MAU_TU_KINH = [
  { mau: 'Hiệp Khê', mauMa: 'GB43', mauHanh: 'Thuỷ', tu: 'Dương Phụ', tuMa: 'GB38', tuHanh: 'Hoả' }, // Tý: Đởm (Mộc)
  { mau: 'Khúc Tuyền', mauMa: 'LR8', mauHanh: 'Thuỷ', tu: 'Hành Gian', tuMa: 'LR2', tuHanh: 'Hoả' }, // Sửu: Can (Mộc)
  { mau: 'Thái Uyên', mauMa: 'LU9', mauHanh: 'Thổ', tu: 'Xích Trạch', tuMa: 'LU5', tuHanh: 'Thuỷ' }, // Dần: Phế (Kim)
  { mau: 'Khúc Trì', mauMa: 'LI11', mauHanh: 'Thổ', tu: 'Nhị Gian', tuMa: 'LI2', tuHanh: 'Thuỷ' }, // Mão: Đại Trường (Kim)
  { mau: 'Giải Khê', mauMa: 'ST41', mauHanh: 'Hoả', tu: 'Lệ Đoài', tuMa: 'ST45', tuHanh: 'Kim' }, // Thìn: Vị (Thổ)
  { mau: 'Đại Đô', mauMa: 'SP2', mauHanh: 'Hoả', tu: 'Thương Khâu', tuMa: 'SP5', tuHanh: 'Kim' }, // Tỵ: Tỳ (Thổ)
  { mau: 'Thiếu Xung', mauMa: 'HT9', mauHanh: 'Mộc', tu: 'Thần Môn', tuMa: 'HT7', tuHanh: 'Thổ' }, // Ngọ: Tâm (Hoả)
  { mau: 'Hậu Khê', mauMa: 'SI3', mauHanh: 'Mộc', tu: 'Tiểu Hải', tuMa: 'SI8', tuHanh: 'Thổ' }, // Mùi: Tiểu Trường (Hoả)
  { mau: 'Chí Âm', mauMa: 'BL67', mauHanh: 'Kim', tu: 'Thúc Cốt', tuMa: 'BL65', tuHanh: 'Mộc' }, // Thân: Bàng Quang (Thuỷ)
  { mau: 'Phục Lưu', mauMa: 'KI7', mauHanh: 'Kim', tu: 'Dũng Tuyền', tuMa: 'KI1', tuHanh: 'Mộc' }, // Dậu: Thận (Thuỷ)
  { mau: 'Trung Xung', mauMa: 'PC9', mauHanh: 'Mộc', tu: 'Đại Lăng', tuMa: 'PC7', tuHanh: 'Thổ' }, // Tuất: Tâm Bào (Hoả)
  { mau: 'Trung Chử', mauMa: 'TE3', mauHanh: 'Mộc', tu: 'Thiên Tỉnh', tuMa: 'TE10', tuHanh: 'Thổ' } // Hợi: Tam Tiêu (Hoả)
];

export function getQuanChinhTrai(dayCan, hourChi) {
  const direct = NAP_GIAP_MAP.get(`${dayCan}-${hourChi}`);
  if (direct) {
    return {
      loai: 'chinh-khai',
      nhan: 'Chính khai (Nạp Giáp)',
      ...direct
    };
  }

  // Bước 2: Phu Thê hợp nhật hỗ dụng (36 giờ)
  const partnerCan = (dayCan + 5) % 10;
  const partner = NAP_GIAP_MAP.get(`${partnerCan}-${hourChi}`);
  if (partner) {
    return {
      loai: 'phu-the',
      nhan: 'Phu Thê hỗ dụng',
      hopCap: HOP_NHAT_TEN[dayCan],
      muonNgay: THIEN_CAN[partnerCan],
      ...partner
    };
  }

  // Bước 3: Mẫu Tử điền sung (24 giờ còn lại — bổ Mẫu, tả Tử bản kinh)
  const mt = MAU_TU_KINH[hourChi];
  const nt = NAP_TY_KINH[hourChi];
  return {
    loai: 'mau-tu',
    nhan: 'Mẫu Tử điền sung',
    mo: true,
    huyet: `${mt.mau} / ${mt.tu}`,
    ma: `${mt.mauMa}/${mt.tuMa}`,
    kinh: nt.tang,
    nguDu: `Bổ Mẫu (${mt.mauHanh}) · Tả Tử (${mt.tuHanh})`,
    mauTu: mt,
    nguyen: null,
    gocNgay: `Kinh ${nt.tang} (${nt.nhom})`,
    tuHomTruoc: false,
    buoc: 0
  };
}

// Ánh xạ số dư Cửu Cung → Huyệt Bát Mạch Giao Hội
// (Số 5 Trung cung ký ở Khôn → Chiếu Hải, theo quy ước thông dụng)
export const HUYET_LINH_QUY = {
  1: {
    so: 1,
    que: 'Khảm',
    huyet: 'Thân Mạch',
    ma: 'BL62',
    mach: 'Dương Kiểu mạch',
    phoi: 'Hậu Khê (SI3 · Đốc mạch)',
    vung: 'Gáy, vai, lưng, khoé mắt trong',
    kiengThai: false
  },
  2: {
    so: 2,
    que: 'Khôn',
    huyet: 'Chiếu Hải',
    ma: 'KI6',
    mach: 'Âm Kiểu mạch',
    phoi: 'Liệt Khuyết (LU7 · Nhâm mạch)',
    vung: 'Họng, ngực, cơ hoành, tiểu tiện',
    kiengThai: false
  },
  3: {
    so: 3,
    que: 'Chấn',
    huyet: 'Ngoại Quan',
    ma: 'TE5',
    mach: 'Dương Duy mạch',
    phoi: 'Túc Lâm Khấp (GB41 · Đới mạch)',
    vung: 'Mạng sườn, tai, đầu mặt ngoài, biểu chứng',
    kiengThai: false
  },
  4: {
    so: 4,
    que: 'Tốn',
    huyet: 'Túc Lâm Khấp',
    ma: 'GB41',
    mach: 'Đới mạch',
    phoi: 'Ngoại Quan (TE5 · Dương Duy mạch)',
    vung: 'Khoé mắt ngoài, tai, cổ gáy, sườn hông',
    kiengThai: true
  },
  6: {
    so: 6,
    que: 'Càn',
    huyet: 'Công Tôn',
    ma: 'SP4',
    mach: 'Xung mạch',
    phoi: 'Nội Quan (PC6 · Âm Duy mạch)',
    vung: 'Vùng tâm vị, ngực, tiêu hoá',
    kiengThai: true
  },
  7: {
    so: 7,
    que: 'Đoài',
    huyet: 'Hậu Khê',
    ma: 'SI3',
    mach: 'Đốc mạch',
    phoi: 'Thân Mạch (BL62 · Dương Kiểu mạch)',
    vung: 'Gáy, cột sống, lưng, khoé mắt trong',
    kiengThai: false
  },
  8: {
    so: 8,
    que: 'Cấn',
    huyet: 'Nội Quan',
    ma: 'PC6',
    mach: 'Âm Duy mạch',
    phoi: 'Công Tôn (SP4 · Xung mạch)',
    vung: 'Ngực, tâm thần, thượng vị, buồn nôn',
    kiengThai: false
  },
  9: {
    so: 9,
    que: 'Ly',
    huyet: 'Liệt Khuyết',
    ma: 'LU7',
    mach: 'Nhâm mạch',
    phoi: 'Chiếu Hải (KI6 · Âm Kiểu mạch)',
    vung: 'Phế, họng, ngực, đầu cổ gáy',
    kiengThai: false
  }
};

// Julian Day Number (dương lịch Gregorian) → Can Chi ngày chính xác
// Kiểm chứng mốc: 2000-01-01 → JDN = 2451545 → (2451545+9)%10=4 (Mậu), (2451545+1)%12=6 (Ngọ)
export function getJdn(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

export function getDayCanChi(dateObj) {
  const jdn = getJdn(dateObj.getFullYear(), dateObj.getMonth() + 1, dateObj.getDate());
  const can = ((jdn + 9) % 10 + 10) % 10;
  const chi = ((jdn + 1) % 12 + 12) % 12;
  return {
    can,
    chi,
    ten: `${THIEN_CAN[can]} ${DIA_CHI[chi]}`,
    laDuong: can % 2 === 0
  };
}

// Tính Can của giờ theo Ngũ Thử Độn từ Can ngày
export function getHourCanChi(dayCan, hourChi) {
  const can = ((dayCan % 5) * 2 + hourChi) % 10;
  return {
    can,
    chi: hourChi,
    ten: `${THIEN_CAN[can]} ${DIA_CHI[hourChi]}`
  };
}

// Quy đổi giờ dương lịch (0..23) sang chỉ số Chi giờ (0..11)
export function hourToChi(hour) {
  return Math.floor(((hour + 1) % 24) / 2);
}

// Tính đầy đủ Tý Ngọ + Linh Quy cho một ngày và một canh giờ
export function calcTyNgoLinhQuy(dateObj, hourChi) {
  const ngay = getDayCanChi(dateObj);
  const gio = getHourCanChi(ngay.can, hourChi);

  const soCanNgay = SO_CAN_NGAY[ngay.can];
  const soChiNgay = SO_CHI_NGAY[ngay.chi];
  const soCanGio = SO_CAN_GIO[gio.can];
  const soChiGio = SO_CHI_GIO[gio.chi];

  const tong = soCanNgay + soChiNgay + soCanGio + soChiGio;
  const soChia = ngay.laDuong ? 9 : 6;
  let du = tong % soChia;
  if (du === 0) du = soChia;

  // Trung cung (5) ký vào Khôn (2)
  const maTra = du === 5 ? 2 : du;
  const linhQuy = HUYET_LINH_QUY[maTra];

  return {
    ngay,
    gio,
    khungGio: KHUNG_GIO[hourChi],
    napGiap: getNapGiap(ngay.can, hourChi),
    quanChinhTrai: getQuanChinhTrai(ngay.can, hourChi),
    napTy: NAP_TY_KINH[hourChi],
    tinhToan: {
      soCanNgay,
      soChiNgay,
      soCanGio,
      soChiGio,
      tong,
      soChia,
      du,
      kyKhon: du === 5
    },
    linhQuy
  };
}
