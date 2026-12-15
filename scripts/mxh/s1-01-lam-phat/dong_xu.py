"""Tiếng đồng xu rơi tự tổng hợp (không dùng file có bản quyền): vài tiếng kim loại nảy, nhỏ dần.

    python scripts/mxh/s1-01-lam-phat/dong_xu.py --out public/mxh/s1-01-lam-phat/sfx/dong-xu.wav
"""
import argparse
import wave
from pathlib import Path

import numpy as np

RATE = 44100


def ping(t: np.ndarray, f: float, decay: float) -> np.ndarray:
    # Đồng xu: vài họa âm không điều hòa, tắt nhanh
    return sum(a * np.sin(2 * np.pi * f * m * t) for m, a in ((1, 1), (2.76, 0.5), (5.4, 0.25), (8.9, 0.12))) * np.exp(-t / decay)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    out = np.zeros(int(RATE * 1.1))
    for k, (at, amp) in enumerate(((0.0, 1.0), (0.22, 0.6), (0.38, 0.4), (0.49, 0.25), (0.56, 0.15))):
        n = int(RATE * 0.5)
        t = np.arange(n) / RATE
        s = ping(t, 2350 + 60 * k, 0.09) * amp
        i = int(at * RATE)
        out[i:i + n] += s[: len(out) - i]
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
