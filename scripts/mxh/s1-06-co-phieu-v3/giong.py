"""Hậu kỳ giọng Tập 6 V3: cắt `_ca-bai.wav` (một lần đọc của tts_cam_xuc.py --one-call) thành 8 cảnh.

    python scripts/mxh/s1-06-co-phieu-v3/giong.py

Giữ nguyên tốc độ đọc. Mỗi vế câu đưa gần về cùng độ to, thêm khoảng lặng trước "40 triệu" và "67 phần trăm", rồi căn
thời gian từng từ: quy hoạch động theo âm tiết trên năng lượng và thay đổi phổ (không rải đều như align_captions.py).
Ghi sceneN.wav/.mp3/.json và `voiceover.wav` (giọng ghép liền theo mốc video).
"""
from __future__ import annotations
import json
import math
import subprocess
import sys
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts"))
import align_captions  # noqa: E402
import tts_gemini  # noqa: E402
import tts_series  # noqa: E402
import wave  # noqa: E402

HERE, OUT = Path(__file__).resolve().parent, ROOT / "public/mxh/s1-06-co-phieu-v3"
# Giây cắt trong _ca-bai.wav, đều nằm giữa khoảng lặng cuối câu
CUTS = [0.0, 4.89, 13.59, 23.56, 33.10, 44.92, 59.27, 70.30, 77.28]
PAUSE = {(4, "40"): 0.60, (5, "67"): 0.62}  # tổng khoảng lặng trước từ này
# Mốc đầu từ đã xác nhận bằng cách chép lời từng mẩu cắt (cảnh: {từ thứ: giây})
PIN = {2: {2: 1.50, 8: 3.22, 17: 6.02}}
TARGET = -15.6  # dBFS phần có tiếng
HOP = 0.01


def syl(w: str) -> int:
    return 4 if w.lower().startswith("vn-index") else align_captions.spoken_syllables(w)


def align(x: np.ndarray, sr: int, words: list[str], pin: dict[int, float]) -> list[tuple[float, float]]:
    """(đầu, cuối) giây của từng từ."""
    n = int(sr * HOP)
    T = len(x) // n
    win = np.hanning(4 * n)
    pad = np.pad(x, (2 * n, 2 * n))
    S = np.log(np.abs(np.fft.rfft(np.stack([pad[i * n:i * n + 4 * n] * win for i in range(T)]), axis=1))[:, :int(6000 * 4 * n / sr)] + 1e-3)
    en = 20 * np.log10(np.sqrt(np.array([(x[i * n:(i + 1) * n] ** 2).mean() for i in range(T)])) + 1e-5)
    en = np.convolve(en, np.ones(3) / 3, "same")
    flux = np.zeros(T)
    flux[2:-2] = np.abs(S[4:] - S[:-4]).mean(1)
    flux /= np.percentile(flux, 95)
    near = np.array([en[max(0, i - 9):i + 10].max() for i in range(T)])
    dip = np.clip((near - en) / 18, 0, 1)
    edge = np.clip(flux, 0, 1.2) + dip  # càng lớn càng giống ranh giới âm tiết
    quiet = en < -40
    cq = np.concatenate([[0], np.cumsum(quiet)])
    units = [(k, j == 0, j == syl(w) - 1) for k, w in enumerate(words) for j in range(syl(w))]
    mean = (T - quiet.sum()) / len(units)
    INF = 1e9
    best = np.full(T + 1, INF)
    best[0] = 0
    back: list[np.ndarray] = []
    for u, (k, first, last) in enumerate(units):
        # khoảng lặng trước âm tiết: chỉ trước từ mới; gần như miễn phí nếu từ trước có dấu câu
        start, frm = best.copy(), np.arange(T + 1)
        if first:
            free = u == 0 or words[k - 1][-1] in ".,:?"
            for t in range(1, T):
                for g in range(5, min(t, 130)):
                    if cq[t] - cq[t - g] < 0.8 * g:
                        if g > 12:
                            break
                        continue
                    c = best[t - g] + (0.1 if free else 1.2)
                    if c < start[t]:
                        start[t], frm[t] = c, t - g
            if free and u:  # hết câu mà không nghỉ thì hơi lạ
                still = frm == np.arange(T + 1)
                start[still] += 0.5 if words[k - 1][-1] == "," else 1.0
        if first and k in pin:
            start[np.abs(np.arange(T + 1) * HOP - pin[k]) > 0.1] = INF
        new, bk = np.full(T + 1, INF), np.zeros((T + 1, 2), int)
        long = 1.25 if last and words[k][-1] in ".,:?" else 1.0
        for d in range(7, 52):
            pr = 2.2 * math.log(d / (mean * long)) ** 2
            s = start[:T + 1 - d]
            q = cq[d:] - cq[:T + 1 - d]
            c = s + pr - 0.55 * np.append(edge, 1)[d:] + 0.25 * q
            m = c < new[d:]
            new[d:][m] = c[m]
            bk[d:, 0][m] = np.arange(T + 1 - d)[m]
            bk[d:, 1][m] = frm[:T + 1 - d][m]
        back.append(bk)
        best = new
    ends = best + 0.25 * ((T - np.arange(T + 1)) - (cq[T] - cq))
    t = int(np.argmin(ends))
    span = []
    for bk in reversed(back):
        a, p = bk[t]
        span.append((a, t))
        t = p
    span.reverse()
    out = []
    for k in range(len(words)):
        us = [span[i] for i, (q, _, _) in enumerate(units) if q == k]
        out.append((us[0][0] * HOP, us[-1][1] * HOP))
    return out


