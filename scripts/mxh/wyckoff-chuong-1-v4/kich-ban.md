# Kịch bản: Wyckoff Chương 1, V4 (bản TikTok 55–70 giây)

Bản rút gọn của V3 (`scripts/mxh/wyckoff-chuong-1/`, video `out/app-remotion/wyckoff-chuong-1/wyckoff-chuong-1-v3.mp4`,
4 phút 14, giữ nguyên). Mục tiêu: giữ chân người xem, câu hỏi mở cho bình luận. Composition `MXH-WyckoffChuong1V4`
(`src/compositions/mxh/WyckoffChuong1V4.tsx`), giọng `public/mxh/wyckoff-chuong-1-v4/`.

Lời đọc đầy đủ ở `sceneN.txt`. Giọng Gemini Aoede như V3, chọn bản gần giọng mẫu V3 nhất (`--reference
public/mxh/wyckoff-chuong-1/scene1.wav --candidates 3 --speed 1.1`). Câu ngắn, câu hỏi tu từ, "Quen không?" để nhịp
kể nhanh và có cảm xúc hơn (Gemini đọc lẫn câu chỉ dẫn phong cách vào audio nên không dùng chỉ dẫn).

| Đoạn | Thời gian | Lời đọc (rút gọn) | Hình | Âm thanh |
|---|---|---|---|---|
| 1 Hook | 0–10,6 s | "Vừa mua xong thì cổ phiếu sập. Quen không?" … "Mua đúng mô hình, sao vẫn thua?" | Khung đầu đã có biểu đồ hai đáy và chấm MUA xanh, thẻ "Lệnh MUA đã khớp"; giá lao xuyên đáy (zoom, rung), mộc "SAI Ở ĐÂU?" lúc 2 s; tua lại, nhãn đáy 1/2, zoom vào điểm mua, thủng đáy lần hai | khớp lệnh, sập, mộc, tua, dạ quang, ting |
| 2 Đoán | 10,6–22 s | "Hai cây nến đỏ giống hệt nhau. Cùng giảm mạnh. Cùng khối lượng lớn." … "A hay B? Chọn trước, rồi xem tiếp." | Zoom vào cây nến sập rồi chuyển sang hai cây nến A, B cận cảnh, dấu "=", nhãn ✓, mộc "?", nhãn A/B nhấp nháy | vụt giấy, lật thẻ, bút, bước, hỏi |
| 3 Hé lộ | 22–43 s | "Nhìn riêng một cây nến, không ai biết được. Lùi ra xa…" A cuối đợt giảm dài, B đỉnh đợt tăng dài, "cây B đáng để cảnh giác hơn" | Hai khung lùi máy quay từ cận cảnh ra toàn cảnh (đoạn 01:45 của V3), lia sang A rồi B, giấy note "có thể…", viền đỏ B, mộc "BỐI CẢNH" | hé lộ, bút, lật thẻ, khoanh, mộc |
| 4 Quay lại | 43–56 s | "Giờ quay lại lệnh mua lúc nãy…" hai câu hỏi về lực bán ở đáy 2 và khối lượng lúc bật lên; "Mô hình chỉ là giả thuyết, chưa phải kết luận" | Tua lại về biểu đồ hook, tô hình mô hình, hiện cột khối lượng (nhân chứng còn thiếu), khoanh đáy 2, vạch nhịp bật lên, mộc "GIẢ THUYẾT" | tua, dạ quang, khoanh, mộc |
| 5 Kết | 56–69 s | "Điều gì xảy ra thì chứng minh mình sai? Ví dụ, giá thủng đáy mà không có lực cầu đỡ." "Còn bạn, từng mắc bẫy mô hình nào?" | Giấy note lớn câu hỏi, biểu đồ thu nhỏ có vạch "sai nếu thủng đây", giá thủng lại; thẻ chọn A/B/C/D, bong bóng bình luận, "Tập sau: ba nhân chứng" | lật thẻ, sập nhẹ, gạch, ting |

## Nguồn từng ý

Nguồn duy nhất: `docs/wyckoff/chapter-01-introduction.md` của app (chỉ đọc). Không có số liệu thị trường thật, không
mã cổ phiếu, không xác suất.

| Ý | Mục |
|---|---|
| Hai đáy có thể thất bại; mô hình là giả thuyết, không phải kết luận | 2.2 |
| Cùng một phiên giảm mạnh khối lượng lớn, nghĩa khác nhau tùy vị trí và bối cảnh | 3.4 (hai bối cảnh là diễn giải minh họa, nói "có thể") |
| Kiểm tra hỗ trợ: lực bán yếu đi cho thấy cung suy yếu; khối lượng phải đặt cạnh biến động giá | 3.2, 3.3 |
| "Điều gì chứng minh mình sai?", giá thủng đáy không có lực cầu đỡ | 2.3 (điều kiện vô hiệu), 5.3 |
| Bốn lựa chọn A/B/C/D trong câu hỏi bình luận | 2.2 (bốn cách mô hình thất bại) |

Phần thêm của kịch bản (không có trong bài, chỉ là cách kể): tình huống mua theo hai đáy rồi thủng đáy, khối lượng minh
họa của tình huống đó (đáy 2 bán mạnh hơn đáy 1, nhịp bật lên khối lượng thấp dần), câu "cây B đáng để cảnh giác hơn
nếu đang cầm cổ phiếu" (so sánh tương đối, không phải tín hiệu bán).

## Phần kiến thức còn lại

Tách thành các tập sau: `tap-tiep-theo.md`.
