"""Ghép giọng đọc các cảnh thành một file, đặt đúng mốc như trong video (makeSeries: trang lật chồng 12 khung).

    python scripts/ghep_giong.py <thư mục giọng> <file ra .wav> --tails 16 14 14 ...

`--tails`: số khung hình giữ sau lời đọc của từng cảnh, theo composition (mặc định 14 mỗi cảnh). Chỉ có giọng, không nhạc nền.
"""
from __future__ import annotations

import argparse
import math
import wave
from pathlib import Path

import numpy as np

FPS, TURN = 30, 12


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("voice_dir", type=Path)
    ap.add_argument("out", type=Path)
    ap.add_argument("--tails", type=int, nargs="+")
    args = ap.parse_args()
    count = len(list(args.voice_dir.glob("scene*.wav")))
    tails = args.tails or [14] * count
    if len(tails) != count:
        ap.error(f"có {count} cảnh nhưng {len(tails)} giá trị --tails")
    start, rate, parts = 0, 0, []
    for i, tail in enumerate(tails, 1):
        with wave.open(str(args.voice_dir / f"scene{i}.wav")) as w:
            rate = w.getframerate()
            x = np.frombuffer(w.readframes(w.getnframes()), np.int16)
        parts.append((start, x))
        print(f"cảnh {i}: {start / FPS:.2f}s, dài {len(x) / rate:.2f}s")
        end = start + math.ceil(len(x) / rate * FPS) + tail
        start = end - TURN
    out = np.zeros(round(end / FPS * rate), np.int16)
    for s, x in parts:
        a = round(s / FPS * rate)
        out[a: a + len(x)] = x
    with wave.open(str(args.out), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(out.tobytes())
    print(f"tổng {len(out) / rate:.2f}s -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
