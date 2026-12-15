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
