# Tập 3 Vàng V4: báo cáo chất lượng

**Ngày:** 15/12/2026
**Composition:** `MXH-S1Tap3V4` (`src/compositions/mxh/S1Tap3V4.tsx`)
**File:** 1080×1920, 30 fps, H.264 + AAC, dài 57,5 giây, nặng 16,9 MB (bản sửa sau review của ChatGPT, 15/12/2026).
**V3:** giữ nguyên (`S1Tap3.tsx`, `scripts/mxh/s1-03-vang/`), không sửa dòng nào.

## Điểm tự chấm: 87/100

Điểm này là đánh giá theo tiêu chí sản xuất. Nó không chứng minh video sẽ viral; chỉ số thật sau khi đăng mới trả lời được.

| Tiêu chí | Điểm | Lý do |
|---|---|---|
| Hook | 18/20 | Hook có nghịch lý ("chưa giảm" mà "đã lỗ") và con số −3.000.000đ hiện ngay từ khung đầu. Câu hỏi được trả lời trong 10 giây. Trừ điểm vì giọng TTS không nhấn cảm xúc được như người thật. |
| Storytelling | 18/20 | Mạch kể: Minh ôm vàng → sốc → hồi tưởng lý do mua → ba bẫy → bài học → câu hỏi gối sang Tập 4. Minh tương tác với đồ vật ở mọi cảnh (thỏi vàng, quầy tiệm, két sắt, sổ kế hoạch). Trừ điểm vì cảnh 4 ("vì sao vàng có giá trị") là cảnh giải thích, ít kịch tính. |
| Visual & Layout | 17/20 | Đạt các yêu cầu: tiêu đề serif, phụ đề sans tối đa 2 dòng, không người que, không ảnh stock, không 3D. Hình chính đổi mỗi 2–4 giây. Sau 3 vòng sửa không còn chữ đè nhau. Trừ điểm vì ba tư thế (mua, kiểm ví, tiết kiệm) được ghép từ ảnh biểu cảm với đạo cụ SVG, chưa phải tranh vẽ riêng. |
| Motion & Audio | 12/15 | Có camera đẩy vào và rung khi lỗ, biểu đồ có camera bám theo, lật trang. Có 6 âm SFX riêng và nhạc nền nằm dưới giọng. Biểu đồ chạy không có âm, đúng quy tắc của kênh. Trừ điểm vì video ngắn hơn yêu cầu (58,5 giây so với 60–65). |
| Brand | 13/15 | Logo chính thức trên mọi trang, nhãn "Vàng · Tập 3/6", bảng màu V4. Outro wordmark khoảng 1 giây. Trừ điểm vì chưa có lời kêu gọi "THEO DÕI PAPER2PRO" bằng chữ. Kênh đang tránh quảng cáo trực tiếp, nên chỉ dùng câu gối tập. |
| Financial Accuracy | 9/10 | Số minh họa có nhãn trên màn hình; số thật có dòng nguồn (xem bảng dưới). Trừ 1 điểm cho câu "Tích góp dài hạn, không vay, không lướt sóng" (xem phần Cờ cần duyệt). |

## Kiểm tra số liệu

| Trên màn hình | Loại | Nguồn hoặc nhãn |
|---|---|---|
| 100.000.000đ → 97.000.000đ, −3.000.000đ | Minh họa | Nhãn "Số liệu minh họa" ở cảnh 1 và 3. Chênh 3% gần với chênh lệch thật của SJC (4 triệu trên 136 triệu, khoảng 2,9%). |
| SJC 14/12/2026: tiệm mua vào 132, bán ra 136 triệu/lượng | Thật | Dòng nguồn cảnh 3 (Doanh nghiệp Kinh tế Xanh) |
| SJC đỉnh 190,3 triệu/lượng (29/01/2026), tháng 12 tiệm mua lại 132 triệu | Thật | Dòng nguồn cảnh 5 (24h, Doanh nghiệp Kinh tế Xanh) |
| Đường giá lên rồi quay đầu | Minh họa | Nhãn "Biểu đồ minh họa" |
| Tin "Vàng lập đỉnh mới", "Người xếp hàng mua vàng" | Mô phỏng | Nhãn "Tin mô phỏng" |
| 1 chỉ → 10 năm → 1 chỉ | Đúng định nghĩa | Ghi chú: số lượng không tự tăng, giá trị thị trường có thể lên hoặc xuống |

