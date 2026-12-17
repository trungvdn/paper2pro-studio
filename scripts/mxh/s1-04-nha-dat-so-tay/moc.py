"""Liệt kê khung bắt đầu, dài của từng trang và kiểm các mốc useCue trong S1Tap4SoTay.tsx có khớp lời đọc không."""
import json, math, re, sys, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
A = ROOT / "public/mxh/s1-04-nha-dat-so-tay" / (sys.argv[1] if len(sys.argv) > 1 else "")
TAIL = [16, 14, 14, 18, 18, 14, 14, 14, 72, 20, 24, 45]


def norm(w):
    return re.sub(r'[.,:;!?…"“”()—-]', "", w.lower())


def main():
    src = (ROOT / "src/compositions/mxh/S1Tap4SoTay.tsx").read_text(encoding="utf-8")
    parts = re.split(r"\n/\* (\d+)\. ", src)
    start = 0
    for i in range(12):
        words = [w for w in json.loads((A / f"scene{i+1}.json").read_text(encoding="utf-8")) if w["text"].strip()]
        with wave.open(str(A / f"scene{i+1}.wav")) as w:
            sec = w.getnframes() / w.getframerate()
        n = math.ceil(sec * 30) + TAIL[i]
        ws = [norm(w["text"]) for w in words]
        cues = []
        for ph in re.findall(r'cue\("([^"]+)"', parts[2 + 2 * i]):
            t = [norm(x) for x in ph.split()]
            hit = [k for k in range(len(ws)) if ws[k:k + len(t)] == t]
            cues.append(f"{ph}={round(words[hit[0]]['startMs'] * .03) if hit else 'KHÔNG KHỚP'}" + (f"(x{len(hit)})" if len(hit) > 1 else ""))
        print(f"{i+1}: bắt đầu {start}, dài {n} ({sec:.1f}s) | " + ", ".join(cues))
        start += n - 12
    print("tổng", (start + 12) / 30)


main()
