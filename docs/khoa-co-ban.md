# Kế hoạch video khóa Phân tích cơ bản doanh nghiệp (bản giảng đầy đủ)

Lập ngày 18/12/2026. Người dùng đã chốt độ dài, chương 1, người dẫn, doanh nghiệp thật và phong cách ([mục dưới](#đã-quyết-18122026)). Khóa `co-ban` của app Paper2Pro, học sau khóa Nhập môn chứng khoán.

## Vì sao làm lại theo kiểu khác

Hiện có video 4 bài chương 1 (dựng 29/11/2026), mỗi bài 1 phút 33 đến 1 phút 50 giây, 9 đến 10 cảnh, khoảng 100 chữ
mỗi cảnh: cùng nhịp với video mạng xã hội. Chưa có video 20 bài chương 2 đến 6.

Khóa này dạy đọc báo cáo tài chính: có công thức, có phép tính nhiều bước, có bẫy đọc sai. Video 90 giây chỉ kịp nêu khái
niệm, người học không tự làm lại được. Bản mới là **bài giảng đầy đủ**: giải thích từng bước, làm mẫu trên số liệu, chỉ chỗ
hay nhầm, rồi cho người học tự làm.

| | Bản hiện có (chương 1) | Bản giảng đầy đủ |
|---|---|---|
| Thời lượng | 1,5 đến 2 phút | 8 đến 12 phút |
| Lời đọc | khoảng 400 tiếng | 1.800 đến 2.600 tiếng (giọng Zephyr đọc khoảng 3,9 tiếng/giây) |
| Số cảnh | 9 đến 10 | 18 đến 28, chia 6 phần |
| Ví dụ | một câu | làm mẫu từng bước trên Minh Phát và một doanh nghiệp niêm yết thật |
| Câu hỏi | 1 câu cuối bài | 1 câu giữa bài, 1 câu cuối bài, 1 lần "dừng lại tự tính" |
| Kết thúc | việc nhỏ trên app | tóm tắt, bài thực hành trên trang Phân tích cơ bản của app |

Bản ngắn chương 1 giữ lại làm video mạng xã hội (bản dọc `CoBan-<bài>-doc` đã có).

## Nguồn nội dung

- Kịch bản dựa trên tài liệu khóa trong repo app `docs/fundamental/chapter-0N-*.md` (chỉ đọc, không sửa repo app từ đây).
  Mỗi bài trong tài liệu khoảng 500 đến 700 chữ (Khái niệm, Ví dụ Việt Nam, Tương tác): kịch bản phải mở rộng gấp 2 đến
  3 lần nhưng **không được nói khác tài liệu**: công thức, tên chỉ tiêu, đáp án câu hỏi nhanh giữ đúng.
- Ví dụ xuyên suốt: Công ty Minh Phát (bán lẻ giả định, đơn vị tỷ đồng) như tài liệu. Số giả định mở rộng thêm ghi trong
  `episodes/co-ban/so-lieu-minh-phat.md` để các bài sau dùng lại cùng một bộ báo cáo, không mâu thuẫn giữa các bài.
- Ví dụ thật: mỗi bài một doanh nghiệp niêm yết, lấy số qua API công khai chỉ đọc (`P2P_APP_PUBLIC_API`) hoặc báo cáo tài
  chính đã công bố, ghi nguồn và kỳ báo cáo trên hình. Chỉ để minh họa cách đọc: không khen chê mã, không khuyến nghị mua
  bán, không xếp hạng (bất biến 6 của app). Mỗi video có một dòng "Bài học phân tích, không phải khuyến nghị đầu tư".
- Kiến thức thêm ngoài tài liệu (ví dụ cách đọc thuyết minh, bẫy thường gặp) ghi vào danh sách đề xuất bổ sung tài liệu
  để người dùng đưa vào repo app nếu muốn; Studio không tự sửa.

## Cấu trúc một bài (khung chung)

| Phần | Thời lượng | Nội dung |
|---|---|---|
| 1. Mở bài | 0:45 | Câu hỏi đời thường dẫn vào bài; "Sau bài này bạn có thể..." (lấy từ tài liệu); vị trí bài trong lộ trình 6 chương |
| 2. Khái niệm | 2:30 | Định nghĩa từng thuật ngữ, vì sao nó tồn tại, nó nằm ở dòng nào trên báo cáo (hình báo cáo rút gọn, tô dòng đang nói) |
| 3. Làm mẫu | 2:30 | Minh Phát từng bước: đọc số, lắp công thức, ra kết quả, diễn giải một câu. Cảnh "Dừng lại tự tính" đếm ngược 5 giây trước khi hiện đáp án |
| 4. Câu hỏi giữa bài | 0:40 | Câu hỏi nhanh A/B/C của tài liệu (bỏ D như bản cũ), đếm ngược, giải thích vì sao các phương án sai |
| 5. Đọc trên số liệu thật và bẫy hay gặp | 2:30 | Một doanh nghiệp niêm yết thật; 2 đến 3 lỗi đọc sai phổ biến, mỗi lỗi một ví dụ |
| 6. Tóm tắt và thực hành | 1:00 | 3 ý cần nhớ trên một màn; bài thực hành của tài liệu, chỉ đường trên app: Phân tích cổ phiếu → Phân tích cơ bản → thẻ cần xem; bài sau học gì |

Tên cảnh trong `scenes.json` viết như mục lục ("Làm mẫu: doanh thu thuần Minh Phát") vì app hiện danh sách cảnh kèm thời
điểm dưới video để bấm nhảy tới: video dài cần mục lục này để người học xem lại đúng đoạn.

## Danh sách bài

Mã bài giữ như app (`1-1` đến `6-3`), composition `CoBan-<bài>`. Thời lượng là mục tiêu, chốt khi duyệt kịch bản.

### Chương 1. Hiểu doanh nghiệp (làm lại bản đầy đủ)

| Bài | Thời lượng | Trọng tâm mở rộng | Hình chính |
|---|---|---|---|
| 1.1 Mô hình kinh doanh | 9 phút | Ba câu hỏi bán gì, cho ai, kiếm tiền thế nào; mô hình quyết định chỉ tiêu cần xem; so bán lẻ với cảng biển | Sơ đồ dòng tiền vào ra của doanh nghiệp |
| 1.2 Ngành và chu kỳ | 9 phút | Ngành chu kỳ, phòng thủ, tăng trưởng; vì sao cùng lãi nhưng khác chất | Đường chu kỳ ngành, vị trí doanh nghiệp |
| 1.3 Lợi thế cạnh tranh | 10 phút | Các loại lợi thế; lãi cao một năm do chuyển nhượng tài sản, thời vụ, chu kỳ không phải lợi thế | Bảng biên lợi nhuận nhiều năm của hai doanh nghiệp |
| 1.4 Báo cáo và công bố thông tin | 9 phút | Báo cáo quý, bán niên soát xét, năm kiểm toán; hợp nhất và riêng; ý kiến kiểm toán; tìm báo cáo ở đâu | Dòng thời gian công bố trong năm, trang báo cáo thật |

### Chương 2. Báo cáo kết quả kinh doanh

| Bài | Thời lượng | Trọng tâm mở rộng | Hình chính |
|---|---|---|---|
| 2.1 Doanh thu và cách ghi nhận | 10 phút | Doanh thu thuần, giảm trừ, doanh thu tài chính tách riêng; ghi nhận không phải đã thu tiền; Thông tư 99/2025 | Báo cáo rút gọn tô dòng; phép trừ 10.000 − 200 |
| 2.2 Giá vốn và biên lợi nhuận gộp | 9 phút | Biên gộp đo gì, vì sao khác nhau giữa ngành | Thác nước doanh thu → lợi nhuận gộp |
| 2.3 Chi phí và các tầng lợi nhuận | 12 phút | Chi phí bán hàng, quản lý, tài chính; lợi nhuận hoạt động, trước thuế, sau thuế, của cổ đông công ty mẹ | Thác nước đủ tầng |
| 2.4 Tăng trưởng YoY, QoQ, nhiều kỳ | 10 phút | Vì sao so cùng kỳ; thời vụ; nền thấp; xu hướng 8 quý | Cột 8 quý, hai cách so |
| 2.5 Chất lượng lợi nhuận | 12 phút | Lợi nhuận lặp lại và bất thường; thanh lý tài sản, hoàn nhập dự phòng | Tách lợi nhuận thành hai lớp |

### Chương 3. Bảng cân đối kế toán

| Bài | Thời lượng | Trọng tâm mở rộng | Hình chính |
|---|---|---|---|
| 3.1 Tài sản, nợ và vốn chủ | 11 phút | Phương trình cân đối; ngắn hạn và dài hạn; đọc như "tiền ở đâu, tiền từ đâu" | Cân hai đĩa, cột chồng |
| 3.2 Vốn lưu động: tồn kho, phải thu | 11 phút | Số ngày tồn kho, số ngày thu tiền; tăng nhanh hơn doanh thu là tín hiệu cần hỏi | Vòng quay tiền mặt |
| 3.3 Nợ vay và đòn bẩy | 10 phút | Nợ vay khác nợ phải trả; nợ vay/vốn chủ; đòn bẩy phóng to lãi lẫn lỗ | Hai kịch bản cùng ROA khác nợ |
| 3.4 Khả năng thanh toán | 10 phút | Hệ số thanh toán, nợ đến hạn, khả năng trả lãi | Lịch đáo hạn nợ |

### Chương 4. Báo cáo lưu chuyển tiền tệ

| Bài | Thời lượng | Trọng tâm mở rộng | Hình chính |
|---|---|---|---|
| 4.1 Ba dòng tiền | 11 phút | Kinh doanh, đầu tư, tài chính; tiền đầu kỳ → cuối kỳ | Cầu nối tiền đầu kỳ, ba dòng, cuối kỳ |
| 4.2 Đối chiếu lợi nhuận với CFO | 12 phút | Vì sao lãi mà thiếu tiền; khấu hao, phải thu, tồn kho | Cầu nối lợi nhuận → CFO |
| 4.3 Dòng tiền tự do | 10 phút | FCF = CFO − đầu tư tài sản cố định; nhiều năm âm nghĩa là gì | Cột CFO, capex, FCF nhiều năm |

### Chương 5. Chỉ số và định giá

| Bài | Thời lượng | Trọng tâm mở rộng | Hình chính |
|---|---|---|---|
| 5.1 ROE, ROA | 12 phút | Phân tích DuPont: biên lãi × vòng quay × đòn bẩy | Ba bánh răng DuPont |
| 5.2 P/B và giá trị sổ sách | 10 phút | BVPS; P/B hợp với ngành nào (ngân hàng) | Công thức lắp dần |
| 5.3 P/E, EPS, lợi nhuận bình thường hóa | 12 phút | EPS từ lợi nhuận cổ đông mẹ; P/E thấp do lãi bất thường | P/E trước, sau bình thường hóa |
| 5.4 EV/EBITDA | 11 phút | EV cộng nợ trừ tiền; khi nào dùng thay P/E | Cầu nối vốn hóa → EV |
| 5.5 So sánh cùng ngành, kỳ vọng | 11 phút | Chọn nhóm so sánh; định giá phản ánh kỳ vọng, không phải kết luận | Bảng so sánh 4 doanh nghiệp |

### Chương 6. Từ số liệu đến nhận định

| Bài | Thời lượng | Trọng tâm mở rộng | Hình chính |
|---|---|---|---|
| 6.1 Chọn chỉ số theo ngành | 10 phút | Ngân hàng, bất động sản, bán lẻ, sản xuất xem gì | Bảng ngành × chỉ số |
| 6.2 Dấu hiệu cần điều tra | 12 phút | Danh sách tín hiệu, cách kiểm tra từng tín hiệu trong thuyết minh | Danh sách tích dần |
| 6.3 Hồ sơ phân tích doanh nghiệp | 12 phút | Ghép cả khóa thành một hồ sơ mẫu, mô tả cách đọc, không kết luận mua bán | Hồ sơ một trang điền dần |

Tổng 24 bài, khoảng 4 giờ 15 phút video.

## Phong cách "Bàn phân tích" (duyệt 18/12/2026)

Khác hẳn nền tối lưới chấm của khóa Nhập môn và bản ngắn chương 1. Video 8 đến 12 phút cần dễ nhìn lâu và giống tài liệu
người học sẽ tự mở (báo cáo tài chính in), nên dùng nền sáng:

- Nền giấy ngà `#F6F2EA` có dòng kẻ ngang mảnh như sổ kế toán; chữ mực xanh đậm `#14243A`.
- Màu nhấn xanh ngọc `#0E8F72` lấy từ logo Paper2Pro; cam đỏ `#C2410C` cho khoản trừ và cách tính sai.
- Bút dạ vàng tô dòng báo cáo đang được đọc, quét từ trái sang phải; cùng màu tô từ đang đọc trong phụ đề.
- Tiêu đề chữ có chân Lora, nội dung Be Vietnam Pro, số canh cột (`tabular-nums`).
- Đầu trang: logo Paper2Pro bản chữ tối, dòng "Phân tích cơ bản · Bài N.M", bên phải thanh 6 phần của bài (phần đang học
  sáng lên, phần đã qua có dấu tích) để người học biết mình đang ở đâu trong video dài.
- Bố cục hai cột: trái là báo cáo rút gọn, phải là thẻ ghi chú, công thức, thẻ "Dừng lại tự tính" có vòng đếm ngược.
- Người dẫn: ảnh AI Host (nữ, vest xanh đậm, `public/characters/ai-host/`, 6 biểu cảm, chớp mắt) trong khung tròn 190 px
  ở góc dưới bên phải, viền trắng và vòng xanh ngọc; vòng ngoài sáng lên khi đang nói, đầu gật nhẹ theo giọng. Không nhép
  miệng (nhép theo độ to lệch với tiếng Việt, người dùng phản hồi 16/12/2026). Khung tròn cắt ngang vai nên không lộ
  huy hiệu lá trên ve áo. Biểu cảm đổi theo lời đọc (`host` trong định nghĩa bài).
- Phụ đề thẻ trắng canh giữa phần bên trái người dẫn; nội dung nằm trong vùng y 262 đến 782 nên không đè người dẫn.

Code: `src/components/ban-phan-tich/BanPhanTich.tsx` (khung bài `bpLesson`, đầu trang, phụ đề, người dẫn),
`src/components/ban-phan-tich/visuals.tsx` (`ReportCard`, `NoteCard`, `FormulaLine`, `PauseAndTry`, `Swap`).

**Video mẫu** `CoBan-Mau-2-1` (18/12/2026): 2 cảnh của bài 2.1, cảnh Khái niệm "Doanh thu thuần nằm ở dòng nào?" và cảnh
Làm mẫu Minh Phát (đề bài, dừng lại tự tính 5 giây, đáp án, cách tính hay nhầm). 1 phút 31 giây, giọng Gemini Zephyr
(token Gemini 4.927). Lời đọc `scripts/co-ban/mau-2-1/`, hình `src/compositions/co-ban/MauBanPhanTich.tsx`, video
`output/mau-co-ban/co-ban-mau-2-1.mp4` (không commit).

Lệnh: `npx remotion render CoBan-Mau-2-1 output/mau-co-ban/co-ban-mau-2-1.mp4`.

Còn phải làm cho cả khóa (sau khi duyệt phong cách): `ThacNuoc` (thác nước doanh thu → lợi nhuận, lợi nhuận → CFO),
`CanDoi` (cột chồng tài sản = nợ + vốn), `CotNhieuKy` (cột nhiều quý, nhiều năm, đánh dấu YoY, QoQ), `BangSoSanh`
(nhiều doanh nghiệp, tô ô bất thường), cảnh câu hỏi A/B/C và cảnh tóm tắt theo phong cách này. Cảnh chỉ đường trên app
quay bằng `scripts/record_paper_demo.py` ở trang Phân tích cơ bản (`/co-phieu/<mã>/co-ban`) khi app chạy trên máy.

## Giọng đọc

Giọng Gemini Zephyr như các bài đã có, giọng mẫu `public/nhap-mon/1-1/scene2.mp3`, bảng phát âm `scripts/co-ban/phat-am.txt`
bổ sung ROE, ROA, P/E, P/B, EPS, BVPS, EV, EBITDA, CFO, FCF, YoY, QoQ, DuPont trước khi đọc. Mỗi cảnh 45 đến 90 giây.
Đọc dài dễ lệch giọng giữa các cảnh, nên nghe thử bài mẫu cả bài, chọn bản gần giọng mẫu (`--candidates 2`).
Audio đưa lên R2 theo quy trình `scripts/storage/` sau khi bài được duyệt.

## Quy trình mỗi bài

1. Đọc mục bài trong tài liệu app; viết `episodes/co-ban/<bài>.md`: dàn ý 6 phần, số liệu, nguồn. **Chờ duyệt.**
2. Viết lời đọc `scripts/co-ban/<bài>/sceneN.txt`, `public/co-ban/<bài>/scenes.json`. **Chờ duyệt.**
3. Đọc giọng (`tts_series.py`), dựng hình trong `src/compositions/co-ban/ChuongN.tsx`.
4. Render, kiểm tra (`dung_video.py` có bước đo âm lượng, chụp khung cuối), xem lại cả bài.
5. `python pipeline/nhap_mon_video.py --course co-ban <bài> --dry-run`, rồi chạy thật khi người dùng đồng ý.
6. Ghi vào `docs/production-log.md`.

## Thứ tự làm

1. **Bài mẫu 2.1 Doanh thu và cách ghi nhận**: chưa có video nào nên không thay gì trên app; dùng để chốt khung 6 phần,
   độ dài, nhịp đọc và làm các component tài chính. Duyệt xong mới làm tiếp.
2. Chương 2 còn lại (2.2 đến 2.5).
3. Chương 3, 4, 5, 6 theo thứ tự, mỗi chương duyệt một lần trước khi đưa lên app.
4. Làm lại chương 1 bản đầy đủ, thay video ngắn trong tab Video; bản ngắn giữ ở `scripts/co-ban/<bài>-ngan/` cho mạng xã hội.

## Doanh nghiệp thật theo bài (đề xuất)

Người dùng chọn dùng doanh nghiệp thật (18/12/2026). Nguyên tắc chọn:

- Doanh nghiệp niêm yết lớn, báo cáo đã kiểm toán, mô hình dễ hiểu và hợp với ý của bài.
- Số liệu lấy qua API công khai chỉ đọc của app (`P2P_APP_PUBLIC_API`) hoặc báo cáo tài chính đã công bố; trên hình ghi
  nguồn, kỳ báo cáo, hợp nhất hay riêng. Số kiểm lại lúc soạn dàn ý; không có nguồn thì không đưa vào.
- Chỉ minh họa cách đọc: không khen chê, không khuyến nghị, không xếp hạng mã.
- Bài về dấu hiệu bất thường (2.5, 5.3, 6.2) không gán dấu hiệu xấu cho doanh nghiệp thật, trừ khi đã có kết luận công
  khai của kiểm toán hoặc cơ quan quản lý; mặc định dùng Minh Phát.
  Ngoại lệ đã được người dùng chọn (20/12/2026): bài 6.2 dùng PNJ 9 tháng 2026 làm ca thật, chỉ với số PNJ tự công bố,
  điều chỉnh sau soát xét 6 tháng và giải thích trong văn bản giải trình của PNJ; có cột phản chứng, ghi số chưa kiểm
  toán, không kết luận sai phạm.

| Bài | Doanh nghiệp | Vì sao hợp |
|---|---|---|
| 1.1 Mô hình kinh doanh | MWG, GMD | Bán lẻ và cảng biển: hai cách kiếm tiền khác nhau (ví dụ trong tài liệu) |
| 1.2 Ngành và chu kỳ | HPG, VNM | Thép theo chu kỳ, sữa là hàng thiết yếu |
| 1.3 Lợi thế cạnh tranh | FPT, VNM | Biên lợi nhuận nhiều năm để kiểm tra lợi thế bằng số |
| 1.4 Báo cáo và công bố thông tin | FPT | Trang quan hệ cổ đông, báo cáo quý, soát xét, kiểm toán đủ |
| 2.1 Doanh thu | MWG | Bán lẻ như Minh Phát; doanh thu tài chính tách riêng |
| 2.2 Biên lợi nhuận gộp | MWG, PNJ | Cùng bán lẻ, biên gộp khác nhau vì mặt hàng |
| 2.3 Các tầng lợi nhuận | VNM | Báo cáo gọn, đủ các tầng tới lợi nhuận cổ đông công ty mẹ |
| 2.4 Tăng trưởng YoY, QoQ | PNJ | Thời vụ rõ (Tết, ngày vía Thần Tài) nên so QoQ dễ sai |
| 2.5 Chất lượng lợi nhuận | Minh Phát | Xem nguyên tắc trên |
| 3.1 Tài sản, nợ, vốn chủ | VNM | Bảng cân đối dễ đọc, ít nợ vay |
| 3.2 Tồn kho, phải thu | MWG, NLG | Tồn kho hàng hóa so với tồn kho dự án bất động sản |
| 3.3 Nợ vay và đòn bẩy | HPG, VNM | Nợ vay lớn cho dự án so với ít nợ vay |
| 3.4 Khả năng thanh toán | HPG | Nợ ngắn hạn, lịch trả nợ công bố trong thuyết minh |
| 4.1 Ba dòng tiền | FPT | Ba dòng tiền đều đặn, dễ đọc |
| 4.2 Lợi nhuận và CFO | KDH | Bất động sản: lãi khi bàn giao, tiền chi trước khi xây |
| 4.3 Dòng tiền tự do | HPG, FPT | Kỳ đầu tư lớn so với đầu tư đều |
| 5.1 ROE, ROA, DuPont | VNM, MWG | Biên lãi và vòng quay tài sản khác nhau |
| 5.2 P/B | VCB, TCB | P/B hợp với ngân hàng |
| 5.3 P/E bình thường hóa | Minh Phát, VNM | Lãi bất thường dùng Minh Phát; P/E thường dùng VNM |
| 5.4 EV/EBITDA | GMD, POW | Ngành nặng tài sản, khấu hao lớn |
| 5.5 So sánh cùng ngành | VCB, BID, CTG, TCB | Bốn ngân hàng cùng nhóm |
| 6.1 Chỉ số theo ngành | MWG, PNJ (ngân hàng, bất động sản chỉ nêu khái niệm) | Hai mô hình bán lẻ khác nhau |
| 6.2 Dấu hiệu cần điều tra | Minh Phát; PNJ 9 tháng 2026 | Xem ngoại lệ trên |
| 6.3 Hồ sơ phân tích | MWG | Ghép số đã dùng từ chương 2–5, không kết luận mua bán |

## Đã quyết (18/12/2026)

- Mỗi bài 8 đến 12 phút.
- Làm chương 1 bản đầy đủ, thay bản ngắn trong tab Video; bản ngắn giữ cho mạng xã hội.
- Không dùng nhân vật Minh. Người dẫn là AI Host trong khung tròn ở góc dưới bên phải.
- Dùng doanh nghiệp thật làm ví dụ (bảng trên).
- Phong cách "Bàn phân tích", duyệt qua video mẫu `CoBan-Mau-2-1`; người dẫn thu nhỏ còn 190 px theo yêu cầu.
- Dàn ý và lời đọc bài 2.1 duyệt ([episodes/co-ban/2-1.md](../episodes/co-ban/2-1.md)); số MWG lấy từ báo cáo hợp nhất 2025 đã kiểm toán.
- Bài 2.1 dựng và duyệt 18/12/2026: `CoBan-2-1`, 8 phút 28 giây. Đã đưa vào tab Video trên máy phát triển
  (`wyckoff_agent/data/course/co-ban/video/2-1.{mp4,vtt,json}`, 18 cảnh, 150 dòng phụ đề); chưa đẩy lên server
  (`scripts/sync_course.py` của repo app).
- `P2P_APP_COURSE_DIR` phải trỏ tới `data/course` của app (script tự thêm `<khóa>/video/`), không phải `data/course/co-ban`.
- Dàn ý bài 2.2 duyệt 18/12/2026 ([episodes/co-ban/2-2.md](../episodes/co-ban/2-2.md)); số MWG, PNJ 2025, 2024 đã kiểm toán.
  Lời đọc duyệt, dựng cùng ngày (`CoBan-2-2`, 8 phút 30 giây); video duyệt, đã đưa vào tab Video trên máy phát triển
  (`video/2-2.{mp4,vtt,json}`), chưa đẩy lên server.
- Dàn ý bài 2.3 duyệt 20/12/2026 ([episodes/co-ban/2-3.md](../episodes/co-ban/2-3.md)); số thật giữ MWG thay VNM của bảng
  trên, để người học đi tiếp một báo cáo qua 2.1 → 2.3. Lời đọc duyệt, dựng cùng ngày (`CoBan-2-3`, 9 phút 44 giây);
  video duyệt, đã đưa vào tab Video trên máy phát triển (`video/2-3.{mp4,vtt,json}`), chưa đẩy lên server.
- 2.4 Tăng trưởng (`episodes/co-ban/2-4.md`, PNJ 8 quý từ báo cáo quý chưa kiểm toán) và 2.5 Chất lượng lợi nhuận
  (`episodes/co-ban/2-5.md`, Minh Phát, đo độ lớn bằng số MWG): dàn ý duyệt 20/12/2026; số PNJ 8 quý đã đọc và đối chiếu (quý 2/2026 theo 6 tháng sau soát xét); lời đọc hai bài đã duyệt, đã đọc giọng và dựng, video đã duyệt, cả hai đã đưa vào app 20/12/2026; chương 2 xong.
- 3.1 Tài sản, nợ phải trả và vốn chủ (`episodes/co-ban/3-1.md`): số thật dùng MWG thay VNM của bảng trên (bảng cân đối
  hợp nhất 31/12/2025 trong báo cáo thường niên 2025 đã có), để người học đọc tiếp cùng doanh nghiệp từ chương 2. Dàn ý,
  lời đọc duyệt 20/12/2026; đã dựng (`CoBan-3-1`, 10 phút 21 giây), đã đưa vào app 20/12/2026.
- 3.2 Tồn kho, phải thu; 3.3 Nợ vay và đòn bẩy; 3.4 Khả năng thanh toán (`episodes/co-ban/3-2.md`, `3-3.md`, `3-4.md`):
  làm trọn theo yêu cầu tự chạy cả chương 20/12/2026. Số thật chỉ dùng MWG (báo cáo thường niên 2025 đã có trên máy) thay
  NLG, HPG, VNM của bảng trên, vì tải báo cáo mới phải hỏi trước; người học đi trọn chương 3 với một doanh nghiệp, bài 3.4
  có bảng tổng kết chương. Đã dựng `CoBan-3-2` (9 phút 10 giây), `CoBan-3-3` (9 phút 8 giây), `CoBan-3-4` (9 phút 23 giây); cả ba đã
  đưa vào app 20/12/2026; chương 3 xong.
- 4.1 Ba dòng tiền; 4.2 Đối chiếu lợi nhuận với CFO; 4.3 Dòng tiền tự do (`episodes/co-ban/4-1.md`, `4-2.md`, `4-3.md`):
  làm trọn theo yêu cầu tự chạy cả chương 20/12/2026. Số thật chỉ dùng MWG (báo cáo lưu chuyển tiền tệ hợp nhất 2025 trong
  báo cáo thường niên đã có trên máy) thay FPT, KDH, HPG của bảng trên, vì tải báo cáo mới phải hỏi trước; bài 4.3 có bảng
  tổng kết chương. Đã dựng `CoBan-4-1` (9 phút 1 giây), `CoBan-4-2` (9 phút 14 giây), `CoBan-4-3` (9 phút 14 giây); cả ba đã đưa vào app
  20/12/2026; chương 4 xong.
- 5.1 ROE, ROA, DuPont; 5.2 P/B; 5.3 P/E; 5.4 EV/EBITDA; 5.5 So sánh cùng ngành (`episodes/co-ban/5-1.md` đến `5-5.md`):
  làm trọn theo yêu cầu tự chạy cả chương 20/12/2026. Số thật dùng MWG và PNJ (báo cáo hợp nhất 2025 đã kiểm toán) thay VNM,
  VCB, TCB, GMD, POW và bốn ngân hàng của bảng trên; giá đóng cửa 31/12/2025 chưa điều chỉnh từ lịch sử giao dịch CafeF
  (MWG 88.400 đ, PNJ 97.000 đ), vì API công khai của app chưa có địa chỉ thật. Bài 5.5 có bảng tổng kết chương. Đã dựng
  `CoBan-5-1` (9 phút 32 giây), `CoBan-5-2` (8 phút 41 giây), `CoBan-5-3` (8 phút 14 giây), `CoBan-5-4` (8 phút 31 giây),
  `CoBan-5-5` (8 phút 34 giây); cả năm đã đưa vào app 20/12/2026; chương 5 xong. Giọng 5.3 chỉ có một bản thu (Gemini hết lượt
  miễn phí trong ngày khi đang thu bản hai).
- 6.1 Chỉ số theo ngành; 6.2 Dấu hiệu cần điều tra; 6.3 Hồ sơ phân tích (`episodes/co-ban/6-1.md` đến `6-3.md`): làm trọn
  theo yêu cầu tự chạy cả chương 20/12/2026, dùng MWG và PNJ thay VCB, KDH, HPG, FPT. Đã dựng `CoBan-6-1` (8 phút 35 giây),
  `CoBan-6-2` (8 phút 36 giây), `CoBan-6-3` (9 phút 2 giây) và đưa vào app 20/12/2026; bài 6.3 kết khóa và giao bài tốt nghiệp. Cả khóa xong.
