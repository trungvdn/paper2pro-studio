"""Nhạc nền không lời cho seri TikTok "Tiền của bạn nên đi đâu?" (soạn bằng code, không dùng file có bản quyền).

    python remotion/scripts/mxh/s1-01-lam-phat/nhac_nen.py [--length 76] [--out <file.wav>]

Kiểu nhạc nền video giải thích tài chính, kinh tế trên TikTok: nhịp đều, hơi hồi hộp, không lấn giọng đọc.
Rê thứ, 96 BPM, vòng Dm - Bb - F - C (mỗi hợp âm một ô nhịp):
- Ô 0-1 (hook): pad trầm và tiếng trống trầm đầu ô, chưa có nhịp, giữ tò mò.
- Ô 2 trở đi: arpeggio móc đơn kiểu synth gảy, kick nhẹ phách 1 và 3, shaker móc đơn mềm (không có tiếng tích tắc).
- Ô 14 trở đi: thêm nốt giai điệu thưa ở quãng cao.
- 4 giây cuối: nhỏ dần.
Mức âm đã thấp sẵn (đỉnh -18 dBFS) để nằm dưới giọng; trong Remotion đặt volume khoảng 0,5. Seed cố định nên chạy lại
ra đúng file cũ. Dùng chung cho cả seri: đổi `--length` theo độ dài từng tập.
"""

from __future__ import annotations

import argparse
import wave
from pathlib import Path

import numpy as np

SR = 44_100
BPM = 96
BEAT = 60 / BPM
BAR = BEAT * 4
PROG = [(50, [62, 65, 69]), (46, [62, 65, 70]), (41, [60, 65, 69]), (48, [60, 64, 67])]  # Dm, Bb, F, C (bass, hợp âm)
MELODY = [74, 72, 69, 70, 69, 65, 67, 64]
rng = np.random.default_rng(23)


def hz(midi: float) -> float:
    return 440.0 * 2 ** ((midi - 69) / 12)


class Mix:
    def __init__(self, length: float) -> None:
        self.n = int(SR * length)
        self.l = np.zeros(self.n)
        self.r = np.zeros(self.n)

    def add(self, sig: np.ndarray, start: float, pan: float = 0.0, gain: float = 1.0) -> None:
        i = int(start * SR)
        if i >= self.n:
            return
        sig = sig[: self.n - i] * gain
        self.l[i : i + len(sig)] += sig * np.sqrt((1 - pan) / 2)
        self.r[i : i + len(sig)] += sig * np.sqrt((1 + pan) / 2)


def t(sec: float) -> np.ndarray:
    return np.arange(int(SR * sec)) / SR


def pad(notes: list[int], sec: float) -> np.ndarray:
    """Pad dây mềm: mỗi nốt hai sóng cưa lệch nhẹ, lọc mờ bằng trung bình trượt, vào ra chậm."""
    x = t(sec)
    out = np.zeros(len(x))
    for m in notes:
        for det in (-0.12, 0.12):
            f = hz(m + det)
            out += 2 * ((x * f) % 1) - 1
    k = 60
    out = np.convolve(out, np.ones(k) / k, mode="same")
    env = np.minimum(1, x / 0.6) * np.minimum(1, (sec - x) / 0.5)
    return out * env / len(notes)


def pluck(m: int, sec: float = 0.5) -> np.ndarray:
    """Synth gảy: sóng vuông mềm tắt nhanh."""
    x = t(sec)
    f = hz(m)
    s = np.sin(2 * np.pi * f * x) + 0.35 * np.sin(2 * np.pi * 3 * f * x) / 3 + 0.2 * np.sin(2 * np.pi * 2 * f * x)
    return s * np.exp(-x * 7) * np.minimum(1, x / 0.004)


def bell(m: int, sec: float = 1.6) -> np.ndarray:
    x = t(sec)
    f = hz(m)
    return (np.sin(2 * np.pi * f * x) + 0.3 * np.sin(2 * np.pi * 2.01 * f * x)) * np.exp(-x * 2.6) * np.minimum(1, x / 0.01)


def bass(m: int, sec: float) -> np.ndarray:
    x = t(sec)
    f = hz(m)
    return np.sin(2 * np.pi * f * x) * np.minimum(1, x / 0.02) * np.minimum(1, (sec - x) / 0.1)


def kick() -> np.ndarray:
    x = t(0.35)
    f = 110 * np.exp(-x * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 9)


def boom() -> np.ndarray:
    """Tiếng trống trầm vang ở đầu ô của phần hook."""
    x = t(2.0)
    f = 70 * np.exp(-x * 4) + 38
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 2.2)


def shaker() -> np.ndarray:
    x = t(0.07)
    noise = rng.standard_normal(len(x))
    noise = noise - np.convolve(noise, np.ones(8) / 8, mode="same")  # bỏ dải trầm
    return noise * np.exp(-x * 60)


def main() -> None:
    import sys

    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--length", type=float, default=76.0)
    ap.add_argument("--out", default=str(Path(__file__).resolve().parents[3] / "public" / "mxh" / "s1-01-lam-phat" / "nhac-nen.wav"))
    a = ap.parse_args()
    mix = Mix(a.length)
    bars = int(np.ceil(a.length / BAR))
    for b in range(bars):
        start = b * BAR
        root, chord = PROG[b % 4]
        mix.add(pad(chord, BAR + 0.4), start, gain=0.22)
        mix.add(bass(root - 12, BAR * 0.95), start, gain=0.35)
        if b < 2:
            mix.add(boom(), start, gain=0.6)
            continue
        for i in range(8):
            m = chord[i % 3] + (12 if i in (3, 7) else 0)
            mix.add(pluck(m), start + i * BEAT / 2, pan=-0.3 if i % 2 else 0.3, gain=0.22)
            mix.add(shaker(), start + i * BEAT / 2 + BEAT / 4, pan=0.4, gain=0.05 if i % 2 else 0.03)
        for k in (0, 2):
            mix.add(kick(), start + k * BEAT, gain=0.5)
        if b >= 14 and b % 2 == 0:
            for j, m in enumerate(MELODY[(b // 2) % 2 * 4 : (b // 2) % 2 * 4 + 4]):
                mix.add(bell(m + 12), start + j * BEAT, pan=0.15, gain=0.08)
    st = np.stack([mix.l, mix.r], axis=1)
    fade = np.minimum(1, (a.length - np.arange(mix.n) / SR) / 4.0)
    st *= fade[:, None]
    st *= 10 ** (-18 / 20) / np.max(np.abs(st))
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    with wave.open(a.out, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype("<i2").tobytes())
    print(f"{a.out}: {a.length:.1f} giây, {BPM} BPM, {bars} ô nhịp")


if __name__ == "__main__":
    main()
