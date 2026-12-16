# Kịch bản: Giải mã Wyckoff, tập 01 "Có 10.000 tỷ vẫn khó mua cổ phiếu?" (Composite Man)

Composition `MXH-GiaiMaWyckoff01` (xem từng trang: `MXH-GiaiMaWyckoff01-Mau`), file `src/compositions/mxh/GiaiMaWyckoff01.tsx`,
1080x1920, 30 fps, 60,7 giây. Render: `out/giai-ma-wyckoff-01/giai-ma-wyckoff-01-so-tay.mp4`.

Phong cách: Sổ tay giấy theo skill `/video-so-tay` và khuôn TikTok an toàn của Seri 1 (`s1kit.tsx`, mẫu `S1Tap4.tsx`):
nhãn "Giải mã Wyckoff · Tập 1" và logo nằm dưới vùng thanh trạng thái, hàng "Following | For You" (top 214, nội dung dời
190px). Khung 0 là ảnh bìa: số dư 10.000 tỷ, tiền đã xếp, dải xanh ngọc `TitleBand` ở nửa dưới. Phụ đề `SafeCaption`, nguồn
`SafeSource`, nội dung trong x 100..900. Chuyển trang bằng lật giấy. Nhạc nền `nhac_nen.py --length 63`, volume 0,6.
Không `tich.wav`; cột, biểu đồ, bảng giá chạy thì không có tiếng.
Hook đổi ngày 16/12/2026 (bản cũ "Tôi cho bạn 10.000 tỷ đồng…" lưu ở `public/mxh/giai-ma-wyckoff-01/hook-cu/`); giọng cảnh 1 tạo lại cùng cảnh 2, mẫu giọng ghép từ cảnh 2 và 3, `--candidates 4`.
Bản V4 trước đó (đã thay) không có dải xanh tiêu đề và bị giao diện TikTok che phía trên.

Giọng: `tts_series.py` (Gemini Aoede, `--reference public/mxh/wyckoff-chuong-1-v4/scene1.wav --candidates 3 --speed 1.1`),
rồi `rut_khoang_lang.py` rút khoảng lặng giữa câu (68,6 → 58,1 giây; bản gốc `sceneN.orig.*`). Dữ liệu biểu đồ: `ohlcv.py`.

Biểu đồ cảnh 7, 8 (16/12/2026): dữ liệu dựng lại theo mục "Biểu đồ nến mô phỏng" của skill (`ohlcv.py` tự kiểm tra, thử hạt giống): nhịp hồi trong đợt giảm, khối lượng theo diễn biến, một phiên trần tô tím, nến hình thành 3–4 khung mỗi phiên, nhãn "Dữ liệu mô phỏng".

| Cảnh | Lời đọc | Hình |
|---|---|---|
| 1 Hook | Có một vấn đề mà người có 10 triệu không gặp, nhưng người có 10.000 tỷ lại rất đau đầu. | Khung 0: hai thẻ "10 triệu" vs "10.000 tỷ", dải xanh tiêu đề. Lệnh 10 triệu "Khớp ngay" 100%, "không gặp ✓"; lệnh 10.000 tỷ "Chờ khớp… 0%", mộc "ĐAU ĐẦU" |
| 2 Nhập vai | Giờ bạn là nhà quản lý quỹ. Nhiệm vụ: mua 80 triệu cổ phiếu. | Thẻ đeo rơi xuống đung đưa, note, tờ nhiệm vụ số chạy tới 80.000.000 |
| 3 Thanh khoản | …khoảng 2 triệu cổ phiếu. Kể cả mua trọn… vẫn cần 40 phiên. Gần hai tháng. | 40 cột khối lượng, đường 2 triệu, tô xanh từng phiên, cột về bằng nhau lúc "giữ nguyên", 80 ÷ 2 = 40, mộc "≈ 2 THÁNG" |
| 4 Nghịch lý | Lệnh lớn quét qua bảng giá… Giá vốn bị chính bạn đẩy lên. | Dư bán 5 mức, lệnh MUA 2 triệu ăn dần từng mức, giá khớp 100,0 → 101,8 (+1,8%), giá vốn bình quân → 100,91 (+0,9%) |
| 5 Vỡ lẽ | Muốn mua 80 triệu… phải có người chịu bán 80 triệu… | Bóng đèn, "Mua 80 tr = Bán 80 tr", người bán đưa CP, quỹ trả tiền, hai note |
| 6 Composite Man | Wyckoff gộp những tay chơi lớn ấy… | Sáu thẻ tổ chức gộp thành nhân vật áo ghép màu, mộc "COMPOSITE MAN", gạch "kẻ thao túng", bong bóng câu hỏi |
| 7 Bài học | Hãy nhìn bằng chứng: giá, khối lượng, và kết quả… | Gạch suy đoán, ba thẻ GIÁ/KHỐI LƯỢNG/KẾT QUẢ, biểu đồ phát lại, khoanh phiên KL ≈ 3× MA20 giá đứng yên, mộc "BẰNG CHỨNG > SUY ĐOÁN" |
| 8 Câu hỏi | Còn biểu đồ này thì sao? A, đang gom. B, đang xả. C, chưa đủ dữ liệu. | Biểu đồ đi ngang, phiên xuyên đáy biên rồi quay lại (khoanh "?"), ba lựa chọn, "Bình luận A, B hay C", miễn trừ |

## Nguồn và độ chính xác

| Ý | Nguồn / cách tính |
|---|---|
| 80 triệu cp, 2 triệu cp/phiên, mua nhanh thì giá tăng, giá vốn tăng | `docs/wyckoff/chapter-02-composite-man.md` 2.7 |
| 40 phiên | 80 ÷ 2, giả định mua 100% khối lượng mỗi phiên và khối lượng không đổi (ghi trên hình); 40 phiên ≈ 8 tuần ≈ gần 2 tháng |
| Bảng giá | Minh họa: bước giá 0,1 nghìn (HOSE, giá ≥ 50 nghìn), lô 100; giá vốn bình quân = Σ giá×KL / 2.000.000 = 100,9125 |
| Composite Man là tổng hợp tổ chức lớn, nhân vật tưởng tượng, không phải kẻ thao túng, là mô hình tư duy | 2.1, 2.2, 2.3 |
| Đừng đoán, nhìn Evidence; "Volume lớn nhưng Result nhỏ" là manh mối để xem lại giả thuyết | 2.21, Author's Reflection Part V |
| Câu hỏi cuối | Biểu đồ cố ý chưa xác nhận (`ohlcv.py` kiểm tra), nên C là câu trả lời có cơ sở; không công bố đáp án |

Không dùng dữ liệu thị trường thật, không mã cổ phiếu, không khuyến nghị.
