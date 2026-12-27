# CLAUDE.md: Paper2Pro Studio

Repo sản xuất và phân phối nội dung của Paper2Pro: video Remotion, nhân vật, giọng đọc, phụ đề, TikTok,
analytics và bộ nhớ tự học. Ứng dụng đầu tư giả lập là repo riêng (`C:\Backend Engineer\wyckoff_agent`, GitHub `trungvdn/wyckoff-agent`).

## Phạm vi nội dung

Studio là xưởng sản xuất đa dạng: video mạng xã hội, video khóa học và nội dung cho bất kỳ chủ đề tài chính nào, với nhiều
phong cách hình ảnh (Sổ tay giấy, Tranh kể chuyện, Remotion bài học...). Mỗi series hoặc dòng nội dung có định vị riêng
trong `docs/` và kịch bản trong `episodes/<series>/`; không có nhân vật hay phong cách nào là mặc định của cả repo.

| Dòng nội dung | Tài liệu |
|---|---|
| Series hoạt hình hành trình của Minh (Tranh kể chuyện) | `docs/series-minh.md`, `episodes/minh-hanh-trinh/mua-1.md` |
| Seri TikTok kiến thức (Sổ tay giấy) | `docs/tiktok-series.md` |
| Gói marketing tuần | `docs/marketing.md` |
| Video khóa Phân tích cơ bản doanh nghiệp (bản giảng đầy đủ) | `docs/khoa-co-ban.md` |
| Video khóa Phương pháp Wyckoff (bản giảng đầy đủ) | `docs/khoa-wyckoff.md`, `episodes/wyckoff/` |

## Nguyên tắc

- Studio **không import code** của ứng dụng. Giao tiếp duy nhất:
  - Ghi video bài học vào thư mục khóa học của app (`P2P_APP_COURSE_DIR`) đúng định dạng `pipeline/app_contract.py`.
  - Đọc dữ liệu tài chính qua API công khai chỉ đọc (`P2P_APP_PUBLIC_API`), không dùng token người dùng, khóa admin
    hay database của app.
  - Đọc tài liệu khóa học (`<repo ứng dụng>/docs/...`) làm nguồn viết kịch bản: chỉ đọc, không sửa repo app từ đây.
- Không commit video, audio, render, cache (`.gitignore`). Tài nguyên lớn lên Cloudflare R2, ghi vào
  `assets/manifest.json` bằng `scripts/storage/`.
- Không lưu khóa, token trong repo. Chỉ `.env` (không commit) theo `.env.example`.
- Script có tác động (upload, xóa, đăng bài) luôn mặc định dry-run; chạy thật phải có `--apply` và người dùng đồng ý.
- Từ 15/12/2026 audio trong `public/` chỉ nằm trên R2 (bucket `paper2pro-studio`): clone mới hoặc trước khi render một tập, chạy `restore_assets.py --apply --only <thư mục tập>`.
- Không xóa asset nguồn chưa sao lưu. `cleanup_local.py` chỉ xóa bản trên máy khi R2 đã xác minh sha256.
- Code, comment, tài liệu viết tiếng Việt; thuật ngữ Wyckoff giữ tiếng Anh. Máy chạy Windows.

## Lệnh