- **Cảnh 4:** ghi rõ "có thể" không có nghĩa là vàng luôn tăng giá.
- **Cảnh 7:** có nhãn "Bài học của nhân vật, không phải khuyến nghị đầu tư". Không hứa lợi nhuận. Không nêu tiệm hay thương hiệu nào để mua.

## Cờ cần duyệt

1. **Cảnh 7: "Không vay, không lướt sóng"** đọc lên gần với lời khuyên. Bản V3 đã bỏ câu này. V4 giữ lại vì brief yêu cầu nguyên văn, và có nhãn "bài học của nhân vật" trên màn hình. Nếu muốn an toàn hơn, có thể đổi thành "Minh chọn không vay để mua vàng".
2. **Tư thế nhân vật:** buy, checkWallet, saveMoney đang ghép ảnh biểu cảm với tay cầm đạo cụ vẽ SVG. Vẽ tranh riêng cần chạy Gemini qua `pipeline/cartoon_images.py`. Bước này tốn phí, chưa chạy.
3. **Giọng:** Gemini TTS đọc một mạch, không đổi được cảm xúc theo từng đoạn. Đưa chỉ dẫn cảm xúc vào câu lệnh thì máy sẽ đọc to cả chỉ dẫn.
4. **Thời lượng:** 58,5 giây, ngắn hơn khung 60–65 giây vì lời đọc của brief ngắn. Muốn đủ 60 giây thì thêm khoảng 2 giây nghỉ sau cảnh 3, hoặc thêm một câu cho cảnh 4.
5. **Cảnh 8:** "nhà hai tỷ" là ví dụ gối sang Tập 4, đã dùng số minh họa trong tập đó.

## Hook

| Bản | Lời đọc | Trạng thái |
|---|---|---|
| A (chính) | Giá vàng chưa giảm. Tại sao Minh vừa mua đã lỗ ba triệu? | Có trong video chính |
| B | Minh vừa mua vàng. Ba triệu lập tức biến mất! | Preview `review/hook-b-preview.mp4` (hook + cảnh hồi tưởng, nửa độ phân giải) |
| C | Mua vàng chống lạm phát, nhưng bạn có thể lỗ ngay ngày đầu tiên! | Preview `review/hook-c-preview.mp4` |

Gợi ý thử A/B: đăng bản A trước. Nếu tỉ lệ xem qua 3 giây thấp hơn trung bình kênh, dựng bản đầy đủ với hook B (`MXH-S1Tap3V4-HookB` đã có sẵn).

## Nội dung đăng

**Mô tả:**
> Giá vàng chưa giảm, sao vừa mua đã lỗ? 🪙 #Paper2Pro #Vang #TaiChinhCaNhan #DauTu

**Bình luận ghim:**
> Nếu có 10 triệu để tích sản, bạn chọn: A. Mua vàng B. Gửi tiết kiệm C. Đầu tư cổ phiếu
> Không có đáp án đúng cho mọi người, mỗi lựa chọn hợp với một mục tiêu và khẩu vị rủi ro khác nhau.

## Đã kiểm tra

- `npx tsc --noEmit` chạy sạch.
- Có 3 vòng contact sheet (nháp nửa độ phân giải và bản cuối). Đã sửa:
  - thỏi vàng đè tiêu đề;
  - giá trên quầy đè nhau;
  - tin mô phỏng che biểu đồ;
  - lịch che ghi chú;
  - tiêu đề tràn khung;
  - thumbnail vỡ thành 4 dòng.
- Phụ đề SRT lấy từ thời gian từng từ thật, không có dòng nào chồng thời gian lên dòng sau.
- Thông số file: kiểm bằng ffprobe (h264, 1080×1920, 30 fps, 58,517 giây).

## Chưa kiểm tra

- Chưa xem lại từng khung của toàn bộ video, chỉ xem 16 khung trong contact sheet và khoảng 30 khung review.
- Chưa đo độ to giọng so với nhạc bằng máy (ffmpeg của Remotion không có bộ lọc ebur128). Nhạc đặt ở volume 0,45.
- Chưa thử trên điện thoại thật với giao diện TikTok che hai bên.

## Metadata tự học

`s1-tap3-vang-v4-metadata.json` gồm: loại hook, các phiên bản hook, mốc từng cảnh, cách dùng nhân vật, dạng kể chuyện, loại CTA, phong cách hình. Trường `analytics` để `null`: chưa đăng nên chưa có số liệu, không điền số giả.