def lev(z: np.ndarray) -> float:
    z = z[np.abs(z) > 0.012]
    return 20 * np.log10(np.sqrt((z ** 2).mean()))


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    with wave.open(str(OUT / "_ca-bai.wav")) as w:
        sr = w.getframerate()
        raw = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    for i in range(1, 9):
        words = (HERE / f"scene{i}.txt").read_text(encoding="utf-8").split()
        x = raw[int(CUTS[i - 1] * sr):int(CUTS[i] * sr)]
        loud = np.nonzero(np.abs(x) > 0.02)[0]
        x = x[max(0, loud[0] - int(0.08 * sr)):loud[-1] + int(0.12 * sr)].copy()
        f = int(0.03 * sr)
        x[-f:] *= np.linspace(1, 0, f)
        tm = align(x, sr, words, PIN.get(i, {}))
        # độ to từng vế: kéo 75% về TARGET, chuyển mềm ở khoảng nghỉ
        at, gain, log, a = [], [], [], 0
        for k, w in enumerate(words):
            if w[-1] in ".,:?":
                s, e = tm[a][0], tm[k][1]
                cur = lev(x[int(s * sr):int(e * sr)])
                g = 10 ** (0.75 * (TARGET - cur) / 20)
                at += [s, e]
                gain += [g, g]
                log.append(f"{' '.join(words[a:k + 1])} {s:.2f}-{e:.2f}")
                a = k + 1
        y = x * np.interp(np.arange(len(x)) / sr, at, gain)
        y *= 10 ** ((TARGET - lev(y)) / 20)
        # khoảng lặng nhấn số
        for (sc, word), total in PAUSE.items():
            if sc != i:
                continue
            k = next(q for q in range(1, len(words)) if words[q] == word and words[q - 1][-1] == ",")
            have = tm[k][0] - tm[k - 1][1]
            add = max(0.0, total - have)
            mid = int((tm[k][0] + tm[k - 1][1]) / 2 * sr)
            seg = y[int(tm[k - 1][1] * sr):int(tm[k][0] * sr)]
            rng = np.random.default_rng(6)
            floor = rng.normal(0, max(1e-4, np.median(np.abs(seg))), int(add * sr))
            y = np.concatenate([y[:mid], floor, y[mid:]])
            tm = [(s, e) if q < k else (s + add, e + add) for q, (s, e) in enumerate(tm)]
            log.append(f"[nghỉ trước {word}: {have:.2f} -> {have + add:.2f} giây]")
        over = np.abs(y) > 0.66
        y[over] = np.sign(y[over]) * (0.66 + 0.26 * np.tanh((np.abs(y[over]) - 0.66) / 0.26))
        y = np.concatenate([y, np.zeros(int(0.2 * sr))])
        wav = OUT / f"scene{i}.wav"
        tts_series.write_wav(wav, (y * 32767).astype("<i2").tobytes())
        subprocess.run([str(tts_gemini.FFMPEG), "-y", "-loglevel", "error", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "192k", str(wav.with_suffix(".mp3"))], check=True)
        js = [{"text": w, "startMs": round(s * 1000), "endMs": round(e * 1000)} for w, (s, e) in zip(words, tm)]
        (OUT / f"scene{i}.json").write_text(json.dumps(js, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"cảnh {i}: {len(y) / sr:.2f} giây, {lev(y):.1f} dB, đỉnh {20 * np.log10(np.abs(y).max()):.1f}\n   " + " | ".join(log))
        print("   " + " ".join(f"{w}@{s:.2f}" for w, (s, _) in zip(words, tm)))


if __name__ == "__main__":
    main()
