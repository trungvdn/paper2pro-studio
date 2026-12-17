---
name: video-so-tay
description: Dựng video mạng xã hội dọc 9:16 phong cách "Sổ tay giấy" (trang vở, chữ viết tay, giọng Gemini Aoede) bằng Remotion, từ một chủ đề tài chính: nghiên cứu số liệu có nguồn, viết kịch bản chờ duyệt, tạo giọng, dựng, kiểm tra, render. Dùng khi người dùng muốn làm video TikTok, Reels, Shorts kiểu sổ tay (ví dụ "làm video sổ tay về lãi kép", "/video-so-tay lãi suất", "dựng video như video lạm phát").
---

# Video Sổ tay giấy

Mẫu chuẩn: `src/compositions/mxh/LamPhat.tsx` (13 trang, có biểu đồ, thẻ ưu nhược, mộc đỏ) và
`NguoiMoi.tsx`. Bộ dựng dùng chung ở `src/paper/` (`look.ts` màu, font; `kit.tsx` trang, giấy, mực;
`scene.tsx` mốc theo lời đọc, phụ đề, âm thanh). Video mới thì chép cấu trúc `LamPhat.tsx`, không viết lại bộ dựng.

Tập thuộc Seri 1 TikTok: theo thêm khuôn `templates/seri1-viral-story.md` (đọc mục "Thay đổi 16/12/2026" trước: phong cách như `S1Tap1.tsx`, tạm bỏ Minh, giải thích từng bước cho người mới; 3 hook, chấm 100 điểm trước render, component `src/compositions/mxh/s1story.tsx`).

Người dùng chỉ cần đưa chủ đề. Mọi thứ khác theo mặc định dưới đây, trừ khi người dùng nói khác.

## Quy trình

1. **Nghiên cứu** (`scripts/mxh/<ten-video>/nghien-cuu.md`): mọi con số có nguồn đã đọc tận trang gốc (tên
   báo, ngày, link). Không đoán, không dùng số từ dữ liệu DNSE của app cho nội dung công khai. Số tự tính thì ghi
   "tự tính" và cách tính. Dữ liệu càng mới càng tốt (năm hiện tại).
2. **Kịch bản** (`kich-ban.md`: bảng trang, lời đọc, hình) và `sceneN.txt` (chữ hiển thị trên phụ đề, đúng như lời
   đọc). **Trình người dùng duyệt trước khi tạo giọng.** Kèm nguồn từng số trong câu trả lời.
3. **Phát âm** (`phat-am.txt`, dòng `chữ => cách đọc`): số thập phân (`3,7 => ba phẩy bảy`), viết tắt (`VN-Index`,
   `CPI`, `SJC`, `FTSE`), tên miền.
4. **Giọng** (chạy ở gốc Studio, mọi cảnh một lần gọi để giọng đồng nhất):
   ```bash
   PYTHONIOENCODING=utf-8 python scripts/tts_series.py --dir scripts/mxh/<ten> --scenes scene1 ... sceneN \
     --out-dir public/mxh/<ten> --lexicon scripts/mxh/<ten>/phat-am.txt \
     --reference public/mxh/nguoi-moi/scene1.wav --candidates 2 --voice Aoede --speed 1.08
   ```
   Lâu hơn 10 phút với video dài: chạy nền. **Sửa lời một vài cảnh:** không gọi riêng cảnh đó (lệch giọng). Gọi cảnh
   đó cùng cảnh trước và sau vào thư mục tạm, `--reference` là wav ghép từ cảnh trước và sau hiện có,
   `--candidates 4`, rồi chỉ chép `sceneN.mp3/.wav/.json` của cảnh cần sửa vào `public/`.
5. **Dựng** `src/compositions/mxh/<TenVideo>.tsx`, đăng ký trong `src/Root.tsx` (`MXH-<Ten>` với
   `calculateMetadata`, thêm bản xem trước `MXH-<Ten>-Mau`). Mỗi trang là một component, thời lượng theo mp3 cộng
   `TAIL`; mốc hình lấy từ lời đọc bằng `useCue`.
6. **Kiểm tra:** `npx tsc --noEmit`; ảnh tĩnh `npx remotion still src/index.ts MXH-<Ten> out/<ten>/still/x.png
   --frame=N --scale=0.5`, ghép lưới bằng PIL rồi xem bằng Read. Chụp khung gần cuối mỗi trang (lúc đủ phần tử) và
   lúc mộc đóng. Tìm: chữ đè nhau, mộc che biểu đồ, phần tử chạy ra ngoài, mốc hình lệch lời.
