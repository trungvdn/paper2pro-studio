# Báo cáo tách Paper2Pro Studio (15/12/2026)

Nguồn: `C:\Backend Engineer\wyckoff_agent` (GitHub `trungvdn/wyckoff-agent`), nhánh `improve/quy-tac-ban-so-lenh`,
commit `a2f4c4b`, **kèm thay đổi chưa commit** trong `remotion/` (Root.tsx, paper/kit.tsx, paper/look.ts, public/mxh/fpt,
kinh-te-viet-nam, pnj, pnj-ngan) và `docs/tiktok-series.md`. Giai đoạn 1 **chỉ sao chép**: repo ứng dụng không bị sửa,
xóa hay commit gì.

> Bản nháp đầu tiên dựng nhầm từ bản sao cũ `C:\Users\Admin\Documents\ChatGPT\wyckoff_agent` (commit `c7dda0a`, thiếu
> video mạng xã hội, Tranh kể chuyện, Sổ tay). Studio hiện tại đã dựng lại từ repo thật ở trên.

## 1. Audit (baseline trước khi tách)

| Hạng mục | Kết quả |
|---|---|
| Git history app | 34 MB (`size-pack`), 14.124 object |
| Video/audio trong Git history | **không có** video; 2 file âm thanh nhỏ (giọng mẫu 184 KB, tiếng vỗ tay 220 KB) |
| Rác trong history | `node_modules/` ở gốc repo và log `.playwright-mcp/` (file lớn nhất 2,9 MB); ảnh `dong-yen/anh/plaza.jpg` 1,5 MB, `hansatsu.jpg` 1,1 MB |
| `remotion/out/` (render) | **4,2 GB**, 117 mục (55 mp4 ở gốc, các thư mục `bundle-*` 420–470 MB) — đã ignore |
| `remotion/public/` | 540 MB, trong đó 508 MB video/audio (đã ignore); ảnh 29 MB |
| `remotion/node_modules/` | 1,6 GB |
| `remotion/src` + `scripts` | 1,4 MB + 1,5 MB |
| Ảnh Docker production | **không chứa Remotion**: image API dùng allowlist `.dockerignore`, image web chỉ build `web/` |
| Dependency video trong app production | không (`web/package.json`, `requirements-prod.txt` không có Remotion, ffmpeg) |

Kết luận: dung lượng tăng nhanh đến từ file render, audio và `node_modules` trên máy (khoảng 6,3 GB trong `remotion/`),
**không** từ Git. Render không ảnh hưởng hiệu suất production vì Remotion không vào image deploy; nó chỉ chiếm ổ đĩa,
CPU, RAM của máy phát triển trong lúc render.

### Điểm nối giữa hai hệ thống

| Điểm nối | Xử lý trong Studio |
|---|---|
| `scripts/nhap_mon_video.py` import `wyckoff.course_video`, `wyckoff.web.store.Settings` | Logic định dạng chép thành `pipeline/app_contract.py`; thư mục đích qua `P2P_APP_COURSE_DIR`. Đối chiếu: giống app trên 446 file cảnh thật |
| `scripts/marketing_week.py` import `wyckoff.marketing`, `wyckoff.course_video` | `wyckoff/marketing.py` chuyển thành `pipeline/marketing.py` (chỉ khác dòng import), test `tests/test_marketing.py` đi theo |
| `config/symbols.csv` (tên công ty cho caption) | chép bản hiện tại sang `config/` (dữ liệu công khai) |
| `remotion/scripts/record_paper_demo.py` import `wyckoff.mfa.totp` | Hàm TOTP RFC 6238 chép tại chỗ (đối chiếu trùng với app) |
| `remotion/scripts/seed_paper_demo.py` ghi thẳng database app | **Không chép**: công cụ nội bộ của app, ở lại app |
| `tts_gemini.py`, `cartoon_images.py` đọc `WYCKOFF_GEMINI_API_KEY` ở `.env` của app | Đọc `.env` của Studio, `P2P_GEMINI_API_KEY` (nhận tạm tên cũ) |
| Tab Video đọc `<course_dir>/video/<bài>.{mp4,vtt,json}` | Giữ nguyên định dạng, `tests/test_app_contract.py` khóa định dạng |
| `web/components/paper/GuideVideo.tsx` đọc `web/public/videos/` | Giữ nguyên, chép tay (không commit) |
| `wyckoff/course_video.py`, `scripts/build_video.py` (video theo slide, chụp `/khung-slide`) | **Ở lại app**: gắn với slide khóa học |

## 2. Kiến trúc trước và sau

Trước: một repo; `remotion/` là project npm con; script điều phối ở `scripts/`, cấu hình `config/video.yaml`,
`config/marketing.yaml`, skill `dung-video`, `gemini-tts`, `video-so-tay`.

Sau (giai đoạn 1): `paper2pro-studio` là repo Git riêng ở `C:\Users\Admin\Documents\ChatGPT\paper2pro-studio` (15/12/2026 chuyển sang `C:\Backend Engineer\paper2pro-studio`, cạnh `wyckoff_agent`), chưa có
remote. App giữ nguyên tên, deploy và `remotion/` cho tới khi bạn duyệt giai đoạn 3.

