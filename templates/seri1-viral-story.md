# Khuôn sản xuất Seri 1: Viral Financial Storytelling

Chuẩn hóa từ Tập 4 Nhà đất (`MXH-S1Tap4`, 15/12/2026). Áp dụng cho Tập 5, 6 và khi làm lại Tập 1–3 của Seri 1 "Tiền của
bạn nên đi đâu?". Quy trình kỹ thuật (giọng, dựng, kiểm tra, render) vẫn theo skill `/video-so-tay`; ràng buộc chung theo
`docs/tiktok-series.md`, `docs/series-minh.md`.

## Thay đổi 16/12/2026 (người dùng yêu cầu, ưu tiên hơn mọi mục bên dưới)

- **Phong cách:** Sổ tay giấy như Tập 1 Lạm phát (`S1Tap1.tsx`), không dùng phong cách V4 cho tập mới.
- **Nhân vật Minh:** không phải nhân vật mặc định. Dùng Minh khi kịch bản cần ví dụ có nhân vật: kể tình huống, hậu quả Minh
  gánh chịu, rồi phân tích từng sai lầm. Được kể Minh mất tiền, với nhãn "Tình huống giả định" và phép tính đầy đủ.
- **Viết cho người mới:** mỗi trang một ý, câu sau nối câu trước. Nêu con số thì kèm cách tính; từ chuyên môn giải nghĩa ngay
  lúc đọc ("lãi thả nổi, nghĩa là lãi lên xuống theo thị trường").
- **Danh sách câu hỏi, lời khuyên:** không chỉ liệt kê. Mỗi mục phải nói cách làm và có ví dụ bằng số.
- **Mở đầu và chuyển trang:** trang 1 là một câu nghịch lý ngắn, chạm nỗi sợ mất tiền. Trang 2 đặt
  người xem vào tình huống quen thuộc ("Bạn đang ở trọ, tiết kiệm được 500 triệu...") kèm một câu hỏi, rồi phân tích. Câu đầu mỗi trang nối ý trang
  trước bằng lý do hoặc kết quả ("Có số thu rồi, Minh đem so với tiền lãi"), không mở trang nào cũng bằng câu hỏi. Trang cuối
  khép lại nghịch lý của trang 1.
- **Người dẫn chuyện AI:** tạm không dùng (người dùng yêu cầu 17/12/2026), xem skill `/video-so-tay`.
- Cần thêm thời lượng để giải thích thì được vượt khung 60–90 giây.

## Năm yếu tố

| Yếu tố | Yêu cầu bắt buộc |
|---|---|
| 1. Hook | Viết **3 phiên bản**: nghịch lý, con số bất ngờ, tình huống mất tiền. Câu đầu đọc dưới 3 giây có số hoặc nghịch lý, kết bằng câu hỏi bỏ ngỏ. Không chào, không tên seri, không intro logo. Khung 0 có hình minh họa và dải xanh tiêu đề trùng ý câu mở |
| 2. Audience insight | Đổi kiến thức thành tình huống của sinh viên, người mới đi làm, vốn nhỏ: so với **lương bình quân** (Cục Thống kê), số tiền cụ thể mỗi tháng, câu hỏi họ thật sự lo |
| 3. Storytelling | Minh là nhân vật chính. Năm nhịp: đặt Minh vào tình huống → kỳ vọng → **cú lật** (có thật, có nguồn) → cao trào (con số đau) → bài học. Minh không mất tiền thật: phát hiện trên giấy, hoặc chọn chưa làm. Mỗi 2–4 giây một thay đổi hình có nghĩa, mốc bám lời đọc (`useCue`) |
| 4. Visual identity | Chỉ dùng kit Sổ tay giấy + `s1kit.tsx` + `s1story.tsx`, màu `PAPER`. Mỗi trang một ý, một hình chính; không gạch đầu dòng kiểu slide. Số thật có dòng nguồn, số minh họa có nhãn `ExampleTag` |
| 5. Engagement | Một câu **đáng lưu** (`SaveCard`), một **câu hỏi bình luận** mở (`CommentBubble`, không trắc nghiệm), 3 giây cuối **chuyển tập** + Theo dõi (`NextEpisode`) |

## Khung 7 trang (60–90 giây)

| Trang | Nhịp | Thời lượng | Thành phần |
|---|---|---|---|
| 1 | Hook | 3–6 s | Hình chủ đề + `TitleBand` + dấu hỏi lớn, mộc `cop` ở câu hỏi |
| 2 | Đặt Minh vào tình huống | 8–10 s | `MinhCard` (thac_mac → vui), số vốn (`Piggy`), mục tiêu, `SplitBar`, lời người khác (`Thought`) |
| 3 | Kỳ vọng | 10–12 s | Giấy note phép tính (`Sheet` sticky), `MoneyCols`, Minh `dong_y`; kết bằng câu treo ("Minh khựng lại") |
| 4 | Cú lật, cao trào | 18–22 s | `RangeStrip` số thật, `MoneyCols` chồng khúc, `Stamp` + `useImpact` con số đau, so lương (`Envelope`), Minh `lo_lang` |
| 5 | Rủi ro thứ hai | 10–12 s | Một số thật có nguồn, hình đếm (biểu tượng tô màu), mộc ngắn |
| 6 | Bài học + câu hỏi | 14–18 s | `SaveCard`, `Checklist` 3 câu, `CommentBubble`, Minh `y_tuong` |
| 7 | Chuyển tập | 7–9 s | `NextEpisode` (hình tập này → tập sau), Minh vui. **Không** ghi dòng "Giọng đọc AI · Nội dung giáo dục..." (người dùng yêu cầu 16/12/2026) |

