# Ba seri video TikTok (#105)

Lập ngày 14/12/2026, sửa cùng ngày theo góp ý (hook seri 1, câu chuyển tiếp cuối tập, ảnh thật, dải tiêu đề xanh ngọc). Kế hoạch nội dung chờ người sáng lập duyệt, chưa dựng tập nào. Mỗi tập dựng theo skill `/video-so-tay` (nghiên cứu có nguồn, kịch bản chờ duyệt, giọng Gemini Aoede, Remotion). Ràng buộc chung ở [marketing.md](marketing.md#ràng-buộc-nội-dung).

| Seri | Tên | Số tập | Người xem nhắm tới |
|---|---|---|---|
| 1 | Tiền của bạn nên đi đâu? | 6 | Chưa đầu tư gì, chỉ gửi tiết kiệm hoặc mua vàng |
| 2 | Nhập môn đầu tư cổ phiếu thực chiến | 8 | Đã muốn mở tài khoản, chưa biết bắt đầu |
| 3 | Đọc thị trường theo Wyckoff | 10 | Đã mua bán cổ phiếu, hay đoán giá theo mô hình |

Tổng 24 tập. Nhịp 4 tập mỗi tuần (khớp nhịp 4–5 video ngắn của marketing.md) thì hết trong 6 tuần.

## Khuôn chung cho mọi tập

Rút từ bản thử TikTok của PNJ (`scripts/mxh/pnj-ngan/kich-ban.md`, 13/12/2026) và video tham khảo của kênh Kiến Thức Kinh Tế trên TikTok:

- **60–90 giây, 6–8 trang**, đọc tốc độ 1,08. Có nhạc nền tự soạn (`scripts/mxh/s1-01-lam-phat/nhac_nen.py`), khoảng 18 dB dưới giọng. Biểu đồ, cột chạy thì không có hiệu ứng âm thanh. Bản dài 4–5 phút (như `MXH-LamPhat`) hợp YouTube hơn TikTok.
- **Khung 0 có tiêu đề lớn**: một câu chữ in hoa màu trắng trên dải xanh ngọc của dự án (nền `#0F5F5A` như `--color-nav-teal`, vạch nhấn `#14B8A6` như `--color-auth-accent`, không dùng đỏ), nằm ở nửa dưới màn hình (trên vùng giao diện TikTok), đặt dưới một hình vẽ tay minh họa chủ đề chiếm phần trên màn hình. Tiêu đề và câu mở cùng đánh vào trọng tâm chủ đề.
- **Câu mở dưới 3 giây**: nghịch lý hoặc con số chạm túi tiền, kết bằng câu hỏi bỏ ngỏ ("tin được không?", "ai lấy?", "vì sao?") mà chỉ xem hết video mới có câu trả lời. Không mở bằng lời chào hay tên seri.
- **3 giây cuối là câu chuyển tiếp**, không có câu hỏi trắc nghiệm: một câu nối kết luận tập này sang câu hỏi của tập sau, rồi "Hẹn bạn ở Tập n", kèm lời kêu gọi follow kênh để xem các tập tiếp theo. Trên hình: tên tập sau và nút "+ Theo dõi". Dòng "Giọng đọc AI" ở trang cuối, **trừ Seri 1**: không ghi "Giọng đọc AI · Nội dung giáo dục..." trên hình (người dùng yêu cầu 16/12/2026).
- **Ảnh thật làm minh họa** khi có (tờ tiền, vàng miếng, sổ tiết kiệm, nhà phố, tòa nhà Sở Giao dịch, nhân vật lịch sử). Lấy từ Wikimedia Commons, chỉ giấy phép PD, CC0, CC BY, CC BY-SA; ghi tác giả, giấy phép vào `public/mxh/<tập>/anh/nguon-anh.json` và dòng nguồn trên trang. Dùng thành phần `Photo`, `anh()` ở `src/compositions/mxh/dola/kit.tsx`. Không dùng ảnh báo chí có bản quyền, logo thương hiệu, ảnh người thật nhận diện được ngoài nhân vật lịch sử. Chưa có ảnh thật phù hợp thì vẽ tay như các video Sổ tay hiện có.
- Phụ đề và nội dung trong vùng an toàn: bỏ 25% dưới, 15% mép phải (chỗ nút, caption của TikTok).
- Góc trên phải ghi `Seri <tên ngắn> · Tập n/N`.
- Không nêu mã cổ phiếu, không khuyến nghị mua bán, không xếp hạng "kênh tốt nhất". Quan điểm cá nhân chỉ ghi chữ trên hình "Quan điểm cá nhân, không phải khuyến nghị", không đọc thành lời.
- Biểu đồ số thật chỉ vẽ mốc có nguồn. Sơ đồ Wyckoff ghi rõ "sơ đồ minh họa", hoặc dùng nến mã `DEMO` (dữ liệu tổng hợp, `wyckoff/synthetic.py`) kèm nhãn của engine. Nến tự dựng theo mục "Biểu đồ nến mô phỏng" của skill `/video-so-tay`: có nhịp hồi, khối lượng theo diễn biến, nến hình thành dần, giá trần tô tím, nhãn "Dữ liệu mô phỏng", không răng cưa.
- Ví dụ định giá dùng quán phở, tiệm bánh mì tự đặt số, ghi "ví dụ tự đặt".

## Seri 1 – Tiền của bạn nên đi đâu? (6 tập)

**Từ 16/12/2026:** phong cách Sổ tay giấy như Tập 1, tạm bỏ nhân vật Minh (chỉ dùng khi kịch bản cần ví dụ có nhân vật), viết cho người mới: có cách tính, có giải nghĩa. Chi tiết ở đầu [khuôn Seri 1](../templates/seri1-viral-story.md).

Mục tiêu: hiểu mỗi kênh giữ tiền có ưu, nhược gì, bằng số thật ở Việt Nam. Số lạm phát, vàng, tiết kiệm, VN-Index dùng lại [nghiên cứu của video Lạm phát](../scripts/mxh/lam-phat/nghien-cuu.md), cập nhật số mới nhất lúc dựng. Số đánh dấu (*) chưa có nguồn, phải tìm khi nghiên cứu; không có nguồn thì đổi câu.

| Tập | Chủ đề | Tiêu đề trên khung 0 | Câu mở (đọc trong 3 giây đầu) |
|---|---|---|---|
| 1 | Lạm phát và sức mua | 50 NGHÌN ĐẦU NĂM VS CUỐI NĂM 2026 | "Đầu năm 2026, một bát phở khoảng 40 đến 45 nghìn, cầm 50 nghìn đi ăn sáng vẫn còn dư. Cuối năm nay, nhiều quán đã lên 50 đến 60 nghìn. 50 nghìn... có khi không đủ một bát phở." (đã dựng 14/12/2026, kịch bản `scripts/mxh/s1-01-lam-phat/kich-ban.md`) |
| 2 | Gửi tiết kiệm | GỬI TIẾT KIỆM 6%, BẠN LỜI THẬT BAO NHIÊU? | "Tập trước, bát phở 50 nghìn đã cho thấy tiền mất giá nhanh thế nào. Vậy đem tiền gửi ngân hàng, lãi 5 đến 7 phần trăm một năm... liệu đã đủ thắng lạm phát chưa?" (đã dựng 14/12/2026, kịch bản `scripts/mxh/s1-02-tiet-kiem/kich-ban.md`) |
| 3 | Vàng | MUA VÀNG ĐẦU NĂM 2026, GIỜ LỜI HAY LỖ? | "Mua một lượng vàng đầu năm 2026, giờ đem bán, bạn lời hay lỗ?" (đã dựng 15/12/2026, bản 3: năm nay, vì sao chuộng vàng, ba rủi ro, khoảng 56 giây, kịch bản `scripts/mxh/s1-03-vang/kich-ban.md`) |
| 4 | Bất động sản | KHÔNG ĂN KHÔNG TIÊU, BAO NHIÊU NĂM MỚI MUA NỔI NHÀ? | "Không ăn không tiêu, gần bốn mươi bảy năm lương mới đủ một căn hộ ở Hà Nội. Vậy người trẻ mua nhà kiểu gì?" (đã dựng 15/12/2026 theo khuôn [seri1-viral-story](../templates/seri1-viral-story.md), Minh làm nhân vật chính, kịch bản `scripts/mxh/s1-04-nha-dat/kich-ban.md`). Dựng lại từ đầu 16/12/2026 theo phong cách V4, hook "Mua nhà hai tỷ cho thuê, mà mỗi tháng vẫn âm chín triệu. Vì sao?": `MXH-S1Tap4V4`, `scripts/mxh/s1-04-nha-dat-v4/kich-ban.md` (không dùng). **Bản hiện tại 16/12/2026:** Sổ tay giấy, Minh vay mua nhà cho thuê rồi bán lỗ, 12 trang, không có người dẫn chuyện: `MXH-S1Tap4SoTay` (giọng Aoede), `MXH-S1Tap4SoTayKe` (giọng kể chuyện, 183 giây), `scripts/mxh/s1-04-nha-dat-so-tay/kich-ban.md` |
| 5 | Trái phiếu | LÃI CAO HƠN NGÂN HÀNG, SAO NHIỀU NGƯỜI MẤT TIỀN? | "Lãi 12% một năm, gấp đôi gửi ngân hàng (*). Năm 2022, chính lời hứa ấy làm hàng nghìn người mất ngủ." **Đã dựng 17/12/2026** với câu mở: "Gửi ngân hàng lãi 5,4 phần trăm. Mua trái phiếu lãi 12 phần trăm. Vậy sao không ai bỏ hết ngân hàng mà đi mua trái phiếu?": `MXH-S1Tap5`, 10 trang, 177 giây, Minh là một trái chủ Vạn Thịnh Phát (nhân vật minh họa, theo lời kể trên Báo Đầu tư), `scripts/mxh/s1-05-trai-phieu/kich-ban-ban-3.md` |
| 6 | Cổ phiếu, cầu nối sang seri 2 | VÀI TRĂM NGHÌN CŨNG LÀM CHỦ TẬP ĐOÀN LỚN, TIN ĐƯỢC KHÔNG? | "Không cần vài tỷ mua đất. Vài trăm nghìn đồng, bạn đã làm chủ một phần tập đoàn lớn." **Đã dựng 17/12/2026** với tiêu đề "Chứng khoán giảm 7%, sao nhiều người lỗ tới 40%?" và câu mở: "Chứng khoán năm nay chỉ giảm 7 phần trăm. Vậy sao nhiều người lỗ tới 30, 40 phần trăm?": `MXH-S1Tap6`, 11 trang, 199 giây, Minh dựa trên chuyện một nhà đầu tư kể với Báo Pháp luật, có bảng tóm tắt cả seri, `scripts/mxh/s1-06-co-phieu/kich-ban.md`. **Bản V2** 82 giây, 8 cảnh, câu mở "VN-Index giảm 7 phần trăm. Tại sao Minh mất tới 40 phần trăm tài khoản?": `MXH-S1Tap6V2`, `scripts/mxh/s1-06-co-phieu-v2/kich-ban.md`. **Bản V3** 79 giây, nến mô phỏng, hook "100 triệu chỉ còn 60 triệu": `MXH-S1Tap6V3`, `scripts/mxh/s1-06-co-phieu-v3/kich-ban.md`. **Bản V3.1 (bản đăng)** 79 giây, hook "100 triệu còn 60 triệu", nêu tên 4 mã có nguồn: `MXH-S1Tap6V31`, `scripts/mxh/s1-06-co-phieu-v3-1/kich-ban.md` |

Cách viết hook theo video tham khảo: nghịch lý giữa việc làm và kết quả ("nằm im mà tiền vẫn chảy vào túi"), con số cụ thể, rồi câu hỏi bỏ ngỏ để người xem ở lại tìm câu trả lời. Câu trả lời chỉ lộ ở trang giữa hoặc gần cuối.

| Tập | Trang chính | Ảnh thật dự kiến | Chuyển tiếp 3 giây cuối |
|---|---|---|---|
| 1 | Bát phở, ổ bánh mì năm đó và nay; CPI 2015 → 2025 ×1,36 nên 100 triệu còn sức mua khoảng 73,8 triệu; 20 năm thì còn khoảng 31 triệu; lời giải: kẻ lấy là lạm phát; kết: không đầu tư cũng là chịu rủi ro mất sức mua | Tiền polymer Việt Nam, két sắt, bát phở | "Tiền nằm trong két thì mất giá. Vậy gửi ngân hàng có giữ được không? Hẹn bạn ở Tập 2." |
| 2 | Lãi suất thực = lãi ngân hàng − lạm phát (khoảng 5% − hơn 4%); bảo hiểm tiền gửi 350 triệu từ 13/7/2026; vai trò đúng: quỹ dự phòng 3–6 tháng chi tiêu, không phải công cụ làm giàu | Quầy giao dịch, sổ tiết kiệm | "Tiết kiệm không thắng nổi lạm phát, vậy mua vàng có thắng không? Hẹn bạn ở Tập 3." |
| 3 | Vàng nhẫn 9999 và vàng miếng SJC; giữ giá dài hạn, dễ bán; không cổ tức, không lãi; đỉnh 191,3 triệu cuối 01/2026, 31/10 còn 136–139 triệu; chênh lệch mua bán | Vàng miếng, nhẫn vàng, biểu đồ vẽ tay | "Vàng giữ giá nhưng không đẻ ra tiền. Còn tài sản vừa giữ giá vừa cho thuê được thì sao? Hẹn bạn ở Tập 4." |
| 4 | Ưu: giữ giá, cho thuê; nhược: vốn lớn (giá căn hộ so với thu nhập năm (*)), khó bán gấp (giao dịch nửa đầu 2023 −64%), pháp lý | Nhà phố, khu chung cư | "Không đủ vốn mua nhà, vẫn có cách cho người khác vay để nhận lãi cao hơn ngân hàng. Hẹn bạn ở Tập 5." |
| 5 | Trái phiếu Chính phủ và doanh nghiệp; lãi càng cao rủi ro không trả được càng lớn; bài học khủng hoảng trái phiếu 2022 (*) | Trái phiếu cổ, Kho bạc | "Cho vay thì chỉ nhận lãi. Muốn làm chủ và lớn lên cùng doanh nghiệp? Hẹn bạn ở Tập 6." |
| 6 | Cổ phiếu là quyền sở hữu doanh nghiệp, khác đánh bạc theo bảng điện; lô lẻ từ 1 cổ phiếu; bảng so sánh 5 kênh (sinh lời dài hạn, rủi ro, vốn tối thiểu, tốc độ rút tiền); VN-Index 2022 −40% | Tòa nhà Sở Giao dịch, bảng điện | "Mua cổ phiếu là mua doanh nghiệp. Chọn doanh nghiệp thế nào? Seri 2 bắt đầu ngay tập sau." |

Mỗi câu chuyển tiếp nối liền lời kêu gọi: "Follow kênh để không lỡ tập tiếp theo nhé."

**Sửa hook tập 1 so với bản gốc:** "mất gần một nửa" sau 10 năm không khớp số liệu. CPI 2015 → 2025 tăng ×1,36, nên 100 triệu còn sức mua khoảng 73,8 triệu, tức mất khoảng 26%. Mất gần một nửa chỉ đúng với khoảng 20 năm (2005 → 2025: còn khoảng 31 triệu).

## Seri 2 – Nhập môn đầu tư cổ phiếu thực chiến (8 tập)

Mục tiêu: cầm tay chỉ việc từ chọn doanh nghiệp, thao tác lệnh đến quản trị rủi ro và tâm lý. Nội dung bám khóa Nhập môn (`docs/intro`) và Phân tích cơ bản (`docs/fundamental`). Quy định giao dịch (biên độ, loại lệnh theo sàn, lô lẻ, T+2) đổi theo hệ thống KRX: phải đọc lại văn bản của HOSE, HNX lúc nghiên cứu, không dùng số trong bảng dưới khi chưa kiểm.

| Tập | Chủ đề | Câu mở (dưới 3 giây) và hook | Trang chính | Chuyển tiếp 3 giây cuối |
|---|---|---|---|---|
| 1 | Tư duy phân tích cơ bản | "Mua cổ phiếu là mua một phần doanh nghiệp." → "Trước khi xuống tiền, nhìn đúng ba thứ." | Ba câu hỏi: kiếm tiền từ đâu; doanh thu, lợi nhuận có tăng thật không (lợi nhuận đi cùng dòng tiền); nợ vay có an toàn không (nợ trên vốn chủ, lãi vay so với lợi nhuận); ví dụ chuỗi quán phở tự đặt | "Doanh nghiệp tốt rồi, nhưng giá đang đắt hay rẻ? Hẹn bạn ở Tập 2." |
| 2 | Định giá: đắt hay rẻ | "Quán phở lãi 200 triệu một năm, bán giá 2 tỷ." → "Đắt hay rẻ? Đó chính là P/E." | P/E = giá ÷ lợi nhuận (ví dụ tự đặt: P/E 10 là mười năm hoàn vốn); P/B với tài sản; so với chính nó trong quá khứ và trung bình ngành; P/E thấp chưa chắc rẻ (lợi nhuận sắp giảm) | "Biết giá đắt rẻ rồi, mở bảng điện ra lại toàn màu tím xanh vàng. Hẹn bạn ở Tập 3." |
| 3 | Bảng giá và quy tắc giao dịch | "Tím, xanh lơ, vàng trên bảng điện." → "Mỗi màu nói một điều." | Màu: tăng, giảm, tham chiếu, trần (tím), sàn (xanh lơ); biên độ HOSE ±7%, HNX ±10%, UPCoM ±15% (kiểm lại); lô chẵn 100, lô lẻ; ví dụ tính giá trần, sàn | "Đọc được bảng giá rồi, nhưng bấm nhầm loại lệnh là mua đắt. Hẹn bạn ở Tập 4." |
| 4 | Các loại lệnh | "Bấm nhầm một loại lệnh, mua đắt hơn cả giá bạn định." → "Bốn loại lệnh người mới cần biết." | LO tự chọn giá; MP, MTL, MOK, MAK (sàn nào có lệnh nào); ATO, ATC theo phiên; khung giờ các phiên; tình huống mua ATO giá mở cửa vọt lên | "Biết đặt lệnh rồi, có nên dùng tiền thật ngay không? Hẹn bạn ở Tập 5." |
| 5 | Tập giao dịch giả lập trước | "Lệnh đầu tiên đừng dùng tiền thật." → "Tập thế này trước đã." | Tài khoản ảo hoặc vốn rất nhỏ (lô lẻ); tập đặt lệnh, xem khớp, theo dõi biến động; nhật ký giao dịch: lý do mua, điểm bán dự tính, cảm xúc lúc đặt; khi nào chuyển sang tiền thật | "Tập đủ rồi, vốn thật nên chia vào mấy mã? Hẹn bạn ở Tập 6." |
| 6 | Không bỏ trứng vào một giỏ | "Dồn hết vào một mã, một tin xấu là mất nửa vốn." → "Chia vốn thế nào cho người mới?" | 3–5 mã cho người mới; trần tỷ trọng một mã; kết hợp nhóm doanh nghiệp lớn, ổn định và nhóm tăng trưởng; khác ngành để tránh rủi ro cùng chiều; ví dụ 100 triệu tự đặt | "Chia vốn rồi, nhưng một mã giảm mãi thì làm gì? Hẹn bạn ở Tập 7." |
| 7 | Cắt lỗ và chốt lời | "Lỗ 50% cần lãi bao nhiêu để hòa vốn?" → "100%. Vì thế phải đặt quy tắc trước khi mua." | Bảng lỗ X% cần lãi Y% để hòa (tự tính); mốc cắt lỗ nhiều người dùng 7–10% (không phải khuyến nghị); chốt lời từng phần; DCA: mua đều theo kỳ, khác bình quân giá xuống khi đang lỗ | "Quy tắc có rồi, vì sao lúc thị trường chạy mạnh ta vẫn phá luật? Hẹn bạn ở Tập 8." |
| 8 | Tâm lý và FOMO | "Cả nhóm khoe lãi, chỉ mình bạn đứng ngoài." → "Đó là lúc dễ mua sai nhất." | FOMO khi bảng điện xanh tím, hoảng sợ khi điều chỉnh mạnh; tin đồn hội nhóm; ba câu tự hỏi trước khi bấm lệnh; nhật ký cảm xúc; VN-Index 2022 để thấy ai bán ở đáy | "Muốn đi trước đám đông, phải đọc được dấu chân dòng tiền lớn. Seri 3 về Wyckoff bắt đầu ngay tập sau." |

**Cần quyết định:** tập 5 có nhắc Đầu tư giả lập, chơi thử của Paper2Pro không. Mặc định của skill là không quảng cáo (chỉ logo góc trang); marketing.md cũng ghi chỉ gắn link khi người lạ chơi thử được.

## Seri 3 – Đọc thị trường theo Wyckoff (10 tập)

Mục tiêu: đổi câu hỏi từ "giá mai lên hay xuống" sang "bằng chứng nói gì, xác suất bao nhiêu, sai thì rút ở đâu". Mỗi tập bám một chương khóa Wyckoff (`docs/wyckoff/`). Thuật ngữ giữ tiếng Anh, đọc kèm nghĩa tiếng Việt lần đầu. Tập 1 rút gọn từ video đã có `MXH-WyckoffChuong1` (12 trang, khoảng 5 phút 30, `scripts/mxh/wyckoff-chuong-1/`). Ảnh thật: chân dung Richard Wyckoff, Phố Wall đầu thế kỷ 20 (Commons, phạm vi công cộng).

| Tập | Chương | Chủ đề | Câu mở (dưới 3 giây) và hook | Trang chính | Chuyển tiếp 3 giây cuối |
|---|---|---|---|---|---|
| 1 | 1 | Đặt đúng câu hỏi | "Câu hỏi 'giá mai lên không' là câu hỏi sai." → "Người chuyên nghiệp hỏi khác." | Đoán theo mô hình rồi bấm lệnh; ba nhân chứng giá, khối lượng, thời gian; cùng cây nến đỏ khối lượng lớn ở đáy và ở đỉnh nghĩa khác nhau | "Muốn hỏi đúng, phải biết ai đang đứng sau giá. Hẹn bạn ở Tập 2." |
| 2 | 2 | Composite Man | "Có một 'người' mà bạn nên học cách nghĩ giống." → "Nhưng người đó không có thật." | Tổng hợp dòng vốn lớn, không phải ông trùm giật dây; họ nhìn hàng tồn, thanh khoản, rủi ro, chứ không nhìn giá; vì sao tổ chức không mua một lần được | "Dòng tiền lớn hành động theo ba quy luật. Hẹn bạn ở Tập 3." |
| 3 | 3 | Ba quy luật | "Giá tăng không phải vì tin tốt." → "Nó tăng vì một điều đơn giản hơn nhiều." | Cung cầu; nhân quả (tích lũy càng lâu, đợt đi càng xa); nỗ lực và kết quả (khối lượng lớn mà giá không đi là có chuyện) | "Ba quy luật ấy lặp lại thành một vòng bốn giai đoạn. Hẹn bạn ở Tập 4." |
| 4 | 4 | Chu kỳ bốn giai đoạn | "Mọi đợt tăng mạnh bắt đầu lúc chán nhất." → "Bốn giai đoạn của một con sóng." | Tích lũy, tăng giá, phân phối, giảm giá; mỗi giai đoạn ai mua ai bán, tâm lý đám đông; vẽ tay một chu kỳ minh họa | "Giai đoạn đầu tiên, tích lũy, bắt đầu từ phiên hoảng loạn nhất. Hẹn bạn ở Tập 5." |
| 5 | 5 | Tích lũy (1): PS, SC, AR, ST | "Phiên hoảng loạn nhất, đỏ sàn cả bảng." → "Lại thường là lúc có người mua nhiều nhất." | PS chặn lực bán đầu tiên; SC bán tháo khối lượng đột biến; AR bật lên vẽ trần range; ST thử lại đáy với khối lượng nhỏ hơn | "Range đã hình thành. Nhưng trước khi tăng, giá thường làm một cú lừa. Hẹn bạn ở Tập 6." |
| 6 | 5 | Tích lũy (2): Spring, Test, SOS, LPS | "Giá thủng đáy, ai cũng cắt lỗ." → "Ba phiên sau, giá quay lại như chưa có gì." | Spring rũ bỏ dưới hỗ trợ; Test khối lượng thấp; SOS vượt kháng cự khối lượng lớn; LPS điểm hỗ trợ cuối; điều kiện vô hiệu: thủng sâu, đóng cửa dưới đáy Spring | "Có gom thì có xả. Mặt bên kia của chu kỳ trông thế nào? Hẹn bạn ở Tập 7." |
| 7 | 6 | Phân phối | "Đỉnh không đến lúc tin xấu." → "Đỉnh đến lúc tin tốt nhất." | PSY, BC, AR, ST, UTAD (bẫy vượt đỉnh), SOW, LPSY; so sánh song song với tích lũy | "Mọi sự kiện ấy đều đọc bằng một công cụ: giá đi cùng khối lượng. Hẹn bạn ở Tập 8." |
| 8 | 7 | Giá và khối lượng | "Khối lượng tăng gấp đôi, giá không đi đâu cả." → "Đó chính là tín hiệu." | Nỗ lực và kết quả trên từng cây nến; nến rộng khối lượng nhỏ; nến hẹp khối lượng lớn; so với trung bình 20 phiên | "Đọc được nến rồi, vì sao ta vẫn mua ở đỉnh? Hẹn bạn ở Tập 9." |
| 9 | 8 | Tâm lý đám đông | "Bạn mua ở đỉnh không phải vì kém." → "Mà vì bạn là người bình thường." | Cảm xúc theo từng giai đoạn chu kỳ; FOMO ở phân phối, hoảng sợ ở SC; Composite Man đứng ngược đám đông thế nào | "Biết mình dễ sai, thì phải viết sẵn kế hoạch khi sai. Hẹn bạn ở tập cuối." |
| 10 | 9 | Khung quyết định, khi Wyckoff sai | "Mọi phương pháp đều có lúc sai." → "Người giỏi viết trước: sai ở đâu thì rút." | Bằng chứng → giả thuyết → độ tin cậy → phân bổ vốn → điều kiện vô hiệu → đánh giá lại; xác suất chứ không chắc chắn; nhãn đổi khi có dữ liệu mới | "Hết seri Wyckoff. Follow kênh để xem các seri tiếp theo nhé." |

Hình seri 3: sơ đồ vẽ tay ghi "sơ đồ minh họa", hoặc nến `DEMO` có nhãn sự kiện của engine (dữ liệu tổng hợp, không phải mã thật). Không dùng biểu đồ mã thật vì dự án chưa được hiển thị công khai dữ liệu thị trường (marketing.md).

## Seri Giải mã Wyckoff – Chương 2: Composite Man (8 tập)

Lập ngày 16/12/2026 theo danh sách của người sáng lập. Đào sâu chương 2 khóa Wyckoff
([chapter-02-composite-man.md](wyckoff/chapter-02-composite-man.md)), mỗi tập một câu hỏi đời thường dẫn tới một ý của
chương; khác Seri 3 (mỗi tập một chương). Mã tập `02.n` = chương 2, tập n. Phong cách Sổ tay giấy theo khuôn chung ở
trên (khung 0 có dải xanh ngọc, vùng an toàn, `SafeCaption`), dựng theo mẫu `src/compositions/mxh/GiaiMaWyckoff01.tsx`;
góc trên phải `Giải mã Wyckoff · Tập n`. Nến mô phỏng mã `DEMO` theo mục "Biểu đồ nến mô phỏng" của skill `/video-so-tay`.

| Tập | Tiêu đề TikTok | Nội dung nguồn | Mục trong chương 2 | Trạng thái |
|---|---|---|---|---|
| 02.1 | Có 10.000 tỷ vẫn khó mua cổ phiếu? | Composite Man, Liquidity | 2.1–2.3, 2.7, 2.21 | Đã dựng: `MXH-GiaiMaWyckoff01`, `scripts/mxh/giai-ma-wyckoff-01/` |
| 02.2 | Tại sao cá mập không muốn giá tăng quá sớm? | Inventory | 2.6 | Chưa viết kịch bản |
| 02.3 | Vì sao bạn luôn mua khi cổ phiếu đã tăng mạnh? | Retail Psychology | 2.17, 2.18 | Chưa viết kịch bản |
| 02.4 | Tại sao bạn thường bán đúng đáy? | Retail Psychology | 2.17, 2.19 | Chưa viết kịch bản |
| 02.5 | Cá mập kiếm tiền từ đâu? | Institutional Thinking | 2.20 (cùng 2.5, 2.9, 2.10) | Chưa viết kịch bản |
| 02.6 | Volume cực lớn nhưng giá không tăng, chuyện gì đang xảy ra? | Evidence, Hypothesis | 2.11–2.13 | Chưa viết kịch bản |
| 02.7 | Nếu có 100 tỷ, bạn sẽ phân bổ vốn thế nào? | Risk, Allocation | 2.8, 2.14, 2.15 | Chưa viết kịch bản |
| 02.8 | Bảy bước tư duy như một giám đốc quỹ | Composite Thinking Framework | 2.22, 2.23 (cùng 2.16) | Chưa viết kịch bản |

Thư mục mỗi tập: `scripts/mxh/giai-ma-wyckoff-0n/`, `public/mxh/giai-ma-wyckoff-0n/`. "Cá mập" trong tiêu đề là cách nói
đời thường của dòng vốn lớn; trong lời đọc nói rõ Composite Man là mô hình tư duy, không phải kẻ thao túng (2.2).

## Quy trình dựng một tập

1. Tạo `scripts/mxh/<seri>-<tap>/` (ví dụ `s1-01-lam-phat`), viết `nghien-cuu.md` với nguồn từng số, tìm ảnh thật trên Commons và ghi `nguon-anh.json`.
2. Viết `kich-ban.md` và `sceneN.txt`, trình duyệt.
3. Giọng, dựng, kiểm tra ảnh tĩnh, render theo `/video-so-tay`.
4. Mỗi seri một bộ màu nhấn riêng trong `PAPER` (giữ nền sổ tay) và một thẻ bìa chung để TikTok xếp thành danh sách phát.

Thứ tự đề xuất: dựng hết seri 1 rồi mới sang seri 2, 3, vì câu chuyển tiếp nối các tập theo đúng thứ tự.
