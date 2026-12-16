# Wyckoff Chương 1: các tập tiếp theo (từ phần còn lại của V3)

V4 (tập 1) chỉ dùng V3 trang 1, 3, 6 và một phần trang 4, 10. Phần kiến thức còn lại chia thành các tập 55–70 giây
cùng khuôn: hook có hình ngay khung đầu, một câu hỏi cho người xem đoán, hé lộ, quay lại tình huống, câu hỏi bình luận.
Lời đọc gốc ở `scripts/mxh/wyckoff-chuong-1/sceneN.txt`, nguồn ở `nghien-cuu.md` của V3.

| Tập | Tên làm việc | Hook gợi ý | Lấy từ V3 | Mục chương 1 |
|---|---|---|---|---|
| 2 | Ba nhân chứng | "Khối lượng tăng vọt: mua hay bán? Câu trả lời: chưa biết." | Trang 5 (giá, khối lượng, thời gian), một ý trang 2 (lối mòn đoán giá) | 2.1, 3.1–3.3 |
| 3 | Composite Man | "Có ông trùm giật dây giá cổ phiếu không?" | Trang 7 (dòng vốn lớn, hai ví dụ tăng mạnh chưa chắc khỏe / đi ngang chưa chắc yếu) | 4.1, 4.2 |
| 4 | Ba câu hỏi trước khi bấm lệnh | "Phiên giảm 5%, khối lượng gấp đôi: bạn làm gì đầu tiên?" | Trang 8 (điều gì xảy ra, tại sao, làm gì; ví dụ bác sĩ) | 5.1 (số ví dụ trong bài) |
| 5 | Nghĩ theo kịch bản | "Người chuyên nghiệp không nói 'chắc chắn tăng'." | Trang 4 (năm câu hỏi), trang 9 (nhiều kịch bản; con số 65/25/10 chỉ dùng nếu ghi rõ "ví dụ minh họa trong bài, không phải xác suất thực nghiệm", hoặc bỏ) | 2.3, 5.2 |
| 6 | Ba cấp độ câu hỏi | "Cấp 1 hỏi 'đây có phải Spring?'. Cấp 3 hỏi gì?" | Trang 10 | 5.3 |
| 7 | Vòng lặp quyết định | "Không làm gì cũng là một quyết định." | Trang 11, 12 (Wyckoff không phải quả cầu pha lê) | 6, 6.7, 7.1 |

Dựng mỗi tập bằng cấu trúc `src/compositions/mxh/WyckoffChuong1V4.tsx` (một trang liên tục, máy quay ảo, phụ đề
karaoke hai dòng, SFX `public/mxh/wyckoff-chuong-1-v4/sfx/`). Mỗi tập cuối video gợi tập sau một dòng.
