"""Bộ tiếng động cho "Cây nến đỏ", tổng hợp bằng code, không dùng file có bản quyền: gõ phím, tiếng vút, cú thịch, chuông, tiếng trượt.

`am_thanh.py` đặt tiếng vào mốc rồi gọi `xuat`. Hạt giống cố định nên chạy lại ra đúng file cũ.
"""

from __future__ import annotations

import json
import re
import subprocess
import wave
from pathlib import Path

import numpy as np

SR = 44_100
rng = np.random.default_rng(1931)


def t(s: float) -> np.ndarray:
    return np.arange(int(SR * s)) / SR


def loc(x: np.ndarray, lo: float, hi: float) -> np.ndarray:
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4), len(x))


def on(x: np.ndarray, vao: float, tat: float) -> np.ndarray:
    n = np.arange(len(x)) / SR
    y = x * np.minimum(1, n / vao) * np.exp(-n / tat)
    k = min(len(y), int(0.01 * SR))
    y[-k:] *= np.linspace(1, 0, k)
    return y


def dat(b: np.ndarray, x: np.ndarray, luc: float, to: float) -> None:
    """Cộng tiếng `x` vào kênh `b` ở giây `luc`, độ to `to`."""
    i = int(max(0, luc) * SR)
    if i >= len(b):
        return
    n = min(len(x), len(b) - i)
    b[i:i + n] += x[:n] * to


def go_phim() -> np.ndarray:
    return on(loc(rng.normal(0, 1, int(SR * 0.05)), 1400, 5200), 0.001, 0.008)


def vut(s: float = 0.4) -> np.ndarray:
    n = rng.normal(0, 1, int(SR * s))
    x = np.linspace(0, 1, len(n))
    return loc(n, 250, 2600) * np.sin(np.pi * x ** 0.6) ** 2


def thich(f0: float = 95) -> np.ndarray:
    x = t(0.7)
    pha = 2 * np.pi * np.cumsum(38 + (f0 - 38) * np.exp(-x / 0.05)) / SR
    return on(np.sin(pha), 0.002, 0.2) + 0.25 * on(loc(rng.normal(0, 1, len(x)), 80, 1500), 0.001, 0.04)


def chuong(f: float, s: float = 1.6) -> np.ndarray:
    x = t(s)
    return on(np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * 2.01 * f * x) + 0.15 * np.sin(2 * np.pi * 3.02 * f * x), 0.004, s / 4)


def truot(f0: float, f1: float, s: float) -> np.ndarray:
    """Tiếng trượt cao độ từ `f0` tới `f1`, rung nhẹ."""
    x = np.linspace(0, 1, int(SR * s))
    pha = 2 * np.pi * np.cumsum(f0 * (f1 / f0) ** x * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * x * s))) / SR
    return (np.sin(pha) + 0.3 * np.sin(2 * pha)) * np.minimum(1, np.minimum(x, 1 - x) / 0.08)


def xuat(nen: np.ndarray, buf: np.ndarray, thu_muc: Path, ten: str = "am-thanh.wav", ep: float = 1.25) -> None:
    """Trộn nền và hiệu ứng, chỉnh độ to, ghi `ten` (48 kHz stereo, khoảng -14 LUFS, đỉnh dưới -1,5 dBTP)."""
    def do_rms(x: np.ndarray) -> float:
        return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)

    print(f"nền {do_rms(nen):.1f} dB, hiệu ứng {do_rms(buf):.1f} dB")
    tong = np.tanh((nen + buf) * ep)
    tho = thu_muc / "_tho.wav"
    tong = tong / np.max(np.abs(tong)) * 0.95
    with wave.open(str(tho), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((tong * 32767).astype("<i2").tobytes())
    do = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tho), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                        capture_output=True, text=True, encoding="utf-8").stderr
    m = json.loads(re.findall(r"\{[^{}]*\}", do)[-1])
    tang = -17.0 - float(m["input_i"])  # nhân đôi thành stereo thì to thêm 3 dB, thành -14
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tho), "-af",
                    f"volume={tang:.2f}dB,pan=stereo|c0=c0|c1=c0,aresample=192000,alimiter=limit=0.8:attack=3:release=60:level=disabled,aresample=48000", str(thu_muc / ten)], check=True)
    tho.unlink()
    print(ten, round(len(buf) / SR, 2), "giây, tăng", round(tang, 1), "dB")
