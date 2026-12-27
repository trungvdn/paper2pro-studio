"""Biểu đồ nến mô phỏng cho chương 2 bản giảng đầy đủ khóa Wyckoff, ghi `chuong2/bieu-do.json` (bài nào dùng thì `soan_bai.py` chép vào).

    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong2.py

Dùng lại bộ ghép nến của chương 1. Phần `assert` kiểm tra đúng những con số lời đọc nhắc tới.
"""
from __future__ import annotations

import json
from pathlib import Path

from ohlcv_chuong1 import Chart, find, x20

HERE = Path(__file__).resolve().parent


def chu_ky(rng):
    """Đi ngang 18-20, tăng lên quanh 30, đi ngang 28,5-31, rồi giảm về 21 (2.1, 2.24)."""
    c = Chart(rng, 21.5).leg(5, 19.0, vf=1.0).mark("ngang1").rng_(34, 18.0, 20.0, waves=2, phase=3.4, vf0=1.0, vf1=0.6, end=19.7).mark("het1")
    c.leg(9, 23.6, vf=1.1).leg(4, 22.9, vf=0.6).leg(11, 29.5, vf=1.2).mark("dinh").rng_(32, 28.5, 31.0, waves=2, phase=0.6, vf0=1.2, vf1=0.9, end=28.9).mark("het2")
    c.leg(9, 25.2, vf=1.2).leg(4, 25.9, vf=0.6).leg(9, 21.2, vf=1.2).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert all(18 <= q["l"] and q["h"] <= 20 for q in b[a["ngang1"] + 1: a["het1"]]) and all(28.5 <= q["l"] and q["h"] <= 31 for q in b[a["dinh"] + 1: a["het2"]])
    assert b[-1]["c"] < 21.8
    return d


def tang5(rng):
    """Vùng 24-26, một phiên tăng 5% (26,0 lên 27,3) khối lượng 2,4 lần; sau đó giữ được trên vùng (2.5)."""
    c = Chart(rng, 27.4).leg(6, 25.0, vf=1.0).mark("vung").rng_(34, 24.0, 26.1, waves=1.7, phase=3.4, vf0=1.0, vf1=0.6, end=25.8)
    c.bar("truoc", 25.7, 26.05, 25.6, 26.0, 0.9).bar("phien", 26.1, 27.4, 26.0, 27.3, 2.4)
    c.leg(4, 26.9, 0.005, 0.5, lo=26.4).leg(6, 28.3, 0.006, 0.9, lo=26.5)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert min(q["l"] for q in b[a["phien"] + 1:]) >= 26.4 and all(24 <= q["l"] and q["h"] <= 26.1 for q in b[a["vung"] + 1: a["truoc"]])
    assert max(q["v"] for q in b[a["phien"] + 1: a["phien"] + 5]) < 0.6 * b[a["phien"]]["v"]
    return d


def tang8(rng):
    """Một phiên tăng 8% (25,0 lên 27,0) với khối lượng lớn sau vùng 23,8-25,4, rồi bốn phiên lùi về gần 25,4, khối lượng nhỏ (2.17). Phiên +8% theo biên độ HNX."""
    c = Chart(rng, 26.6).leg(6, 24.5, vf=1.0).mark("vung").rng_(32, 23.8, 25.4, waves=1.6, phase=3.4, vf0=1.0, vf1=0.6, end=24.9)
    c.nam10 = "phien"
    c.bar("truoc", 24.9, 25.1, 24.75, 25.0, 0.8).bar("phien", 25.05, 27.15, 24.95, 27.0, 2.4)
    c.bar("l1", 26.95, 27.05, 26.5, 26.6, 0.85).bar("l2", 26.6, 26.7, 26.15, 26.25, 0.7).bar("l3", 26.25, 26.4, 25.85, 25.95, 0.6).bar("lui", 25.95, 26.1, 25.55, 25.7, 0.5)
    d = c.done()
    assert all(23.8 <= q["l"] and q["h"] <= 25.4 for q in d["bars"][d["at"]["vung"] + 1: d["at"]["truoc"]])
    t = d["bars"][d["at"]["phien"]:]
    assert min(q["l"] for q in t[1:]) > 25.4 and max(q["v"] for q in t[1:]) < t[0]["v"] / 2
    return d


