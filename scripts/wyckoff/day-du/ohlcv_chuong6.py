"""Biểu đồ nến mô phỏng cho chương 6 bản giảng đầy đủ khóa Wyckoff, ghi `chuong6/bieu-do.json` (bài nào dùng thì `soan_bai.py` chép vào).

    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong6.py

Dùng lại bộ ghép nến của chương 1. Cả chương theo một cổ phiếu chính (`phanPhoi`, vùng 45-50, đủ Phase A tới Phase E): chính là cổ phiếu
của chương 5 (gom ở vùng 20-24) đi tiếp; `vongDoi` là nến tuần của trọn vòng đời ấy. Các biểu đồ còn lại là những trường hợp giả thuyết
phân phối sai hoặc bối cảnh khác. Phần `assert` kiểm tra đúng những con số lời đọc nhắc tới.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np

from ohlcv_chuong1 import Chart, find, x20
from ohlcv_chuong3 import gia, trong, vol
from ohlcv_chuong4 import nhan_vol, tuan

HERE = Path(__file__).resolve().parent


def _cao(d, p, q=None):
    a = d["at"]
    return max(x["h"] for x in d["bars"][a[p] + 1: a[q] if q else None])


def _thap(d, p, q=None):
    a = d["at"]
    return min(x["l"] for x in d["bars"][a[p] + 1: a[q] if q else None])


# ---------- Cổ phiếu chính, dùng suốt chương ----------

def phan_phoi(rng):
    """Cổ phiếu chính: đà tăng từ 30; Phase A (`bc` cao 50,0 đóng 48,8 khối lượng gấp 3; `ar` 45,3; `st` 49,1 khối lượng nhỏ); Phase B 69 phiên
    trong 45-50, khối lượng không nhỏ đi, có `ut` cao 50,8 đóng 49,4; Phase C (`utad` cao 52,0 đóng 49,6 khối lượng gấp 2,2; `test` 48,6 khối lượng
    nhỏ); Phase D (`sow` đóng 43,9 khối lượng gấp 2,3; `lpsy` 44,6 dưới 45); Phase E xuống dưới 33. Phase B giao dịch trung bình 5 triệu cổ phiếu một phiên."""
    c = Chart(rng, 30.0)
    c.leg(10, 34.6, 0.007, 0.9).leg(4, 33.6, 0.004, 0.5).leg(11, 40.2, 0.007, 1.0).leg(4, 39.0, 0.004, 0.55).leg(9, 47.0, 0.006, 1.25).mark("truoc")
    c.bar("bc", 47.3, 50.0, 47.1, 48.8, 3.0).leg(6, 45.3, 0.005, 1.0, lo=45.0, hi=49.4).mark("ar").leg(8, 49.2, 0.005, 0.75, lo=45.0, hi=49.6).bar("st", 49.3, 49.7, 48.9, 49.1, 0.7)
    c.rng_(34, 45.0, 50.0, waves=1.3, phase=1.7, vf0=1.0, vf1=1.0, end=49.3).mark("b1").bar("ut", 49.5, 50.8, 49.1, 49.4, 1.5)
    c.rng_(34, 45.0, 50.0, waves=1.3, phase=1.7, vf0=1.0, vf1=1.0, end=49.4).mark("hetB").bar("utad", 49.8, 52.0, 49.4, 49.6, 2.2)
    c.leg(5, 47.2, 0.004, 1.0, hi=49.9).mark("lui").leg(4, 48.6, 0.003, 0.38, hi=49.4).mark("test").leg(9, 45.6, 0.005, 0.9, lo=45.0, hi=48.9).mark("hetC")
    c.bar("sow", 45.4, 45.5, 43.6, 43.9, 2.3).leg(3, 43.0, 0.004, 1.0, hi=44.6).mark("dayD").leg(5, 44.6, 0.003, 0.4, hi=44.95).mark("lpsy").leg(6, 42.2, 0.004, 1.0, hi=44.8).mark("hetD")
    c.leg(13, 37.4, 0.005, 1.05, hi=43.2).mark("e1").leg(5, 38.6, 0.004, 0.5).mark("e2").leg(13, 32.4, 0.005, 1.1).mark("cuoi")
    d = c.done()
    a, b = d["at"], d["bars"]
    n = a["st"]
    v = lambda i, j: np.mean([q["v"] for q in b[n + i: n + j]])  # noqa: E731
    assert max(q["h"] for q in b[: a["ut"]]) == 50.0 and max(q["h"] for q in b[: a["utad"]]) == 50.8 and max(q["h"] for q in b) == 52.0
    assert _thap(d, "bc", "sow") >= 45.0 and gia(d, "ar") <= 45.7 and _cao(d, "utad") <= 49.9 and _cao(d, "sow") < 45 and b[-1]["c"] < 33
    assert v(48, 70) > 0.85 * v(1, 24) and vol(d, "lui", "test") < 0.6 * vol(d, "utad", "lui") and vol(d, "dayD", "lpsy") < 0.6 * vol(d, "sow", "dayD") and b[n]["v"] < 0.3 * b[a["bc"]]["v"]
    return nhan_vol(d, 5e6 / vol(d, "st", "hetB"))


def vong_doi(rng):
    """Nến tuần, trọn một vòng: giảm về 20, tích lũy 20-24 (`tl0`..`tl1`), tăng lên 50 (`dinh`), phân phối 45-50 (`pp0`..`pp1`), giảm về 30 (`cuoi`)."""
    c = Chart(rng, 34.0).leg(40, 21.0, 0.008, 1.1, lo=20.2).mark("tl0").rng_(95, 20.1, 24.0, waves=2.6, phase=4.9, vf0=1.0, vf1=0.5, end=23.4).mark("tl1")
    c.leg(35, 31.5, 0.007, 1.0, lo=23.0).leg(12, 29.8, 0.005, 0.6).leg(35, 40.5, 0.007, 1.0).leg(12, 38.6, 0.005, 0.6).leg(26, 49.0, 0.006, 1.3, hi=49.9).mark("dinh").mark("pp0")
    c.rng_(90, 45.0, 50.0, waves=2.6, phase=1.4, vf0=1.2, vf1=1.1, end=45.8).mark("pp1").leg(25, 38.0, 0.006, 1.1, hi=46.0).leg(8, 39.6, 0.005, 0.6).leg(27, 30.0, 0.007, 1.1).mark("cuoi")
    d = c.done()
    assert trong(d, "tl0", "tl1", 20.0, 24.1) and trong(d, "pp0", "pp1", 44.9, 50.1) and max(q["h"] for q in d["bars"]) <= 50.1 and d["bars"][-1]["c"] < 31
    return tuan(d)


# ---------- Phần 1: vì sao phải bán, và khó ở đâu ----------

def khu_hoi(rng):
    """Mua ở 20 (`mua`), lên 40 (`dinh`), rồi về lại 20,4 (`cuoi`) (6.1)."""
    c = Chart(rng, 18.6).leg(6, 20.0, 0.004, 0.8).mark("mua").leg(16, 28.0, 0.007, 1.0).leg(5, 26.8, 0.004, 0.6).leg(18, 40.0, 0.006, 1.1).mark("dinh")
    c.leg(12, 33.0, 0.007, 1.1, hi=40.4).leg(5, 34.4, 0.004, 0.6).leg(17, 24.6, 0.007, 1.1).leg(4, 25.6, 0.004, 0.6).leg(10, 20.4, 0.007, 1.1).mark("cuoi")
    d = c.done()
    assert gia(d, "mua") == 20.0 and gia(d, "dinh") == 40.0 and 20.2 <= d["bars"][-1]["c"] <= 20.6 and max(q["h"] for q in d["bars"]) <= 41
    return d


def xa_mot_lan(rng):
    """Đi ngang quanh 50, rồi ba phiên giảm gần hết biên độ `x1` 47,0, `x2` 44,1, `x3` 41,5 khối lượng rất lớn, sau đó nằm quanh 41 (6.2)."""
    c = Chart(rng, 45.0).leg(12, 49.6, 0.005, 0.9).mark("vung").rng_(16, 48.6, 51.0, waves=1.1, phase=0.6, vf0=0.8, vf1=0.8, end=50.0).mark("het")
    assert 49.7 <= c.bars[-1]["c"] <= 50.2
    c.bar("x1", 49.0, 49.2, 46.8, 47.0, 4.0).bar("x2", 46.0, 46.2, 43.9, 44.1, 3.4).bar("x3", 43.2, 43.4, 41.2, 41.5, 2.8).leg(8, 41.4, 0.006, 0.9, lo=39.8, hi=42.6).mark("cuoi")
    return c.done()


def suy_da(rng):
    """Đà tăng ngắn dần: 30 lên 38 (`d1`), lùi, 43 (`d2`), lùi, 45,6 (`d3`), mỗi nhịp khối lượng lại lớn hơn; rồi quanh 44 (6.5, 6.12)."""
    c = Chart(rng, 30.0).leg(12, 38.0, 0.005, 1.0).mark("d1").leg(5, 36.2, 0.004, 0.55, hi=38.4).mark("l1").leg(12, 43.0, 0.005, 1.3).mark("d2").leg(5, 41.0, 0.004, 0.75, hi=43.4).mark("l2")
    c.leg(12, 45.6, 0.004, 2.1, hi=46.0).mark("d3").leg(6, 43.4, 0.005, 1.0, hi=45.8).mark("cuoi")
    d = c.done()
    assert vol(d, "l1", "d2") > 1.1 * vol(d, "d1", "l1") and vol(d, "l2", "d3") > 1.12 * vol(d, "l1", "d2") and max(q["h"] for q in d["bars"]) <= 46.0 and gia(d, "d2") >= 42.6
    return d


# ---------- Phần 2 và 5: từng giai đoạn, từng sự kiện ----------

def bc_tiep(rng):
    """Phiên `bc` trông như cao trào mua (cao 38,0 đóng 37,2 khối lượng gấp 3) nhưng nhịp lùi nông, khối lượng nhỏ (`ar` 35,8), rồi vượt 38 và lên 47 (6.7, 6.21, 6.22)."""
    c = Chart(rng, 26.0).leg(12, 31.0, 0.006, 1.0).leg(4, 30.2, 0.004, 0.6).leg(9, 35.6, 0.006, 1.15).mark("truoc").bar("bc", 35.9, 38.0, 35.8, 37.2, 3.0)
    c.leg(6, 35.9, 0.003, 0.5, lo=35.6, hi=37.6).mark("ar").leg(8, 37.6, 0.004, 0.85, lo=35.8, hi=38.0).mark("lai").bar("vuot", 37.7, 39.4, 37.6, 39.2, 2.0).leg(4, 38.6, 0.003, 0.5, lo=38.1).mark("lui").leg(15, 47.0, 0.005, 1.1, lo=38.3).mark("cuoi")
    d = c.done()
    assert max(q["h"] for q in d["bars"][: d["at"]["vuot"]]) == 38.0 and _thap(d, "bc", "vuot") >= 35.6 and vol(d, "bc", "ar") < 0.6 * vol(d, "truoc", "bc") * 3 and d["bars"][-1]["c"] >= 46.5 and 2.9 <= x20(d, "bc") <= 3.1
    return d


def ban_tren(rng):
    """Vùng 60-68: ba lần lên sát 68 khối lượng lớn mà giá không vượt được (`b1`, `b2`, `b3`: gấp 2,3 / 2,2 / 2,1 lần, đóng cửa đều dưới 67), xen giữa là nhịp lùi (6.8)."""
    lo, hi = 60.0, 68.0
    c = Chart(rng, 57.0).leg(7, 64.6, 0.006, 1.1, hi=66.9).mark("vung").leg(4, 66.4, 0.004, 0.9, lo=lo, hi=67.0).bar("b1", 66.6, 67.9, 66.0, 66.4, 2.3).leg(10, 61.4, 0.006, 0.8, lo=lo, hi=67.0).leg(10, 66.0, 0.006, 0.8, lo=lo, hi=67.0)
    c.bar("b2", 66.2, 67.7, 65.8, 66.1, 2.2).leg(10, 61.2, 0.006, 0.8, lo=lo, hi=67.0).leg(10, 65.6, 0.006, 0.8, lo=lo, hi=67.0).bar("b3", 65.8, 67.4, 65.2, 65.5, 2.1).leg(9, 61.0, 0.006, 0.9, lo=lo, hi=66.6).mark("cuoi")
    d = c.done()
    assert all(d["bars"][d["at"][k]]["c"] < 67 and 1.95 <= x20(d, k) <= 2.4 for k in ("b1", "b2", "b3")) and _cao(d, "vung") == 67.9 and _thap(d, "vung") >= 60 and _thap(d, "b1", "b2") <= 62
    return d


def vuot_that(rng):
    """Vùng 45-50 sau một đà tăng, trông rất giống phân phối; `vuot` đóng 51,6 khối lượng gấp 2,4; bốn phiên lùi giữ trên 50 khối lượng nhỏ (`giu`), rồi lên 62 (6.9, 6.34)."""
    c = Chart(rng, 34.0).leg(16, 48.6, 0.006, 1.1).mark("vung").rng_(48, 45.0, 50.0, waves=1.9, phase=0.9, vf0=1.0, vf1=0.9, end=49.2).mark("het")
    c.bar("vuot", 49.4, 52.0, 49.3, 51.6, 2.4).leg(4, 50.8, 0.003, 0.5, lo=50.2).mark("giu").leg(16, 62.0, 0.005, 1.1, lo=50.4).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "vuot", 45.0, 50.0) and _thap(d, "vuot") >= 50.2 and vol(d, "vuot", "giu") < 0.7 * vol(d, "vung", "het") and d["bars"][-1]["c"] >= 61
    return d


def st_vuot(rng):
    """`bc` cao 60,0 đóng 58,6 khối lượng gấp 3; lùi về 55 (`ar`); lần quay lại khối lượng tăng dần và đóng cửa hẳn trên đỉnh (`qua` 61,2, gấp 2,3), rồi lên 70: không phải Secondary Test (6.23)."""
    c = Chart(rng, 43.0).leg(12, 50.6, 0.006, 1.0).leg(4, 49.4, 0.004, 0.6).leg(9, 56.6, 0.005, 1.15).mark("truoc").bar("bc", 57.0, 60.0, 56.8, 58.6, 3.0)
    c.leg(6, 55.0, 0.005, 0.9, lo=54.6, hi=59.0).mark("ar").leg(8, 59.4, 0.004, 1.3, lo=54.8, hi=59.9).mark("lai").bar("qua", 59.5, 61.6, 59.3, 61.2, 2.3).leg(3, 60.6, 0.003, 0.6, lo=60.1).leg(13, 70.0, 0.005, 1.1, lo=60.2).mark("cuoi")
    d = c.done()
    assert max(q["h"] for q in d["bars"][: d["at"]["qua"]]) == 60.0 and vol(d, "ar", "lai") > 1.1 * vol(d, "bc", "ar") and d["bars"][-1]["c"] >= 69
    return d


def st_yeu(rng):
    """`bc` cao 80,0 đóng 77,8 khối lượng gấp 3,2; `ar` 71; lần quay lại chỉ tới 76 với khối lượng nhỏ (`st`), rồi về 71, sau đó thủng xuống 64 (6.23)."""
    c = Chart(rng, 58.0).leg(12, 67.0, 0.006, 1.0).leg(4, 65.6, 0.004, 0.6).leg(9, 75.4, 0.005, 1.15).mark("truoc").bar("bc", 75.9, 80.0, 75.6, 77.8, 3.2)
    c.leg(6, 71.0, 0.005, 1.1, lo=70.4, hi=78.0).mark("ar").leg(8, 75.8, 0.004, 0.6, lo=70.6, hi=76.4).mark("st").leg(8, 71.4, 0.005, 0.9, lo=70.6, hi=76.3).mark("ve").bar("vo", 71.2, 71.4, 68.2, 68.6, 2.1).leg(8, 64.0, 0.006, 1.1, hi=70.4).mark("cuoi")
    d = c.done()
    assert _cao(d, "ar") <= 76.4 and vol(d, "ar", "st") < 0.7 * vol(d, "bc", "ar") and d["bars"][-1]["c"] < 65
    return d


def ut_ba(rng):
    """Vùng 24-28: ba lần ló qua 28 rồi đóng cửa lại trong vùng: `u1` cao 28,6 gấp 2,2; `u2` 28,5 gấp 1,7; `u3` 28,3 gấp 1,1: người mua đuổi theo mỗi lần một ít hơn; rồi về 24,6 (6.24)."""
    c = Chart(rng, 20.6).leg(9, 26.6, 0.006, 1.1, hi=27.9).mark("vung").rng_(18, 24.0, 28.0, waves=0.9, phase=2.0, vf0=1.0, vf1=0.9, end=27.5).bar("u1", 27.6, 28.6, 27.2, 27.4, 2.2)
    c.rng_(18, 24.0, 28.0, waves=0.9, phase=2.0, vf0=1.0, vf1=0.9, end=27.5).bar("u2", 27.6, 28.5, 27.2, 27.4, 1.7).rng_(18, 24.0, 28.0, waves=0.9, phase=2.0, vf0=1.0, vf1=0.9, end=27.5).bar("u3", 27.6, 28.3, 27.1, 27.3, 1.1)
    c.leg(9, 24.6, 0.005, 1.0, lo=24.1, hi=27.8).mark("cuoi")
    d = c.done()
    assert _cao(d, "vung", "u1") <= 28 and _cao(d, "u1", "u2") <= 28 and _cao(d, "u2", "u3") <= 28 and min(q["l"] for q in d["bars"][d["at"]["vung"]:]) >= 24
    return d


def sow_rut(rng):
    """Vùng 70-78 sau đà tăng; `thung` đóng 69,2 khối lượng gấp 1,9; hai phiên sau đã đóng lại trên 70 (`rut` 71,6 gấp 2,2), rồi vượt 78, lên 88 (6.10, 6.26)."""
    c = Chart(rng, 58.0).leg(12, 75.6, 0.006, 1.1, hi=77.8).mark("vung").rng_(48, 70.1, 78.0, waves=1.9, phase=0.9, vf0=1.0, vf1=0.7, end=71.2).mark("het")
    c.bar("thung", 71.0, 71.1, 68.8, 69.2, 1.9).bar("giua", 69.2, 70.0, 68.9, 69.8, 0.9).bar("rut", 69.9, 71.8, 69.8, 71.6, 2.2).leg(10, 77.6, 0.005, 1.0, lo=71.0, hi=78.0).mark("truoc2").bar("vuot", 77.8, 80.0, 77.6, 79.8, 2.1).leg(3, 79.0, 0.003, 0.5, lo=78.2).leg(12, 88.0, 0.005, 1.05, lo=78.4).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "thung", 70.0, 78.0) and _thap(d, "rut") >= 71 and d["bars"][-1]["c"] >= 87
    return d


def lpsy_hong(rng):
    """Vùng 34-38; `sow` đóng 33,3 khối lượng gấp 2,2; nhịp hồi khối lượng tăng dần, đóng lại trên 34 rồi lên hẳn 37 (`hoi`), sau đó vượt 38 lên 43 (6.27)."""
    c = Chart(rng, 28.0).leg(11, 36.8, 0.006, 1.1, hi=37.9).mark("vung").rng_(44, 34.0, 38.0, waves=1.9, phase=0.9, vf0=1.0, vf1=0.8, end=34.6).mark("het")
    c.bar("sow", 34.4, 34.5, 33.0, 33.3, 2.2).leg(2, 33.0, 0.003, 0.9, hi=33.8).mark("day").leg(8, 37.0, 0.004, 1.45, lo=32.8, hi=37.8).mark("hoi").leg(4, 36.4, 0.003, 0.6, lo=35.8).leg(12, 43.0, 0.005, 1.1, lo=36.0).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "sow", 34.0, 38.0) and vol(d, "day", "hoi") > 1.15 * vol(d, "vung", "het") and d["bars"][-1]["c"] >= 42.5
    return d


# ---------- Phần 4: đám đông ----------

def fomo(rng):
    """Mua đuổi: 25 lên chậm tới 30 (`nghi`), 36 (`tiec`), rồi tăng gấp tới 50 (`dinh`) khối lượng gấp đôi; lùi về 44 (`hy`), hồi 46, rồi 36 (`cuoi`) (6.18, 6.20)."""
    c = Chart(rng, 25.0).leg(12, 30.0, 0.004, 0.8).mark("nghi").leg(4, 29.2, 0.004, 0.5).leg(11, 36.0, 0.005, 1.0).mark("tiec").leg(4, 35.0, 0.004, 0.65).leg(10, 50.0, 0.005, 2.0).mark("dinh")
    c.leg(5, 44.4, 0.006, 1.6, hi=50.4).mark("hy").leg(4, 46.2, 0.004, 0.7, hi=47.0).mark("hoi").leg(12, 36.0, 0.006, 1.3, hi=46.6).mark("cuoi")
    d = c.done()
    assert gia(d, "dinh") >= 49.6 and max(q["c"] for q in d["bars"]) == gia(d, "dinh") and vol(d, "tiec", "dinh") > 1.7 * vol(d, "nghi", "tiec") and 35 <= d["bars"][-1]["c"] <= 37
    return d


# ---------- Phần 6: một vùng đọc được cả hai chiều ----------

def mo_ho(rng):
    """Tăng 52 lên 70, đi ngang 64-72, khối lượng đều đều (`het`); `u` cao 72,8 đóng 70,6 khối lượng gấp 1,8; lùi khối lượng lớn dần về 65 (`lui`); hồi yếu 68 (`hoi`), rồi `vo` đóng 63,2 gấp 2,3 (6.28-6.32)."""
    c = Chart(rng, 52.0).leg(14, 70.0, 0.006, 1.05, hi=71.9).mark("vung").rng_(40, 64.0, 72.0, waves=1.9, phase=0.9, vf0=0.95, vf1=0.95, end=71.0).mark("het")
    c.bar("u", 71.2, 72.8, 70.2, 70.6, 1.8).leg(7, 65.4, 0.005, 1.25, lo=64.4, hi=71.0).mark("lui").leg(6, 68.0, 0.004, 0.5, lo=64.8, hi=68.6).mark("hoi").leg(5, 65.0, 0.004, 1.0, lo=64.3, hi=68.4).mark("sat").bar("vo", 64.8, 65.0, 62.8, 63.2, 2.3).leg(5, 61.0, 0.005, 1.1, hi=63.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "u", 64.0, 72.0) and vol(d, "lui", "hoi") < 0.55 * vol(d, "u", "lui") and _thap(d, "vung", "vo") >= 64
    return d


# ---------- Phần 7: khi giả thuyết sai, và bối cảnh khác ----------

def cau_ve(rng):
    """Vùng 90-100 sau đà tăng, `bc`-`ar` như phân phối; càng về sau nhịp tăng khối lượng càng lớn, nhịp lùi càng nhỏ và đáy cao dần (`l1` 91, `l2` 93, `l3` 95), rồi vượt 100, lên 114 (6.33)."""
    lo, hi = 90.0, 100.0
    c = Chart(rng, 76.0).leg(12, 94.6, 0.005, 1.1).mark("truoc").bar("bc", 95.2, 99.8, 95.0, 97.6, 2.8).leg(6, 91.2, 0.005, 1.1, lo=lo, hi=98.0).mark("l1").leg(8, 98.0, 0.004, 0.8, lo=lo, hi=hi).leg(7, 93.4, 0.004, 0.75, lo=92.6, hi=hi).mark("l2")
    c.leg(8, 98.6, 0.004, 1.15, lo=92.8, hi=hi).mark("t2").leg(6, 95.4, 0.003, 0.5, lo=94.8, hi=hi).mark("l3").leg(6, 99.2, 0.004, 1.35, lo=95.0, hi=hi).mark("t3").bar("vuot", 99.4, 103.0, 99.2, 102.5, 2.2).leg(3, 101.6, 0.003, 0.55, lo=100.4).mark("giu").leg(12, 114.0, 0.005, 1.1, lo=100.6).mark("cuoi")
    d = c.done()
    assert vol(d, "l3", "t3") > 1.2 * vol(d, "t2", "l3") * 1.2 and vol(d, "t2", "l3") < vol(d, "bc", "l1") and _thap(d, "vuot") > 100 and d["bars"][-1]["c"] >= 112
    return d


def nguy_trang(rng):
    """Tích lũy lại trông như phân phối: 28 lên 46, đi ngang 42-46, `ut` cao 47,0 đóng 45,2 gấp 1,8; `rung` thấp 41,0 đóng 42,4 gấp 1,3 rồi hồi; khối lượng nhỏ dần; `vuot` đóng 47,4 gấp 2,2, giữ trên 46, lên 58 (6.35)."""
    c = Chart(rng, 28.0).leg(14, 36.6, 0.006, 1.0).leg(4, 35.4, 0.004, 0.6).leg(12, 45.2, 0.005, 1.15, hi=45.9).mark("vung").rng_(20, 42.0, 46.0, waves=1.1, phase=1.2, vf0=1.1, vf1=0.9, end=45.4).mark("truocUt").bar("ut", 45.6, 47.0, 45.0, 45.2, 1.8)
    c.rng_(24, 42.0, 45.8, waves=1.1, phase=2.2, vf0=0.8, vf1=0.45, end=42.8).mark("het").bar("rung", 42.7, 42.8, 41.0, 42.4, 1.3).leg(9, 45.6, 0.004, 0.9, lo=42.1, hi=46.0).mark("truocVuot").bar("vuot", 45.7, 47.6, 45.6, 47.4, 2.2)
    c.leg(4, 46.8, 0.003, 0.5, lo=46.2).mark("giu").leg(16, 58.0, 0.005, 1.05, lo=46.4).mark("cuoi")
    d = c.done()
    assert _thap(d, "vung", "rung") >= 42 and _thap(d, "rung") >= 42 and _cao(d, "vung", "ut") <= 46 and d["bars"][-1]["c"] >= 57
    return d


def phan_phoi_lai(rng):
    """Phân phối lại giữa đà giảm: 60 về 43, đi ngang 40-45 (`het`), `ut` cao 46,0 đóng 44,2 gấp 1,9; về lại trong vùng, `vo` đóng 39,2 gấp 2,3; hồi yếu 39,8 (`hoi`), rồi 31 (6.36)."""
    c = Chart(rng, 60.0).leg(12, 50.0, 0.006, 1.05).leg(4, 51.6, 0.004, 0.6).leg(10, 42.0, 0.006, 1.15, lo=40.4).mark("vung").rng_(38, 40.0, 45.0, waves=1.8, phase=3.6, vf0=0.9, vf1=0.9, end=44.2).mark("het")
    c.bar("ut", 44.4, 46.0, 44.0, 44.2, 1.9).leg(9, 40.8, 0.005, 1.0, lo=40.2, hi=44.6).mark("sat").bar("vo", 40.6, 40.7, 38.9, 39.2, 2.3).leg(4, 39.8, 0.003, 0.45, hi=39.95).mark("hoi").leg(14, 31.0, 0.006, 1.1, hi=39.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "ut", 40.0, 45.0) and _cao(d, "vo") < 40 and d["bars"][-1]["c"] < 32
    return d


# ---------- Phần 8: ví dụ thực chiến, một cổ phiếu, hai kết cục ----------

def _toi_vo(c):
    """Tăng gấp đôi từ 40 lên 80; `bc` cao 84,0 đóng 81,6 gấp 3,2; `ar` 75; `st` cao 83,2; đi ngang 74,4-84; `utad` cao 86,4 đóng 82,6 gấp 2,1; `test`; `sow` đóng 73,0 gấp 2,2."""
    c.leg(13, 54.0, 0.006, 1.0).leg(4, 52.0, 0.004, 0.6).leg(13, 69.0, 0.006, 1.05).leg(4, 67.0, 0.004, 0.6).leg(9, 79.2, 0.005, 1.2).mark("truoc").bar("bc", 79.8, 84.0, 79.4, 81.6, 3.2)
    c.leg(6, 75.2, 0.005, 1.0, lo=74.6, hi=82.0).mark("ar").leg(8, 82.0, 0.004, 0.75, lo=74.8, hi=82.8).bar("st", 82.2, 83.2, 81.6, 82.0, 0.7).rng_(48, 74.6, 84.0, waves=2.1, phase=1.6, vf0=1.0, vf1=1.0, end=82.4).mark("hetB")
    c.bar("utad", 82.8, 86.4, 82.2, 82.6, 2.1).leg(5, 78.6, 0.004, 1.0, hi=83.0).mark("lui").leg(4, 80.6, 0.003, 0.38, hi=81.6).mark("test").leg(9, 75.4, 0.005, 0.95, lo=74.6, hi=80.8).mark("hetC")
    return c.bar("sow", 75.0, 75.2, 72.4, 73.0, 2.2).leg(2, 72.2, 0.003, 1.0, hi=73.8).mark("day")


def thuc_chien(rng):
    """Kết cục một: hồi yếu dưới 74,6 (`lpsy`), rồi về 60 (6.40)."""
    d = _toi_vo(Chart(rng, 40.0)).leg(5, 74.0, 0.003, 0.42, hi=74.5).mark("lpsy").leg(16, 60.0, 0.005, 1.1, hi=74.3).mark("cuoi").done()
    a = d["at"]
    assert max(q["h"] for q in d["bars"][: a["utad"]]) == 84.0 and max(q["h"] for q in d["bars"]) == 86.4 and _thap(d, "bc", "sow") >= 74.4 and vol(d, "day", "lpsy") < 0.6 * vol(d, "hetC", "day") and d["bars"][-1]["c"] < 61
    return d


def thuc_chien_hong(rng):
    """Kết cục hai, cùng số nến tới `day`: `len` đóng lại 76,8 trong vùng, khối lượng gấp 2,6, rồi vượt đỉnh, lên 92 (`cuoi`)."""
    return _toi_vo(Chart(rng, 40.0)).bar("len", 72.6, 77.0, 72.4, 76.8, 2.6).leg(16, 92.0, 0.005, 1.15, lo=75.2).mark("cuoi").done()


KHO = {"phanPhoi": (phan_phoi, 7101), "vongDoi": (vong_doi, 7201), "khuHoi": (khu_hoi, 7301), "xaMotLan": (xa_mot_lan, 7401), "suyDa": (suy_da, 7501), "bcTiep": (bc_tiep, 7601), "banTren": (ban_tren, 7701), "vuotThat": (vuot_that, 7801),
       "stVuot": (st_vuot, 7901), "stYeu": (st_yeu, 8001), "utBa": (ut_ba, 8101), "sowRut": (sow_rut, 8201), "lpsyHong": (lpsy_hong, 8301), "fomo": (fomo, 8401), "moHo": (mo_ho, 8501), "cauVe": (cau_ve, 8601),
       "nguyTrang": (nguy_trang, 8701), "phanPhoiLai": (phan_phoi_lai, 8801), "thucChien": (thuc_chien, 8901)}
CAP = {"thucChien": ("thucChienHong", thuc_chien_hong)}

if __name__ == "__main__":
    out = {"note": "Dữ liệu mô phỏng, mã giả định, không phải giá thật. Giá nghìn đồng."}
    for name, (build, seed) in KHO.items():
        s, d = find(build, seed)
        out[name] = {"seed": s, **d}
        print(name, s, len(d["bars"]), "nến", d["at"], "cuối", d["bars"][-1]["c"])
        if name in CAP:
            n2, b2 = CAP[name]
            out[n2] = {"seed": s, **b2(np.random.default_rng(s))}
            print(" cặp", n2, len(out[n2]["bars"]), out[n2]["at"], out[n2]["bars"][-1]["c"])
    (HERE / "chuong6").mkdir(exist_ok=True)
    (HERE / "chuong6/bieu-do.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
