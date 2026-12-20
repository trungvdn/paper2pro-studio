"""Giọng V3.1: cảnh 1, 2, 6 thu lại (`_ca-bai-1-2-6.wav`), cảnh 3, 4, 5, 7, 8 chép nguyên từ V3.

    python scripts/mxh/s1-06-co-phieu-v3-1/giong.py

Cắt, cân độ to, căn từng từ bằng các hàm của V3. `GAP` đặt lại khoảng nghỉ trước một từ (giây), không đổi tốc độ đọc.
"""
import importlib.util
import json
import shutil
import subprocess
import sys
import wave
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
spec = importlib.util.spec_from_file_location("g3", ROOT / "scripts/mxh/s1-06-co-phieu-v3/giong.py")
g3 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(g3)
old_syl = g3.syl
g3.syl = lambda w: 2 if w.lower().startswith("vingroup") else old_syl(w)
V3, OUT = ROOT / "public/mxh/s1-06-co-phieu-v3", ROOT / "public/mxh/s1-06-co-phieu-v3-1"
CUT = {1: (0.0, 5.4), 2: (5.4, 12.5), 6: (12.5, 27.02)}
# {từ thứ: giây tuyệt đối trong file thu}: đầu từ ngay sau khoảng lặng đo được, lời đã chép lại để xác nhận
PIN = {1: {5: 2.05, 14: 4.27}, 2: {7: 7.86, 16: 10.15},
       6: {8: 15.13, 12: 16.26, 16: 17.54, 18: 18.23, 27: 20.88, 31: 22.11, 36: 23.14, 43: 25.10}}
GAP = {1: {5: 0.30, 14: 0.42}, 2: {16: 0.50}, 6: {8: 0.48, 16: 0.42, 31: 0.48, 43: 1.25}}  # 1,25 giây: giữ cột −13,4%

sys.stdout.reconfigure(encoding="utf-8")
for i in (3, 4, 5, 7, 8):
    for e in ("wav", "mp3", "json"):
        shutil.copy2(V3 / f"scene{i}.{e}", OUT / f"scene{i}.{e}")
with wave.open(str(OUT / "_ca-bai-1-2-6.wav")) as w:
    sr = w.getframerate()
    raw = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
for i, (a, b) in CUT.items():
    words = (HERE / f"scene{i}.txt").read_text(encoding="utf-8").split()
    x = raw[int(a * sr):int(b * sr)]
    loud = np.nonzero(np.abs(x) > 0.02)[0]
    s0 = max(0, loud[0] - int(0.08 * sr))
    x = x[s0:loud[-1] + int(0.12 * sr)].copy()
    f = int(0.03 * sr)
    x[-f:] *= np.linspace(1, 0, f)
    t0 = a + s0 / sr
    tm = g3.align(x, sr, words, {k: v - t0 for k, v in PIN[i].items()})
    at, gain, q = [], [], 0
    for k, w in enumerate(words):
        if w[-1] in ".,:?":
            s, e = tm[q][0], tm[k][1]
            g = 10 ** (0.75 * (g3.TARGET - g3.lev(x[int(s * sr):int(e * sr)])) / 20)
            at += [s, e]
            gain += [g, g]
            q = k + 1
    y = x * np.interp(np.arange(len(x)) / sr, at, gain)
    y *= 10 ** ((g3.TARGET - g3.lev(y)) / 20)
    for k, want in GAP[i].items():
        # khoảng lặng thật quanh mốc đã ghim
        p = tm[k][0]
        en = lambda t: np.sqrt((y[int(t * sr):int((t + 0.01) * sr)] ** 2).mean())
        z = p
        while en(z) > 0.012 and z > p - 0.1:
            z -= 0.01
        s = z
        while s > 0 and en(s - 0.01) < 0.012:
            s -= 0.01
        have = z - s
        mid, d = int((s + z) / 2 * sr), want - have
        if d > 0:
            rng = np.random.default_rng(6)
            floor = rng.normal(0, max(1e-4, np.median(np.abs(y[int(s * sr):int(z * sr)]))), int(d * sr))
            y = np.concatenate([y[:mid], floor, y[mid:]])
        else:
            h = int(-d * sr / 2)
            y = np.concatenate([y[:mid - h], y[mid + h:]])
        tm = [(u, v) if j < k else (u + d, v + d) for j, (u, v) in enumerate(tm)]
        print(f"cảnh {i}: nghỉ trước '{words[k]}' {have:.2f} -> {want:.2f}")
    over = np.abs(y) > 0.66
    y[over] = np.sign(y[over]) * (0.66 + 0.26 * np.tanh((np.abs(y[over]) - 0.66) / 0.26))
    y = np.concatenate([y, np.zeros(int(0.2 * sr))])
    wav = OUT / f"scene{i}.wav"
    g3.tts_series.write_wav(wav, (y * 32767).astype("<i2").tobytes())
    subprocess.run([str(g3.tts_gemini.FFMPEG), "-y", "-loglevel", "error", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "192k", str(wav.with_suffix(".mp3"))], check=True)
    js = [{"text": w, "startMs": round(s * 1000), "endMs": round(e * 1000)} for w, (s, e) in zip(words, tm)]
    (OUT / f"scene{i}.json").write_text(json.dumps(js, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"cảnh {i}: {len(y) / sr:.2f} giây, {g3.lev(y):.1f} dB\n   " + " ".join(f"{w}@{s:.2f}" for w, (s, _) in zip(words, tm)))
