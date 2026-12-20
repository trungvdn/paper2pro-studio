# Seri 1 Tập 6 Cổ phiếu, bản V3.1 (17/12/2026: `MXH-S1Tap6V31`)

8 cảnh, 79,2 giây, giọng nữ `vi-vn-tutor-8`. Cảnh 1, 2, 6 thu lại; cảnh 3, 4, 5, 7, 8 dùng nguyên giọng V3. V1, V2, V3 không sửa.

## Lời đọc

| Cảnh | Bắt đầu | Lời đọc |
|---|---|---|
| 1 Hook (mới) | 0,0 | 100 triệu còn 60 triệu. Trong khi thị trường chỉ giảm 7 phần trăm. Minh đã sai ở đâu? |
| 2 Rổ và một mã (bỏ "Vì") | 5,0 | VN-Index là cả một rổ cổ phiếu. Còn Minh dồn hết tiền vào đúng một mã. Nhưng mất 40 phần trăm chưa phải con số đau nhất. |
| 3 FOMO | 11,7 | Như V3 |
| 4 Cao trào | 21,3 | Như V3 |
| 5 Hòa vốn | 31,1 | Như V3 |
| 6 Tỷ trọng (sửa một câu) | 44,4 | Vậy sao VN-Index chỉ giảm 7 phần trăm? Công ty càng lớn, càng nặng trong rổ. Năm nay, 4 mã nhóm Vingroup tăng gần 29 phần trăm, kéo chỉ số lên. Bỏ 4 mã này ra, chỉ số giảm hơn 13 phần trăm. Chỉ số không phải tài khoản của bạn. |
| 7 Thẻ lưu | 58,8 | Như V3 |
| 8 Kết | 71,8 | Như V3 |

## Nguồn đã xác minh (tra 17/12/2026)

| Số trong video | Loại | Nguồn, kỳ dữ liệu |
|---|---|---|
| VN-Index −7% | Dữ liệu thật | 1.784,5 điểm (cuối 2025) → 1.660,1 điểm (cuối tuần trước 15/12/2026), tính lại −6,97%. Báo cáo chiến lược tuần 14–18/12/2026 của MBS, dẫn bởi [Thời báo Ngân hàng 15/12/2026](https://thoibaonganhang.vn/vn-index-chi-giam-7-vi-sao-nhieu-nha-dau-tu-van-thua-lo-nang-192161.html); [CafeF](https://cafef.vn/vn-index-chi-giam-7-vi-sao-nhieu-nha-dau-tu-van-thua-lo-nang-188261215142609891.chn) đăng lại |
| Bỏ VIC, VHM, VRE, VPL: −13,4% | Phép tính giả định của MBS | Cùng bài: còn 1.545,7 điểm, cùng mốc đầu kỳ 1.784,5, tính lại −13,38% |
| Cả nhóm +28,8% (đọc "gần 29") | Dữ liệu thật | Cùng bài. Nguồn chỉ nêu mức của cả nhóm, không nêu từng mã |
| Thu nhập 9,2 triệu/tháng | Dữ liệu thật | Bình quân người lao động quý III/2026, Cục Thống kê, dẫn bởi [VietnamPlus 03/10/2026](https://www.vietnamplus.vn/thu-nhap-nguoi-lao-dong-tang-99-thi-truong-viec-lam-9-thang-tiep-tuc-phuc-hoi-post1139842.vnp). Riêng lao động làm công hưởng lương là 10,1 triệu |
| Công ty lớn nặng hơn trong chỉ số | Cơ chế | Chỉ số tính theo vốn hóa: [MoMo](https://www.momo.vn/blog/tim-hieu-ve-chi-so-vnindex-c116dt1823), dẫn bộ quy tắc HOSE-Index 3.0 |
| 4,3 tháng; 84 triệu; 67% | Phép tính | 40 ÷ 9,2 = 4,35; 60 × 1,4 = 84; 40 ÷ 60 = 66,7% |
| Giá 10 → 20 → 16 → 12, 100 → 60 triệu | Minh họa | Nến mô phỏng của V3; 5.000 cổ phiếu × giá đang vẽ |

Chưa mở được: báo cáo MBS gốc và thông cáo gốc của Cục Thống kê (link PDF báo 404). Hai số này lấy qua báo dẫn lại.
[Dragon Capital](https://cafef.vn/dragon-capital-chi-ra-mot-su-that-bat-ngo-phia-sau-dien-bien-vn-index-188261016142500515.chn) có con số
−9,4% nhưng bỏ 5 mã khác và ở thời điểm tháng 10, nên không so với −13,4%.

**Hạn dùng:** VN-Index đóng cửa 17/12/2026 ở 1.648,63 điểm, −7,6% từ đầu năm. Câu "Năm nay" không dùng được sang 2027.

## Làm lại

`loi.py` → `tts_cam_xuc.py --one-call` (scene1 scene2 scene6) → chép thành `_ca-bai-1-2-6.wav` → `giong.py` → `nhac_nen.py` →
render `MXH-S1Tap6V31` → `am_thanh_cuoi.py <render> <bản cuối>` (−14 LUFS). Ảnh bìa: `MXH-S1Tap6V31-Bia`.