```bash
npm ci                                    # cài phụ thuộc theo package-lock.json riêng của Studio
npm run dev                               # Remotion Studio (xem, chỉnh composition)
npm run typecheck
npm run render:intro                      # render thử Paper2Pro-Intro (không cần âm thanh) -> out/
npx remotion render <id> out/<file>.mp4   # render composition bất kỳ (id trong src/Root.tsx)
python -m pytest -q tests                 # test hợp đồng dữ liệu với app và script lưu trữ
pip install -r requirements.txt           # Python cho giọng đọc, dựng video, R2

python pipeline/dung_video.py wyckoff 1-4 --dry-run   # dựng video bài học theo config/video.yaml (skill /dung-video)
python pipeline/nhap_mon_video.py --course nhap-mon 1-2 --dry-run  # đưa video vào tab Video của app (cần P2P_APP_COURSE_DIR)
python scripts/tts_gemini.py ...          # giọng đọc Gemini (P2P_GEMINI_API_KEY)
python scripts/record_paper_demo.py --creds <file> --base http://localhost:3000  # quay giao diện app đang chạy
python pipeline/marketing_week.py --dry-run   # gói nội dung đăng tay hằng tuần (video 9:16, caption) -> output/marketing/ (docs/marketing.md)
python pipeline/cartoon_images.py co-ban-1-1 --dry-run  # tranh cho video Tranh kể chuyện, Gemini tốn phí

python scripts/characters/cut_minh.py [--preview F]  # cắt, tách nền 15 ảnh Minh từ bảng thiết kế, thay logo trên áo
python scripts/storage/build_manifest.py [--dry-run]   # quét file lớn -> assets/manifest.json
python scripts/storage/upload_assets.py [--apply]      # lên R2 (mặc định dry-run)
python scripts/storage/cleanup_local.py [--apply] [--scope renders|all] [--only P]  # xóa bản trên máy đã sao lưu (mặc định dry-run)
python scripts/storage/restore_assets.py [--apply] [--only public/mxh/<tập>/]  # tải lại từ R2 trước khi render (mặc định dry-run)
```

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/compositions/` | Composition Remotion: series Tập 1–9, khóa Nhập môn, Cơ bản, Wyckoff, mạng xã hội `mxh/` (Sổ tay, Đồng yên, Lạm phát...), hướng dẫn Đầu tư giả lập, intro thương hiệu |
| `src/paper/`, `src/cartoon/` | Bộ kit phong cách Sổ tay giấy, Tranh kể chuyện |
| `src/components/` | Component dùng chung, bộ kit bài học `lesson/kit.tsx` |
| `src/components/Paper2ProLogo.tsx` | Logo Paper2Pro chính thức (ảnh trong `public/brand/`) |
| `src/characters/minh/` | Nhân vật Minh: thông tin, danh sách biểu cảm, hoạt cảnh, component `<Minh>` |
| `src/lib/`, `src/theme.ts` | Dòng thời gian bài học, phụ đề, âm thanh, bảng màu theo phong cách |
| `public/` | File tĩnh cho `staticFile`: thời gian từng từ, scenes.json, logo, ảnh Minh |
| `scripts/` | Giọng đọc (`tts_*.py`), căn phụ đề, quay demo app, kịch bản `tap*.txt`, `<khóa>/<bài>/sceneN.txt` |
| `pipeline/` | Điều phối dựng video, gói marketing tuần, tranh hoạt hình; xuất sang app (`app_contract.py` là hợp đồng định dạng) |
| `config/` | `video.yaml` (tham số dựng), `marketing.yaml`, `pronunciation.yaml`, `symbols.csv` (bản chép từ app) |
| `episodes/`, `templates/` | Kịch bản, cấu hình từng tập; mẫu sản xuất |
| `assets/` | `manifest.json` (tài nguyên lớn trên R2), bản nguồn nhân vật |
| `automation/tiktok/` | Đăng bài, thu thống kê (chưa bật) |
| `analytics/`, `memory/` | Thống kê hiệu suất (SQLite), quy tắc tự học đã duyệt |
| `.claude/skills/` | `/dung-video`, `/gemini-tts`, `/video-so-tay` |

## Thương hiệu

- Logo: chỉ dùng logo chính thức `Paper2ProLogo` (ngôi sao + chữ "Paper2Pro"), ảnh chép từ `web/public/images/logo-paper2pro-*.png`
  của app: `logo-paper2pro-mark.png`, `-wordmark.png` (chữ sáng, nền tối), `-wordmark-light.png` (chữ tối, nền sáng; `onLight`).
  Không vẽ lại logo, không dùng logo Mamola. Logo đổi ở app thì chép lại ba file vào `public/brand/`.
- Nhân vật Minh: xem `assets/characters/minh/README.md` (tên file ảnh, nơi đặt bản gốc).
