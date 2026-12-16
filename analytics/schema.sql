-- Paper2Pro Studio analytics (SQLite; tương thích PostgreSQL với thay đổi nhỏ kiểu dữ liệu)
CREATE TABLE IF NOT EXISTS episode (
  id          TEXT PRIMARY KEY,          -- ví dụ: minh-s1-e01, wyckoff-1-4
  series      TEXT NOT NULL,
  title       TEXT NOT NULL,
  composition TEXT,                      -- id composition Remotion
  asset_path  TEXT,                      -- khóa trong assets/manifest.json
  created_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS post (
  id           TEXT PRIMARY KEY,         -- id bài trên nền tảng
  episode_id   TEXT NOT NULL REFERENCES episode(id),
  platform     TEXT NOT NULL,            -- tiktok, youtube, facebook
  published_at TEXT,
  caption      TEXT,
  url          TEXT
);
CREATE TABLE IF NOT EXISTS post_metric (
  post_id      TEXT NOT NULL REFERENCES post(id),
  captured_at  TEXT NOT NULL,
  views        INTEGER, likes INTEGER, comments INTEGER, shares INTEGER, saves INTEGER,
  avg_watch_s  REAL, completion_rate REAL,
  duration_s   REAL,                     -- độ dài video, để tính tỉ lệ xem trung bình
  new_followers INTEGER,
  drop_at_s    REAL,                     -- "Most viewers stopped watching at" trên TikTok Studio
  traffic_json TEXT,                     -- nguồn traffic (%), ví dụ {"for_you": 78.8, "profile": 17.8}
  search_json  TEXT,                     -- từ khóa tìm kiếm dẫn tới video (%), nếu TikTok có
  PRIMARY KEY (post_id, captured_at)
);
CREATE TABLE IF NOT EXISTS learning (    -- AI Learning Engine: bài học rút ra, có bằng chứng
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  rule        TEXT NOT NULL,             -- ví dụ: "Hook có câu hỏi trong 2 giây đầu giữ chân tốt hơn"
  evidence    TEXT NOT NULL,             -- post_id và số đo so sánh
  status      TEXT NOT NULL DEFAULT 'proposed'  -- proposed, approved, retired (người duyệt mới thành approved)
);
