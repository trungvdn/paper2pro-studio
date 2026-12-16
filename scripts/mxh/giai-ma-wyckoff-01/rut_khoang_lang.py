"""Rút ngắn khoảng lặng giữa các câu của giọng đọc tập 01 để video nằm trong 55–65 giây (giữ nguyên tốc độ, cao độ).

    python scripts/mxh/giai-ma-wyckoff-01/rut_khoang_lang.py

Đọc `public/mxh/giai-ma-wyckoff-01/sceneN.orig.wav` (bản gốc của `tts_series.py`; lần chạy đầu tự đổi tên `sceneN.wav`
thành `.orig.wav`) và `sceneN.orig.json`. Khoảng lặng giữa hai từ dài hơn mức cho phép (sau dấu câu 0,32 giây, giữa
câu 0,2 giây) bị cắt bớt ở giữa, nối bằng crossfade 20 ms; đuôi giữ 0,15 giây. Ghi lại `sceneN.wav`, `sceneN.mp3`,
`sceneN.json` (thời gian từng từ dịch theo phần đã cắt).
"""

from __future__ import annotations

import json
import re
import subprocess
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[3]
DIR = ROOT / "public" / "mxh" / "giai-ma-wyckoff-01"
FFMPEG = ROOT / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe"
PUNCT_GAP, WORD_GAP, TAIL, FADE = 0.32, 0.2, 0.15, 0.02


def main() -> None:
    total = 0.0
    for i in range(1, 9):
        wav, js = DIR / f"scene{i}.wav", DIR / f"scene{i}.json"
        owav, ojs = DIR / f"scene{i}.orig.wav", DIR / f"scene{i}.orig.json"
        if not owav.exists():
            wav.rename(owav)
            js.rename(ojs)
        with wave.open(str(owav)) as w:
            rate, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
            data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, ch).astype(np.float32)
        words = json.loads(ojs.read_text(encoding="utf-8"))
        spoken = [w for w in words if w["text"].strip()]
        # các đoạn cắt (giây, trên trục gốc)
        cuts: list[tuple[float, float]] = []
        for a, b in zip(spoken, spoken[1:]):
            gap = (b["startMs"] - a["endMs"]) / 1000
            keep = PUNCT_GAP if re.search(r"[.,:;!?…]$", a["text"]) else WORD_GAP
            if gap > keep + 0.03:
                mid = (a["endMs"] + b["startMs"]) / 2000
                cuts.append((mid - (gap - keep) / 2, mid + (gap - keep) / 2))
        end = spoken[-1]["endMs"] / 1000 + TAIL
        n = len(data)
        out, pos = [], 0
        fade = int(FADE * rate)
        for a, b in cuts:
            sa, sb = int(a * rate), int(b * rate)
            seg = data[pos:sa].copy()
            out.append(seg)
            pos = sb
        out.append(data[pos:min(n, int(end * rate))])
        # crossfade nhỏ ở mỗi chỗ nối
        y = out[0]
        for seg in out[1:]:
            if len(y) > fade and len(seg) > fade:
                ramp = np.linspace(0, 1, fade)[:, None]
                y = np.concatenate([y[:-fade], y[-fade:] * (1 - ramp) + seg[:fade] * ramp, seg[fade:]])
            else:
                y = np.concatenate([y, seg])
        y[-int(0.05 * rate):] *= np.linspace(1, 0, int(0.05 * rate))[:, None]

        def shift(ms: float) -> float:
            s = ms / 1000
            removed = sum(min(b, s) - a for a, b in cuts if s > a)
            # mỗi chỗ nối ngắn đi `fade` mẫu
            joins = sum(1 for a, _ in cuts if s > a)
            return round((s - removed) * 1000 - joins * FADE * 1000)

        new = [{**w, "startMs": shift(w["startMs"]), "endMs": shift(w["endMs"])} for w in words]
        with wave.open(str(wav), "wb") as w:
            w.setnchannels(ch)
            w.setsampwidth(sw)
            w.setframerate(rate)
            w.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes())
        js.write_text(json.dumps(new, ensure_ascii=False, indent=1), encoding="utf-8")
        subprocess.run([str(FFMPEG), "-v", "error", "-y", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "192k", str(DIR / f"scene{i}.mp3")], check=True)
        dur = len(y) / rate
        total += dur
        print(f"scene{i}: {n / rate:.2f} -> {dur:.2f} giây, cắt {len(cuts)} khoảng")
    print(f"tổng {total:.2f} giây")


if __name__ == "__main__":
    main()