## 3. File đã sao chép sang Studio

| Từ app | Sang Studio |
|---|---|
| `remotion/*` trừ `node_modules`, `out` (gồm 508 MB audio/video nguồn, không commit) | gốc repo |
| `scripts/dung_video.py`, `nhap_mon_video.py`, `marketing_week.py`, `cartoon_images.py` | `pipeline/` |
| `wyckoff/marketing.py`, `tests/test_marketing.py` | `pipeline/marketing.py`, `tests/` |
| `config/video.yaml`, `pronunciation.yaml`, `marketing.yaml`, `symbols.csv` | `config/` |
| `.claude/skills/dung-video`, `gemini-tts`, `video-so-tay` | `.claude/skills/` |
| `docs/marketing.md`, `docs/tiktok-series.md` | `docs/` |
| `web/public/images/logo-paper2pro-wordmark-light.png` | `public/brand/` |

Thương hiệu: Studio chỉ dùng logo Paper2Pro chính thức (`src/components/Paper2ProLogo.tsx` với 3 ảnh
`logo-paper2pro-mark.png`, `-wordmark.png` chữ sáng cho nền tối, `-wordmark-light.png` chữ tối cho nền sáng). Video bài
học trước đây mặc định logo Mamola nay mặc định Paper2Pro; `MamolaLogo.tsx` và ảnh Mamola không có trong Studio (vẫn còn
trong app).

Thêm mới: nhân vật Minh (`src/characters/minh/`, composition `Paper2Pro-Intro`); `scripts/storage/` (manifest, upload
R2, cleanup, đều dry-run mặc định); `analytics/schema.sql`; khung `automation/tiktok`, `memory/`, `episodes/`;
`.gitignore`, `.env.example`, `requirements.txt`, `CLAUDE.md`, CI, test Python.

## 4. Kết quả kiểm tra

| Kiểm tra | Kết quả |
|---|---|
| `npm ci` (lockfile riêng, 247 gói) | đạt, 28 s, `node_modules` 379 MB (app: 1,6 GB do tích lũy) |
| `tsc --noEmit` | đạt |
| `pytest tests` | 15/15 đạt (hợp đồng dữ liệu, lưu trữ, marketing) |
| Render `Paper2Pro-Intro` (3 s, 1080×1920) | đạt, 352 KB, 11 s |
| Render 300 frame đầu `MXH-LamPhat` (video Sổ tay 9:16) | đạt, 1,4 MB, 22 s |
| Ảnh tĩnh `Wyckoff-1-1` nền tối và nền sáng | logo Paper2Pro đúng bản chữ sáng / chữ tối |
| `pipeline/dung_video.py wyckoff 1-1 --dry-run` | đạt; báo "lời đọc mới hơn âm thanh", **giống hệt khi chạy trong app** |
| `pipeline/marketing_week.py --dry-run` | đạt |
| Storage dry-run | đạt; cleanup giữ lại file chưa sao lưu |
| App | không đổi (git status chỉ còn thay đổi của bạn) |

## 5. Rủi ro còn tồn tại

1. Thay đổi chưa commit của bạn trong `remotion/` đã vào Studio, nhưng vẫn còn trong app: nếu sửa tiếp ở app trước
   khi chuyển hẳn thì hai nơi lệch nhau. Từ giờ nên sửa video ở Studio.
2. Định dạng manifest video có hai bản (app và `app_contract.py`); đổi `VIDEO_VERSION` ở app phải đổi cả Studio.
3. Ảnh Minh chưa có file: lưu bảng thiết kế và ảnh cắt nền theo `assets/characters/minh/README.md`. Logo trên áo Minh
   trong bảng thiết kế là ba cột, khác logo ngôi sao chính thức.
4. `record_paper_demo.py` vẫn cần `seed_paper_demo.py` chạy trong repo app.
5. 4,2 GB render trong `remotion/out` của app chưa sao lưu đâu cả ngoài máy này.

## 6. Các bước cần bạn phê duyệt

| # | Việc | Quay lui |
|---|---|---|
| A | Tạo repo GitHub `paper2pro-studio` (private) và push `main` | xóa repo |
| B | Tạo bucket R2 + token giới hạn; chạy `build_manifest.py` rồi `upload_assets.py --apply` cho 508 MB nguồn và render cần giữ | xóa object |
| C | Sau B: dọn `remotion/out` (4,2 GB) và `remotion/node_modules` (1,6 GB) của app trên máy | tải lại từ R2, `npm ci` |
| D | Giai đoạn 3 trong app (nhánh `refactor/tach-studio`, PR): xóa `remotion/`, 4 script video, `wyckoff/marketing.py` + test, `config/video.yaml`, `marketing.yaml`, skill `dung-video`, `gemini-tts`, `video-so-tay`; chuyển `seed_paper_demo.py` sang `scripts/`; sửa `CLAUDE.md`, `docs/course.md`, `docs/marketing.md` trỏ sang Studio | `git revert` |
| E | Git history: **không cần** rewrite (không có video). Tùy chọn: `git filter-repo --path node_modules --path .playwright-mcp --invert-paths` giảm vài MB, cần force push và mọi máy clone lại; tôi **không** đề xuất làm | không |
