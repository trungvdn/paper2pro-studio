"""Biểu đồ nến mô phỏng cho chương 5 bản giảng đầy đủ khóa Wyckoff, ghi `chuong5/bieu-do.json` (bài nào dùng thì `soan_bai.py` chép vào).

    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong5.py

Dùng lại bộ ghép nến của chương 1. Cả chương theo một cổ phiếu chính (`tichLuy`, vùng 20-24, đủ Phase A tới Phase E); các biểu đồ còn lại là
những trường hợp giả thuyết sai hoặc bối cảnh khác. Phần `assert` kiểm tra đúng những con số lời đọc nhắc tới.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np

from ohlcv_chuong1 import Chart, find, x20
from ohlcv_chuong3 import gia, trong, vol
from ohlcv_chuong4 import nhan_vol, tuan

HERE = Path(__file__).resolve().parent


# ---------- Cổ phiếu chính, dùng suốt chương ----------

def _toi_test(c):
    """Phần chung tới hết vùng đi ngang: giảm từ 34, `sc` xuống 20,0 đóng 20,8 khối lượng gấp 3; hồi lên 23,7 (`ar`); `st` 20,4 khối lượng nhỏ; đi ngang 20,4-24."""
    c.leg(9, 30.4, 0.008, 1.0).leg(4, 31.6, 0.004, 0.6).leg(10, 26.2, 0.008, 1.1).leg(3, 26.9, 0.004, 0.6).leg(8, 21.4, 0.007, 1.25).mark("truoc")
    c.bar("sc", 21.2, 21.3, 20.0, 20.8, 3.0).leg(7, 23.7, 0.005, 1.0, lo=20.6, hi=24.0).mark("ar").leg(7, 20.9, 0.005, 0.75, lo=20.6, hi=24.0).bar("st", 20.8, 21.0, 20.4, 20.9, 0.7)
    return c.rng_(72, 20.4, 24.0, waves=2.6, phase=4.9, vf0=1.0, vf1=0.5, end=20.75).mark("hetB")


def tich_luy(rng):
    """Cổ phiếu chính: Phase A (sc, ar, st), Phase B 72 phiên, Phase C (`spring` xuống 19,3 đóng 20,4; `test` khối lượng nhỏ), Phase D (`sos` đóng 24,9; `lps` trên 24), Phase E lên trên 32.
    Khối lượng nhân lên để vùng đi ngang giao dịch trung bình 3 triệu cổ phiếu một phiên."""
    c = _toi_test(Chart(rng, 34.0))
    c.bar("spring", 20.6, 20.7, 19.3, 20.4, 1.1).leg(5, 21.7, 0.004, 0.75, lo=20.2).mark("bat").leg(4, 20.9, 0.003, 0.38, lo=20.5).mark("test").leg(13, 23.7, 0.005, 0.9, lo=20.7, hi=24.0).mark("hetC")
    c.bar("sos", 23.7, 25.0, 23.6, 24.9, 2.3).leg(3, 25.5, 0.004, 1.0, lo=24.6).mark("dinhD").leg(5, 24.4, 0.003, 0.42, lo=24.1).mark("lps").leg(6, 26.2, 0.004, 1.0, lo=24.2).mark("hetD")
    c.leg(13, 29.6, 0.005, 1.05, lo=25.6).mark("e1").leg(5, 28.5, 0.004, 0.5).mark("e2").leg(13, 32.6, 0.005, 1.1).mark("cuoi")
    d = c.done()
    a, b = d["at"], d["bars"]
    assert trong(d, "sc", "spring", 20.4, 24.0) and min(q["l"] for q in b[: a["spring"]]) == 20.0 and min(q["l"] for q in b[a["spring"] + 1:]) >= 20.2
    assert min(q["l"] for q in b[a["sos"] + 1:]) >= 24.1 and b[-1]["c"] >= 32 and gia(d, "ar") >= 23.4 and max(q["h"] for q in b[a["spring"]: a["sos"]]) <= 24.0
    n = a["st"]
    v = lambda i, j: np.mean([q["v"] for q in b[n + i: n + j]])  # noqa: E731
    assert v(1, 24) > 1.15 * v(24, 48) > 1.15 * 1.12 * v(48, 73) and vol(d, "bat", "test") < 0.6 * vol(d, "spring", "bat") and vol(d, "dinhD", "lps") < 0.55 * vol(d, "hetC", "dinhD")
    assert b[a["st"]]["v"] < 0.3 * b[a["sc"]]["v"]
    return nhan_vol(d, 3e6 / vol(d, "st", "hetB"))


# ---------- Phần 2: từng giai đoạn ----------

def hap_thu(rng):
    """Vùng 40-46: ba lần về gần 40 với khối lượng lớn mà giá không giảm thêm được (`h1`, `h2`, `h3`: gấp 2,4 / 2,2 / 2,0 lần, đóng cửa đều trên 40,8), xen giữa là nhịp hồi (5.8)."""
    lo, hi = 40.0, 46.0
    c = Chart(rng, 47.6).leg(6, 42.4, 0.007, 1.1, lo=40.6).mark("vung")
    c.leg(3, 41.4, 0.005, 0.9, lo=40.6, hi=hi).bar("h1", 41.2, 41.5, 40.2, 41.1, 2.4).leg(10, 45.0, 0.006, 0.8, lo=40.8, hi=hi).leg(9, 41.5, 0.006, 0.8, lo=40.8, hi=hi)
    c.bar("h2", 41.5, 41.8, 40.4, 41.4, 2.2).leg(10, 45.2, 0.006, 0.75, lo=40.9, hi=hi).leg(9, 41.7, 0.006, 0.75, lo=40.9, hi=hi)
    c.bar("h3", 41.7, 42.1, 40.6, 41.8, 2.0).leg(8, 44.6, 0.006, 0.75, lo=41.0, hi=hi).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert all(40.0 <= q["l"] and q["h"] <= 46.0 for q in b[a["vung"] + 1:]) and all(b[a[k]]["c"] >= 40.8 for k in ("h1", "h2", "h3"))
    assert all(1.9 <= x20(d, k) <= 2.5 for k in ("h1", "h2", "h3")) and max(q["h"] for q in b[a["h1"]: a["h2"]]) >= 45
    return d


def spring_hong(rng):
    """Vùng 50-58 bốn tháng; phiên `thung` xuống 48,6 đóng 48,8 khối lượng gấp 2,6; bốn phiên sau không về lại được 50, khối lượng vẫn lớn, rồi giảm tới dưới 43 (5.9)."""
    c = Chart(rng, 66.0).leg(9, 53.0, 0.008, 1.2).mark("vung").rng_(66, 50.0, 58.0, waves=2.3, phase=3.4, vf0=0.9, vf1=0.8, end=51.4).mark("het")
    c.bar("thung", 51.0, 51.1, 48.6, 48.8, 2.6).leg(4, 49.0, 0.004, 1.35, lo=48.0, hi=49.8).mark("sau").leg(6, 45.6, 0.006, 1.4, hi=49.7).leg(3, 46.4, 0.004, 0.8, hi=49.7).leg(6, 42.4, 0.007, 1.3, hi=49.7).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert trong(d, "vung", "thung", 50.0, 58.0) and max(q["h"] for q in b[a["thung"] + 1:]) < 50 and b[-1]["c"] < 43 and vol(d, "thung", "sau") > 1.15 * vol(d, "vung", "het")
    return d


def cap_hong(rng):
    """Vùng 30-34 ba tháng; `vuot` đóng cửa 34,6 nhưng khối lượng chỉ 0,8 lần; bốn phiên sau quay lại trong vùng, rồi về gần 31 (5.10)."""
    c = Chart(rng, 37.0).leg(7, 31.6, 0.008, 1.2).mark("vung").rng_(52, 30.0, 34.0, waves=1.9, phase=3.4, vf0=1.0, vf1=0.8, end=33.4).mark("het")
    c.bar("vuot", 33.6, 34.8, 33.5, 34.6, 0.8).leg(2, 34.5, 0.003, 0.6, lo=34.1).leg(2, 33.5, 0.004, 1.2).mark("ve").leg(8, 31.2, 0.006, 1.2, lo=30.3, hi=33.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "vuot", 30.0, 34.0) and gia(d, "ve") < 34 and 30.6 <= d["bars"][-1]["c"] <= 31.6 and x20(d, "vuot") <= 0.9
    return d


def day_gia(rng):
    """Cổ phiếu G của bài 5.7: từ 60 về 41; `ban` xuống 41 khối lượng gấp 3; hồi năm phiên chỉ tới 43 (`hoi`); `lai` đóng cửa 40,5 khối lượng gấp 2,5; rồi giảm tiếp dưới 34 (5.12)."""
    c = Chart(rng, 60.0).leg(8, 54.0, 0.007, 1.0).leg(3, 55.5, 0.004, 0.6).leg(9, 47.0, 0.007, 1.0).leg(3, 48.0, 0.004, 0.6).leg(5, 42.8, 0.006, 1.2).mark("truoc")
    c.bar("ban", 42.6, 42.8, 41.0, 41.6, 3.0).leg(5, 43.0, 0.004, 0.9, lo=41.3, hi=43.4).mark("hoi").leg(4, 41.7, 0.004, 1.1, lo=41.2, hi=43.3).bar("lai", 41.6, 41.8, 40.2, 40.5, 2.5)
    c.leg(9, 36.6, 0.006, 1.2, hi=41.0).leg(3, 37.3, 0.004, 0.7, hi=41.0).leg(7, 33.7, 0.006, 1.2, hi=41.0).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert min(q["l"] for q in b[: a["lai"]]) == 41.0 and max(q["h"] for q in b[a["ban"] + 1:]) <= 43.6 and b[-1]["c"] < 34 and 2.8 <= x20(d, "ban") <= 3.3
    return d


def hung_phan(rng):
    """Rời vùng 20-24: `vuot` 24,8; lên chậm tới 28 (`nghi`), tới 32 (`sai`), rồi tăng gấp tới 41 (`dinh`) khối lượng lớn; sau đó lùi về 33 (`cuoi`) (5.20)."""
    c = Chart(rng, 21.5).rng_(24, 20.0, 24.0, waves=1.1, phase=4.0, vf0=0.6, vf1=0.6, end=23.6).mark("het").bar("vuot", 23.7, 24.9, 23.6, 24.8, 2.0)
    c.leg(9, 28.0, 0.005, 1.0, lo=24.1).mark("nghi").leg(4, 27.3, 0.004, 0.55, lo=26.5).leg(9, 32.0, 0.005, 1.1).mark("sai").leg(3, 31.4, 0.004, 0.7).leg(9, 41.0, 0.006, 2.1).mark("dinh")
    c.leg(5, 36.6, 0.008, 1.7, hi=41.2).leg(3, 37.6, 0.005, 0.8, hi=41.2).leg(7, 33.0, 0.007, 1.3, hi=41.2).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert trong(d, "het", "vuot", 19.9, 24.0) and gia(d, "dinh") >= 40.7 and max(q["c"] for q in b) == b[a["dinh"]]["c"] and 32.5 <= b[-1]["c"] <= 33.5 and min(q["l"] for q in b[a["vuot"] + 1:]) >= 24
    return d


def tin_dau(rng):
    """Vùng 48-52; `tin` rơi về 46,4 khối lượng gấp 3,5 ở đầu một đà giảm, rồi giảm tiếp tới 37: khối lượng lớn mà không phải cao trào bán (5.21)."""
    c = Chart(rng, 47.0).leg(6, 50.0, 0.006, 1.0).mark("vung").rng_(28, 48.0, 52.4, waves=1.2, phase=0.6, vf0=0.9, vf1=0.8, end=50.6).mark("het")
    c.bar("tin", 49.0, 49.2, 46.2, 46.4, 3.5).leg(3, 46.9, 0.004, 1.1, hi=48.0).leg(9, 42.0, 0.006, 1.1, hi=48.0).leg(3, 42.9, 0.004, 0.6, hi=48.0).leg(10, 37.2, 0.006, 1.1, hi=48.0).mark("cuoi")
    d = c.done()
    assert 3.3 <= x20(d, "tin") <= 3.7 and 36.5 <= d["bars"][-1]["c"] <= 38
    return d


def hoi_hong(rng):
    """`ban` xuống 40 đóng 41 khối lượng gấp 3; hồi 6 phiên tới 46,4 (`hoi`, hơn 13 phần trăm); về lại đáy khối lượng tăng dần (`ve`), `thung` đóng 39,4, giảm tới 34,6 (5.22, 5.23)."""
    c = Chart(rng, 56.0).leg(9, 49.5, 0.007, 1.0).leg(3, 50.6, 0.004, 0.6).leg(8, 42.6, 0.007, 1.15).mark("truoc").bar("ban", 42.3, 42.5, 40.0, 41.0, 3.0)
    c.leg(6, 46.4, 0.005, 1.0, lo=40.8, hi=47.0).mark("hoi").leg(7, 41.6, 0.005, 1.35, lo=41.0, hi=46.8).mark("ve").bar("thung", 41.4, 41.6, 39.2, 39.4, 2.2).leg(10, 34.6, 0.006, 1.2, hi=40.4).mark("cuoi")
    d = c.done()
    assert gia(d, "hoi") / 41.0 >= 1.12 and vol(d, "hoi", "ve") > 1.15 * vol(d, "ban", "hoi") and d["bars"][-1]["c"] < 35.2 and min(q["l"] for q in d["bars"][: d["at"]["ban"]]) > 40.4
    return d


def st_thung(rng):
    """`sc` thấp 30,0 đóng 31,0 khối lượng gấp 3; hồi tới 34,8 (`ar`); `st` thủng nhẹ xuống 29,7 đóng 30,4, khối lượng chỉ hơn nửa trung bình; rồi đi ngang trên 30 (5.23)."""
    c = Chart(rng, 42.0).leg(9, 37.0, 0.007, 1.0).leg(3, 38.0, 0.004, 0.6).leg(8, 32.0, 0.007, 1.15).mark("truoc").bar("sc", 31.7, 31.9, 30.0, 31.0, 3.1)
    c.leg(7, 34.8, 0.005, 1.0, lo=30.9, hi=35.0).mark("ar").leg(8, 30.8, 0.005, 0.7, lo=30.3, hi=34.9).bar("st", 30.6, 30.8, 29.7, 30.4, 0.55).leg(5, 32.4, 0.004, 0.8, lo=30.1, hi=35.0).mark("bat")
    c.rng_(30, 30.2, 35.0, waves=1.2, phase=0.4, vf0=0.8, vf1=0.6, end=33.6).mark("cuoi")
    d = c.done()
    b, a = d["bars"], d["at"]
    assert min(q["l"] for q in b[a["st"] + 1:]) >= 30.0 and min(q["l"] for q in b[: a["sc"]]) > 30.3 and gia(d, "ar") >= 34.4
    return d


def spring_nho(rng):
    """Vùng 60-70; `thung` xuống 59,2 đóng 60,5 khối lượng chỉ bằng nửa trung bình, rồi lên 63,8 (`bat`), lùi nhẹ (`test`), về sát 70 (5.24)."""
    c = Chart(rng, 78.0).leg(8, 64.0, 0.007, 1.1).mark("vung").rng_(58, 60.2, 70.0, waves=2.2, phase=3.4, vf0=1.0, vf1=0.6, end=61.2).mark("het")
    c.bar("thung", 60.8, 61.0, 59.2, 60.5, 0.5).leg(5, 63.8, 0.004, 0.95, lo=60.1).mark("bat").leg(4, 62.4, 0.003, 0.45, lo=61.0).mark("test").leg(12, 69.6, 0.005, 1.0, lo=61.6, hi=70.0).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "thung", 60.0, 70.0) and x20(d, "thung") <= 0.65 and d["bars"][-1]["c"] >= 69
    return d


def sos_dan(rng):
    """Vùng 44-50; bốn phiên tăng liền `s1`..`s4` khối lượng đều trên 1,4 lần, vượt 50 ở phiên thứ ba; `lui` giữ trên 50, rồi lên 55 (5.26)."""
    c = Chart(rng, 54.0).leg(7, 46.0, 0.007, 1.1).mark("vung").rng_(46, 44.0, 50.0, waves=1.9, phase=3.4, vf0=1.0, vf1=0.55, end=47.6).mark("het")
    c.bar("s1", 47.6, 48.5, 47.4, 48.4, 1.7).bar("s2", 48.4, 49.4, 48.2, 49.3, 1.9).bar("s3", 49.3, 50.6, 49.1, 50.5, 2.1).bar("s4", 50.5, 51.7, 50.3, 51.5, 1.9)
    c.leg(4, 50.7, 0.003, 0.6, lo=50.1).mark("lui").leg(9, 55.4, 0.005, 1.0, lo=50.3).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "s1", 43.9, 50.0) and all(x20(d, k) >= 1.5 for k in ("s1", "s2", "s3", "s4")) and vol(d, "s4", "lui") < 0.6 * vol(d, "het", "s4")
    return d


def lps_hong(rng):
    """Vùng 24-28; `sos` đóng 28,9 khối lượng gấp 2,2; `dinh` 29,4; lùi với khối lượng tăng dần, rơi lại vào vùng (`lui` 27,2), rồi về 24,8 (5.27)."""
    c = Chart(rng, 32.0).leg(7, 25.4, 0.007, 1.1).mark("vung").rng_(48, 24.0, 28.0, waves=1.9, phase=3.4, vf0=1.0, vf1=0.6, end=27.4).mark("het")
    c.bar("sos", 27.6, 29.0, 27.5, 28.9, 2.2).leg(2, 29.4, 0.003, 1.0, lo=28.5).mark("dinh").leg(5, 27.2, 0.004, 1.4, hi=29.5).mark("lui").leg(8, 24.8, 0.005, 1.4, lo=24.0, hi=28.2).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "sos", 23.9, 28.0) and gia(d, "lui") < 27.6 and vol(d, "dinh", "lui") > 1.2 * vol(d, "vung", "het") and d["bars"][-1]["c"] <= 25.2
    return d


def mo_ho(rng):
    """Tăng 40 lên 56 rồi đi ngang 50-58, khối lượng đều đều, đọc được cả hai chiều (`het`); `tin` giảm khối lượng gấp 2,4 đóng 51,2; hồi yếu tới 53 (`hoi`), rồi 51 (5.30)."""
    c = Chart(rng, 40.0).leg(12, 56.0, 0.006, 1.0).mark("vung").rng_(40, 50.0, 58.0, waves=1.9, phase=0.8, vf0=0.9, vf1=0.9, end=54.6).mark("het")
    c.bar("tin", 54.4, 54.6, 51.0, 51.2, 2.4).leg(5, 53.0, 0.004, 0.55, lo=50.6, hi=53.4).mark("hoi").leg(4, 51.0, 0.004, 1.3, lo=50.2, hi=53.2).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "tin", 49.9, 58.1) and abs(vol(d, "vung", "het") / vol(d, "tin", "hoi") - 1.6) < 1.2 and 2.2 <= x20(d, "tin") <= 2.6
    return d


# ---------- Phần 7: khi giả thuyết sai, và bối cảnh khác ----------

def tin_xau(rng):
    """Vùng 30-34, khối lượng nhỏ dần, `rung` xuống 29,4 đóng 30,5 rồi lên 31,6 (`bat`): bằng chứng đang tốt; `tin` rơi hết biên độ về 29,5 khối lượng gấp 3,2 vì tin xấu, rồi 25 (5.33)."""
    c = Chart(rng, 41.0).leg(9, 31.8, 0.007, 1.15).mark("vung").rng_(54, 30.1, 34.0, waves=2.1, phase=3.4, vf0=1.1, vf1=0.5, end=30.8).mark("het")
    c.bar("rung", 30.7, 30.8, 29.4, 30.5, 0.9).leg(6, 31.6, 0.004, 0.8, lo=30.3).mark("bat").bar("tin", 30.2, 30.4, 29.45, 29.5, 3.2).leg(9, 25.0, 0.006, 1.2, hi=29.8).mark("cuoi")
    d = c.done()
    n = d["at"]["vung"]
    v = lambda i, j: np.mean([q["v"] for q in d["bars"][n + i: n + j]])  # noqa: E731
    assert trong(d, "vung", "rung", 30.0, 34.0) and v(1, 18) > 1.4 * v(37, 55) and 3.0 <= x20(d, "tin") <= 3.4
    return d


def cau_yeu(rng):
    """Vùng 40-46; `thung` đóng 39,6 khối lượng nhỏ; tám phiên lình xình dưới 40 khối lượng rất nhỏ (`treo`), rồi trôi về 36 (`cuoi`): người bán ít mà người mua cũng vắng (5.34)."""
    c = Chart(rng, 52.0).leg(8, 42.4, 0.007, 1.1).mark("vung").rng_(48, 40.1, 46.0, waves=1.9, phase=3.4, vf0=1.0, vf1=0.6, end=40.8).mark("het")
    c.bar("thung", 40.6, 40.7, 39.3, 39.6, 0.7).leg(8, 39.4, 0.004, 0.4, lo=39.0, hi=39.95).mark("treo").leg(12, 36.0, 0.004, 0.65, hi=39.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "thung", 40.0, 46.0) and max(q["h"] for q in d["bars"][d["at"]["thung"] + 1:]) < 40 and vol(d, "thung", "treo") < 0.65 * vol(d, "vung", "het")
    return d


def lam_lai(rng):
    """Vùng một 50-58 hỏng: `thung` đóng 48,8 khối lượng gấp 2,6, xuống 41 (`day`); vùng hai 40-45 khối lượng nhỏ dần (`het2`), `rung` 39,3 đóng 40,6, `vuot` đóng 46,2, lên 52 (5.34)."""
    c = Chart(rng, 62.0).leg(6, 53.0, 0.006, 1.1).mark("vung").rng_(40, 50.2, 58.0, waves=1.9, phase=3.4, vf0=0.9, vf1=0.9, end=51.0).mark("het")
    c.bar("thung", 50.6, 50.8, 48.5, 48.8, 2.6).leg(12, 41.6, 0.006, 1.3, hi=49.8).mark("day").rng_(44, 40.1, 45.0, waves=2.0, phase=5.2, vf0=1.0, vf1=0.5, end=40.9).mark("het2")
    c.bar("rung", 40.8, 40.9, 39.3, 40.6, 0.9).leg(10, 44.6, 0.004, 0.8, lo=40.3, hi=45.0).mark("truoc2").bar("vuot", 44.6, 46.4, 44.5, 46.2, 2.2).leg(4, 45.6, 0.003, 0.5, lo=45.1).mark("lui").leg(12, 52.0, 0.005, 1.0, lo=45.2).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "thung", 50.0, 58.0) and trong(d, "day", "rung", 40.0, 45.6) and d["bars"][-1]["c"] >= 51.5
    return d


def phan_phoi(rng):
    """Tăng 38 lên 62, đi ngang 56-64; `ut` lên 65,6 đóng 62,4 khối lượng gấp 2,6; `rung` xuống 55,2 đóng 56,8 trông như Spring; hồi yếu tới 60,4 (`hoi`); `vo` đóng 54,6 khối lượng gấp 2,4; xuống 47 (5.35)."""
    c = Chart(rng, 38.0).leg(14, 50.0, 0.006, 1.0).leg(4, 48.4, 0.004, 0.6).leg(12, 62.4, 0.006, 1.1).mark("vung").rng_(22, 56.4, 64.0, waves=1.2, phase=0.6, vf0=1.1, vf1=1.0, end=62.6).mark("truocUt")
    c.bar("ut", 63.0, 65.6, 62.2, 62.4, 2.6).rng_(20, 56.3, 62.0, waves=1.1, phase=2.4, vf0=1.1, vf1=1.2, end=57.0).mark("het")
    c.bar("rung", 56.8, 57.0, 55.2, 56.8, 1.6).leg(7, 60.4, 0.004, 0.6, lo=56.4, hi=61.0).mark("hoi").leg(5, 57.0, 0.005, 1.3, lo=56.2, hi=61.0).bar("vo", 56.8, 57.0, 54.2, 54.6, 2.4).leg(11, 47.0, 0.006, 1.2, hi=56.0).mark("cuoi")
    d = c.done()
    assert max(q["h"] for q in d["bars"][: d["at"]["ut"]]) <= 64.6 and min(q["l"] for q in d["bars"][d["at"]["vung"]: d["at"]["rung"]]) >= 56.0 and vol(d, "rung", "hoi") < 0.65 * vol(d, "ut", "het")
    return d


def tai_tich_luy(rng):
    """Tăng 20 lên 37, đi ngang 33-38 khối lượng nhỏ dần (`het`), `rung` xuống 32,4 đóng 33,6, `vuot` đóng 39 khối lượng gấp 2,2, lùi giữ trên 38 (`lui`), lên 48 (5.36)."""
    c = Chart(rng, 20.0).leg(14, 27.0, 0.006, 1.0).leg(4, 26.0, 0.004, 0.6).leg(14, 37.0, 0.006, 1.15).mark("vung").rng_(44, 33.1, 38.0, waves=1.9, phase=0.9, vf0=1.1, vf1=0.5, end=33.9).mark("het")
    c.bar("rung", 33.8, 33.9, 32.4, 33.6, 1.0).leg(10, 37.4, 0.004, 0.8, lo=33.2, hi=38.0).mark("truocVuot").bar("vuot", 37.4, 39.2, 37.3, 39.0, 2.2).leg(4, 38.5, 0.003, 0.5, lo=38.05).mark("lui").leg(16, 48.0, 0.005, 1.05, lo=38.2).mark("cuoi")
    d = c.done()
    n = d["at"]["vung"]
    v = lambda i, j: np.mean([q["v"] for q in d["bars"][n + i: n + j]])  # noqa: E731
    assert min(q["l"] for q in d["bars"][n: d["at"]["rung"]]) >= 33.0 and max(q["h"] for q in d["bars"][: d["at"]["vuot"]]) <= 38.2 and v(1, 15) > 1.4 * v(30, 45) and d["bars"][-1]["c"] >= 47.5
    return d


# ---------- Phần 8: ví dụ thực chiến, một cổ phiếu, hai kết cục ----------

def _toi_vuot(c):
    """Giảm 45 phần trăm từ 60 về 33; `sc` thấp 32,0 đóng 33,2; `ar` 37,6; `st` 32,6; đi ngang 32,4-38; `spring` 31,2 đóng 32,8; `test`; `sos` đóng 39,4."""
    c.leg(12, 49.0, 0.007, 1.0).leg(4, 51.0, 0.004, 0.6).leg(12, 41.0, 0.007, 1.1).leg(3, 42.0, 0.004, 0.6).leg(7, 34.4, 0.007, 1.25).mark("truoc")
    c.bar("sc", 34.2, 34.4, 32.0, 33.2, 3.2).leg(6, 37.6, 0.005, 1.0, lo=33.0, hi=38.0).mark("ar").leg(7, 33.2, 0.005, 0.75, lo=32.8, hi=38.0).bar("st", 33.1, 33.3, 32.4, 32.9, 0.65)
    c.rng_(50, 32.4, 38.0, waves=2.1, phase=4.9, vf0=1.0, vf1=0.5, end=33.0).mark("hetB").bar("spring", 32.8, 33.0, 31.2, 32.8, 1.0)
    return c.leg(5, 34.6, 0.004, 0.75, lo=32.5).mark("bat").leg(4, 33.6, 0.003, 0.38, lo=33.0).mark("test").leg(10, 37.6, 0.005, 0.9, lo=33.2, hi=38.0).mark("hetC").bar("sos", 37.6, 39.6, 37.5, 39.4, 2.3)


def thuc_chien(rng):
    """Kết cục một: lùi giữ trên 38 (`lps`), lên 47 (5.40)."""
    d = _toi_vuot(Chart(rng, 60.0)).leg(2, 40.0, 0.003, 1.0, lo=39.0).mark("dinh").leg(5, 38.7, 0.003, 0.42, lo=38.2).mark("lps").leg(15, 47.0, 0.005, 1.05, lo=38.4).mark("cuoi").done()
    assert trong(d, "st", "spring", 32.0, 38.0) and min(q["l"] for q in d["bars"][: d["at"]["spring"]]) == 32.0 and vol(d, "dinh", "lps") < 0.6 * vol(d, "hetC", "dinh") and d["bars"][-1]["c"] >= 46.5
    return d


def thuc_chien_hong(rng):
    """Kết cục hai, cùng số nến tới `dinh`: rơi lại vào vùng khối lượng lớn (`roi` đóng 37,4), xuống 31 (`cuoi`)."""
    return _toi_vuot(Chart(rng, 60.0)).leg(2, 40.0, 0.003, 1.0, lo=39.0).mark("dinh").bar("roi", 39.2, 39.4, 37.3, 37.4, 2.8).leg(12, 31.0, 0.006, 1.2, hi=37.6).mark("cuoi").done()


KHO = {"tichLuy": (tich_luy, 5101), "hapThu": (hap_thu, 5201), "springHong": (spring_hong, 5301), "capHong": (cap_hong, 5401), "dayGia": (day_gia, 5501), "hungPhan": (hung_phan, 5601), "tinDau": (tin_dau, 5701), "hoiHong": (hoi_hong, 5801),
       "stThung": (st_thung, 5901), "springNho": (spring_nho, 6001), "sosDan": (sos_dan, 6101), "lpsHong": (lps_hong, 6201), "moHo": (mo_ho, 6301),
       "tinXau": (tin_xau, 6401), "cauYeu": (cau_yeu, 6501), "lamLai": (lam_lai, 6601), "phanPhoi": (phan_phoi, 6701), "taiTichLuy": (tai_tich_luy, 6801), "thucChien": (thuc_chien, 6901)}
CAP = {"thucChien": ("thucChienHong", thuc_chien_hong)}

if __name__ == "__main__":
    out = {"note": "Dữ liệu mô phỏng, mã giả định, không phải giá thật. Giá nghìn đồng."}
    for name, (build, seed) in KHO.items():
        s, d = find(build, seed)
        nhieu = {name: d} if "bars" in d else d
        for k, x in nhieu.items():
            out[k] = {"seed": s, **x}
            print(k, s, len(x["bars"]), "nến", x["at"], "cuối", x["bars"][-1]["c"])
        if name in CAP:
            n2, b2 = CAP[name]
            out[n2] = {"seed": s, **b2(np.random.default_rng(s))}
            print(" cặp", n2, len(out[n2]["bars"]), out[n2]["at"], out[n2]["bars"][-1]["c"])
    (HERE / "chuong5").mkdir(exist_ok=True)
    (HERE / "chuong5/bieu-do.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
