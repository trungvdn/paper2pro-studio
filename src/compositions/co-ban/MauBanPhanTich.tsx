import { bpLesson } from "../../components/ban-phan-tich/BanPhanTich";
import { KhaiNiemDoanhThuThuan, LamMauDapAn, LamMauDeBai } from "./Chuong2";

/**
 * Video mẫu phong cách "Bàn phân tích" (docs/khoa-co-ban.md), duyệt 18/12/2026: ba cảnh của bài 2.1 (cảnh 4, 8, 9 của
 * `CoBan-2-1`). Lời đọc `scripts/co-ban/mau-2-1/`, giọng `public/co-ban/mau-2-1/`. Composition `CoBan-Mau-2-1`.
 */
export const MauBanPhanTich = bpLesson({
  badge: "Phân tích cơ bản · Bài 2.1",
  parts: { scene1: 1, scene2: 2, scene3: 2 },
  host: {
    scene1: [["Mở", "than_thien"], ["Nhưng đây chưa phải", "hoai_nghi"], ["Ngay bên dưới", "than_thien"], ["Bạn hãy nhớ", "nghiem_tuc"]],
    scene2: [["Giờ", "vui"], ["Trước khi xem", "than_thien"]],
    scene3: [["Đáp", "vui"], ["Đây là chỗ", "lo_lang"], ["Lãi tiền gửi là", "nghiem_tuc"], ["Nếu cộng vào", "hoai_nghi"]],
  },
  renderers: { scene1: KhaiNiemDoanhThuThuan, scene2: LamMauDeBai, scene3: LamMauDapAn },
});
