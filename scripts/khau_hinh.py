"""Độ mở miệng theo từng khung hình (30 fps) của giọng đọc, cho khẩu hình AI Host.

    python scripts/khau_hinh.py public/mxh/s1-04-nha-dat-so-tay/giong-2

Đọc sceneN.wav, ghi mieng.json: {"sceneN": [0..1, ...]}. Dựa vào độ lớn dải nguyên âm (250-3000 Hz) của giọng: âm tiết mở
miệng, khoảng nghỉ khép miệng. Đây là khẩu hình theo nhịp nói, không phân biệt từng âm (môi tròn, môi bặm).
"""
from __future__ import annotations

import json
import re
import sys
import wave
from pathlib import Path

import numpy as np

FPS = 30


def openness(path: Path) -> list[float]:
    with wave.open(str(path)) as w:
        rate = w.getframerate()
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    win = int(rate * 0.04)
    pad = np.concatenate([np.zeros(win // 2), x, np.zeros(win)])
    freq = np.fft.rfftfreq(win, 1 / rate)
    band = (freq > 250) & (freq < 3000)
    level = []
    for f in range(int(np.ceil(len(x) / rate * FPS))):
        s = int(f / FPS * rate)
        level.append(np.sqrt((np.abs(np.fft.rfft(pad[s: s + win] * np.hanning(win)))[band] ** 2).sum()))
    a = np.array(level)
    a = np.clip(a / np.percentile(a, 92), 0, 1)
    a = np.clip((a - 0.12) / 0.88, 0, 1) ** 0.8
    # Mở nhanh, khép chậm hơn một chút như cơ miệng
    out, cur = [], 0.0
    for v in a:
        cur += (v - cur) * (0.8 if v > cur else 0.6)
        out.append(round(float(cur), 2))
    return out


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    d = Path(sys.argv[1])
    files = sorted(d.glob("scene*.wav"), key=lambda p: int(re.sub(r"\D", "", p.stem)))
    data = {p.stem: openness(p) for p in files}
    (d / "mieng.json").write_text(json.dumps(data, separators=(",", ":")), encoding="utf-8")
    for k, v in data.items():
        print(k, len(v), "khung, mở trung bình", round(float(np.mean(v)), 2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
