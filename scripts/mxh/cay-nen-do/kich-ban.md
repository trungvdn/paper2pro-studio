# "Cây nến đỏ": video vui, quay thật trên paper2pro.com

Không giọng đọc. Ba composition trong `src/compositions/mxh/`:

| Composition | Khung | Dài | Bản quay |
|---|---|---|---|
| `MXH-CayNenDo-Ngang` (`CayNenDoNgang.tsx`) | 1920×1080 | 70,9 giây | `public/mxh/cay-nen-do-ngang/` |
| `MXH-CayNenDo-Doc` (`CayNenDoDoc.tsx`) | 1080×1920 | 70,9 giây | dùng chung với bản ngang, cả hình lẫn tiếng |
| `MXH-CayNenDo` (`CayNenDo.tsx`) | 1080×1920 | 34,1 giây | `public/mxh/cay-nen-do/`, bản dọc đầu tiên, phân tích ngắn hơn, chưa có đồng hồ và chuỗi nến |

Đăng thì dùng hai bản đầu. Phần ngay dưới đây tả bản dọc đầu tiên, cũng là khung truyện chung.

Người chơi phân tích cực kỳ bài bản, tự tin 100%, đặt mua, rồi một cây nến đỏ rơi xuyên trang web. Cái cười nằm ở nhân vật tự tin
quá đà, không nằm ở ứng dụng: câu chốt là "May mà là tiền ảo", tức là nhờ tập ở Paper2Pro nên không mất đồng nào.

| Đoạn | Hình | Tiếng |
|---|---|---|
| Mở đầu | Trang VIX, thanh địa chỉ `paper2pro.com/co-phieu/VIX` sáng viền, chữ "Phân tích thật kỹ rồi mới mua" | Nhịp đếm nhẹ |
| Tua nhanh | Chỉ báo EMA, Volume Profile, RSI, MACD; vẽ Trading Range, hỗ trợ, xu hướng, đo biến động; 3 quy luật, Mức giá, Sự kiện, Đa khung; thanh "Độ tự tin" tăng dần | Nhạc dồn 150 nhịp/phút, tiếng bấm theo từng thao tác |
| Chốt | Viết lên biểu đồ "Kèo này chắc ăn!", độ tự tin 100% "Chắc như đinh đóng cột" | Chuông |
| Vào lệnh | Bảng giá, tìm VIX, bấm Mua VIX, màn Đặt lệnh, 1.000 cổ phiếu giá 10,20, Xác nhận đặt lệnh | Nhịp tim, dây căng dần, đứt ở cú bấm |
| Khoảng lặng | Khung đứng yên, máy quay lách rất chậm vào nến cuối, một mẩu nến đỏ nhú ra | Im hẳn, một tiếng "tích" |
| Nến rơi | Xuyên "Hỗ trợ 1", "Hỗ trợ 2", "Hỗ trợ cứng", "Tầng hầm B3", "Lõi Trái Đất", rồi tràn cả màn hình | Tiếng trượt, vỡ từng tầng, nổ |
| Kết | "Ơ…", "May mà là tiền ảo", logo, `paper2pro.com`, dòng ghi cây nến là vẽ thêm | Kèn buồn, rồi hợp âm sáng |

Câu có mục tiêu giá P&F trong tab 3 quy luật được làm mờ; số dư, danh mục và ảnh đại diện được che ngay lúc quay.
Ở bản ngang và bản dọc mới, `TaiKhoan.tsx` vẽ bù ô số dư và ảnh đại diện lên thanh trên cùng: số dư làm mờ (chữ số giả, không có số thật bên dưới),
ảnh đại diện là huy hiệu "Cáo" có sẵn trong app. Lúc nào hiện, lúc nào tối đi, `ghep.py --ngang` tự đo trên khung quay.

Không có phần Dự đoán (nút "Hiện hai kịch bản") theo yêu cầu người dùng.

## Dựng lại bản dọc đầu tiên

1. Mở Chrome với `--remote-debugging-port=9377 --user-data-dir=<hồ sơ riêng>`, tự đăng nhập paper2pro.com trong cửa sổ đó.
2. `python scripts/mxh/cay-nen-do/quay.py phan-tich --tam <tạm>`
3. `python scripts/mxh/cay-nen-do/quay.py dat-lenh --tam <tạm>` để thử, thêm `--apply` để đặt lệnh giả lập thật (hỏi trước, hủy ở Sổ lệnh sau khi quay).
4. `python scripts/mxh/cay-nen-do/ghep.py --tam <tạm>` rồi `python scripts/mxh/cay-nen-do/am_thanh.py`
5. `npx remotion render MXH-CayNenDo out/cay-nen-do/cay-nen-do.mp4`
   (`public/` nặng nên đóng gói lâu: chép `public/brand` và `public/mxh/cay-nen-do` sang một thư mục tạm rồi thêm `--public-dir=<thư mục đó>`)

Chỉ đổi chữ, hình đoạn kết, âm thanh thì bắt đầu từ bước 4; các bước 1 đến 3 chỉ cần khi quay lại thao tác.

## Bản ngang 16:9: thấy trọn giao diện

