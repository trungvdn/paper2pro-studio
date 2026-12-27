# Video khóa Phương pháp Wyckoff, bản giảng đầy đủ

Bắt đầu ngày 25/12/2026 với bài 1.1, theo lựa chọn "Bản giảng đầy đủ" của người dùng. Khung bài, phong cách "Bàn phân
tích", người dẫn AI Host và giọng Gemini Zephyr dùng lại của khóa Phân tích cơ bản ([khoa-co-ban.md](khoa-co-ban.md)).
File này chỉ ghi những điểm khác.

## Hai bản song song

| | Bản ngắn (trên tab Video tới 25/12/2026) | Bản giảng đầy đủ |
|---|---|---|
| Composition | `Wyckoff-<bài>` | `Wyckoff-day-du-<bài>` |
| Lời đọc | `scripts/wyckoff/<bài>/` | `scripts/wyckoff/day-du-<bài>/` |
| Giọng, cảnh, dữ liệu | `public/wyckoff/<bài>/` | `public/wyckoff/day-du-<bài>/` |
| Hình | `src/compositions/wyckoff/Chuong<N>.tsx` | Chương 1: `src/compositions/wyckoff/DayDu<N><M>.tsx`; từ chương 2: `BaiKichBan.tsx` |
| Dàn ý, số liệu | không có | `episodes/wyckoff/<bài>.md` |

Phần dùng chung của các bài nằm ở `src/compositions/wyckoff/dayDuKit.tsx` (thẻ, biểu đồ, câu hỏi, tóm tắt, thực hành). `strict(cue)`
báo lỗi khi cụm từ mốc không có trong lời đọc, nên sửa lời đọc thì phải sửa mốc theo. Dữ liệu và bảng phát âm dùng chung:
`scripts/wyckoff/day-du/`.

Tiền tố `day-du-` đứng trước mã bài để `dung_video.py wyckoff chuong-<N>` (lọc thư mục `<N>-*`) không nhặt nhầm bản đầy đủ.

## Quy ước riêng

- Nội dung theo tài liệu khóa của app (`docs/wyckoff/chapter-NN-*.md`): mở rộng được, không nói khác.
- Biểu đồ dùng dữ liệu mô phỏng, luôn có nhãn "Dữ liệu mô phỏng"; sơ đồ ghi "Sơ đồ minh họa, không phải giá thật".
  Script sinh dữ liệu nằm cạnh lời đọc (`ohlcv.py` của bài 1.1, `day-du/ohlcv_chuong1.py` cho các bài sau), tất định và tự kiểm tra các con số lời đọc nhắc tới.
- Tách "nhìn thấy" (ai đọc biểu đồ cũng ra giống nhau) khỏi "suy ra" (tên sự kiện, lực mua bán). Không khẳng định tên sự
  kiện khi chưa có xác nhận; mỗi giả thuyết đi kèm điều kiện vô hiệu.
- Không khuyến nghị mua bán, không hứa kết quả; có dòng "Bài học phương pháp, không phải khuyến nghị đầu tư".
- Gọi "khóa học", không gọi "giáo trình". Trên app: trang Phương pháp Wyckoff, tab Kịch bản, mã DEMO.

## Lệnh

```bash
python -X utf8 pipeline/dung_video.py wyckoff day-du-1-1 --khong-xuat-web --dry-run
python -X utf8 pipeline/dung_video.py wyckoff day-du-1-1 --khong-xuat-web
```

Luôn thêm `--khong-xuat-web`: bước xuất của `dung_video.py` lấy mã thư mục làm mã bài, nên sẽ ghi thành bài `day-du-1-1`. Đưa vào
app bằng lệnh riêng, `--ban day-du` ghi đè video của bài `1-1` (cần người dùng đồng ý, sao lưu bản cũ trước):

```bash
python -X utf8 pipeline/nhap_mon_video.py --course wyckoff --ban day-du 1-1 --dry-run   # cần P2P_APP_COURSE_DIR
```

