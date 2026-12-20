/**
 * Nhân vật thương hiệu Minh (bảng thiết kế ngày 15/12/2026).
 *
 * Ảnh nhân vật là file PNG nền trong suốt ở `public/characters/minh/`, mỗi biểu cảm, hoạt cảnh một file
 * (tên file khớp khóa bên dưới). Ảnh nặng hơn 1 MB đưa lên R2 và ghi vào `assets/manifest.json`, không commit.
 */
export const MINH = {
  name: "Minh",
  age: "20–25",
  audience: "Sinh viên / người mới đi làm",
  role: "Người bạn đồng hành giúp giải thích tài chính đơn giản, thực tế, dễ áp dụng.",
  tagline: "Nhà đầu tư trẻ cùng bạn xây tài sản",
  outfit: { hoodie: "#141B2D", pants: "#3A3A40", shoes: "#F5F5F5" },  // logo trên áo: dùng logo ngôi sao chính thức
} as const;

/** Góc nhìn trong bảng thiết kế (dựng hình, kiểm tra tỷ lệ). */
export const MINH_VIEWS = ["front", "side", "back"] as const;

/** Biểu cảm thường dùng, theo thứ tự trong bảng thiết kế. */
export const MINH_EXPRESSIONS = {
  thac_mac: "Thắc mắc (tay chống cằm, dấu hỏi)",
  vui: "Vui, cười tươi",
  ngac_nhien: "Ngạc nhiên (dấu chấm than)",
  lo_lang: "Lo lắng, bối rối",
  quyet_tam: "Quyết tâm (nắm tay)",
  dong_y: "Đồng ý, khen (giơ ngón cái)",
  // Bảng thêm 17/12/2026 (scripts/characters/cut_minh_bieu_cam.py)
  nghi_ngo: "Nghi ngờ, skeptical (khoanh tay, liếc mắt)",
  hao_hung: "Háo hức, bị cám dỗ, tempted (chắp tay, lấp lánh)",
  hoi_tiec: "Hối tiếc, regret (ôm trán thở dài): mua đu đỉnh, quyết định sai",
  cang_thang: "Căng thẳng cực độ, overwhelmed (ôm đầu hét)",
  nguong_ngung: "Ngượng ngùng, embarrassed (gãi gáy cười)",
  buc_xuc: "Bức xúc, frustrated (cau mày, xòe tay)",
  kiet_suc: "Kiệt sức, chán nản, exhausted (chống má, mắt lờ đờ)",
  nhe_nhom: "Nhẹ nhõm, relieved (đặt tay lên ngực)",
  // Bảng thứ ba 17/12/2026 (scripts/characters/cut_minh_bieu_cam_3.py)
  dien_thoai_tang: "Hào hứng nhìn điện thoại, giá tăng",
  dat_mua: "Lo lắng, FOMO, ngón tay sắp bấm mua trên điện thoại",
  tai_khoan_giam: "Hoảng loạn nhìn điện thoại, tài khoản tụt",
  mat_ngu: "Mất ngủ vì thua lỗ (ôm gối, quầng mắt)",
  tinh_lo: "Tập trung tính khoản lỗ (sổ, máy tính)",
  sung_so: "Sững sờ, che miệng nhìn máy tính",
} as const;

/** Hoạt cảnh tiêu biểu trong series. */
export const MINH_POSES = {
  hero: "Ôm laptop, giơ nắm tay, biểu đồ tăng phía sau",
  doc_sach: "Đọc sách Tài chính cá nhân",
  laptop: "Ngồi xem laptop",
  phan_tich: "Cầm kính lúp soi biểu đồ",
  y_tuong: "Bóng đèn ý tưởng",
  vang: "Cầm thỏi vàng",
} as const;

export type MinhExpression = keyof typeof MINH_EXPRESSIONS;
export type MinhPose = keyof typeof MINH_POSES;
export type MinhAsset = MinhExpression | MinhPose | `view_${(typeof MINH_VIEWS)[number]}`;

/** Đường dẫn ảnh trong `public/` cho `staticFile`. */
export const minhAssetPath = (asset: MinhAsset) => `characters/minh/${asset}.png`;
