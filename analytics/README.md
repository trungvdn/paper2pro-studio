# analytics/

Thống kê hiệu suất video (lượt xem, giữ chân, tương tác) theo tập và nền tảng. Lưu SQLite cục bộ
(`analytics/studio.db`, không commit) theo `schema.sql`; khi cần dùng chung thì chuyển sang PostgreSQL riêng của Studio,
không dùng database của ứng dụng.
