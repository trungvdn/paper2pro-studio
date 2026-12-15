# Nhân vật Minh

Bảng thiết kế gốc (15/12/2026): Minh, 20–25 tuổi, sinh viên / người mới đi làm, vai trò người bạn đồng hành giải thích
tài chính đơn giản. Hoodie xanh đen có logo Paper2Pro, quần xám, giày trắng, balo. Bảng thiết kế vẽ logo trên áo là ba cột xanh,
khác logo ngôi sao chính thức (`public/brand/logo-paper2pro-mark.png`): khi vẽ lại ảnh Minh nên dùng logo ngôi sao.

## Đặt file ở đâu

| File | Vị trí | Git |
|---|---|---|
| Bảng thiết kế gốc (character sheet) | `assets/characters/minh/source/minh-character-sheet.png` | không (R2) |
| Ảnh cắt nền trong suốt dùng trong video | `public/characters/minh/<khóa>.png` | có nếu < 1 MB |

Tên file khớp khóa trong `src/characters/minh/profile.ts`:

- Góc nhìn: `view_front`, `view_side`, `view_back`
- Biểu cảm: `thac_mac`, `vui`, `ngac_nhien`, `lo_lang`, `quyet_tam`, `dong_y`
- Hoạt cảnh: `hero`, `doc_sach`, `laptop`, `phan_tich`, `y_tuong`, `vang`

## Ảnh đã cắt (15/12/2026)

Cả 15 ảnh trong `public/characters/minh/` sinh bằng `python scripts/characters/cut_minh.py` từ bảng thiết kế: cắt theo
khung, tách nền (không dùng AI: loang nền từ mép, nét viền đen chặn), làm mềm mép, và **thay logo ba cột bằng logo ngôi
sao chính thức** trên ngực áo hero (kèm chữ Paper2Pro), lưng áo (`view_back`), nắp laptop (`hero`, `laptop`).
Thêm `--preview <file.png>` để xem lưới trên nền sáng và nền tối. Ảnh phóng 3 lần (hero 1,4 lần để dưới 1 MB) nên hơi mềm.

Giới hạn đã biết:
- Ảnh bán thân (biểu cảm) có mép thẳng ở chỗ hình bên cạnh chạm nhau trên bảng gốc.
- Logo nhỏ trên bìa sách (`doc_sach`) chưa thay.
- Bản vẽ lại ở độ phân giải cao (nền trong suốt sẵn) sẽ đẹp hơn; khi có thì đặt đè cùng tên file.
