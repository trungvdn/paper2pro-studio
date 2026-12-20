"""Cân độ to bản cuối: -14 LUFS, đỉnh thật không quá -1 dBTP, chép nguyên hình (không nén lại video).

    python scripts/mxh/s1-06-co-phieu-v3-1/am_thanh_cuoi.py <vào.mp4> <ra.mp4>

Đo theo BS.1770. Nâng đều cả bài rồi chặn đỉnh có nhìn trước 4 ms, nhả 120 ms; in mức giảm lớn nhất để biết có bóp tiếng không.
"""
import os
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np
from scipy import ndimage as ndi
from scipy import signal as S

FF = Path(__file__).resolve().parents[3] / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
TARGET, CEIL = -14.0, 10 ** (-1.6 / 20)


def lufs(x: np.ndarray, r: int) -> float:
    G, Q, f0 = 3.999843853973347, 0.7071752369554196, 1681.974450955533
    K = np.tan(np.pi * f0 / r)
    Vh = 10 ** (G / 20)
    Vb = Vh ** 0.4996667741545416
    a0 = 1 + K / Q + K * K
    y = S.lfilter([(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0], [1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0], x, axis=0)
    f0, Q = 38.13547087602444, 0.5003270373238773
    K = np.tan(np.pi * f0 / r)
    a0 = 1 + K / Q + K * K
    y = S.lfilter([1, -2, 1], [1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0], y, axis=0)
    n, h = int(0.4 * r), int(0.1 * r)
    z = np.array([(y[i:i + n] ** 2).mean(0).sum() for i in range(0, len(y) - n, h)])
    L = -0.691 + 10 * np.log10(z + 1e-12)
    t = -0.691 + 10 * np.log10(z[L > -70].mean()) - 10
    return float(-0.691 + 10 * np.log10(z[(L > -70) & (L > t)].mean()))


def dbtp(x: np.ndarray) -> float:
    return float(20 * np.log10(np.abs(S.resample_poly(x, 4, 1, axis=0)).max()))


def read(p: Path) -> tuple[np.ndarray, int]:
    with wave.open(str(p)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, w.getnchannels()) / 32768, w.getframerate()


def limit(x: np.ndarray, r: int) -> tuple[np.ndarray, float]:
    pk = np.abs(S.resample_poly(x, 4, 1, axis=0)).max(1)
    pk = pk[:len(x) * 4].reshape(-1, 4).max(1)
    need = np.minimum(1, CEIL / np.maximum(pk, 1e-9))
    look = int(0.004 * r)
    g = ndi.minimum_filter1d(need, 2 * look + 1)
    rel = np.exp(-1 / (0.12 * r))
    out = np.empty_like(g)
    c = 1.0
    for i, v in enumerate(g):
        c = v if v < c else 1 - (1 - c) * rel if 1 - (1 - c) * rel < v else v
        out[i] = c
    out = ndi.uniform_filter1d(out, look)
    return x * np.minimum(out, 1)[:, None], float(20 * np.log10(out.min()))


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    src, dst = sys.argv[1:3]
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, "a.wav"), os.path.join(d, "b.wav")
        subprocess.run([str(FF), "-y", "-loglevel", "error", "-i", src, "-ar", "48000", "-ac", "2", a], check=True)
        x, r = read(Path(a))
        print(f"vào: {lufs(x, r):.1f} LUFS, {dbtp(x):.1f} dBTP")
        gain = TARGET - lufs(x, r)
        for _ in range(4):
            y, cut = limit(x * 10 ** (gain / 20), r)
            gain += TARGET - lufs(y, r)
        print(f"ra: nâng {gain:.1f} dB, chặn đỉnh nhiều nhất {cut:.1f} dB, {lufs(y, r):.1f} LUFS, {dbtp(y):.1f} dBTP")
        with wave.open(b, "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(r)
            w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
        subprocess.run([str(FF), "-y", "-loglevel", "error", "-i", src, "-i", b, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", dst], check=True)
        subprocess.run([str(FF), "-y", "-loglevel", "error", "-i", dst, "-ar", "48000", "-ac", "2", a], check=True)
        z, r = read(Path(a))
        print(f"file cuối: {lufs(z, r):.1f} LUFS, {dbtp(z):.1f} dBTP, mẫu chạm trần {int((np.abs(z) > 0.999).sum())}")


if __name__ == "__main__":
    main()
