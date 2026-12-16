"""Ghi một bản chụp số liệu TikTok (analytics/snapshots/<ngày>.json) vào analytics/studio.db và in bảng so sánh.

    python analytics/ghi_so_lieu.py analytics/snapshots/2026-12-15.json
    python analytics/ghi_so_lieu.py --bang          # chỉ in bảng mới nhất

Bản chụp đọc tay từ TikTok Studio (chưa có API, xem automation/tiktok/README.md). Không bịa số: thiếu thì để null.
"""
from __future__ import annotations

import json
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DB = ROOT / "studio.db"


def connect() -> sqlite3.Connection:
    con = sqlite3.connect(DB)
    con.executescript((ROOT / "schema.sql").read_text(encoding="utf-8"))
    return con


def ghi(path: Path) -> None:
    snap = json.loads(path.read_text(encoding="utf-8"))
    at = snap["captured_at"]
    con = connect()
    for p in snap["posts"]:
        con.execute("INSERT OR IGNORE INTO episode(id, series, title, composition) VALUES (?,?,?,?)", (p["episode"], p["series"], p["title"], p.get("composition")))
        con.execute(
            "INSERT OR REPLACE INTO post(id, episode_id, platform, published_at, caption, url) VALUES (?,?,?,?,?,?)",
            (p["id"], p["episode"], "tiktok", p.get("published_at"), p.get("caption"), f"https://www.tiktok.com/@tapdautuchung/video/{p['id']}"),
        )
        con.execute(
            "INSERT OR REPLACE INTO post_metric VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (p["id"], at, p.get("views"), p.get("likes"), p.get("comments"), p.get("shares"), p.get("saves"), p.get("avg_watch_s"), p.get("completion_rate"),
             p.get("duration_s"), p.get("new_followers"), p.get("drop_at_s"), json.dumps(p.get("traffic"), ensure_ascii=False), json.dumps(p.get("search"), ensure_ascii=False)),
        )
    con.commit()
    print(f"đã ghi {len(snap['posts'])} bài lúc {at}")


def bang() -> None:
    con = connect()
    rows = con.execute(
        """SELECT e.series, e.title, m.views, m.likes, m.saves, m.shares, m.avg_watch_s, m.duration_s, m.completion_rate, m.traffic_json
           FROM post_metric m JOIN post p ON p.id = m.post_id JOIN episode e ON e.id = p.episode_id
           WHERE m.captured_at = (SELECT MAX(captured_at) FROM post_metric WHERE post_id = m.post_id)
           ORDER BY p.published_at DESC"""
    ).fetchall()
    print(f"{'series':<18}{'video':<44}{'xem':>6}{'thích%':>8}{'lưu':>5}{'xem TB':>8}{'%độ dài':>8}{'hết%':>6}{'FYP%':>6}")
    for s, t, v, l, sv, sh, aw, d, c, tr in rows:
        fyp = (json.loads(tr) or {}).get("for_you") if tr and tr != "null" else None
        like = f"{100 * l / v:.1f}" if v else "-"
        frac = f"{100 * aw / d:.0f}" if v and d else "-"
        print(f"{s:<18}{t[:42]:<44}{v:>6}{like:>8}{sv:>5}{aw:>7.1f}s{frac:>8}{c:>6.1f}{(fyp if fyp is not None else '-'):>6}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) > 1 and sys.argv[1] != "--bang":
        ghi(Path(sys.argv[1]))
    bang()
