"""Chụp khung từ video đã render và ghép lưới để kiểm tra (mỗi cảnh ba mốc, tính từ mp3 như `makeV4`).

    python -X utf8 scripts/mxh/s1-04-nha-dat-v4/xem_khung.py out/s1-04-v4/nhap.mp4 0.3 0.6 0.95
"""
import json
import math
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[3]
PUB = ROOT / "public/mxh/s1-04-nha-dat-v4"
BIN = ROOT / "node_modules/@remotion/compositor-win32-x64-msvc"
TAILS = [18, 22, 34, 26, 26, 24, 30, 32]
video, ks = Path(sys.argv[1]).resolve(), [float(x) for x in sys.argv[2:]] or [0.3, 0.6, 0.95]
out = ROOT / "out/s1-04-v4/review"
out.mkdir(parents=True, exist_ok=True)
start, tiles = 0, []
for i, tail in enumerate(TAILS, 1):
    r = subprocess.run([str(BIN / "ffprobe.exe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(PUB / f"scene{i}.mp3")], capture_output=True, text=True, check=True)
    frames = math.ceil(float(r.stdout) * 30) + tail
    for k in ks:
        f = start + int((frames - 14) * k)
        p = out / f"f{f}.png"
        subprocess.run([str(BIN / "ffmpeg.exe"), "-y", "-loglevel", "error", "-ss", f"{f / 30:.3f}", "-i", str(video), "-frames:v", "1", str(p)], check=True)
        im = Image.open(p).convert("RGB").resize((432, 768))
        ImageDraw.Draw(im).text((6, 4), f"c{i} khung {f} (+{f - start})", fill="red")
        tiles.append(im.crop((0, 60, 432, 660)))
    start += frames - 12
n = len(ks)
for part in range(2):
    ts = tiles[part * 4 * n : (part + 1) * 4 * n]
    sheet = Image.new("RGB", (432 * 4, 600 * n), "white")
    for j, im in enumerate(ts):
        sheet.paste(im, ((j // n) * 432, (j % n) * 600))
    sheet.save(out / f"luoi{part + 1}.jpg", quality=88)
