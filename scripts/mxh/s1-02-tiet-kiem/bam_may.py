"""Tiếng bấm máy tính tự tổng hợp (không dùng file có bản quyền): hai tiếng phím nhựa ngắn và tiếng bíp nhỏ.

    python scripts/mxh/s1-02-tiet-kiem/bam_may.py --out public/mxh/s1-02-tiet-kiem/sfx/bam-may.wav
"""
import argparse
import wave
from pathlib import Path

import numpy as np

RATE = 44100


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    out = np.zeros(int(RATE * 0.45))
    rng = np.random.default_rng(7)
    for at in (0.0, 0.11):
        n = int(RATE * 0.03)
        t = np.arange(n) / RATE
        click = rng.standard_normal(n) * np.exp(-t / 0.004) * 0.8 + np.sin(2 * np.pi * 1900 * t) * np.exp(-t / 0.006) * 0.5
        i = int(at * RATE)
        out[i:i + n] += click
    n = int(RATE * 0.12)
    t = np.arange(n) / RATE
    beep = np.sin(2 * np.pi * 2650 * t) * np.minimum(1, (n - np.arange(n)) / (RATE * 0.02)) * 0.35
    i = int(0.24 * RATE)
    out[i:i + n] += beep
    out = out / np.abs(out).max() * 0.6
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    with wave.open(args.out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes((out * 32767).astype(np.int16).tobytes())
    print(f"{args.out}: {len(out) / RATE:.2f} giây")


if __name__ == "__main__":
    main()
