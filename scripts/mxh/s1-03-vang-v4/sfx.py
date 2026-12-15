"""Hiệu ứng âm thanh riêng cho Tập 3 Vàng V4 (tổng hợp bằng code, không dùng file có bản quyền).

    python scripts/mxh/s1-03-vang-v4/sfx.py

Ghi WAV 44,1 kHz mono vào public/mxh/s1-03-vang-v4/sfx/:
- mat-tien.wav: tiền rơi khỏi ví (xu lách cách tắt dần + tiếng thịch trầm). Không trượt cao độ.
- gd-vang.wav: giao dịch vàng (thỏi kim loại chạm quầy + chuông máy tính tiền).
- bien-dong.wav: giá biến động (tiếng gió dâng 1,2 giây, cao độ đứng yên, nhỏ để nằm dưới giọng).
- bai-hoc.wav: phát hiện bài học (ba nốt chuông ấm đi lên).
- ket-sat.wav: đóng két (cạch kim loại nặng).
- punch.wav: camera dồn vào mặt nhân vật (vút ngắn + chạm nhẹ).
Seed cố định nên chạy lại ra đúng file cũ.
"""

from __future__ import annotations

import wave
from pathlib import Path

import numpy as np

SR = 44_100
OUT = Path(__file__).resolve().parents[3] / "public" / "mxh" / "s1-03-vang-v4" / "sfx"
rng = np.random.default_rng(11)


def t(sec: float) -> np.ndarray:
    return np.arange(int(SR * sec)) / SR


def band(x: np.ndarray, lo: float, hi: float) -> np.ndarray:
    f = np.fft.rfftfreq(len(x), 1 / SR)
    mask = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    return np.fft.irfft(np.fft.rfft(x) * mask, len(x))


def env(n: int, attack: float, decay: float) -> np.ndarray:
    x = np.arange(n) / SR
    return np.minimum(1, x / max(attack, 1e-4)) * np.exp(-x / decay)


def place(buf: np.ndarray, sig: np.ndarray, at: float) -> None:
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i]


def metal(freq: float, dur: float, decay: float, amp: float = 1.0) -> np.ndarray:
    """Âm kim loại: các họa âm không điều hòa tắt dần."""
    x = t(dur)
    ratios = [1, 2.76, 5.40, 8.93]
    s = sum(np.sin(2 * np.pi * freq * r * x) * (0.7 ** k) for k, r in enumerate(ratios))
    return amp * s * env(len(x), 0.001, decay)


def bell(freq: float, dur: float, decay: float, amp: float = 1.0) -> np.ndarray:
    x = t(dur)
    s = np.sin(2 * np.pi * freq * x) + 0.35 * np.sin(2 * np.pi * freq * 2 * x) + 0.12 * np.sin(2 * np.pi * freq * 3.01 * x)
    return amp * s * env(len(x), 0.004, decay)


def thud(dur: float = 0.35, freq: float = 70) -> np.ndarray:
    x = t(dur)
    return np.sin(2 * np.pi * freq * x) * env(len(x), 0.002, 0.09) + 0.3 * band(rng.normal(0, 1, len(x)), 80, 600) * env(len(x), 0.001, 0.03)


def write(name: str, x: np.ndarray, peak: float = 0.7) -> None:
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    fade = int(0.01 * SR)
    x[-fade:] *= np.linspace(1, 0, fade)
    OUT.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUT / name), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(OUT / name, f"{len(x) / SR:.2f} giây")


def main() -> None:
    # Tiền rơi: thịch trầm rồi 9 tiếng xu lách cách thưa dần, nhỏ dần
    b = np.zeros(int(SR * 2.2))
    place(b, thud(0.4, 62) * 0.9, 0)
    at = 0.05
    for k in range(9):
        place(b, metal(2400 + rng.uniform(-300, 500), 0.25, 0.05, 0.55 * 0.82 ** k), at)
        at += 0.06 + 0.03 * k + rng.uniform(0, 0.03)
    write("mat-tien.wav", b)

    # Giao dịch vàng: thỏi chạm quầy (kim loại trầm) + chuông tính tiền hai nốt
    b = np.zeros(int(SR * 1.2))
    place(b, metal(520, 0.8, 0.22, 0.9) + 0.4 * thud(0.8, 90), 0)
    place(b, bell(1568, 0.7, 0.25, 0.5), 0.22)
    place(b, bell(2093, 0.8, 0.35, 0.5), 0.32)
    write("gd-vang.wav", b, 0.65)

    # Biến động: tiếng gió dâng, lọc dải cố định, không trượt cao độ
    x = t(1.2)
    n = band(rng.normal(0, 1, len(x)), 300, 2500)
    shape = np.minimum(1, x / 1.0) ** 2 * np.where(x > 1.05, np.exp(-(x - 1.05) / 0.05), 1)
    write("bien-dong.wav", n * shape, 0.35)

    # Bài học: ba nốt chuông Đô - Mi - Sol
    b = np.zeros(int(SR * 1.6))
    for k, f in enumerate([784, 988, 1175]):
        place(b, bell(f, 1.2, 0.45, 0.6), 0.12 * k)
    write("bai-hoc.wav", b, 0.55)

    # Két sắt: cạch kim loại nặng, hai lớp
    b = np.zeros(int(SR * 0.7))
    place(b, metal(180, 0.6, 0.12, 1.0) + thud(0.6, 55), 0)
    place(b, metal(900, 0.2, 0.03, 0.4), 0.09)
    write("ket-sat.wav", b, 0.7)

    # Punch-in: vút ngắn (gió lọc, to dần nhanh) rồi chạm nhẹ
    x = t(0.45)
    n = band(rng.normal(0, 1, len(x)), 500, 4000) * np.minimum(1, x / 0.3) ** 3 * np.where(x > 0.3, np.exp(-(x - 0.3) / 0.03), 1)
    b = np.zeros(int(SR * 0.7))
    place(b, n * 0.6, 0)
    place(b, thud(0.35, 80) * 0.7, 0.3)
    write("punch.wav", b, 0.6)


if __name__ == "__main__":
    main()
