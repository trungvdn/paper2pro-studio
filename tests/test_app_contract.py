"""Khóa định dạng đầu ra mà ứng dụng đọc ở tab Video (wyckoff/course_video.py::load_video)."""
import json

from pipeline.app_contract import (VIDEO_VERSION, make_scene_manifest, scene_cues, scene_timeline, to_vtt,
                                   video_paths)


def test_manifest_dung_dinh_dang_ung_dung_doc():
    spans = scene_timeline([2.0, 3.5], [0.5, 0.0])
    doc = make_scene_manifest("1-1", ["Mở đầu", "Kết"], spans, "Gemini Zephyr")
    assert doc["version"] == VIDEO_VERSION == 1
    assert doc["kind"] == "scenes"
    assert set(doc) == {"version", "kind", "lesson", "tts", "duration", "scenes"}
    assert doc["scenes"][0] == {"title": "Mở đầu", "start": 0.0, "end": 2.5}
    assert doc["duration"] == spans[-1][1] == 6.0
    json.dumps(doc)


def test_dong_thoi_gian_lam_tron_frame():
    assert scene_timeline([1.01], [0.0], fps=30) == [(0.0, 1.0)]
    assert scene_timeline([0.0], [0.0]) == [(0.0, 0.033)]


def test_phu_de_va_vtt():
    words = [[{"text": "Cổ", "startMs": 0, "endMs": 200}, {"text": "phiếu.", "startMs": 200, "endMs": 500}]]
    cues = scene_cues(words, [(1.0, 2.0)])
    assert cues == [(1.0, 1.5, "Cổ phiếu.")]
    assert to_vtt(cues) == "WEBVTT\n\n1\n00:00:01.000 --> 00:00:01.500\nCổ phiếu.\n"


def test_duong_dan_video(tmp_path):
    p = video_paths(tmp_path, "2-3")
    assert p.mp4 == tmp_path / "video" / "2-3.mp4" and p.manifest.name == "2-3.json"