7. **Render** `npx remotion render src/index.ts MXH-<Ten> out/<ten>/<ten>.mp4 --log=error` rồi gửi file bằng
   SendUserFile. Báo thời lượng, những gì đã kiểm tra và chưa kiểm tra (chưa xem hết video thì nói rõ).

## Phong cách

- Khổ 1080×1920, 30 fps. Nền trang vở (`PaperPage`): giấy ngà, dòng kẻ, lề đỏ. Luôn truyền
  `logo={staticFile("brand/logo-paper2pro-mark.png")}` (logo nhỏ góc trên trái) và
  `page={\`Sổ tay tài chính · ${n}/${tổng}\`}` góc trên phải.
- Đầu trang (`Head` trong `LamPhat.tsx`): dòng kicker đỏ chữ viết tay, tiêu đề serif đậm 80–104px ở top 170, một từ
  khóa được tô `Marker` vàng đúng lúc đọc.
- Nội dung trên `Sheet` (tờ giấy trắng có băng dính, xoay nhẹ ±1°), giấy note vàng `PAPER.sticky` cho phép tính, kết
  luận. Chữ viết tay `Hand` cho ghi chú, `PAPER.serif` cho con số lớn. Số luôn `fontVariantNumeric: "tabular-nums"`.
- Màu chỉ từ `PAPER`: mực `ink`, `inkSoft`; xanh lá `green` (tốt, tăng, ưu); đỏ `red` (xấu, giảm, nhược, cảnh báo);
  xanh dương `blue` (thông tin trung tính); vàng kim cho vàng.
- Biểu đồ vẽ tay bằng SVG `InkPath` vẽ dần theo lời; đường giá nối các mốc có nguồn (`Milestones`), cột, vòng
  khoanh đỏ quanh điểm quan trọng. Chỉ vẽ mốc có nguồn, không vẽ đường giả lập.
- Thẻ ưu nhược `Chip` (+ xanh / − đỏ), thẻ lý do đánh số `Reason`, dòng thời gian `Era`.
- Cú nhấn: `Stamp` (mộc đỏ) + `Splatter` + `useImpact` (rung trang) + âm `cop.wav`. Mộc đè lên nội dung thì làm mờ
  nội dung xuống 0,06–0,1; đặt mộc ở vùng trống, không đè biểu đồ còn đang được nói tới.
- Phụ đề viết tay `WordCaption` (bottom 330), dòng nguồn nhỏ `Source` (bottom 236) trên mọi trang có số liệu.
- Chuyển trang lật giấy (`TURN = 12` khung, `lat-trang.wav`).
- **Không nhạc nền** với video lẻ. Video thuộc seri TikTok (`docs/tiktok-series.md`) có nhạc nền tự soạn
  `scripts/mxh/s1-01-lam-phat/nhac_nen.py --length <giây> --out public/mxh/<tập>/nhac-nen.wav`, volume 0,6 (khoảng 18 dB dưới giọng). Âm thanh (`Sfx`, thư mục `mxh/nguoi-moi/sfx`, sinh bằng `scripts/mxh/nguoi-moi/sfx.py`):
  `but-chi` (viết, vẽ đường), `lat-the` (thẻ hiện ra), `da-quang` (tô marker), `khoanh` (khoanh tròn), `cop` (mộc),
  `buoc-1/2/3` (ý liệt kê), `ke-thuoc` (kẻ cột), `ting` (lời kêu gọi cuối). Video riêng có thể sinh thêm (lạm phát:
  `bop`, `go-1..4` ở `public/mxh/lam-phat/sfx`). **Không dùng `tich.wav`** (người dùng không thích tiếng tích tắc).
  **Biểu đồ, cột, chỉ số giá chạy thì để im:** không dùng `giam-gia.wav` (tiếng "èo" trượt giọng), không `but-chi`, `ke-thuoc`
  khi đường giá hay cột chạy (người dùng yêu cầu 14/12/2026).

## Người dẫn chuyện AI (tạm chưa dùng)

Người dùng yêu cầu 17/12/2026: video Sổ tay **không dùng người dẫn chuyện**, không tự thêm, không đề xuất. Chỉ dùng khi người dùng nói rõ.
Mã và ảnh giữ lại cho sau này, không xóa:

- `src/components/AIHost.tsx`: người dẫn ở góc dưới phải, đổi biểu cảm theo lời đọc. Nhép miệng tắt mặc định vì chỉ theo độ
  to, lệch với tiếng Việt. Ảnh ở `public/characters/ai-host/`.
