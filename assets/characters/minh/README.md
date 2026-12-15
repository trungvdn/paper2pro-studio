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

Khi đã có `public/characters/minh/hero.png`, render intro với ảnh thật:
`npx remotion render Paper2Pro-Intro out/paper2pro-intro.mp4 --props='{"minhReady":true}'`.