## Vòng sửa sau review của ChatGPT (15/12/2026)

ChatGPT (chat "Review video TikTok Vàng", project paper2pro-studio) chấm bản trước 77/100. Đã sửa nhóm 1 và 2 theo duyệt của người dùng:

- Cảnh 3: phép tính lớn "Giá mua − Bán lại ngay = −3.000.000đ", từng dòng hiện theo lời đọc (bỏ ba ô giá nhỏ).
- Phóng Minh và cụm minh họa ở mọi cảnh; phụ đề xuống y=1330, dòng nguồn y=1494 (vẫn trên vùng giao diện TikTok).
- Cảnh 7: ba thẻ nguyên tắc chữ 54px hiện lần lượt, thẻ đang đọc viền xanh; âm bước 2, 3.
- Outro logo còn khoảng 1 giây (đuôi cảnh 8 từ 62 xuống 32 khung).
- Nhãn minh họa 30px, dòng nguồn 26px; "BẪY 03" đổi thành "HẠN CHẾ 03" (chỉ nhãn).
- Hook: −3 triệu đập mạnh hơn, trang ửng đỏ, số tiền rơi trong 8 khung.
- Cảnh 5: máy quay đẩy vào điểm "Minh mua" (1,25×), kéo ra khi giá quay đầu, đám đông lùi lúc đẩy vào; thêm âm mất tiền lúc mắc kẹt.
- Cảnh 4: xấp tiền giấy dày dần cạnh xe vàng nhích chậm, âm máy in.
- Cảnh 6: lịch lật từng năm 1 → 10.
- Nhạc nền tự hạ (0,38) khi có giọng, lên 0,7 ở khoảng nghỉ.

Không làm (nhóm 3): rút còn 48 giây, đổi lời đọc, vẽ tư thế toàn thân bằng Gemini.
Chưa nghe lại toàn bộ bản phối mới; chưa gửi lại ChatGPT chấm vòng hai.

## Đổi sang hook C (15/12/2026)

Người dùng chọn hook C làm video chính: "Mua vàng chống lạm phát, nhưng bạn có thể lỗ ngay ngày đầu tiên!" (3,9 giây). Hook A, B còn là preview (`MXH-S1Tap3V4-HookA`, `-HookB`; `review/hook-a-preview.mp4`, `hook-b-preview.mp4`).

Sửa theo nhận xét hook của ChatGPT ("hook giống ảnh bìa chuyển động; trong 1,5 giây đầu cho số tiền rơi 100 → 97 triệu, −3 triệu bật mạnh, Minh sốc"):
- Khung 0: Minh cười cầm vàng, "Tài sản của Minh 100.000.000đ" (không còn hiện sẵn −3 triệu).
- 0,7–0,8 giây: số tiền rơi về 97.000.000đ, −3.000.000đ bật bằng spring, máy quay đẩy vào, trang ửng đỏ, Minh chuyển sang sốc, tiếng đấm + tiếng mất tiền.
- Lúc đọc "lỗ ngay" (2,6 giây): −3 triệu đập lại lần hai, rung nhẹ; lúc đọc "ngày đầu" hiện lịch "Ngày 1".
- Tiêu đề hook C cỡ 80 để giữ hai dòng, không đè con số.

Lưu ý: hook C nói "bạn có thể lỗ" (có "có thể"), con số −3 triệu có nhãn "Số liệu minh họa". Thumbnail đã làm lại khớp hook C: "MUA VÀNG CHỐNG LẠM PHÁT / LỖ NGAY NGÀY ĐẦU?", Minh sốc, lịch "Ngày 1", thỏi vàng, −3.000.000đ có nhãn "Số liệu minh họa". Bản thumbnail hook A cũ lưu ở `review/thumbnail-hook-a.png`.

## Tăng tốc giọng đọc lên 1,1 (15/12/2026)

Người dùng thấy giọng đọc chậm. Giọng gốc tạo ở tốc độ 1,0. Không tạo lại giọng (tránh lệch giọng giữa các cảnh): kéo nhanh 1,1 lần bằng ffmpeg `atempo` (giữ cao độ), chia thời gian từng từ trong json cho 1,1 nên mốc hình và phụ đề tự khớp. Video còn 52,6 giây (trước 57,6). Bản giọng 1,0 sao lưu ở `out/s1-03-vang-v4/giong-goc-1.0/`.
