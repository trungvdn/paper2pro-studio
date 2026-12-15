# Series "Hành trình của Minh": định vị

Chốt ngày 15/12/2026 (người sáng lập đề xuất, đã đồng ý). Tài liệu này chỉ áp dụng cho series Minh, một dòng nội dung trong nhiều dòng của Studio (xem CLAUDE.md, mục Phạm vi nội dung).

## Định vị

Paper2Pro không là kênh giảng tài chính bằng animation. Paper2Pro là **series phim hoạt hình ngắn về hành trình trưởng thành tài chính của Minh**: từ người chưa biết đầu tư, qua những sai lầm người trẻ hay gặp, từng bước học và rèn kỷ luật, tiến tới đầu tư chuyên nghiệp.

Hợp với tên thương hiệu: **Paper** (giao dịch giả lập, sai không mất tiền thật) → **Pro** (chuyên nghiệp).

## Khẩu hiệu

Người sáng lập đề xuất: *"Từ đồng tiền đầu tiên đến nhà đầu tư chuyên nghiệp."*

Hai vấn đề cần xử lý trước khi dùng công khai:

1. "Đồng tiền đầu tiên" gợi tiền thật, trong khi Paper2Pro bắt đầu bằng giấy (giả lập).
2. Câu có thể bị đọc như lời hứa "học là thành chuyên nghiệp", nhạy cảm với nội dung tài chính.

Phương án thay thế, giữ ý gốc:

| Phương án | Ghi chú |
|---|---|
| Từ trang giấy đầu tiên đến nhà đầu tư chuyên nghiệp | Giữ nguyên cấu trúc, đúng thương hiệu (khuyến nghị) |
| Học trên giấy. Vững khi vào đời thật. | Ngắn, nhấn mạnh an toàn |
| Từ đồng tiền đầu tiên đến nhà đầu tư chuyên nghiệp | Bản gốc, chỉ dùng nếu chấp nhận hai điểm trên |

**Đã chốt (15/12/2026): "Từ trang giấy đầu tiên đến nhà đầu tư chuyên nghiệp".**

## Nguyên tắc nội dung

1. **Truyện là lớp bọc, bài học là lõi.** Mỗi tập có một tình huống của Minh, một sai lầm hoặc một khoảnh khắc hiểu ra, và một bài học ghép với bài trong khóa (Nhập môn, Cơ bản, Wyckoff). Video bài giảng dài trong app vẫn là phần giải thích sâu.
2. **Sai lầm có thật, hậu quả trên giấy.** Minh thua, FOMO, theo đám đông, không cắt lỗ... trong giao dịch giả lập của app. Không dựng cảnh mất tiền thật, nợ, vay ký quỹ như hình mẫu.
3. **Không hứa kết quả.** Không "làm theo Minh sẽ giàu/thành chuyên nghiệp". Minh có lúc thua, có lúc đứng ngoài thị trường. Kết mùa là kỷ luật và hiểu rủi ro, không phải lợi nhuận.
4. **Ràng buộc chung giữ nguyên** ([marketing.md](marketing.md#ràng-buộc-nội-dung)): không nêu mã cổ phiếu, không khuyến nghị mua bán, số liệu thật có nguồn, ví dụ tự đặt ghi rõ. Mỗi tập có dòng cố định: "Nội dung giáo dục, không phải khuyến nghị đầu tư".
5. **Nhất quán nhân vật.** Chỉ dùng Minh theo `assets/characters/minh/README.md` (hoodie xanh đen, logo ngôi sao). Nhân vật phụ (mentor, bạn, người thân) thêm dần, mỗi người một vai rõ.
6. **Đo rồi mới mở rộng.** Thử 3 tập, đối chiếu retention và lượt theo dõi ([analytics/](../analytics/README.md)) trước khi cam kết cả mùa.

## Cung bậc của Minh

| Chặng | Trạng thái | Sai lầm tiêu biểu | Dấu hiệu trưởng thành |
|---|---|---|---|
| 1. Chưa biết gì | Tiền nằm yên, nghe theo người khác | Tiền mất giá không hay, FOMO vàng, tin lãi cao | Biết hỏi "tiền mình nên đi đâu?" |
| 2. Tập đọc thị trường | Mở app giả lập, mua bán thử | Mua theo tin đồn, không cắt lỗ, dồn vốn một mã | Biết đọc doanh nghiệp, đặt kế hoạch trước khi vào lệnh |
| 3. Kỷ luật | Dùng Wyckoff, ghi nhật ký | Đoán đáy đoán đỉnh, vào lệnh theo cảm xúc | Chờ tín hiệu, chấp nhận đứng ngoài |

## Quan hệ với nội dung đã có

- Ba seri trong [tiktok-series.md](tiktok-series.md) trở thành ba chặng của Mùa 1 (xem [episodes/minh-hanh-trinh/mua-1.md](../episodes/minh-hanh-trinh/mua-1.md)). Các tập đã dựng (Seri 1 tập 1–3) giữ nguyên làm nội dung nền; Minh xuất hiện thêm ở mở và kết tập.
- Khóa học trong app (`P2P_APP_COURSE_DIR`) không đổi: video bài giảng vẫn theo `pipeline/app_contract.py`.
- Phong cách hình ảnh: **Tranh kể chuyện** (`src/cartoon/`, tranh sinh bằng `pipeline/cartoon_images.py`, Gemini tốn phí nên luôn `--dry-run` trước). Chốt 15/12/2026. Sổ tay giấy (`src/paper/`) vẫn dùng cho video kiến thức đã có.