def gom(rng):
    """Giảm rồi đi ngang 18-20 khoảng bốn tháng, khối lượng nhỏ dần, sau đó vượt và tăng lên trên 24 (2.6, 2.7, 2.22, 2.23)."""
    c = Chart(rng, 23.5).leg(8, 18.8, vf=1.4).mark("vung").rng_(26, 18.0, 20.0, waves=1.5, phase=3.5, vf0=1.2, vf1=0.9).mark("mot").rng_(28, 18.1, 20.0, waves=1.5, phase=3.5, vf0=0.9, vf1=0.65).mark("hai")
    c.rng_(26, 18.4, 20.0, waves=1.5, phase=3.5, vf0=0.65, vf1=0.45, end=19.6).mark("ba").bar("vuot", 19.7, 20.65, 19.65, 20.5, 2.2).leg(4, 20.3, 0.005, 0.6, lo=20.0).leg(9, 23.0, 0.007, 1.0, lo=20.0).leg(3, 22.6, 0.006, 0.6).leg(6, 24.6, 0.007, 1.0)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert all(18 <= q["l"] and q["h"] <= 20 for q in b[a["vung"] + 1: a["vuot"]]) and b[-1]["c"] > 24
    v = lambda p, q: sum(x["v"] for x in b[a[p]: a[q]]) / (a[q] - a[p])  # noqa: E731
    assert v("vung", "mot") > 1.25 * v("mot", "hai") > 1.25 * 1.2 * v("hai", "ba")
    return d


def tin_cay(rng):
    """Vùng 40-44; phiên hấp thụ khối lượng 2 lần; ba phiên sau thủng 40 với khối lượng 2,3 lần (2.13)."""
    c = Chart(rng, 48.5).leg(8, 42.0, vf=1.2).mark("vung").rng_(30, 40.2, 44.0, waves=1.6, phase=3.5, vf0=1.1, vf1=0.7, end=41.3).mark("nay")
    c.bar("hap", 41.2, 41.7, 40.3, 41.6, 2.0).bar("s1", 41.6, 41.9, 41.2, 41.4, 0.8).bar("s2", 41.4, 41.5, 40.6, 40.8, 1.0).bar("thung", 40.7, 40.8, 39.0, 39.1, 2.3).leg(4, 38.0, 0.006, 1.1, hi=40.0)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert min(q["l"] for q in b[a["vung"]: a["thung"]]) >= 40.2 and max(q["h"] for q in b[a["thung"] + 1:]) <= 40
    return d


def mua_muon(rng):
    """Đi ngang 15-16,5 gần ba tháng, tăng nhẹ lên 18, tăng nhanh tới 22,5, rồi lùi về dưới 20 (2.18)."""
    c = Chart(rng, 17.6).leg(6, 15.6, vf=1.0).mark("vung").rng_(56, 15.0, 16.5, waves=2.5, phase=3.4, vf0=0.9, vf1=0.5, end=16.3).mark("het")
    c.leg(9, 18.0, 0.006, 0.9).mark("nhe").leg(4, 17.7, 0.005, 0.6).leg(12, 21.4, 0.007, 1.2).mark("ro").leg(4, 22.4, 0.005, 1.6).mark("dinh").leg(11, 19.6, 0.009, 1.1).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert all(15 <= q["l"] and q["h"] <= 16.5 for q in b[a["vung"] + 1: a["het"] + 1]) and b[a["nhe"]]["c"] == 18.0
    assert max(q["h"] for q in b) == max(q["h"] for q in b[a["ro"]: a["dinh"] + 3]) and 21.9 <= b[a["dinh"]]["c"] <= 22.6 and b[-1]["c"] < 20
    return d


