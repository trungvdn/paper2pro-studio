"""Giọng đọc kể chuyện: mỗi cảnh một phong cách đọc riêng (tò mò, hào hứng, hụt hẫng, dứt khoát...), Gemini 3.8 TTS.

    python scripts/tts_cam_xuc.py --dir scripts/mxh/<tập> --scenes scene1 scene2 ... --out-dir public/mxh/<tập>/<giọng> \\
        --style scripts/mxh/<tập>/phong-cach.json --voice vi-vn-... --lexicon scripts/mxh/<tập>/phat-am.txt --speed 1.05

Khác `tts_series.py` (đọc cả bài một lần, một sắc thái): ở đây gọi từng cảnh qua Interactions API, phong cách nằm ở trường
riêng `speech_metadata.style` nên không bị đọc lẫn vào lời. Dùng giọng có mã ngôn ngữ `vi-VN` trong Voice Library để chất
giọng giữ nguyên giữa các cảnh (`--list` liệt kê). Phong cách viết ngắn, tiếng Anh; không ghi tuổi, giới tính, vùng miền
trong đó (tài liệu Google: dễ làm lệch giọng), những thứ ấy chọn bằng `--voice`.

`phong-cach.json`: {"scene1": {"style": "...", "text": "lời có thẻ <short pause> (không bắt buộc)"}, ...}. `text` chỉ để thêm
thẻ, dấu ngắt: bỏ thẻ và dấu câu đi phải trùng `sceneN.txt`, nếu không script dừng.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import wave
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy as np  # noqa: E402

import align_captions  # noqa: E402
import tts_gemini  # noqa: E402
import tts_series  # noqa: E402
import voice_profile  # noqa: E402

API = "https://generativelanguage.googleapis.com/v1beta"
RATE = tts_gemini.RATE


def request(path: str, body: dict | None = None) -> dict:
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(f"{API}/{path}", data=data,
                                 headers={"x-goog-api-key": tts_gemini.api_key(), "Content-Type": "application/json"})
    for _ in range(12):
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "replace")
            if e.code not in (429, 500, 503):
                sys.exit(f"Gemini {e.code}: {msg[:600]}")
            print(f"  Gemini {e.code}, chờ 25 giây: {re.sub(chr(10), chr(32), msg)[:260]}")
            time.sleep(25)
    sys.exit("Gemini quá tải nhiều lần, thử lại sau")


def list_voices(language: str) -> list[dict]:
    return request("voices?" + urllib.parse.urlencode({"language_code": language, "page_size": 200})).get("voices", [])


def speak(turns: list[tuple[str, str]], voice: str, model: str) -> np.ndarray:
    """Đọc các lượt (lời, phong cách) trong một lần gọi."""
    parts: list[dict] = []
    for text, style in turns:
        part: dict = {"type": "text", "text": text}
        if style:
            part["annotations"] = [{"type": "speech_metadata", "style": style}]
        parts.append(part)
    res = request("interactions", {
        "model": model,
        "input": [{"type": "user_input", "content": parts}],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": voice}]},
    })
    audio = [c for s in res.get("steps", []) if s.get("type") == "model_output" for c in s.get("content", []) if c.get("type") == "audio"]
    if not audio:
        sys.exit(f"Gemini không trả âm thanh: {json.dumps(res)[:400]}")
    if len(audio) > 1:
        print(f"  Gemini trả {len(audio)} đoạn âm thanh")
    return np.concatenate([pcm_of(base64.b64decode(a["data"])) for a in audio])


def pcm_of(raw: bytes) -> np.ndarray:
    if raw[:4] == b"RIFF":
        with wave.open(io.BytesIO(raw)) as w:
            assert w.getframerate() == RATE and w.getnchannels() == 1, "định dạng âm thanh lạ"
            raw = w.readframes(w.getnframes())
    return np.frombuffer(raw[: len(raw) // 2 * 2], dtype=np.int16)


def bare(text: str) -> str:
    """Chỉ còn chữ: bỏ thẻ <...>, dấu câu, hoa thường (để so lời có thẻ với lời hiển thị)."""
    return " ".join(re.sub(r"[^\w\s]", " ", re.sub(r"<[^>]+>", " ", text)).lower().split())


def tidy(x: np.ndarray) -> np.ndarray:
    """Cắt lặng hai đầu (giữ 0,12 giây trước), tắt dần 40 ms, thêm 0,35 giây im lặng cuối như `tts_series.py`."""
    loud = np.nonzero(np.abs(x.astype(np.int32)) > 700)[0]
    y = x[max(0, loud[0] - int(0.12 * RATE)): min(len(x), loud[-1] + int(0.1 * RATE))].copy()
    fade = int(0.04 * RATE)
    y[-fade:] = (y[-fade:] * np.linspace(1, 0, fade)).astype(np.int16)
    return np.concatenate([y, np.zeros(int(0.35 * RATE), dtype=np.int16)])


def rms(x: np.ndarray) -> float:
    v = x[np.abs(x.astype(np.int32)) > 500].astype(np.float64)
    return float(np.sqrt((v ** 2).mean()))


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", metavar="MÃ", help="liệt kê giọng theo mã ngôn ngữ, ví dụ vi-VN, rồi thoát")
    ap.add_argument("--dir")
    ap.add_argument("--scenes", nargs="+")
    ap.add_argument("--out-dir")
    ap.add_argument("--style", help="phong-cach.json")
    ap.add_argument("--voice")
    ap.add_argument("--lexicon")
    ap.add_argument("--model", default=tts_gemini.DEFAULT_MODEL)
    ap.add_argument("--one-call", action="store_true", help="gộp mọi cảnh vào một lượt gọi rồi cắt theo khoảng lặng "
                    "(gói miễn phí chỉ cho 10 lượt một ngày mỗi model)")
    ap.add_argument("--raw", help="cắt lại từ file _ca-bai.wav của lần --one-call trước, không gọi API")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--level", type=float, default=5200, help="độ to trung bình phần có tiếng, mọi cảnh đưa về cùng mức")
    args = ap.parse_args()
    if args.list:
        for v in list_voices(args.list):
            print(v["id"], v.get("gender"), v.get("pitch"), "|", v.get("persona"), "|", v.get("description"))
        return
    if not (args.dir and args.scenes and args.out_dir and args.style and args.voice):
        ap.error("cần --dir --scenes --out-dir --style --voice")

    src, out = Path(args.dir), Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    lexicon = tts_series.load_lexicon(Path(args.lexicon) if args.lexicon else None)
    styles = json.loads(Path(args.style).read_text(encoding="utf-8"))
    for s in args.scenes:  # kiểm trước khi gọi API
        shown = (src / f"{s}.txt").read_text(encoding="utf-8").strip()
        if bare(styles[s].get("text", shown)) != bare(shown):
            sys.exit(f"{s}: lời trong {args.style} khác {s}.txt")
    shown_of = {s: (src / f"{s}.txt").read_text(encoding="utf-8").strip() for s in args.scenes}
    turns = {s: (tts_series.spoken(styles[s].get("text", shown_of[s]), lexicon), styles[s].get("style", "")) for s in args.scenes}
    cut: dict[str, np.ndarray] = {}
    if args.one_call or args.raw:
        if args.raw:
            with wave.open(args.raw) as w:
                whole = w.readframes(w.getnframes())
        else:
            whole, _ = tts_gemini.trim_tail_noise(speak(list(turns.values()), args.voice, args.model).tobytes())
        raw = out / "_ca-bai.wav"  # giữ lại để cắt lại khi cần, không tốn lượt gọi
        tts_series.write_wav(raw, whole)
        x = np.frombuffer(whole, dtype=np.int16)
        said = [tts_series.spoken(shown_of[s], lexicon).split() for s in args.scenes]
        cuts = [0.0] + tts_series.split_points(raw, said, lexicon) + [len(x) / RATE]
        cut = {s: x[int(cuts[i] * RATE): int(cuts[i + 1] * RATE)] for i, s in enumerate(args.scenes)}
    for s in args.scenes:
        shown = shown_of[s]
        pcm = cut[s].tobytes() if cut else tts_gemini.trim_tail_noise(speak([turns[s]], args.voice, args.model).tobytes())[0]
        wav = out / f"{s}.wav"
        tts_series.write_wav(wav, pcm)
        x = tidy(np.frombuffer(tts_series.tempo(wav, args.speed), dtype=np.int16))
        y = x.astype(np.float64) * args.level / rms(x)
        over = np.abs(y) > 22000  # đỉnh lẻ nén mềm về dưới 31000 để giọng đủ to mà không vỡ tiếng
        y[over] = np.sign(y[over]) * (22000 + 9000 * np.tanh((np.abs(y[over]) - 22000) / 9000))
        x = y.astype(np.int16)
        tts_series.write_wav(wav, x.tobytes())
        subprocess.run([str(tts_gemini.FFMPEG), "-y", "-loglevel", "error", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "192k",
                        str(wav.with_suffix(".mp3"))], check=True)
        words = shown.split()
        timings = align_captions.align(words, align_captions.speech_segments(wav, -35, 0.18), tts_series.weights_of(words, lexicon))
        (out / f"{s}.json").write_text(json.dumps(timings, ensure_ascii=False, indent=1), encoding="utf-8")
        p = voice_profile.profile(voice_profile.load(str(wav)))
        print(f"{s}: {len(x) / RATE:.1f} giây, {len(words) / len(x) * RATE:.2f} từ/giây, cao độ {p[0]:.0f} Hz, độ trải {p[1]:.0f}", flush=True)


if __name__ == "__main__":
    main()
