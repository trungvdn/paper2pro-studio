"""Contact sheet kiểm tra bố cục: lưới khung hình trích từ video, ghi giây dưới mỗi khung.

    python scripts/mxh/wyckoff-chuong-1-v4/contact_sheet.py <video.mp4> <out.png> [--every 2] [--cols 7] [--width 300]
    python scripts/mxh/wyckoff-chuong-1-v4/contact_sheet.py <video.mp4> <out.png> --at 0 0.5 2.2 ...

Dùng ffmpeg của Remotion. Có vẽ đường vùng an toàn TikTok (nội dung y 180..1250, phụ đề tới 1440, cột nút bên phải).
"""

from __future__ import annotations

import argparse
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
BIN = ROOT / "node_modules" / "@remotion" / "compositor-win32-x64-msvc"


def duration(video: Path) -> float:
    out = subprocess.run([str(BIN / "ffprobe.exe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--every", type=float, default=2.0)
    ap.add_argument("--at", type=float, nargs="*")
    ap.add_argument("--cols", type=int, default=7)
    ap.add_argument("--width", type=int, default=300)
    ap.add_argument("--safe", action="store_true", help="vẽ khung vùng an toàn")
    args = ap.parse_args()
    video = Path(args.video)
    times = args.at if args.at else [round(i * args.every, 2) for i in range(int(duration(video) / args.every) + 1)]
    w = args.width
    h = int(w * 1920 / 1080)
    rows = (len(times) + args.cols - 1) // args.cols
    sheet = Image.new("RGB", (args.cols * w, rows * (h + 34)), "white")
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("arial.ttf", 24)
    except OSError:
        font = ImageFont.load_default()
    with tempfile.TemporaryDirectory() as tmp:
        for i, t in enumerate(times):
            png = Path(tmp) / f"{i}.png"
            subprocess.run([str(BIN / "ffmpeg.exe"), "-v", "error", "-y", "-ss", str(t), "-i", str(video), "-frames:v", "1",
                            "-vf", f"scale={w}:{h}", str(png)], check=True)
            im = Image.open(png).convert("RGB")
            if args.safe:
                d = ImageDraw.Draw(im)
                k = w / 1080
                d.rectangle([60 * k, 180 * k, 940 * k, 1250 * k], outline=(0, 160, 255))
                d.rectangle([960 * k, 800 * k, 1080 * k, 1500 * k], outline=(255, 0, 200))
                d.line([0, 1500 * k, w, 1500 * k], fill=(255, 0, 200))
            x, y = (i % args.cols) * w, (i // args.cols) * (h + 34)
            sheet.paste(im, (x, y))
            draw.text((x + 8, y + h + 4), f"{t:.1f}s", fill="black", font=font)
    sheet.save(args.out)
    print(args.out, len(times), "khung")


if __name__ == "__main__":
    main()