Câu đầu mỗi trang nối câu cuối trang trước ("Hụt quá thì bán nhà?").

## Thành phần (`src/compositions/mxh/s1story.tsx`)

| Thành phần | Dùng cho |
|---|---|
| `MinhCard({ beats, x, y, width })` | Minh trong khung ảnh dán, đổi biểu cảm theo mốc lời đọc (ảnh ở `public/characters/minh/`) |
| `Thought` | Bong bóng suy nghĩ, lời người khác |
| `MoneyCols` | Cột đứng thu chi, khúc chồng (lãi + gốc), tổng ở đỉnh; cột chạy thì im |
| `SplitBar` | Tỷ lệ hai phần (vốn tự có / vay) |
| `RangeStrip` | Khoảng giá trị có nguồn và kim chỉ giá trị chọn để tính |
| `SaveCard`, `Checklist`, `CommentBubble`, `NextEpisode` | Engagement |
| `ExampleTag` | Nhãn "Ví dụ tự đặt" |
| `useCounter` | Số đếm chạy |
| `HouseIcon`, `TowerIcon`, `Piggy`, `Envelope`, `CalendarFlip`, `BondIcon`, `Hourglass` | Hình vẽ tay |

Từ `s1kit.tsx`: `makePage(tập)`, `Top`, `TitleBand`, `SafeCaption`, `SafeSource`, `FollowButton`, `useDrift`, `useGrow`.
Thêm hình mới thì đặt ở `s1story.tsx` để tập sau dùng lại.

## Âm thanh

Nhạc nền `nhac_nen.py --length <giây>` volume 0,6. `cop` cho mộc, `lat-the` thẻ hiện, `khoanh` khoanh số, `da-quang`
tô câu đáng lưu, `buoc-1/2/3` checklist (có sẵn trong `Checklist`), `vuot-giay` đổi hình, `ting` nút Theo dõi. Cột, dải
số chạy thì im. Không `tich.wav`, không `giam-gia.wav`.

## Kiểm tra số liệu (bắt buộc, không chấm điểm, sai là sửa)

- [ ] Mọi số thật có nguồn đã đọc tận trang gốc trong `nghien-cuu.md` (báo, ngày, link).
- [ ] Số tự tính ghi cách tính; số minh họa có `ExampleTag` và dòng nguồn ghi "ví dụ tự đặt".
- [ ] Ví dụ minh họa không bị hiểu thành số thật (ví dụ: căn 2 tỷ không phải giá trung bình Hà Nội).
- [ ] Tiêu đề, hook đúng với nội dung, không phóng đại ("mất gần một nửa" phải khớp số).
- [ ] Không cam kết lợi nhuận, không nói giá sẽ tăng/giảm, không khuyên mua bán, không nêu mã, không xếp hạng kênh.
- [ ] Minh không thua tiền thật, không làm mẫu vay nợ.

## Chấm điểm trước render (thang 100, ngưỡng 85)

Chấm hai lần: kịch bản (trước khi tạo giọng) và video (sau ảnh tĩnh). Dưới 85 thì sửa mục thấp nhất rồi chấm lại.

| Tiêu chí (20 điểm) | 20 | 15 | 10 |
|---|---|---|---|
| Hook | Số hoặc nghịch lý trong 3 giây, câu hỏi chỉ có lời giải ở cuối, hình khung 0 khớp | Có số nhưng câu hỏi yếu hoặc lộ đáp án | Mở bằng định nghĩa, lời chào |
| Audience insight | So với lương, tiền mỗi tháng, câu hỏi thật của người trẻ | Có ví dụ đời thường nhưng chưa chạm túi tiền | Chỉ kiến thức lý thuyết |
| Storytelling | Minh có mục tiêu, cú lật có thật, cao trào, lựa chọn, bài học | Có Minh nhưng đi thẳng một chiều | Liệt kê ưu nhược |
| Visual identity | Mỗi 2–4 giây một thay đổi có nghĩa, đúng kit, không chữ đè, không slide | Có chỗ đứng hình quá 5 giây hoặc chữ dày | Trông như slide |
| Engagement | Câu đáng lưu + câu hỏi bình luận mở + chuyển tập | Thiếu một | Thiếu hai |

Ghi bảng điểm vào cuối `kich-ban.md` của tập.

## Thư mục một tập

```
scripts/mxh/s1-0N-<chu-de>/   nghien-cuu.md, kich-ban.md (3 hook, bảng trang, điểm), scene1..7.txt, phat-am.txt
public/mxh/s1-0N-<chu-de>/    sceneN.mp3/.wav (R2, không commit), sceneN.json (commit), nhac-nen.wav
src/compositions/mxh/S1TapN.tsx  chép cấu trúc S1Tap4.tsx; đăng ký MXH-S1TapN và MXH-S1TapN-Mau trong Root.tsx
```

## Sau khi đăng

Nhập số liệu thật vào `analytics/` và so với mục tiêu thử nghiệm (KPI đề xuất, không phải chuẩn chính thức): xem qua
3 giây 70%, thời lượng xem trung bình 60%, xem hết 35%, chia sẻ 2%, lưu 3%. Hook nào thắng thì ghi vào `memory/` để tập
sau dùng.