App bật R2 thì phát mp4 trên R2 theo chỉ mục `video/r2.json`, không phát file trên đĩa. Ghi file xong mà chưa chạy
`scripts/upload_course_video.py --course wyckoff --apply` ở repo app thì tab Video có phụ đề, danh sách cảnh mới nhưng hình cũ.
Bucket dùng chung với server: tải lên là video trên web đổi ngay, nên chạy `scripts/sync_course.py` liền sau đó.

## Bài dựng từ kịch bản (từ chương 2)

Chương 1 mỗi bài một file `.tsx`. Từ chương 2, cả lời đọc và hình của một bài nằm trong một file chữ
`scripts/wyckoff/day-du/chuong<N>/<bài>.txt`, bộ dựng chung `src/compositions/wyckoff/BaiKichBan.tsx` đọc và vẽ. Thêm bài không phải viết React.

```bash
python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong2.py            # dữ liệu nến mô phỏng -> chuong2/bieu-do.json
python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong3.py            # chương 3, dùng lại hàm của chương 2 -> chuong3/bieu-do.json
python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong4.py            # chương 4, có cả nến tuần và nến giờ -> chuong4/bieu-do.json
python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong5.py            # chương 5, một cổ phiếu xuyên suốt và 19 mã phụ -> chuong5/bieu-do.json
python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong6.py            # chương 6, một cổ phiếu xuyên suốt và 20 mã phụ -> chuong6/bieu-do.json
python -X utf8 scripts/wyckoff/day-du/soan_bai.py chuong2 --kiem  # chỉ kiểm tra: mốc thiếu, khối lạ, chữ cần tránh
python -X utf8 scripts/wyckoff/day-du/soan_bai.py chuong2         # ghi sceneN.txt, scenes.json, bai.json, baiChuong2.ts
python -X utf8 scripts/wyckoff/day-du/ho_so.py chuong2            # viết lại hồ sơ episodes/wyckoff/2-*.md
npx remotion render Wyckoff-day-du-2-1 out/wyckoff-day-du-2-1.mp4 --concurrency=6
```

Render cả chương thì gói một lần rồi dùng chung, mỗi bài còn khoảng 4 phút 40 giây thay vì 6 phút:

```bash
npx remotion bundle src/index.ts --out-dir output/goi-render
npx remotion render output/goi-render Wyckoff-day-du-4-1 out/wyckoff-day-du-4-1.mp4 --concurrency=8
```

Gói chép cả `public/` (khoảng 3 GB, xóa sau khi xong) và không tự cập nhật: đổi kịch bản, giọng hay code thì gói lại. Ổ đĩa chật thì
thêm `--public-dir` trỏ tới thư mục chỉ có `brand`, `characters`, `minh`, các file json và bài cần render (khoảng 90 MB).

`scripts/wyckoff/day-du-<bài>/`, `bai.json` và `baiChuong<N>.ts` là file sinh ra: sửa kịch bản rồi chạy lại `soan_bai.py`, không sửa tay.

Định dạng (mẫu đầy đủ: `chuong2/2-5.txt`, `2-9.txt`):

- `@bai 2.1 | Tên bài`, rồi mỗi cảnh `@canh <phần 0..5> | Tiêu đề | nghi=<giây nghỉ thêm>`.
- Lời đọc: `{a}` đặt ngay trước từ mà hình phải hiện; `{:vui}` đổi nét mặt người dẫn (than_thien, nghiem_tuc, vui, hoai_nghi, lo_lang, bat_ngo).
- `> <khối> k=v ... | ô | ô`, các dòng dưới là nội dung, ô đầu là mốc. `||` mở cột phải; `> hang` ... `> /hang` xếp ngang.
- Khối: the, buoc, cot, dai, ghi, cau, chuoi, dong, bang, chia, thanh, tin, so, binh, luoi, app, vong, tangbang, nen (nến), phac (sơ đồ), nghi, nham, hoi, dap, viec, luuy.
- Trong `bang`, ký tự đầu ô là màu: `+` xanh, `-` đỏ, `~` mờ, `*` đậm. Muốn hiện dấu thì viết hai lần (`++14%`).
- Khối `nen` gọi mốc phiên theo tên trong `bieu-do.json` (`phien`, `vuot+22`). Tên sai thì `soan_bai.py` dừng và báo.
- Mốc `-` (hiện sẵn từ đầu cảnh) chỉ dùng trong khối `nen`; `soan_bai.py` dừng khi gặp ở khối khác, và khi khối ngoài `bang` ghép hai mốc.
- Nhãn trên biểu đồ: tránh góc trên bên trái (đè dòng tên mã) và góc trên bên phải (đè "Dữ liệu mô phỏng"); đặt lệch vài phiên hoặc thấp hơn một, hai đơn vị giá.
- Nến tuần, nến giờ: ngày trong `bieu-do.json` ghi dạng `khóa|nhãn` ("06/22" là tuần, "9h 24/11" là giờ). Trục và dòng "nến tuần",
  "nến giờ" lấy theo nhãn đó (`tenKhung` trong `BaiKichBan.tsx`, `fmtDate` trong `FinancialChart.tsx`).
