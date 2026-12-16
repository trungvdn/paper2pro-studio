"""Hiệu ứng âm thanh riêng cho Wyckoff Chương 1 V4 (tổng hợp bằng code, không dùng file có bản quyền).

    python scripts/mxh/wyckoff-chuong-1-v4/sfx.py

Ghi WAV 44,1 kHz mono vào public/mxh/wyckoff-chuong-1-v4/sfx/:
- khop-lenh.wav: lệnh khớp (tiếng bấm phím ngắn + hai nốt chuông xác nhận đi lên).
- sap.wav: giá sập (tiếng thịch trầm + vụn giấy rơi). Cao độ đứng yên, không có tiếng "èo" trượt giọng.
- tua.wav: tua lại (băng từ chạy ngược 0,7 giây: tiếng rít tần số lặp nhanh + lạch cạch).
- mo-ra.wav: hé lộ (tiếng gió vút mềm 0,6 giây + một nốt chuông sáng).
- hoi.wav: câu hỏi cho người xem (hai nốt gỗ "bóc bóc" nhỏ).
Seed cố định nên chạy lại ra đúng file cũ.
"""

from __future__ import annotations

import wave
from pathlib import Path

import numpy as np

SR = 44_100
OUT = Path(__file__).resolve().parents[3] / "public" / "mxh" / "wyckoff-chuong-1-v4" / "sfx"
rng = np.random.default_rng(31)


def t(sec: float) -> np.ndarray:
    return np.arange(int(SR * sec)) / SR


def band(x: np.ndarray, lo: float, hi: float) -> np.ndarray:
    f = np.fft.rfftfreq(len(x), 1 / SR)
    mask = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    return np.fft.irfft(np.fft.rfft(x) * mask, len(x))


def env(n: int, attack: float, decay: float) -> np.ndarray:
    x = np.arange(n) / SR
    return np.minimum(1, x / max(attack, 1e-4)) * np.exp(-x / decay)


def bell(freq: float, sec: float, decay: float) -> np.ndarray:
    x = t(sec)
    tone = np.sin(2 * np.pi * freq * x) + 0.35 * np.sin(2 * np.pi * freq * 2.01 * x) + 0.12 * np.sin(2 * np.pi * freq * 3.02 * x)
    return tone * env(len(x), 0.004, decay)


def place(buf: np.ndarray, sig: np.ndarray, at: float, gain: float = 1.0) -> None:
    i = int(at * SR)
    n = min(len(sig), len(buf) - i)
    buf[i:i + n] += sig[:n] * gain


def write(name: str, x: np.ndarray, peak: float = 0.8) -> None:
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    fade = int(0.01 * SR)
    x[-fade:] *= np.linspace(1, 0, fade)
    OUT.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUT / name), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(OUT / name)


def khop_lenh() -> np.ndarray:
    buf = np.zeros(int(SR * 0.9))
    click = band(rng.standard_normal(int(SR * 0.03)), 1500, 6000) * env(int(SR * 0.03), 0.001, 0.006)
    place(buf, click, 0.0, 0.8)
    place(buf, bell(1318.5, 0.7, 0.18), 0.05, 0.5)  # E6
    place(buf, bell(1760.0, 0.7, 0.25), 0.15, 0.55)  # A6
    return buf


def sap() -> np.ndarray:
    buf = np.zeros(int(SR * 1.1))
    x = t(0.9)
    thud = np.sin(2 * np.pi * 55 * x) * env(len(x), 0.004, 0.22) + 0.5 * np.sin(2 * np.pi * 82 * x) * env(len(x), 0.002, 0.12)
    place(buf, thud, 0.0, 1.0)
    hit = band(rng.standard_normal(int(SR * 0.25)), 150, 2500) * env(int(SR * 0.25), 0.001, 0.05)
    place(buf, hit, 0.0, 0.6)
    for k in range(14):  # vụn giấy rơi
        tick = band(rng.standard_normal(int(SR * 0.02)), 2500, 8000) * env(int(SR * 0.02), 0.001, 0.004)
        place(buf, tick, 0.12 + rng.uniform(0, 0.7), 0.12 * (1 - k / 16))
    return buf


def tua() -> np.ndarray:
    n = int(SR * 0.8)
    x = np.arange(n) / SR
    # tiếng băng chạy ngược: tạp âm dải giữa điều biên nhanh dần, kèm vòng lặp "chíp" lặp 18 lần mỗi giây
    noise = band(rng.standard_normal(n), 900, 5000)
    am = 0.55 + 0.45 * np.sin(2 * np.pi * (14 + 10 * x / 0.8) * x)
    chirp = np.sin(2 * np.pi * 2400 * x) * (np.mod(x * 18, 1) < 0.25)
    sig = (noise * am + 0.25 * chirp) * np.minimum(1, x / 0.05) * np.minimum(1, (0.8 - x) / 0.08)
    for k in range(8):
        tick = band(rng.standard_normal(int(SR * 0.015)), 1000, 4000) * env(int(SR * 0.015), 0.001, 0.003)
        i = int((0.05 + k * 0.09) * SR)
        sig[i:i + len(tick)] += tick * 0.8
    return sig


def mo_ra() -> np.ndarray:
    buf = np.zeros(int(SR * 1.4))
    n = int(SR * 0.6)
    x = np.arange(n) / SR
    whoosh = band(rng.standard_normal(n), 300, 3500) * np.sin(np.pi * x / 0.6) ** 2
    place(buf, whoosh, 0.0, 0.7)
    place(buf, bell(1046.5, 0.9, 0.35), 0.45, 0.45)  # C6
    place(buf, bell(1568.0, 0.9, 0.3), 0.5, 0.3)  # G6
    return buf


def hoi() -> np.ndarray:
    buf = np.zeros(int(SR * 0.5))
    for at, f in ((0.0, 660), (0.16, 880)):
        x = t(0.18)
        wood = np.sin(2 * np.pi * f * x) * env(len(x), 0.001, 0.03) + 0.3 * band(rng.standard_normal(len(x)), 800, 3000) * env(len(x), 0.001, 0.008)
        place(buf, wood, at, 1.0)
    return buf


if __name__ == "__main__":
    write("khop-lenh.wav", khop_lenh(), 0.7)
    write("sap.wav", sap(), 0.85)
    write("tua.wav", tua(), 0.55)
    write("mo-ra.wav", mo_ra(), 0.6)
    write("hoi.wav", hoi(), 0.6)
