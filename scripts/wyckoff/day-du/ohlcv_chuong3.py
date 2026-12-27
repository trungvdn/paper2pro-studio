"""Biểu đồ nến mô phỏng cho chương 3 bản giảng đầy đủ khóa Wyckoff, ghi `chuong3/bieu-do.json` (bài nào dùng thì `soan_bai.py` chép vào).

    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong3.py

Dùng lại bộ ghép nến của chương 1 và hai biểu đồ `chuKy`, `gom` của chương 2. Phần `assert` kiểm tra đúng những con số
lời đọc nhắc tới. Cặp biểu đồ "cùng một phiên, hai diễn biến" dùng chung hạt giống nên phần quá khứ giống hệt nhau.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np

from ohlcv_chuong1 import Chart, find, x20
from ohlcv_chuong2 import chu_ky, gom

HERE = Path(__file__).resolve().parent


def vol(d, p, q):
    """Khối lượng trung bình từ sau mốc p tới hết mốc q."""
    a = d["at"]
    s = d["bars"][a[p] + 1: a[q] + 1]
    return sum(x["v"] for x in s) / len(s)


def gia(d, ten):
    return d["bars"][d["at"][ten]]["c"]


def trong(d, p, q, lo, hi):
    a = d["at"]
    return all(lo <= x["l"] and x["h"] <= hi for x in d["bars"][a[p] + 1: a[q]])


# ---------- Phần 1: vì sao cần ba định luật (3.1 đến 3.3) ----------

def giam_can(rng):
    """Giảm từ 40 về quanh 29 qua ba đợt, đợt sau khối lượng nhỏ hơn đợt trước, rồi đi ngang 28,5-31 (3.1)."""
    c = Chart(rng, 40.0).leg(4, 39.6, 0.006, 0.8).mark("dau").leg(9, 34.6, 0.008, 1.7).mark("d1").leg(6, 36.6, 0.007, 0.7).mark("h1").leg(9, 31.4, 0.008, 1.15).mark("d2").leg(6, 33.0, 0.007, 0.6).mark("h2")
    c.leg(8, 29.4, 0.007, 0.72).mark("d3").rng_(18, 28.6, 31.0, waves=1.3, phase=3.4, vf0=0.6, vf1=0.45, end=30.6).mark("cuoi")
    d = c.done()
    assert vol(d, "dau", "d1") > 1.3 * vol(d, "h1", "d2") > 1.3 * 1.3 * vol(d, "h2", "d3")
    assert gia(d, "d1") > gia(d, "d2") > gia(d, "d3") and min(q["l"] for q in d["bars"]) >= 28.5
    return d


def giam7(rng):
    """Sau nhịp giảm, một phiên giảm 7% (30,0 xuống 27,9) khối lượng gấp 3; mười phiên sau không thủng đáy 27,6, khối lượng nhỏ đi (3.3). Phiên theo biên độ HNX."""
    c = Chart(rng, 35.6).leg(14, 33.0, 0.007, 0.9).leg(4, 33.6, 0.005, 0.6).leg(9, 30.4, 0.007, 1.1)
    c.nam10 = "phien"
    c.bar("truoc", 30.4, 30.5, 29.9, 30.0, 1.0).bar("phien", 29.7, 29.75, 27.6, 27.9, 3.0)
    c.leg(3, 28.9, 0.006, 0.8, lo=27.8, hi=29.6).leg(4, 28.3, 0.005, 0.5, lo=27.8, hi=29.6).leg(3, 29.1, 0.005, 0.6, lo=27.8, hi=29.8).mark("sau")
    d = c.done()
    t = d["bars"][d["at"]["phien"]:]
    assert min(q["l"] for q in t[1:]) >= 27.8 and max(q["v"] for q in t[1:]) < 0.62 * t[0]["v"] and len(t) == 11
    return d


# ---------- Phần 2: cung và cầu (3.4 đến 3.8) ----------

def hai_phien(rng):
    """Vùng 24-26,5: phiên p1 khối lượng gấp 2,5 mà giá chỉ lùi 0,2%; phiên p2 khối lượng gần trung bình mà giá giảm 4% (3.4)."""
    c = Chart(rng, 23.4).leg(6, 25.2, 0.007, 0.9).mark("vung").rng_(24, 24.1, 26.4, waves=1.2, phase=0.6, vf0=0.9, vf1=0.75, end=25.0)
    c.bar("truoc1", 24.95, 25.15, 24.85, 25.0, 0.9).bar("p1", 25.0, 25.2, 24.7, 24.95, 2.5).leg(3, 25.6, 0.005, 0.8, lo=24.8, hi=26.2).rng_(16, 24.6, 26.4, waves=1.0, phase=0.6, vf0=0.8, vf1=0.6, end=25.0)
    c.bar("truoc2", 24.95, 25.1, 24.85, 25.0, 0.8).bar("p2", 24.95, 25.0, 23.9, 24.0, 1.0).leg(4, 23.1, 0.005, 0.9, hi=24.2).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "p2", 24, 26.5) and gia(d, "truoc2") == 25.0 and gia(d, "p2") == 24.0
    return d


def _ban20(rng, hap_thu: bool):
    """Khối lượng cả biểu đồ nhân lên cho phiên bán đúng 20 triệu cổ phiếu, như ví dụ của tài liệu."""
    d = _ban20_goc(rng, hap_thu)
    k = 20_000_000 / d["bars"][d["at"]["phien"]]["v"]
    for q in d["bars"]:
        q["v"] = int(round(q["v"] * k / 100) * 100)
    return d


def _ban20_goc(rng, hap_thu: bool):
    c = Chart(rng, 34.4).leg(8, 32.6, 0.007, 0.9).rng_(26, 31.2, 33.2, waves=1.3, phase=0.6, vf0=0.9, vf1=0.7, end=32.1).bar("truoc", 32.1, 32.2, 31.85, 32.0, 0.8)
    if hap_thu:
        return c.bar("phien", 31.9, 32.0, 31.2, 31.7, 2.8).bar("mai", 31.75, 32.6, 31.7, 32.5, 1.2).leg(7, 33.6, 0.006, 0.8, lo=32.0).mark("cuoi").done()
    return c.bar("phien", 31.9, 32.0, 30.5, 30.7, 2.8).bar("mai", 30.6, 30.75, 29.9, 30.0, 1.4).leg(7, 27.6, 0.004, 1.0, hi=30.1).mark("cuoi").done()


def ban_hap_thu(rng):
    """Phiên bán lớn được hấp thụ: 32,0 xuống 31,7, hôm sau hồi lên 32,5 (3.5)."""
    s = rng.bit_generator.state
    a = _ban20(rng, True)
    rng.bit_generator.state = s
    b = _ban20(rng, False)
    i = a["at"]["phien"]
    assert a["bars"][:i] == b["bars"][:i] and a["bars"][i]["v"] == b["bars"][i]["v"]
    assert min(q["l"] for q in a["bars"][i + 1:]) > 31.6 and all(q["c"] < p["c"] for p, q in zip(b["bars"][i:], b["bars"][i + 1: i + 6]))
    return a


def cau_thang(rng):
    """Bán mạnh thủng 18 rồi lấy lại sau hai phiên; ba nhịp lùi 5%, 3%, 2%, khối lượng lúc lùi nhỏ hơn lúc tăng (3.6)."""
    c = Chart(rng, 21.6).leg(7, 18.8, 0.008, 1.1).mark("vung").rng_(22, 18.0, 20.0, waves=1.2, phase=0.6, vf0=0.9, vf1=0.6, end=18.5)
    c.bar("ban", 18.4, 18.45, 17.5, 17.6, 1.9).bar("r1", 17.6, 18.05, 17.55, 18.0, 1.2).bar("laylai", 18.0, 18.6, 17.95, 18.5, 1.4)
    c.leg(7, 20.0, 0.005, 1.1).mark("d1").leg(4, 19.0, 0.004, 0.42).mark("l1").leg(7, 21.4, 0.005, 1.1).mark("d2").leg(4, 20.75, 0.003, 0.4).mark("l2").leg(7, 23.2, 0.005, 1.1).mark("d3").leg(3, 22.75, 0.003, 0.35).mark("l3").leg(4, 24.0, 0.005, 1.0).mark("cuoi")
    d = c.done()
    lui = [1 - gia(d, f"l{k}") / gia(d, f"d{k}") for k in (1, 2, 3)]
    assert 0.045 <= lui[0] <= 0.055 and 0.026 <= lui[1] <= 0.034 and 0.016 <= lui[2] <= 0.023, lui
    len_ = [vol(d, "laylai", "d1"), vol(d, "l1", "d2"), vol(d, "l2", "d3")]
    assert all(vol(d, f"d{k}", f"l{k}") < 0.7 * len_[k - 1] for k in (1, 2, 3))
    assert all(q["l"] >= 18.0 for q in d["bars"][d["at"]["vung"] + 1: d["at"]["ban"]])
    return d


def cung_thang(rng):
    """Vùng 41-45: ba lần hồi lên 45, 44, 43 thấp dần, khối lượng lúc giảm lớn hơn lúc hồi, rồi thủng 41 (3.7)."""
    c = Chart(rng, 36.0).leg(12, 41.6, 0.007, 0.9).leg(5, 44.9, 0.005, 1.2, hi=45.0).mark("d1").leg(5, 41.6, 0.005, 1.35, lo=41.1).mark("l1").leg(6, 43.9, 0.005, 0.75, hi=44.0).mark("d2").leg(5, 41.5, 0.005, 1.4, lo=41.1).mark("l2").leg(6, 42.9, 0.004, 0.6, hi=43.0).mark("d3").leg(4, 41.4, 0.004, 1.4, lo=41.1).mark("l3")
    c.bar("thung", 41.3, 41.4, 39.5, 39.6, 2.2).leg(7, 37.0, 0.006, 1.0, hi=40.8).mark("cuoi")
    d = c.done()
    a = d["at"]
    dinh = [max(q["h"] for q in d["bars"][p: q_]) for p, q_ in ((a["d1"] - 2, a["d1"] + 2), (a["d2"] - 2, a["d2"] + 2), (a["d3"] - 2, a["d3"] + 2))]
    assert 44.7 <= dinh[0] <= 45 and 43.6 <= dinh[1] <= 44 and 42.6 <= dinh[2] <= 43, dinh
    assert vol(d, "d1", "l1") > 1.35 * vol(d, "l1", "d2") and vol(d, "d2", "l2") > 1.35 * vol(d, "l2", "d3")
    assert min(q["l"] for q in d["bars"][a["d1"]: a["thung"]]) >= 41
    return d


def tang_rong(rng):
    """Giá tăng 10% từ 26 lên 28,6 trong tám phiên với khối lượng nhỏ, rồi người bán quay lại, về dưới 26 (3.8)."""
    c = Chart(rng, 31.5).leg(12, 28.2, 0.008, 1.1).leg(4, 28.8, 0.005, 0.7).leg(8, 26.0, 0.006, 1.0).mark("day").leg(8, 28.6, 0.003, 0.35).mark("dinh")
    c.bar("quay", 28.5, 28.6, 27.2, 27.3, 2.0).leg(5, 25.3, 0.005, 1.2, hi=27.5).mark("cuoi")
    d = c.done()
    assert gia(d, "day") == 26.0 and gia(d, "dinh") == 28.6 and vol(d, "day", "dinh") < 0.62 * np.mean([q["v"] for q in d["bars"][: d["at"]["day"] + 1]]) and d["bars"][-1]["c"] < 26
    return d


# ---------- Phần 3: nguyên nhân và kết quả (3.9 đến 3.13) ----------

def ngang_rong(rng):
    """Đi ngang 12,0-12,8 khoảng năm tháng, khối lượng rất thấp từ đầu tới cuối, rồi trôi xuống 11 (3.9)."""
    c = Chart(rng, 14.6).leg(8, 12.4, 0.008, 1.5).mark("vung").rng_(102, 12.0, 12.8, waves=3.5, phase=3.4, vf0=0.32, vf1=0.28, end=12.2).mark("het").leg(10, 11.1, 0.005, 0.4).mark("cuoi")
    d = c.done()
    a = d["at"]
    v = [q["v"] for q in d["bars"][a["vung"] + 1: a["het"] + 1]]
    assert trong(d, "vung", "het", 12.0, 12.8) and max(v[3:]) < 0.55 * np.mean([q["v"] for q in d["bars"][1: a["vung"] + 1]])
    return d


def nho_vung(rng):
    """Nghỉ ba tuần ở 30-31,5 rồi vượt, tăng tới khoảng 33,5 thì hết đà (3.11)."""
    c = Chart(rng, 25.6).leg(12, 28.4, 0.007, 0.9).leg(4, 27.8, 0.005, 0.6).leg(9, 31.0, 0.006, 1.0).mark("vung").rng_(15, 30.0, 31.5, waves=1.1, phase=0.6, vf0=0.8, vf1=0.6, end=31.2).mark("het")
    c.bar("vuot", 31.2, 32.0, 31.15, 31.9, 1.8).leg(5, 33.4, 0.005, 1.0, lo=31.5).mark("dinh").leg(6, 32.0, 0.005, 0.9).leg(4, 32.5, 0.004, 0.6).leg(7, 31.0, 0.005, 0.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "vuot", 30.0, 31.5) and 33.2 <= max(q["h"] for q in d["bars"]) <= 33.9
    return d


def gay_cause(rng):
    """Vùng 22-24 ba tháng, khối lượng nhỏ dần, trông như tích lũy, rồi thủng 22 và về dưới 19 (3.11)."""
    c = Chart(rng, 28.0).leg(9, 23.0, 0.008, 1.3).mark("vung").rng_(58, 22.0, 24.0, waves=2.3, phase=3.4, vf0=1.1, vf1=0.5, end=22.4).mark("het")
    c.bar("thung", 22.3, 22.35, 21.3, 21.4, 2.1).leg(4, 20.3, 0.006, 1.2, hi=22.0).leg(3, 20.8, 0.004, 0.6, hi=21.9).leg(8, 18.6, 0.006, 1.0).mark("cuoi")
    d = c.done()
    n = d["at"]["vung"]
    v = lambda i, j: np.mean([q["v"] for q in d["bars"][n + i: n + j]])  # noqa: E731
    assert trong(d, "vung", "thung", 22.0, 24.0) and v(1, 20) > 1.25 * v(20, 39) > 1.25 * 1.15 * v(39, 58) and d["bars"][-1]["c"] < 19
    return d


def phan_phoi(rng):
    """Vùng 58-64 khoảng ba tháng khối lượng lớn, rồi rời vùng với khối lượng nhỏ hơn mà giảm nhanh về 48 (3.12)."""
    c = Chart(rng, 47.0).leg(16, 56.0, 0.007, 0.9).leg(3, 55.0, 0.005, 0.6).leg(6, 62.0, 0.006, 1.1).mark("vung").rng_(60, 58.0, 64.0, waves=2.4, phase=0.6, vf0=1.35, vf1=1.15, end=59.0).mark("het")
    c.leg(5, 54.0, 0.005, 0.5).mark("g1").leg(3, 55.2, 0.004, 0.35).leg(7, 48.0, 0.006, 0.6).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "het", 58.0, 64.0) and vol(d, "het", "g1") < 0.85 * vol(d, "vung", "het") and d["bars"][-1]["c"] <= 48.5
    return d


def tin_xau(rng):
    """Vùng 35-38 bốn tháng, khối lượng nhỏ dần; một phiên mở thấp hẳn, đóng 34,0 (giảm 5,6%) khối lượng gấp 3, rồi giảm tiếp (3.13)."""
    c = Chart(rng, 43.0).leg(8, 36.6, 0.008, 1.2).mark("vung").rng_(76, 35.0, 38.0, waves=2.6, phase=3.4, vf0=1.0, vf1=0.5, end=36.2)
    c.bar("truoc", 36.1, 36.3, 35.8, 36.0, 0.7).bar("tin", 34.3, 34.6, 33.7, 34.0, 3.0).leg(6, 31.0, 0.006, 1.3, hi=34.6).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "tin", 35.0, 38.0)
    return d


def nhip_nghi(rng):
    """Giảm từ 52 về 38, nghỉ sáu tuần ở 37-40, rồi thủng 37 và giảm tiếp về 31 (3.13)."""
    c = Chart(rng, 52.0).leg(10, 45.5, 0.007, 1.1).leg(4, 47.0, 0.005, 0.7).leg(10, 38.2, 0.007, 1.2).mark("vung").rng_(30, 37.0, 40.0, waves=1.5, phase=3.4, vf0=0.9, vf1=0.75, end=37.6).mark("het")
    c.bar("thung", 37.4, 37.5, 35.9, 36.0, 1.9).leg(9, 31.0, 0.006, 1.1, hi=36.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "thung", 37.0, 40.0) and d["bars"][-1]["c"] < 32
    return d


# ---------- Phần 4: nỗ lực và kết quả (3.14 đến 3.18) ----------

def no_luc(rng):
    """Ba phiên: p1 khối lượng nửa trung bình (+1%), p2 gấp 3 (+5%), p3 gấp 3 (+0,2%) (3.14, 3.15)."""
    c = Chart(rng, 19.2).leg(10, 20.3, 0.006, 0.8).rng_(18, 19.6, 21.2, waves=1.2, phase=0.6, vf0=0.8, vf1=0.7, end=20.0)
    c.bar("t1", 20.0, 20.1, 19.9, 20.0, 0.8).bar("p1", 20.0, 20.25, 19.95, 20.2, 0.5).leg(3, 20.0, 0.003, 0.7, lo=19.7, hi=20.4).bar("t2", 19.95, 20.1, 19.9, 20.0, 0.8).bar("p2", 20.05, 21.05, 20.0, 21.0, 3.0)
    c.leg(6, 22.6, 0.005, 0.8, lo=20.8).bar("t3", 22.6, 22.75, 22.45, 22.6, 0.8).bar("p3", 22.65, 23.1, 22.4, 22.65, 3.0).leg(4, 22.2, 0.004, 0.8, hi=22.9).mark("cuoi")
    return c.done()


def _tang5(rng, tiep: bool):
    c = Chart(rng, 36.4).leg(8, 39.0, 0.006, 0.9).rng_(26, 38.0, 40.6, waves=1.3, phase=0.6, vf0=0.9, vf1=0.7, end=39.9).bar("truoc", 39.9, 40.2, 39.7, 40.0, 0.8).bar("phien", 40.1, 42.1, 40.0, 42.0, 2.5)
    if tiep:
        return c.leg(3, 41.8, 0.004, 0.7, lo=41.1, hi=42.6).leg(7, 45.4, 0.005, 1.0, lo=41.2).mark("cuoi").done()
    return c.leg(3, 41.7, 0.003, 1.2, lo=41.1, hi=42.2).mark("sau3").leg(7, 38.6, 0.005, 1.2, hi=42.0).mark("cuoi").done()


def tang5_tiep(rng):
    """Phiên +5% (40 lên 42) khối lượng 2,5 lần; sau đó giữ trên 41 rồi đi tiếp lên trên 45 (3.15)."""
    s = rng.bit_generator.state
    a = _tang5(rng, True)
    rng.bit_generator.state = s
    b = _tang5(rng, False)
    i = a["at"]["phien"]
    assert a["bars"][: i + 1] == b["bars"][: i + 1] and a["bars"][-1]["c"] >= 45 and b["bars"][-1]["c"] < 39
    assert max(q["h"] for q in b["bars"][i + 1:]) <= 42.2 and min(q["l"] for q in a["bars"][i + 1:]) > 41
    return a


def dinh_nang(rng):
    """Tăng từ 30 lên 42; ba phiên k1, k2, k3 khối lượng 2,5 lần mà giá chỉ nhích từ 42,0 lên 42,3, rồi lùi về 37 (3.16)."""
    c = Chart(rng, 30.0).leg(12, 34.6, 0.007, 0.9).leg(4, 33.8, 0.005, 0.6).leg(13, 41.4, 0.006, 1.0).bar("truoc", 41.4, 42.1, 41.3, 42.0, 1.0)
    c.bar("k1", 42.05, 42.9, 41.8, 42.2, 2.5).bar("s1", 42.2, 42.4, 41.8, 42.0, 0.9).bar("k2", 42.05, 43.0, 41.7, 42.15, 2.5).bar("s2", 42.1, 42.3, 41.7, 41.9, 0.9).bar("k3", 42.0, 43.0, 41.7, 42.3, 2.5)
    c.leg(4, 41.0, 0.004, 1.0, hi=42.4).mark("sau").leg(8, 37.0, 0.006, 1.1, hi=42.0).mark("cuoi")
    d = c.done()
    assert max(q["h"] for q in d["bars"]) == 43.0 and d["bars"][-1]["c"] < 38
    return d


def ban_thao(rng):
    """Giảm về 22, một phiên giảm 6,4% còn 20,6 khối lượng gấp 3; hai phiên sau đã về lại 22,1 (3.16)."""
    c = Chart(rng, 29.0).leg(12, 25.6, 0.007, 1.0).leg(4, 26.3, 0.005, 0.6).leg(11, 22.3, 0.006, 1.1).bar("truoc", 22.3, 22.4, 21.9, 22.0, 1.1).bar("phien", 21.8, 21.85, 20.5, 20.6, 3.0).bar("h1", 20.7, 21.5, 20.65, 21.4, 1.8).bar("h2", 21.4, 22.2, 21.35, 22.1, 1.5)
    c.rng_(12, 21.2, 23.2, waves=1.0, phase=0.6, vf0=0.8, vf1=0.6, end=22.6).mark("cuoi")
    d = c.done()
    assert min(q["l"] for q in d["bars"]) == 20.5
    return d


def tang_nhe(rng):
    """Vùng 15-16,2 hai tháng, vượt với khối lượng 1,1 lần rồi tăng lên 19 bằng khối lượng dưới trung bình của vùng (3.17)."""
    c = Chart(rng, 18.4).leg(8, 15.6, 0.008, 1.5).mark("vung").rng_(42, 15.0, 16.2, waves=1.8, phase=3.4, vf0=1.25, vf1=0.75, end=16.0).mark("het").bar("vuot", 16.0, 16.55, 15.95, 16.5, 1.1).leg(12, 19.0, 0.003, 0.5, lo=16.2).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "vuot", 15.0, 16.2) and vol(d, "vuot", "cuoi") < 0.92 * vol(d, "vung", "het") and gia(d, "cuoi") >= 18.9
    return d


def giam8(rng):
    """Một phiên giảm 8% (50 xuống 46) khối lượng chỉ nửa trung bình; ba phiên sau về lại trên 49 (3.17). Phiên theo biên độ HNX."""
    c = Chart(rng, 46.0).leg(12, 49.4, 0.006, 0.9).rng_(20, 48.4, 51.6, waves=1.2, phase=0.6, vf0=0.9, vf1=0.8, end=50.0)
    c.nam10 = "phien"
    c.bar("truoc", 50.0, 50.4, 49.6, 50.0, 0.9).bar("phien", 49.5, 49.6, 45.6, 46.0, 0.5).bar("h1", 46.2, 47.5, 46.0, 47.3, 0.7).bar("h2", 47.3, 48.5, 47.2, 48.3, 0.8).bar("h3", 48.3, 49.4, 48.2, 49.2, 0.9)
    c.rng_(8, 48.4, 51.6, waves=0.8, phase=3.4, vf0=0.8, vf1=0.7, end=50.2).mark("cuoi")
    d = c.done()
    assert min(q["v"] for q in d["bars"][d["at"]["phien"] - 12: d["at"]["phien"]]) > d["bars"][d["at"]["phien"]]["v"]
    return d


def bat_thuong(rng):
    """Vùng 60-65: b1 khối lượng gấp 3 giá đứng yên; b2 thủng 60 rồi hôm sau quay lại; b3 vượt 65 với khối lượng nửa trung bình (3.18)."""
    c = Chart(rng, 69.0).leg(8, 62.0, 0.007, 1.1).mark("vung").rng_(20, 60.2, 65.0, waves=1.2, phase=3.4, vf0=1.0, vf1=0.8, end=62.6)
    c.bar("t1", 62.5, 63.0, 62.0, 62.5, 0.8).bar("b1", 62.6, 63.6, 61.7, 62.6, 3.0).rng_(8, 60.6, 64.0, waves=0.5, phase=1.6, vf0=0.8, vf1=0.8, end=60.9)
    c.bar("t2", 60.9, 61.4, 60.5, 60.8, 0.8).bar("b2", 60.6, 60.8, 58.9, 59.2, 1.2).bar("ve", 59.4, 61.5, 59.3, 61.2, 1.4).leg(9, 64.4, 0.004, 0.8, lo=60.4, hi=65.0).bar("b3", 64.5, 65.9, 64.4, 65.6, 0.5).mark("nay")
    c.leg(5, 63.2, 0.004, 0.8, hi=65.8).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "b2", 60.0, 65.0)
    return d


# ---------- Phần 5: ba định luật cùng nhau (3.19 đến 3.22) ----------

def _vuot(rng, manh: bool):
    c = Chart(rng, 32.0).leg(9, 26.4, 0.008, 1.2).mark("vung").rng_(74, 25.0, 27.5, waves=2.6, phase=3.4, vf0=1.1, vf1=0.55, end=27.1).mark("het").bar("truoc", 27.1, 27.35, 26.95, 27.2, 0.8)
    if manh:
        return c.bar("phien", 27.3, 28.8, 27.25, 28.7, 3.0).leg(4, 28.5, 0.004, 0.6, lo=27.9).leg(11, 32.4, 0.005, 1.0, lo=27.9).mark("cuoi").done()
    return c.bar("phien", 27.3, 28.8, 27.25, 27.6, 3.0).leg(4, 27.1, 0.004, 0.9, hi=28.0).leg(11, 24.4, 0.005, 1.0, hi=28.0).mark("cuoi").done()


def vuot_manh(rng):
    """Vùng 25-27,5 gần bốn tháng; phiên khối lượng gấp 3 đóng 28,7 gần đỉnh phiên, rồi lên trên 32 (3.19)."""
    s = rng.bit_generator.state
    a = _vuot(rng, True)
    rng.bit_generator.state = s
    b = _vuot(rng, False)
    i = a["at"]["phien"]
    assert a["bars"][:i] == b["bars"][:i] and a["bars"][i]["v"] == b["bars"][i]["v"] and trong(a, "vung", "phien", 25.0, 27.5)
    assert a["bars"][-1]["c"] >= 32 and b["bars"][-1]["c"] < 25 and min(q["l"] for q in a["bars"][i + 1:]) > 27.5
    return a


def ca_ba(rng):
    """Vùng 33-36 bốn tháng: t1 bán ra khối lượng gấp 2,2 vẫn đóng gần đỉnh phiên; t2 xuống lại vùng thấp với khối lượng nửa trung bình; rồi vượt 36 (3.20)."""
    c = Chart(rng, 41.0).leg(9, 34.2, 0.008, 1.3).mark("vung").rng_(34, 33.4, 36.0, waves=1.6, phase=3.4, vf0=1.1, vf1=0.85, end=33.9).bar("t1", 33.8, 34.5, 33.0, 34.4, 2.2)
    c.rng_(28, 33.6, 36.0, waves=1.2, phase=0.6, vf0=0.85, vf1=0.6, end=33.9).bar("t2", 33.9, 34.1, 33.5, 34.0, 0.5).rng_(12, 33.8, 36.0, waves=0.5, phase=0.2, vf0=0.6, vf1=0.6, end=35.6).mark("nay")
    c.bar("vuot", 35.7, 37.1, 35.6, 37.0, 2.4).leg(4, 36.7, 0.004, 0.6, lo=36.1).leg(9, 40.6, 0.005, 1.0, lo=36.1).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "nay", 33.0, 36.0) and d["bars"][-1]["c"] > 40
    return d


def khung(rng):
    """Vùng 20-22 bốn tháng, tăng lên 27, nghỉ ở 25,5-27,2 khối lượng nhỏ dần tới `nay`; phiên `moi` lùi về 25,6 khối lượng nhỏ rồi vượt 27,2 (3.21)."""
    c = Chart(rng, 25.4).leg(8, 21.0, 0.008, 1.3).mark("vung").rng_(72, 20.0, 22.0, waves=2.5, phase=3.4, vf0=1.1, vf1=0.6, end=21.7).mark("het").bar("vuot", 21.7, 22.7, 21.65, 22.6, 2.3).leg(4, 22.4, 0.004, 0.7, lo=22.0).leg(10, 26.8, 0.005, 1.1, lo=22.0).mark("dinh")
    c.rng_(14, 25.6, 27.2, waves=1.0, phase=0.6, vf0=0.85, vf1=0.5, end=26.3).mark("nay").leg(2, 25.9, 0.003, 0.4, lo=25.6).mark("moi").leg(2, 26.7, 0.004, 0.8).bar("vuot2", 26.8, 27.75, 26.7, 27.6, 1.9).leg(5, 28.8, 0.005, 0.9, lo=27.2).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "vuot", 20.0, 22.0) and trong(d, "dinh", "vuot2", 25.5, 27.2)
    return d


def giam_lon(rng):
    """Vùng 40-44 bốn tháng, tăng lên 52; một phiên giảm 5,8% còn 49 khối lượng gấp 2,8; ba phiên sau giữ trên 48,6, khối lượng nhỏ, rồi vượt 52 (3.22)."""
    c = Chart(rng, 49.0).leg(8, 42.0, 0.008, 1.2).mark("vung").rng_(72, 40.0, 44.0, waves=2.5, phase=3.4, vf0=1.1, vf1=0.6, end=43.4).mark("het").bar("vuot", 43.5, 45.3, 43.4, 45.1, 2.2).leg(3, 44.8, 0.004, 0.6, lo=44.1).leg(11, 51.8, 0.005, 1.0, lo=44.1).bar("truoc", 51.8, 52.4, 51.4, 52.0, 0.9)
    c.bar("phien", 51.6, 51.7, 48.6, 49.0, 2.8).leg(3, 49.8, 0.004, 0.6, lo=48.7, hi=50.6).mark("sau").leg(8, 53.4, 0.005, 0.9, lo=48.8).mark("cuoi")
    d = c.done()
    a = d["at"]
    assert trong(d, "vung", "vuot", 40.0, 44.0) and max(q["v"] for q in d["bars"][a["phien"] + 1: a["sau"] + 1]) < 0.5 * d["bars"][a["phien"]]["v"] and d["bars"][-1]["c"] >= 53
    return d


KHO = {
    "chuKy": (chu_ky, 2101), "gom": (gom, 2601),
    "giamCan": (giam_can, 3101), "giam7": (giam7, 3301),
    "haiPhien": (hai_phien, 3401), "banHapThu": (ban_hap_thu, 3501), "cauThang": (cau_thang, 3601), "cungThang": (cung_thang, 3701), "tangRong": (tang_rong, 3801),
    "ngangRong": (ngang_rong, 3901), "nhoVung": (nho_vung, 3111), "gayCause": (gay_cause, 3112), "phanPhoi": (phan_phoi, 3121), "tinXau": (tin_xau, 3131), "nhipNghi": (nhip_nghi, 3132),
    "noLuc": (no_luc, 3141), "tang5Tiep": (tang5_tiep, 3151), "dinhNang": (dinh_nang, 3161), "banThao": (ban_thao, 3162), "tangNhe": (tang_nhe, 3171), "giam8": (giam8, 3172), "batThuong": (bat_thuong, 3181),
    "vuotManh": (vuot_manh, 3191), "caBa": (ca_ba, 3201), "khung": (khung, 3211), "giamLon": (giam_lon, 3221),
}
# diễn biến thứ hai của cùng một quá khứ, dựng bằng hạt giống tìm được ở trên
CAP = {"banHapThu": ("banTiep", lambda r: _ban20(r, False)), "tang5Tiep": ("tang5Hong", lambda r: _tang5(r, False)), "vuotManh": ("vuotYeu", lambda r: _vuot(r, False))}

if __name__ == "__main__":
    out = {"note": "Dữ liệu mô phỏng, mã giả định, không phải giá thật. Giá nghìn đồng."}
    for name, (build, seed) in KHO.items():
        s, d = find(build, seed)
        out[name] = {"seed": s, **d}
        print(name, s, len(d["bars"]), "phiên", d["at"], {k: round(x20(d, k), 1) for k in d["at"] if d["at"][k] > 21})
        if name in CAP:
            n2, b2 = CAP[name]
            out[n2] = {"seed": s, **b2(np.random.default_rng(s))}
            print(" cặp", n2, len(out[n2]["bars"]), out[n2]["at"], out[n2]["bars"][-1]["c"])
    (HERE / "chuong3").mkdir(exist_ok=True)
    (HERE / "chuong3/bieu-do.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
