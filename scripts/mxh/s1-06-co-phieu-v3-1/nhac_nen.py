"""Nhạc nền Tập 6 V3.1: ba đoạn cảm xúc theo mốc lời đọc (soạn bằng code, dùng lại nhạc cụ của `s1-01-lam-phat/nhac_nen.py`).

    python scripts/mxh/s1-06-co-phieu-v3-1/nhac_nen.py

1. Tò mò (cảnh 1, 2) rồi dồn dập (cảnh 3: FOMO): thêm dần gảy, trống, shaker.
2. Cú rơi (cảnh 4): nhịp dừng, còn tiếng trầm và nhịp tim; gần như tắt ở khoảng lặng trước "40 triệu" rồi một
   tiếng trầm. Cảnh 5: căng, thưa; cũng lặng trước "67 phần trăm".
3. Sáng sủa, nhẹ dần (cảnh 6 tới hết): vòng F - C - Dm - Bb, có chuông.

File ghi sẵn ở mức phát cuối cùng: trong Remotion đặt volume = 1. `LEVEL` là RMS đoạn đầy đủ (dBFS); V1 tương đương -35,1.
Thời lượng cảnh đọc từ wav, `TAILS` phải trùng `S1Tap6V31.tsx`.
"""

from __future__ import annotations

import importlib.util
import json
import math
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location("nn", ROOT / "scripts/mxh/s1-01-lam-phat/nhac_nen.py")
nn = importlib.util.module_from_spec(spec)
spec.loader.exec_module(nn)

DIR = ROOT / "public/mxh/s1-06-co-phieu-v3-1"
TAILS = [12, 12, 12, 22, 54, 20, 84, 34]
TURN = 12
LEVEL = -31.3
BEAT, BAR, SR = nn.BEAT, nn.BAR, nn.SR
DM, BB, F, C = nn.PROG
BRIGHT = [F, C, DM, BB]


def timeline() -> tuple[list[float], float]:
    starts, f = [], 0
    for i, tail in enumerate(TAILS, 1):
        with wave.open(str(DIR / f"scene{i}.wav")) as w:
            n = math.ceil(w.getnframes() / w.getframerate() * 30) + tail
        starts.append(f / 30)
        f += n - TURN
    return starts, (f + TURN) / 30


