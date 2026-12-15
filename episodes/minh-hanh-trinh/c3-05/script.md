# c3-05: Bắt đáy và phiên hoảng loạn (tập thử C)

Bản nháp chờ duyệt, 15/12/2026. Chặng 3, bám Seri 3 Tập 5 (tích lũy 1: PS, SC, AR, ST) và chương 5 khóa Wyckoff (`docs/wyckoff/`). Nhân vật mới: thầy Bảo.

- Nhân vật: Minh, thầy Bảo (nhà đầu tư lâu năm, dạy Wyckoff).
- Phong cách: Tranh kể chuyện, một giọng kể. Khoảng 80 giây.
- Sai lầm: đoán đáy ngay phiên bán tháo đầu tiên rồi thua. Bài học: Selling Climax (đỉnh điểm bán tháo) mới là một bằng chứng; cần Automatic Rally (bật tự động) và Secondary Test (thử lại đáy khối lượng thấp hơn) trước khi tin rằng lực bán yếu đi; luôn có điều kiện vô hiệu viết sẵn.
- Hình: sơ đồ vẽ tay ghi "sơ đồ minh họa", hoặc nến `DEMO` (dữ liệu tổng hợp, `wyckoff/synthetic.py`); không dùng mã thật.
- Thuật ngữ Wyckoff giữ tiếng Anh, đọc kèm nghĩa tiếng Việt lần đầu (theo `config/pronunciation.yaml`).
- Dòng cố định cuối: "Nội dung giáo dục, không phải khuyến nghị đầu tư."
- Dải tiêu đề khung 0: **PHIÊN ĐỎ SÀN CẢ BẢNG, CÓ PHẢI ĐÁY?**

## Lời kể

1. Thị trường đỏ sàn cả bảng. Khối lượng vọt lên gấp bốn lần bình thường. Minh nhìn giá rơi mà ngứa tay: chắc đây là đáy rồi, mua thôi!
2. Minh vào lệnh ngay phiên đó, trên tài khoản giả lập. Hôm sau giá bật lên một chút, rồi phiên sau lại rơi tiếp. Minh thua.
3. Thầy Bảo xem biểu đồ, hỏi: "Em dựa vào bằng chứng nào để nói đây là đáy?" Minh ấp úng: giá rơi mạnh quá, em nghĩ hết rơi rồi.
4. Thầy vẽ bốn điểm lên giấy. Một, Selling Climax: bán tháo cực mạnh, khối lượng lớn nhất. Đây mới chỉ là lúc lực bán dồn vào, chưa phải lúc lực bán cạn.
5. Hai, Automatic Rally: giá bật lên vì lực bán tạm hết, vẽ ra trần của vùng đi ngang. Ba, Secondary Test: giá quay lại thử đáy, nếu khối lượng nhỏ hơn hẳn, lực bán đang yếu đi.
6. "Em mới thấy điểm đầu tiên mà đã vào lệnh," thầy nói. "Người ta mua khi có đủ bằng chứng, và viết trước: giá thủng chỗ nào thì thừa nhận mình sai."
7. Minh mở nhật ký, ghi: lần sau đợi đủ bằng chứng, viết sẵn điểm sai trước khi đặt lệnh. Chưa có tín hiệu thì đứng ngoài cũng là một quyết định.
8. Vậy sau Secondary Test, giá thường làm gì? Hẹn bạn ở tập sau. Follow kênh để xem tiếp nhé!

## Danh sách tranh

| # | Cue | Tranh | Biểu cảm Minh |
|---|---|---|---|
| 1 | "đỏ sàn cả bảng" | Bảng điện đỏ, cột khối lượng vọt cao, Minh toát mồ hôi | ngac_nhien |
| 2 | "Minh vào lệnh" | Nến DEMO bật nhẹ rồi rơi tiếp, màn hình lỗ, "sơ đồ minh họa" | lo_lang |
| 3 | "Thầy Bảo xem" | Thầy Bảo chống cằm nhìn biểu đồ, Minh ấp úng | thac_mac |
| 4 | "Selling Climax" | Sơ đồ nến DEMO: SC đánh dấu, khối lượng lớn nhất | phan_tich |
| 5 | "Automatic Rally" | Sơ đồ thêm AR (bật lên), ST (thử lại đáy khối lượng nhỏ) | phan_tich |
| 6 | "mới thấy điểm đầu tiên" | Thầy chỉ vào bốn điểm, trong đó chỉ một điểm sáng | dong_y |
| 7 | "mở nhật ký" | Trang nhật ký: "đủ bằng chứng", "điểm sai viết trước" | quyet_tam |
| 8 | "sau Secondary Test" | Sơ đồ dừng ở ST, dấu hỏi, dòng "Hẹn bạn ở tập sau", nút Theo dõi | y_tuong |

## Cần kiểm lúc dựng

- Định nghĩa SC, AR, ST đúng theo `docs/wyckoff/` chương 5; "khối lượng gấp bốn lần" là ví dụ tự đặt.
- Đây là mô tả khung phân tích, không phải tín hiệu mua; giữ câu "xác suất, không chắc chắn".
- Thầy Bảo cần thiết kế hình (chưa có).
