"""Xuất phụ đề SRT, lời đọc, metadata và contact sheet cho Tập 3 Vàng V4 từ thời gian từng từ thật.

    python scripts/mxh/s1-03-vang-v4/xuat.py

Mốc cảnh tính như `makeV4` (kit.tsx): khung = ceil(giây mp3 × 30) + đuôi; cảnh sau bắt đầu chồng 12 khung lật trang.
"""
from __future__ import annotations

import json
import math
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
PUB = ROOT / "public" / "mxh" / "s1-03-vang-v4"
SRC = Path(__file__).resolve().parent
OUT = ROOT / "out" / "s1-03-vang-v4"
BIN = ROOT / "node_modules" / "@remotion" / "compositor-win32-x64-msvc"
SCENES = [
    ("hookc", "01 The Shock (hook C)", 18), ("scene2", "02 Flashback", 24), ("scene3", "03 Bẫy 01 chênh lệch mua bán", 30),
    ("scene4", "04 Vì sao vàng có giá trị", 30), ("scene5", "05 Bẫy 02 đu đỉnh", 30), ("scene6", "06 Bẫy 03 không tạo dòng tiền", 30),
    ("scene7", "07 Bài học", 30), ("scene8", "08 Tập sau", 32),
]
FPS, TURN = 30, 12


def dur(p: Path) -> float:
    r = subprocess.run([str(BIN / "ffprobe.exe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    return float(r.stdout.strip())


def ts(sec: float) -> str:
    ms = int(round(sec * 1000))
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


def chunks(words: list[dict], max_words: int = 7) -> list[list[dict]]:
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        end = w["text"][-1] in ".,:;!?…"
        if (end and len(cur) >= 2) or len(cur) >= max_words or i == len(words) - 1:
            out.append(cur)
            cur = []
    return out


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    start = 0
    scenes, srt, n = [], [], 1
    for key, name, tail in SCENES:
        frames = math.ceil(dur(PUB / f"{key}.mp3") * FPS) + tail
        words = [w for w in json.loads((PUB / f"{key}.json").read_text(encoding="utf-8")) if w["text"].strip()]
        cs = chunks(words)
        for k, c in enumerate(cs):
            a = start / FPS + c[0]["startMs"] / 1000
            b = start / FPS + c[-1]["endMs"] / 1000 + 0.15
            if k + 1 < len(cs):  # không chồng dòng sau
                b = min(b, start / FPS + cs[k + 1][0]["startMs"] / 1000 - 0.02)
            srt.append(f"{n}\n{ts(a)} --> {ts(b)}\n{' '.join(w['text'] for w in c)}\n")
            n += 1
        scenes.append({"id": key, "name": name, "startSec": round(start / FPS, 2), "endSec": round((start + frames) / FPS, 2),
                       "text": (SRC / f"{key}.txt").read_text(encoding="utf-8").strip()})
        start += frames - TURN
    total = dur(OUT / "s1-tap3-vang-v4.mp4")  # độ dài thật của file đã render
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "s1-tap3-vang-v4.srt").write_text("\n".join(srt), encoding="utf-8")
    vo = ["# Tập 3 Vàng V4: lời đọc (giọng Gemini Aoede, tốc độ 1,0)", ""]
    vo += [f"[{s['startSec']:.1f}s] {s['name']}\n{s['text']}\n" for s in scenes]
    vo += ["Hook B (preview): " + (SRC / "hookb.txt").read_text(encoding="utf-8").strip(),
           "Hook A (preview): " + (SRC / "scene1.txt").read_text(encoding="utf-8").strip()]
    (OUT / "s1-tap3-vang-v4-voiceover.txt").write_text("\n".join(vo) + "\n", encoding="utf-8")
    meta = {
        "episodeId": "s1-e03-vang-v4", "series": "Tiền của bạn nên đi đâu?", "episode": 3, "version": "v4",
        "composition": "MXH-S1Tap3V4", "topic": "vàng", "title": "VÀNG — KÊNH TRÚ ẨN HAY BẪY ĐU ĐỈNH?",
        "hook": {"type": "cảnh báo trái kỳ vọng + con số", "version": "C", "text": scenes[0]["text"],
                 "variants": {"A": (SRC / "scene1.txt").read_text(encoding="utf-8").strip(), "B": (SRC / "hookb.txt").read_text(encoding="utf-8").strip()}},
        "durationSec": round(total, 2), "fps": FPS, "size": "1080x1920",
        "characterUsage": {"character": "Minh", "component": "InvestorCharacter", "scenes": 8,
                           "states": ["holdGold", "shocked", "checkWallet", "confident", "buy", "curious", "happy", "worried", "thinking", "idea", "approve"]},
        "storytellingFormat": "character-driven: kỳ vọng → quyết định → ba bẫy → bài học → chuyển tập",
        "ctaType": "chuyển tập (Tập 4 nhà đất) + theo dõi kênh", "visualStyle": "Premium Financial Illustrated Notebook",
        "voice": "Gemini Aoede, tốc độ 1,0", "music": "nhac_nen.py tự soạn, volume 0,45",
        "illustrativeNumbers": ["100.000.000đ mua", "97.000.000đ bán lại", "−3.000.000đ", "biểu đồ đu đỉnh"],
        "realDataOnScreen": ["SJC 14/12/2026 mua 132, bán 136 triệu/lượng", "SJC đỉnh 190,3 triệu (29/01/2026), tiệm mua lại 132 (12/2026)"],
        "scenes": scenes, "analytics": None,
    }
    (OUT / "s1-tap3-vang-v4-metadata.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    # contact sheet: hai khung mỗi cảnh (giữa và gần cuối) từ video cuối
    video = OUT / "s1-tap3-vang-v4.mp4"
    tiles = []
    for s in scenes:
        for k in (0.45, 0.85):
            t = s["startSec"] + (s["endSec"] - s["startSec"]) * k
            p = OUT / "review" / f"cs_{t:.2f}.png"
            subprocess.run([str(BIN / "ffmpeg.exe"), "-y", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", str(video), "-frames:v", "1", str(p)], check=True)
            im = Image.open(p).convert("RGB")
            im.thumbnail((270, 480))
            d = ImageDraw.Draw(im)
            d.rectangle([0, 0, 270, 24], fill="black")
            d.text((4, 3), f"{s['name'][:30]}  {t:.1f}s", fill="white", font=ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 14))
            tiles.append(im)
    w, h = tiles[0].size
    sheet = Image.new("RGB", (w * 8, h * 2), "white")
    for i, im in enumerate(tiles):
        sheet.paste(im, ((i // 2) * w, (i % 2) * h))
    sheet.save(OUT / "v4-contact-sheet.jpg", quality=88)
    print(f"tổng {total:.2f} giây, {n - 1} dòng phụ đề")
    for s in scenes:
        print(s["id"], s["startSec"], s["endSec"])


if __name__ == "__main__":
    main()