1920×1080. Composition `MXH-CayNenDo-Ngang` (`src/compositions/mxh/CayNenDoNgang.tsx`), dữ liệu ở `public/mxh/cay-nen-do-ngang/`.

- Trang quay ở cỡ 1680×872 (độ nét gấp đôi). "Tua nhanh" và "Độ tự tin" nằm trên thanh trình duyệt, không che trang.
- Mười giây đầu đi chậm: trang Thị trường, menu Công cụ, Phương pháp Wyckoff, gõ VIX trong Watchlist, ngắm trọn trang.
- Tua nhanh, phân tích từ khung lớn xuống khung nhỏ:
  1. Ba quy luật, mức giá, sự kiện, đa khung (ngày, tuần, tháng).
  2. Cất hai cột, mở biểu đồ toàn màn hình.
  3. Khung tuần: hai đường xu hướng, đo nhịp giảm từ đỉnh, ghi bối cảnh.
  4. Khung ngày: phóng to thu nhỏ, đi qua từng sự kiện Wyckoff.
  5. Trading Range 11,19 đến 14,65, Ice 11,19, nửa vùng 12,92, đường cung, đo ba nhịp sóng.
  6. Ghi chú bằng chứng: cao trào bán 22/07 (KL 2,38×), ST 09/10 (1,53×), LPSY 13,70 (KL tới 3,3×, nỗ lực lớn mà kết quả nhỏ), phá Ice 24/12 (1,67×).
  7. EMA 10/20, EMA 20/50, Volume Profile 40 mức, RSI, MACD; soi từng nến đầu tháng 11 và cuối tháng 12.
  8. "Kèo này chắc ăn!". Mọi bằng chứng đều nghiêng về giảm mà vẫn mua: miếng cười nằm ở người mua, không nằm ở ứng dụng.
- Số trong ghi chú lấy từ `/api/analysis/VIX` ngày 31/12/2026. Chỉ nói chuyện đã xảy ra, không có mục tiêu giá, không mở hai kịch bản.
- Đồng hồ "Từ lúc đặt lệnh" chạy ngay khi lệnh được nhận, có tiếng tích tắc và nhịp tim, rơi theo khi nến lao.
- Cú rơi đi hai chặng, mốc và số liệu sinh trong `ghep.py`:
  1. Giây thứ ba: 15 nến thật chạy tiếp ngay trên biểu đồ, từ 10,20 về 6,64, theo đúng dáng cú giảm tháng 7/2026 của VIX (mạnh tay hơn một chút, không phiên
     nào quá biên độ 7%). Biểu đồ tự đẩy sang trái, trục giá tự co, đường lệnh "Mua 1.000 @ 10.20" ở lại phía trên. Vẽ bằng `BieuDoRoi.tsx`, dựng lại từ 128 nến
     đọc trên khung quay (`tach_nen.py`), đặt chồng khít lên trang.
  2. Cao trào: cây kế tiếp giật vài nấc (`NHIP`), chạm "Hỗ trợ 1" sát đáy màn hình, hồi một chút rồi lao và tràn màn hình.
- Màn kết ghi rõ cú rơi là vẽ thêm, không phải giá thật của VIX.
- Dài 70,9 giây.
- Không gửi lệnh nào: `quay_ngang.py` trả lời yêu cầu đặt lệnh ngay trong cửa sổ quay, nên không phải hủy lệnh sau khi quay.

Dựng lại: mở Chrome như bước 1 ở trên, rồi

1. `python scripts/mxh/cay-nen-do/quay_ngang.py phan-tich --tam <tạm>` và `... dat-lenh --tam <tạm>` (thêm `--nhap` để chạy thử nhanh)
2. `python scripts/mxh/cay-nen-do/tach_nen.py --anh <tạm>/dat-lenh/0115.jpg` (khung trước lúc gõ giá), rồi `python scripts/mxh/cay-nen-do/ghep.py --tam <tạm> --ngang`
3. `python scripts/mxh/cay-nen-do/am_thanh.py --ngang`
4. `npx remotion render MXH-CayNenDo-Ngang out/cay-nen-do/cay-nen-do-ngang.mp4`

## Bản dọc 9:16 từ bản quay ngang

`MXH-CayNenDo-Doc`, cùng mốc thời gian nên dùng nguyên `am-thanh.wav` của bản ngang. Không cần quay lại.

- Thanh địa chỉ `paper2pro.com` ở trên cùng. Dưới nó là trọn giao diện, khung xanh chỉ chỗ đang soi; nửa dưới là kính phóng 1,62 lần đi theo con trỏ.
- Giữa hai nửa là dải "Độ tự tin", chỉ hiện trong đoạn tua nhanh.
- Con trỏ ghé thanh công cụ lấy bút thì kính đứng yên trên biểu đồ; đang gõ ghi chú thì kính dừng ở đó cho kịp đọc.
- Lệnh vừa được nhận thì nửa trên thu lại, biểu đồ chiếm cả màn hình cho chuỗi nến và cú lao.
- Chữ quan trọng nằm trong vùng an toàn của TikTok (thêm `--props` `{"vungAnToan": true}` để hiện viền kiểm tra).

Dựng lại: `npx remotion render MXH-CayNenDo-Doc out/cay-nen-do/cay-nen-do-doc.mp4`
