# Seri 1 Tập 6 Cổ phiếu, bản V3 (17/12/2026: `MXH-S1Tap6V3`)

8 cảnh, 79 giây, giọng nữ `vi-vn-tutor-8`, không tăng tốc độ đọc. V1, V2 giữ nguyên.

## Lời đọc

| Cảnh | Bắt đầu | Lời đọc |
|---|---|---|
| 1 Hook | 0,0 | VN-Index chỉ giảm 7 phần trăm, tại sao 100 triệu của Minh lại chỉ còn 60 triệu? |
| 2 Rổ và một mã | 4,8 | Vì VN-Index là cả một rổ cổ phiếu. Còn Minh dồn hết tiền vào đúng một mã. Nhưng mất 40 phần trăm chưa phải con số đau nhất. |
| 3 FOMO | 13,1 | Đầu năm, mã ấy tăng từ 10 lên 20 nghìn. Bạn bè khoe lãi, hội nhóm hô còn lên nữa. Sợ lỡ chuyến tàu, Minh mua hết 100 triệu, ngay giá 20 nghìn. |
| 4 Cao trào | 22,7 | Mua xong, giá quay đầu. 20 nghìn, 16, rồi 12 nghìn. Tài khoản của Minh mất (lặng) 40 triệu. Bằng hơn 4 tháng thu nhập bình quân của người đi làm. |
| 5 Hòa vốn | 32,5 | Minh tự nhủ: giảm 40 phần trăm, tăng lại 40 phần trăm là hòa. Sai rồi. 60 triệu tăng 40 phần trăm mới được 84 triệu. Muốn về lại 100 triệu, phải tăng gần (lặng) 67 phần trăm. |
| 6 Tỷ trọng | 45,7 | Vậy sao VN-Index chỉ giảm 7 phần trăm? Công ty càng lớn, càng nặng trong rổ. Năm nay, 4 mã rất lớn tăng mạnh, kéo chỉ số lên. Bỏ 4 mã này ra, chỉ số giảm hơn 13 phần trăm. Chỉ số không phải tài khoản của bạn. |
| 7 Thẻ lưu | 60,2 | Trước khi mua, lưu lại ba câu này. Một, giá đang đắt hay rẻ so với lợi nhuận? Hai, tiền này bao giờ cần dùng? Ba, nếu giảm 40 phần trăm, mình mất bao nhiêu? |
| 8 Kết | 71,6 | Tài khoản của bạn từng giảm mạnh hơn VN-Index chưa? Kể Minh nghe nhé. Seri 2, Minh học cách chọn một doanh nghiệp. |

## Số liệu

| Số | Loại | Nguồn hoặc cách tính |
|---|---|---|
| VN-Index −7% | Thật | 1.784,5 → 1.660,1 điểm (−6,97%), MBS qua CafeF 15/12/2026 |
| Bỏ 4 mã: −13,4% | Thật, mức giả định do MBS tính | Cùng bài. Lời đọc "hơn 13" |
| Công ty lớn nặng hơn trong chỉ số | Cơ chế | Chỉ số tính theo vốn hóa ([MoMo](https://www.momo.vn/blog/tim-hieu-ve-chi-so-vnindex-c116dt1823)); chưa đối chiếu bộ quy tắc gốc của HOSE |
| Thu nhập 9,2 triệu/tháng | Thật | Cục Thống kê, quý III/2026. 40 ÷ 9,2 ≈ 4,3 tháng |
| Giá 10 → 20 → 16 → 12 | Mô phỏng | `ohlcv.py`: đúng các mốc, mỗi phiên trong ±7%, đúng bước giá |
| 100 → 60 triệu | Minh họa | 5.000 cổ phiếu × giá đang vẽ trên biểu đồ |
| 84 triệu, 67% | Phép tính | 60 × 1,4 = 84; 40 ÷ 60 ≈ 66,7% |

Bỏ khỏi V3: nhóm công nghệ −42,8%, câu "ai cũng đoán ra là ai".

**Trước khi đăng:** VN-Index đóng cửa 17/12/2026 ở 1.648,63 điểm, −7,6% từ đầu năm. Số −7% đúng theo nguồn 15/12 ghi trên hình. Nếu lệch
thêm thì đọc lại cảnh 1 và 6. Câu "Năm nay" không dùng được sang 2027.

## Đổi so với V2

| Mục | V2 | V3 |
|---|---|---|
| Hook | −16% chạy dần tới −40% | −7%, −40%, 100 triệu có sẵn từ khung 0 |
| Cảnh 2 | "Điểm của cả lớp" | Rổ cổ phiếu cạnh danh mục một mã; cảnh 6 dùng lại rổ này để giải thích tỷ trọng |
| Biểu đồ giá | Đường vẽ tay | Nến, khối lượng mô phỏng, điểm mua và đường giá vốn |
| Số dư của Minh | Đếm riêng, có lúc 73 triệu khi phụ đề ghi 60 | Tính từ giá của nến đang vẽ |
| 40 triệu | Mộc nhỏ cạnh biểu đồ | Lặng 0,6 giây, biểu đồ tắt, mộc lớn |
| 67% | Đếm 56, 60... rồi giữ khoảng 1,3 giây | Hiện thẳng đúng lúc đọc, giữ 2,7 giây |
| 4 mã lớn | 15,6 giây, úp mở, ba cột | 14,1 giây, có cơ chế, hai cột cùng tỷ lệ |
| Ba câu hỏi | Chữ 47 và 38 | Chữ 51 và 46, cuối cảnh cả ba dòng cùng rõ |
| Phụ đề, nguồn | 58, 28 | 64, 34 |
| Chuyển nội dung | Chồng mờ, có lúc đè chữ | Tắt hẳn rồi mới hiện |
| Minh đổi biểu cảm | Hai gương mặt chồng mờ | Cắt thẳng |
| Nút cuối | Tự đổi thành "Đã theo dõi" | "Theo dõi để xem tiếp", đứng yên |
| Mốc phụ đề | Rải đều theo số âm tiết | Căn từng âm tiết theo âm thanh (`giong.py`) |

## Làm lại

`loi.py` (lời) → `tts_cam_xuc.py --one-call` → chép `_ca-bai.wav` → `giong.py` (xem lại `CUTS`, `PIN`) → `ohlcv.py` → `nhac_nen.py` → render.
