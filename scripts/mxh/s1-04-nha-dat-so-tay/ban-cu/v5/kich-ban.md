# Seri 1 Tập 4: Nhà đất, bản Sổ tay giấy (bản 5, chờ duyệt, 16/12/2026)

Phong cách Sổ tay giấy như Tập 1 (`S1Tap1.tsx`, `s1kit.tsx`). Người dùng yêu cầu: kể hậu quả Minh phải gánh rồi phân tích tình
huống ấy. Minh xuất hiện nhỏ (`MinhCard`) ở trang 2, 3, 5; phép tính là hình chính. Nguồn số thật:
[nghien-cuu.md bản V4](../s1-04-nha-dat-v4/nghien-cuu.md).

Mạch: hook → Minh nghĩ gì → hậu quả → sai lầm 1 → sai lầm 2 → 500 triệu mất ở đâu → cách làm đúng → sang Tập 5.

| Trang | Ý | Hình |
|---|---|---|
| 1 | Hook | Phòng trọ → căn hộ, tiền bay khỏi căn hộ, số "−500 triệu" đập xuống. Dải xanh: **MUA NHÀ 2 NĂM, MẤT GẦN 500 TRIỆU**; nhãn "Ví dụ tự đặt" |
| 2 | Minh nghĩ gì | Minh trong phòng trọ; ba thẻ: trọ 5, lương 25, để dành 500 triệu; mũi tên 5 triệu chuyển sang căn hộ; thanh vốn 500 triệu / vay 1,5 tỷ |
| 3 | Hậu quả | Dòng thời gian Năm 1 → Năm 2 → Bán nhà; lương 25 bị cột trả nợ 20,5 ăn gần hết, còn 4,5; Minh lo lắng; mộc **MẤT GẦN 500 TRIỆU** |
| 4 | Sai lầm 1 | Hai thẻ giải nghĩa Gốc 6,25 và Lãi 11,25; cột 17,5 cạnh cột trọ 5 |
| 5 | Sai lầm 2 | Mác "Ưu đãi 9%" gạch đi; dải 12–15% kim ở 12%; cột lên 20,5 |
| 6 | Mất ở đâu | Hóa đơn: lãi hai năm 300 + lỗ giá nhà 200 = 500; bên cạnh "ở trọ hai năm: 120"; mốc giá rao −13% |
| 7 | Ba việc | Ba thẻ, mỗi thẻ có số của Minh: 20,5 so với 25; vay 850 triệu → trả 12 triệu; dự phòng 6 tháng; nhãn "Lưu lại trước khi vay" |
| 8 | Kết, sang Tập 5 | Căn nhà đặt trên chữ "thu nhập"; tờ trái phiếu trượt vào; nút + Theo dõi |

Lời đọc: `scene1.txt` … `scene8.txt`.

## Phép tính (tình huống giả định: căn 2 tỷ, vay 1,5 tỷ, 20 năm, gốc đều, lãi theo dư nợ giảm dần)

| Câu | Cách tính (triệu đồng) |
|---|---|
| Năm đầu 17,5/tháng | gốc 1.500 ÷ 240 = 6,25; lãi 1.500 × 9% ÷ 12 = 11,25 (tháng đầu) |
| Năm thứ hai hơn 20/tháng | lãi 1.425 × 12% ÷ 12 = 14,25; + 6,25 = 20,5; lương còn 25 − 20,5 = 4,5 |
| Lãi hai năm khoảng 300 | 131,9 + 166,9 = 298,8 |
| Lỗ giá nhà 200 | 2.000 × 10% (mức giảm giả định) |
| Mất gần 500 | bỏ ra 500 + gốc 150 + lãi 298,8 = 948,8; bán 1.800 − nợ 1.350 = cầm về 450; chênh 498,8 |
| Ở trọ hai năm 120 | 5 × 24. So với ở trọ, Minh thiệt hơn khoảng 379 |
| Vay chừng 850, trả khoảng 12 | 850 ÷ 240 + 850 × 1% = 12,0 |

"Một nửa thu nhập" và "6 tháng" là gợi ý của tác giả, không phải chuẩn chính thức. Chưa tính phí bán nhà, phí trả nợ trước hạn,
thuế, phí quản lý. Ghi trên hình: "Tình huống giả định", "So với ở trọ: thiệt hơn khoảng 380 triệu".
