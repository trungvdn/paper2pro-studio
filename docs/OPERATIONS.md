# Hướng dẫn vận hành hai repository

## Tổng quan

```
paper2pro-studio (repo này)                  C:\Backend Engineer\wyckoff_agent = app (giữ tên, không đổi deploy)
  Remotion, Minh, giọng đọc, TikTok,          FastAPI + Next.js: Đầu tư giả lập, bảng giá, Wyckoff,
  analytics                                   gamification, khóa học
        │  mp4 + vtt + json (app_contract)           ▲
        └───────────► P2P_APP_COURSE_DIR ─────────────┘  (data/course/.../video/, scripts/sync_course.py lên server)
        │  video lớn, audio
        └───────────► Cloudflare R2 (assets/manifest.json)
        ◄─────────── API công khai chỉ đọc (P2P_APP_PUBLIC_API) khi cần số liệu thị trường
```

## Cài đặt lần đầu (Studio)

```powershell
cd C:\Users\Admin\Documents\ChatGPT\paper2pro-studio
npm ci
pip install -r requirements.txt
Copy-Item .env.example .env   # rồi điền khóa riêng của Studio
```

## Sản xuất một video bài học

1. Soạn kịch bản `scripts/<khóa>/<bài>/sceneN.txt`, cảnh trong `src/compositions/<khóa>/Chuong<N>.tsx`, đăng ký
   trong `src/Root.tsx` (skill `/dung-video`).
2. `python pipeline/dung_video.py <khóa> <bài> --dry-run` xem kế hoạch, chi phí token.
3. `python pipeline/dung_video.py <khóa> <bài>`: đọc giọng, render vào `out/`, kiểm tra, đưa vào tab Video của app
   (cần `P2P_APP_COURSE_DIR`). Thêm `--doc` để có bản 9:16 cho TikTok.
4. Trong repo app: `python scripts/sync_course.py --host <server>` đẩy video lên server như trước.
5. Sao lưu: `python scripts/storage/build_manifest.py`, `python scripts/storage/upload_assets.py` (xem), rồi `--apply`.
6. Giải phóng ổ đĩa: `python scripts/storage/cleanup_local.py` (xem), rồi `--apply`; `--scope all` xóa cả audio nguồn.
7. Render lại tập đã dọn: `python scripts/storage/restore_assets.py --apply --only public/mxh/<tập>/` (tải về, kiểm tra sha256),
   rồi render như thường. Không có tham số `--only` thì tải đủ 853 file (khoảng 515 MB).

## Video hướng dẫn Đầu tư giả lập

1. Trong repo app: `python remotion/scripts/seed_paper_demo.py` (giai đoạn 1) để dựng dữ liệu demo vào Postgres
   trên máy; script này dùng code nội bộ của app nên sẽ chuyển sang `scripts/seed_paper_demo.py` của app ở giai đoạn 3.
2. Chạy app (`python serve.py --no-llm`, `cd web && npm run dev`).
3. Trong Studio: `python scripts/record_paper_demo.py --creds <file> --base http://localhost:3000`, rồi
   `npm run render:dau-tu-gia-lap`. Chép `out/huong-dan-dau-tu-gia-lap.mp4` vào `web/public/videos/` của app
   (không commit, xem `web/components/paper/GuideVideo.tsx`).

## Biến môi trường

| Biến | Dùng cho | Ghi chú |
|---|---|---|
| `P2P_GEMINI_API_KEY` | giọng đọc | khóa riêng Studio; `WYCKOFF_GEMINI_API_KEY` vẫn được nhận tạm thời |
| `P2P_APP_COURSE_DIR` | xuất video vào tab Video | đường dẫn `data/course` của app |
| `R2_*` | lưu trữ | token chỉ cấp quyền đúng bucket |
| `P2P_APP_PUBLIC_API` | số liệu thị trường | chỉ endpoint công khai, chỉ GET |
| `TIKTOK_*` | đăng bài | chưa dùng |

## Kiểm tra trước khi push

```powershell
npm run typecheck
python -m pytest -q tests
npm run render:intro
```

CI (`.github/workflows/ci.yml`) chạy cùng ba bước trên Ubuntu và lưu bản render thử 7 ngày.

## Quay lui

- Giai đoạn 1 (hiện tại): app không đổi gì. Bỏ Studio chỉ cần không dùng thư mục này; `remotion/` trong app vẫn chạy.
- Giai đoạn 3 (sau khi duyệt): xóa `remotion/` khỏi app bằng một commit riêng; quay lui bằng `git revert <commit>`.