def ban_muon(rng):
    """Mua ở 50; giảm 5% còn 47,5, giảm 14% còn 43, giảm 26% còn 37, giảm 40% còn 30 với khối lượng lớn, rồi hồi (2.19)."""
    c = Chart(rng, 41.0).leg(12, 47.5, 0.007, 0.9).leg(4, 46.8, 0.006, 0.6).leg(5, 50.0, 0.005, 1.1).mark("mua").leg(6, 47.5, 0.006, 0.9).mark("g1").leg(3, 48.4, 0.005, 0.6).leg(8, 43.0, 0.007, 1.0).mark("g2")
    c.leg(3, 44.0, 0.005, 0.6).leg(9, 37.0, 0.007, 1.1).mark("g3").leg(3, 37.9, 0.005, 0.6).leg(7, 31.4, 0.007, 1.5).bar("g4", 31.2, 31.3, 29.4, 30.0, 2.6).leg(6, 33.4, 0.008, 1.0, lo=29.6)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert [b[a[k]]["c"] for k in ("mua", "g1", "g2", "g3", "g4")] == [50.0, 47.5, 43.0, 37.0, 30.0] and min(q["l"] for q in b) == 29.4
    return d


def vol4(rng):
    """Vùng 32-35; một phiên khối lượng gấp 4 lần (tăng 300%) mà giá gần như đứng yên (2.11, 2.21)."""
    c = Chart(rng, 29.0).leg(12, 33.6, 0.007, 0.9).mark("vung").rng_(26, 32.0, 35.0, waves=1.5, phase=0.6, vf0=0.9, vf1=0.7, end=33.9)
    c.bar("truoc", 33.8, 34.1, 33.6, 34.0, 0.8).bar("phien", 34.0, 34.8, 33.5, 34.1, 4.0).leg(4, 33.6, 0.005, 1.0, lo=32.6, hi=34.8)
    d = c.done()
    assert all(32 <= q["l"] and q["h"] <= 35 for q in d["bars"][d["at"]["vung"] + 1:])
    return d


def theo_doi(rng):
    """Mua ở 30,0, tăng lên 33,5 (+11,7%), ba lần không qua được 34, rồi thủng 32,4 (2.15)."""
    c = Chart(rng, 27.6).leg(6, 28.6, 0.006, 0.8).rng_(18, 28.0, 29.6, waves=1.2, phase=3.4, vf0=0.9, vf1=0.6, end=29.4).bar("mua", 29.4, 30.15, 29.35, 30.0, 1.9).leg(10, 33.5, 0.006, 1.0, lo=29.7, hi=33.9).mark("cao")
    c.leg(3, 32.8, 0.004, 0.7, lo=32.5, hi=33.7).bar("t1", 33.0, 33.95, 32.9, 33.1, 1.9).leg(3, 32.7, 0.004, 0.8, lo=32.5, hi=33.6).bar("t2", 32.9, 33.9, 32.7, 32.8, 2.0).leg(3, 32.7, 0.004, 0.8, lo=32.5, hi=33.5)
    c.bar("thung", 32.6, 32.7, 31.5, 31.6, 2.2).leg(4, 30.9, 0.005, 1.0, hi=32.3)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert max(q["h"] for q in b) == 33.95 and min(q["l"] for q in b[a["cao"]: a["thung"]]) >= 32.5 and b[a["cao"]]["c"] == 33.5
    return d


KHO = {"chuKy": (chu_ky, 2101), "tang5": (tang5, 2501), "tang8": (tang8, 2171), "gom": (gom, 2601), "tinCay": (tin_cay, 2131), "muaMuon": (mua_muon, 2181), "banMuon": (ban_muon, 2191), "vol4": (vol4, 2111), "theoDoi": (theo_doi, 2151)}

if __name__ == "__main__":
    out = {"note": "Dữ liệu mô phỏng, mã giả định, không phải giá thật. Giá nghìn đồng."}
    for name, (build, seed) in KHO.items():
        s, d = find(build, seed)
        out[name] = {"seed": s, **d}
        print(name, s, len(d["bars"]), "phiên", d["at"], {k: round(x20(d, k), 1) for k in d["at"] if d["at"][k] > 21})
    (HERE / "chuong2/bieu-do.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
