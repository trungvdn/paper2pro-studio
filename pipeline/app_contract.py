"""Hợp đồng dữ liệu giữa Studio và ứng dụng Paper2Pro (tab Video của khóa học).

Studio KHÔNG import code của ứng dụng. Ứng dụng đọc video theo cảnh qua `wyckoff/course_video.py::load_video`
với ba file cùng tên trong `<WYCKOFF_COURSE_SLIDES_DIR>/[<khóa>/]video/`:

    <mã bài>.mp4   video ngang 1920x1080
    <mã bài>.vtt   phụ đề WEBVTT
    <mã bài>.json  manifest {"version": 1, "kind": "scenes", "lesson", "tts": {"engine", "voice"}, "duration",
                             "scenes": [{"title", "start", "end"}]}

Các hàm dưới đây chép nguyên logic từ `wyckoff/course_video.py` (commit c7dda0a, 15/12/2026) để định dạng đầu ra
giữ đúng như cũ. Nếu ứng dụng đổi `VIDEO_VERSION` hoặc định dạng manifest, phải cập nhật file này cùng lúc
(test `tests/test_app_contract.py` khóa định dạng hiện tại).
"""
from __future__ import annotations

import math
import re
import subprocess
from dataclasses import dataclass
from pathlib import Path
from typing import Any

VIDEO_VERSION = 1           # phải bằng wyckoff/course_video.py::VIDEO_VERSION của ứng dụng
SCENE_FPS = 30
SCENE_CUE_WORDS = 14        # câu dài hơn thì tách ở dấu phẩy cho phụ đề dễ đọc
_END_RE = re.compile(r"[.!?…]$")
_DURATION_RE = re.compile(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)")


@dataclass(frozen=True)
class VideoPaths:
    mp4: Path
    vtt: Path
    manifest: Path
    work: Path


def video_paths(slides_dir: str | Path, lesson_id: str) -> VideoPaths:
    root = Path(slides_dir) / "video"
    return VideoPaths(root / f"{lesson_id}.mp4", root / f"{lesson_id}.vtt", root / f"{lesson_id}.json",
                      root / ".work" / lesson_id)


def _stamp(t: float) -> str:
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def to_vtt(items: list[tuple[float, float, str]]) -> str:
    blocks = [f"{i}\n{_stamp(a)} --> {_stamp(b)}\n{text}" for i, (a, b, text) in enumerate(items, 1)]
    return "WEBVTT\n\n" + "\n\n".join(blocks) + "\n"


def scene_timeline(seconds: list[float], pads: list[float], fps: int = SCENE_FPS) -> list[tuple[float, float]]:
    """(bắt đầu, kết thúc) từng cảnh, làm tròn ra frame như `LessonVideo` (src/lib/lesson.tsx)."""
    out, f = [], 0
    for s, p in zip(seconds, pads):
        n = max(1, int(math.floor((s + p) * fps + 0.5)))
        out.append((round(f / fps, 3), round((f + n) / fps, 3)))
        f += n
    return out


def scene_cues(words: list[list[dict[str, Any]]], spans: list[tuple[float, float]],
               max_words: int = SCENE_CUE_WORDS) -> list[tuple[float, float, str]]:
    """Phụ đề từ thời gian từng từ của mỗi cảnh (mili giây tính từ đầu cảnh): mỗi câu một dòng, câu dài tách ở dấu phẩy."""
    out: list[tuple[float, float, str]] = []
    for scene_words, (start, _) in zip(words, spans):
        group: list[dict[str, Any]] = []
        for i, w in enumerate(scene_words):
            group.append(w)
            text = w["text"].strip()
            last = i == len(scene_words) - 1
            if last or _END_RE.search(text) or (len(group) >= max_words // 2 and text.endswith(",")
                                                and len(group) + _words_to_end(scene_words, i) > max_words):
                out.append((round(start + group[0]["startMs"] / 1000, 3), round(start + group[-1]["endMs"] / 1000, 3),
                            " ".join(x["text"].strip() for x in group)))
                group = []
    return out


def _words_to_end(words: list[dict[str, Any]], i: int) -> int:
    n = 0
    for w in words[i + 1:]:
        n += 1
        if _END_RE.search(w["text"].strip()):
            break
    return n


def make_scene_manifest(lesson_id: str, titles: list[str], spans: list[tuple[float, float]], voice: str,
                        engine: str = "gemini") -> dict[str, Any]:
    return {"version": VIDEO_VERSION, "kind": "scenes", "lesson": lesson_id, "tts": {"engine": engine, "voice": voice},
            "duration": spans[-1][1] if spans else 0.0,
            "scenes": [{"title": t, "start": a, "end": b} for t, (a, b) in zip(titles, spans)]}


def probe_duration(ffmpeg: str, path: Path) -> float:
    """Độ dài file âm thanh hoặc video (giây), đọc từ dòng "Duration:" của ffmpeg."""
    res = subprocess.run([ffmpeg, "-hide_banner", "-i", str(path)], capture_output=True, text=True, encoding="utf-8",
                         errors="replace")
    m = _DURATION_RE.search(res.stderr)
    if not m:
        raise RuntimeError(f"Không đọc được độ dài của {path}")
    h, mi, s = m.groups()
    return int(h) * 3600 + int(mi) * 60 + float(s)