- Mẫu: `MXH-S1Tap4SoTayHost` (cả tập), `MXH-S1Tap4MoDau` (cảnh mở đầu trong phòng làm việc, sổ trên bàn phóng thành trang giấy).
- Script: `scripts/khau_hinh.py`, `scripts/characters/cut_ai_host.py`, `nen_van_phong.py`, `tach_nen_host.py` (video HeyGen, chưa
  chạy với file thật).

## Biểu đồ nến mô phỏng

Yêu cầu của người dùng (16/12/2026) cho mọi biểu đồ nến dữ liệu tự dựng (mã `DEMO`). Mẫu sinh dữ liệu:
`scripts/mxh/giai-ma-wyckoff-01/ohlcv.py`; vẽ bằng `FinancialChart` (`src/components/chart/`).

- Dựng OHLCV có cấu trúc: chia thành các nhịp (giảm, hồi, đi ngang...), lợi suất ngày có quán tính và biến động theo
  cụm; giá theo bước giá HOSE, mỗi phiên trong biên độ ±7%. Không nội suy tuyến tính cộng nhiễu.
- Nến có thân, râu, biên độ tự nhiên: giá mở lệch nhẹ khỏi giá đóng phiên trước, râu dài ngắn khác nhau, có phiên râu dài.
- Xu hướng giảm phải có các nhịp hồi nhỏ (2–3 phiên tăng), không giảm đều.
- Khối lượng theo diễn biến: phiên biến động mạnh, phiên giảm trong xu hướng giảm, phiên bất thường có khối lượng lớn;
  nhịp hồi và vùng đi ngang khối lượng thấp dần.
- Nến hình thành theo thời gian: `replay` tăng dần, khoảng 3–4 khung mỗi phiên, để thấy thân, râu, khối lượng lớn dần.
- Giá trần tô tím theo bảng giá Việt Nam: truyền `band={0.07}` cho `FinancialChart`.
- Tránh biểu đồ tăng giảm đều như răng cưa. Script sinh dữ liệu phải tự kiểm tra (tỷ lệ đổi chiều, có chuỗi giảm, có
  nhịp hồi, độ lệch biến động, tương quan khối lượng với biến động) và thử hạt giống khác nếu không đạt.
- Gắn chú thích nhỏ "Dữ liệu mô phỏng": `note="Dữ liệu mô phỏng"` trên biểu đồ và ghi trong dòng nguồn.

## Nội dung

- Hook mở đầu chạm túi tiền hoặc gây tò mò bằng ví dụ đời thường có giá thật năm nay (bát phở, ổ bánh mì).
- Chuyển trang mượt: câu đầu trang sau nối ý câu cuối trang trước (ví dụ "Vậy để tiền không bị ăn mòn, nên đặt tiền
  tiết kiệm vào đâu?").
- Phân tích có chiều sâu: ưu và nhược đều có số, nhược có ví dụ thật gần đây (VN-Index 2022 −40%, vàng SJC từ đỉnh
  −55 triệu/lượng).
- Quan điểm tác giả ghi rõ "Quan điểm cá nhân, không phải khuyến nghị"; dự báo thì nói là dự báo của ai, "không
  phải lời hứa". Không khuyến nghị mua bán, không nêu mã cổ phiếu, không xếp hạng "kênh tốt nhất".
- Không quảng cáo Paper2Pro trừ khi người dùng yêu cầu (logo góc trang thì luôn có).
- Kết bằng câu hỏi cho người xem kèm lựa chọn A/B/C/D, không đếm ngược; dòng cuối "Giọng đọc AI" (trừ Seri 1 TikTok: không ghi dòng này).

## Lỗi đã gặp

- `useCue("ba")` khớp nhầm lần xuất hiện trước ("gấp ba"): dùng tham số `nth` hoặc cụm từ dài hơn.
- Sửa lời thì thời lượng mọi trang đổi: lấy mốc bằng `useCue`, không bằng số khung cố định.
- ffprobe, ffmpeg của Remotion ở `node_modules/@remotion/compositor-win32-x64-msvc/` (không có bộ lọc ebur128); gọi
  từ Python thì dùng đường dẫn tuyệt đối.
- Console Windows cp1252: luôn `PYTHONIOENCODING=utf-8`.
- File âm thanh mp3, wav trong `public/mxh/` không commit (`.gitignore`); json thời gian từng từ thì commit.
