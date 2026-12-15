# automation/tiktok (chưa bật)

Đăng video lên TikTok và thu thống kê. Chưa có code chạy thật: cần tài khoản TikTok for Developers, app được duyệt
quyền Content Posting API (`video.publish`) và Display API (`video.list`) trước.

Luồng dự kiến:
1. `pipeline/dung_video.py ... --doc` render bản 9:16 vào `out/`.
2. `scripts/storage/build_manifest.py` + `upload_assets.py --apply` đưa lên R2, có URL.
3. Script đăng (sẽ viết) đọc `episodes/<series>/<tập>/episode.yaml` (caption, hashtag), luôn có `--dry-run`,
   mặc định đăng ở chế độ riêng tư (`SELF_ONLY`) để người duyệt trước khi công khai.
4. Thống kê hằng ngày ghi vào `analytics/` (SQLite cục bộ, hoặc PostgreSQL khi có).

Khóa: `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET` trong `.env`; access token người dùng không commit, không log.