- `thanh` nhận mỗi hàng một mốc; chỉ `bang` được ghép hai mốc (`a,b`). `dong` xếp dọc nên đặt trong `> hang` hoặc dùng `chuoi` (xếp ngang).
- `cau` cần đủ `mốc | nhãn | câu` (nhãn có thể bỏ trống): thiếu một vế thì câu bị thu thành nhãn trên ô trống, `soan_bai.py` dừng và báo.
- Cảnh có `nghi` hoặc `hoi` tự được nghỉ 6 giây sau lời, kể cả khi khối nằm trong `> hang`.
- `chuong2/phong.json` là hệ số phóng từng cảnh, đo từ khung chụp; `ten-ngan.json` là tên ngắn trên dải bài.

## Kiểm tra giọng sau khi đọc

Máy cắt cảnh hay đẩy câu mở ngắn ("Bài thực hành.", "Trên app Paper2Pro,") sang cuối cảnh trước: gặp ở 5 trong 7 bài của chương 1.
Tốc độ đọc từng cảnh vẫn bình thường nên script không cảnh báo. Sau mỗi lần đọc giọng phải chép lời hai mép của từng cảnh và so
với kịch bản trước khi render; gửi các cảnh không liền kề nhau, nếu không máy chép lời tự nối câu qua ranh giới. Ở chương 2 gặp tại 2.6 và 2.11; ở chương 3 hai chữ "Trên app" dính cuối cảnh 14 của 3.4, 3.5, 3.9, 3.17.

Hạn mức giọng Gemini của khóa đang dùng: 10 yêu cầu mỗi ngày cho `gemini-3.8-flash-tts`, làm mới khoảng 15 giờ Việt Nam (gặp ngày
25/12/2026). Hết lượt ngày thì `tts_series.py` dừng ngay và in giờ mở lại. Mỗi bài là một yêu cầu, khoảng 11.600 đến 13.600 token, nên một ngày đọc được tối đa 10 bài.
Khóa thay ngày 25/12/2026 đọc được 12 lượt liền trong ngày; mẫu chép lời `gemini-3.5-flash`, `gemini-3.6-flash` hết lượt trước, chuyển sang bản `-lite`.

Đối chiếu biểu đồ với lời giảng từng cảnh (giá, số phiên, khối lượng), không chỉ nhìn bố cục: bài 2.17 từng vẽ ba phiên tăng trong khi lời nói một phiên tăng rồi lùi.
Chữ "viết" có thể nghe thành "biết"; câu nào đổi nghĩa vì vậy thì dùng "ghi".
`soan_bai.py` dừng khi kịch bản gọi biểu tượng không có trong bảng `ICON` của `BaiKichBan.tsx` (bài 5.17 từng render tới cảnh ấy mới báo lỗi).

## Trạng thái

### Chương 1

Chương 1 dựng ngày 25/12/2026. Cùng ngày đã ghi bảy bài vào `data/course/video/` của app trên máy, thay bản ngắn (bản ngắn sao lưu ở
`output/wyckoff-ban-ngan-truoc-25-12/`, không commit). Đã tải bảy mp4 lên R2
của app và đồng bộ server cùng ngày. Giọng (mp3, wav) đã sao lưu lên R2 của Studio, bucket `paper2pro-studio`.