def word(scene: int, text: str, nth: int = 0) -> float:
    ws = json.loads((DIR / f"scene{scene}.json").read_text(encoding="utf-8"))
    return [w for w in ws if w["text"].strip(",.?").lower() == text][nth]["startMs"] / 1000


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    st, length = timeline()
    fomo, drop, calc, bright = st[2], st[3] + word(4, "quay"), st[4], st[5]
    hits = [(st[3] + word(4, "mất"), st[3] + word(4, "40")), (st[4] + word(5, "gần"), st[4] + word(5, "67"))]
    mix = nn.Mix(length)

    def bar(start: float, chord, end: float, arp: float, kick: float, shake: float, bell: bool = False, bright_arp: bool = False) -> None:
        root, notes = chord
        sec = min(BAR, end - start)
        if sec < 0.3:
            return
        mix.add(nn.pad(notes, sec + 0.4), start, gain=0.26)
        mix.add(nn.bass(root - 12, sec * 0.95), start, gain=0.24)
        for i in range(8):
            at = start + i * BEAT / 2
            if at >= end - 0.05:
                break
            if arp:
                m = notes[i % 3] + (12 if i in (3, 7) or bright_arp and i % 2 else 0)
                mix.add(nn.pluck(m), at, pan=-0.3 if i % 2 else 0.3, gain=arp)
            if shake:
                mix.add(nn.shaker(), at + BEAT / 4, pan=0.4, gain=shake if i % 2 else shake * 0.6)
            if kick and i in (0, 4):
                mix.add(nn.kick(), at, gain=kick)
        if bell:
            for j, m in enumerate(nn.MELODY[:4]):
                if start + j * BEAT < end:
                    mix.add(nn.bell(m + 12), start + j * BEAT, pan=0.15, gain=0.08)

    # 1. Tò mò, rồi dồn dập theo FOMO
    t, b = 0.0, 0
    while t < drop:
        hot = t >= fomo - BAR / 2
        bar(t, nn.PROG[b % 4], drop, arp=0.3 if hot else 0.2, kick=0.42 if hot else 0.0, shake=0.07 if hot else 0.0)
        if not hot:
            mix.add(nn.boom(), t, gain=0.4)
        t += BAR
        b += 1
    # 2. Cú rơi: tiếng trầm buông, nhịp tim; rồi phần tính toán căng, thưa
    mix.add(nn.boom(), drop, gain=0.9)
    t = drop
    while t < calc:
        mix.add(nn.pad([50, 57, 62], min(BAR, calc - t) + 0.4), t, gain=0.2)
        for k in (0, 0.32):
            mix.add(nn.kick(), t + k, gain=0.4 if k == 0 else 0.26)
            mix.add(nn.kick(), t + 2 * BEAT + k, gain=0.4 if k == 0 else 0.26)
        t += BAR
    for _, hit in hits:
        mix.add(nn.boom(), hit, gain=0.8)
    # Hook: tiếng trầm ngay khung đầu và lúc "60 triệu" đóng xuống
    mix.add(nn.boom(), 0.0, gain=0.9)
    mix.add(nn.boom(), word(1, "60"), gain=0.9)
    t, b = calc, 0
    while t < bright:
        bar(t, (DM, BB)[b % 2], bright, arp=0.2, kick=0.3, shake=0.03)
        t += BAR
        b += 1
    # 3. Sáng dần
    t, b = bright, 0
    while t < length:
        bar(t, BRIGHT[b % 4], length, arp=0.26, kick=0.32, shake=0.04, bell=b % 2 == 1, bright_arp=True)
        t += BAR
        b += 1

    x = np.stack([mix.l, mix.r], axis=1)
    sec = np.arange(mix.n) / SR
    # Lặng dần từ từ đứng trước con số, trở lại đúng lúc con số được đọc
    hush = np.ones(mix.n)
    for a, z in hits:
        hush *= 1 - 0.9 * np.clip((sec - a) / 0.3, 0, 1) * np.clip((z - sec) / 0.05 + 1, 0, 1)
    out = np.clip((length - sec) / 3.0, 0, 1)
    x *= (hush * out)[:, None]
    ref = x[int(fomo * SR): int(drop * SR)]
    x *= 10 ** (LEVEL / 20) / np.sqrt((ref ** 2).mean())
    peak = np.abs(x).max()
    assert peak < 0.5, f"đỉnh nhạc quá cao {peak:.2f}"
    with wave.open(str(DIR / "nhac-nen.wav"), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())

    def db(a: float, z: float) -> str:
        s = x[int(a * SR): int(z * SR)].mean(1)
        sp = np.fft.rfft(s)
        fr = np.fft.rfftfreq(len(s), 1 / SR)
        hi = np.fft.irfft(np.where(fr > 200, sp, 0), len(s))
        return f"{20 * np.log10(np.sqrt((s ** 2).mean())):.1f} dB, trên 200 Hz {20 * np.log10(np.sqrt((hi ** 2).mean())):.1f} dB"

    print(f"dài {length:.1f} giây, cảnh bắt đầu {[round(s, 1) for s in st]}, đỉnh {20 * np.log10(peak):.1f} dB")
    for name, a, z in (("tò mò", 0, fomo), ("FOMO", fomo, drop), ("lặng trước 40", hits[0][1] - 0.45, hits[0][1] - 0.05), ("lặng trước 67", hits[1][1] - 0.45, hits[1][1] - 0.05), ("tính", calc, bright), ("sáng", bright, length - 3)):
        print(f"{name}: {a:.1f}-{z:.1f} giây, {db(a, z)}")


if __name__ == "__main__":
    main()