| Bài | Thời lượng |
|---|---|
| 1.1 Mục đích của khóa học | 8 phút 25 giây |
| 1.2 Vì sao nhận diện mô hình là chưa đủ | 8 phút 09 giây |
| 1.3 Giá, khối lượng và thời gian là bằng chứng | 8 phút 14 giây |
| 1.4 Phía sau giá: cung cầu và dòng vốn lớn | 8 phút 33 giây |
| 1.5 Tư duy theo bằng chứng và xác suất | 8 phút 50 giây |
| 1.6 Khung ra quyết định đầu tư | 8 phút 22 giây |
| 1.7 Phạm vi và lộ trình khóa học | 7 phút 44 giây |

### Chương 2

Người dùng chọn "Đủ 24 bài riêng", khớp mã bài 2.1 đến 2.24 trên app; năm trang mở đầu phần (2-p1 đến 2-p5) giữ video cũ. Dựng xong ngày
25/12/2026, tổng khoảng 174 phút; thời lượng từng bài ghi trong `episodes/wyckoff/2-*.md`.

Cùng ngày đã ghi 24 bài vào `data/course/video/` của app trên máy, thay bản ngắn (sao lưu ở `output/wyckoff-ban-ngan-truoc-25-12/chuong-2/`,
không commit), rồi tải lên R2 của app (24 file, khoảng 1,25 GB) và đồng bộ server. Tải lên rồi phải đồng bộ ngay trong cùng một lệnh, nếu không
web phát hình mới với phụ đề cũ. Giọng (mp3, wav) đã sao lưu lên R2 của Studio, bucket `paper2pro-studio`.

### Chương 3

22 bài riêng, 3.1 đến 3.22, người dùng cho tự chạy hết, gồm bước lên web. Dựng xong ngày 26/12/2026, tổng khoảng 150 phút; thời lượng từng
bài ghi trong `episodes/wyckoff/3-*.md`. Giọng tốn khoảng 250 nghìn token Gemini. Khóa miễn phí chỉ đọc được 10 lượt mỗi ngày (mở lại
khoảng 15 giờ), mỗi bài một lượt, nên một chương dài phải chia ngày hoặc dùng khóa trả phí.

Cùng ngày đã ghi 22 bài vào `data/course/video/` của app trên máy (trước đó chưa có video chương 3), tải lên R2 của app (22 file, 1,1 GB)
và đồng bộ server. Giọng (mp3, wav, 748 file, 546 MB) chưa sao lưu lên R2 của Studio.

Nghe lại từng cảnh sau khi đọc: hai chữ "Trên app" mở đầu cảnh 15 dễ bị cắt nhầm sang cuối cảnh 14 (3.4, 3.5, 3.9, 3.17). Cảnh đọc nhòe
thì đọc lại riêng cảnh đó bằng `tts_series.py --scenes sceneN` rồi chỉnh âm lượng cho bằng cảnh bên cạnh (3.17 cảnh 12, 3.19 cảnh 8).

### Chương 4

20 bài riêng, 4.1 đến 4.20, người dùng cho tự chạy hết, gồm bước lên web. Dựng xong ngày 26/12/2026, tổng khoảng 133 phút; thời lượng
từng bài ghi trong `episodes/wyckoff/4-*.md`. Khóa Gemini miễn phí hết lượt giữa chừng, người dùng đổi khóa hai lần nên đọc xong trong ngày.

Cùng ngày đã ghi 20 bài vào `data/course/video/` của app trên máy (trước đó chưa có video chương 4), tải lên R2 của app (20 file, 972 MB)
và đồng bộ server; app trên server nhận đủ 20 bài. Giọng (mp3, wav, 680 file, 506 MB) chưa sao lưu lên R2 của Studio.

Câu mở cảnh bị cắt nhầm sang cuối cảnh trước, đã sửa: 4.2 cảnh 11, 4.7 cảnh 1, 4.8 cảnh 10 và 14, 4.10 cảnh 14, 4.13 cảnh 9 và 14, 4.16, 4.17,
4.20 cảnh 14. Cảnh 14 là chỗ hay gặp nhất, giống chương 3. Đọc lại hoặc vá riêng: 4.4 cảnh 2, 4.6 cảnh 14, 4.16 cảnh 15.
Bài 4.12 render hai lần vì một khối `cau` thiếu nhãn ở cảnh 1.

### Chương 5

41 bài riêng, 5.1 đến 5.41, chia tám phần (1-5, 6-11, 12-16, 17-20, 21-27, 28-32, 33-37, 38-41), người dùng cho tự chạy hết, gồm bước
lên web, xong phần nào lên web phần đó. Dựng xong ngày 26/12/2026, tổng khoảng 267 phút; thời lượng từng bài ghi trong
`episodes/wyckoff/5-*.md`. Khóa Gemini miễn phí hết lượt nhiều lần, người dùng đổi khóa nên đọc xong trong ngày.

Đã ghi 41 bài vào `data/course/video/` của app trên máy, tải lên R2 của app (41 file, 2031 MB) và đồng bộ server; app trên server nhận đủ
41 bài. Giọng (mp3, wav, 1392 file, 1016 MB) chưa sao lưu lên R2 của Studio.

Câu mở cảnh bị cắt nhầm sang cuối cảnh trước xảy ra ở hơn nửa số bài, chủ yếu cảnh 14 và 15 (phần "Xem trên app" và "Ba điều cần nhớ"),
đã vá hết; vài bài ở chỗ khác: 5.20 cảnh 5 và 6, 5.35 cảnh 13, 5.38 cảnh 7 và 8, 5.41 cảnh 12 và 13. Bài 5.41 cảnh 8 bỏ một câu đọc thừa.
Bài 5.17 render lại hai lần: một biểu tượng không có trong bảng `ICON` và một nhãn đè lên dòng "Dữ liệu mô phỏng". Từ đó `soan_bai.py`
dừng ngay khi gặp biểu tượng lạ. Render cần cổng riêng (`--port`): cổng 3000 trùng với app web đang chạy trên máy thì ảnh nhân vật báo lỗi 404.

### Chương 6

41 bài riêng, 6.1 đến 6.41, chia tám phần (1-5, 6-11, 12-16, 17-20, 21-27, 28-32, 33-37, 38-41), người dùng cho tự chạy hết, gồm bước
lên web, xong phần nào lên web phần đó. Dựng xong ngày 27/12/2026, tổng khoảng 264 phút; thời lượng từng bài ghi trong
`episodes/wyckoff/6-*.md`. Khóa Gemini miễn phí hết lượt nhiều lần, người dùng đổi khóa để đọc tiếp; có một khóa mới
vẫn báo hết lượt ngay, nhiều khả năng vì tạo trong cùng project Google với khóa cũ.

Đã ghi 41 bài vào `data/course/video/` của app trên máy, tải lên R2 của app (41 file, 1999 MB) và đồng bộ server; app trên server nhận đủ
41 bài. Giọng (mp3, wav, 1394 file, 999 MB) chưa sao lưu lên R2 của Studio.

Câu mở cảnh bị cắt nhầm sang cuối cảnh trước ở hơn nửa số bài, phần lớn tại cảnh 14 và 15 ("Trên app Paper2Pro"), đã vá hết; ở chỗ khác:
6.1 cảnh 11, 6.4 cảnh 5 và 11, 6.7 cảnh 3, 6.10 cảnh 4, 6.23 cảnh 1, 6.24 cảnh 12, 6.26 cảnh 5, 6.28 cảnh 9, 6.29 cảnh 1, 6.40 cảnh 6. Bài 6.25
lệch từ cảnh 1 tới cảnh 3. Bài 6.36 cảnh 6 bỏ một tiếng đọc thừa. Bài 6.40 cảnh 15 đọc sai tên app, đã ghép cụm "Trên app Paper2Pro" từ bài 6.39.

Bài học về hình: khối `chia` đặt ở cột hẹp cạnh biểu đồ bị tràn ra ngoài màn hình, dùng `cau` thay; `dx` âm ở `muc` làm chữ bị cắt ở mép trái
biểu đồ, đổi sang `dx` dương để đẩy chữ vào trong. Render bài 6.2 và 6.21 lỗi lần đầu vì mất thư mục tạm `remotion-audio-mixing`, chạy lại là đạt.
