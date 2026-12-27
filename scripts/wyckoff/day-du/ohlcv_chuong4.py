"""Biểu đồ nến mô phỏng cho chương 4 bản giảng đầy đủ khóa Wyckoff, ghi `chuong4/bieu-do.json` (bài nào dùng thì `soan_bai.py` chép vào).

    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong4.py

Dùng lại bộ ghép nến của chương 1 và biểu đồ `chuKy` của chương 2. Chương này nói về nhiều khung thời gian nên có thêm nến tuần (gộp từ
nến ngày) và nến giờ (gộp ra nến ngày): các khung của cùng một cổ phiếu luôn khớp giá với nhau. Nhãn trục của nến tuần, nến giờ nằm sau dấu
`|` trong `t` (xem `fmtDate`). Phần `assert` kiểm tra đúng những con số lời đọc nhắc tới.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np

from ohlcv_chuong1 import Chart, base, find, x20
from ohlcv_chuong2 import chu_ky
from ohlcv_chuong3 import gia, trong, vol

HERE = Path(__file__).resolve().parent


def gop(nen, nhan):
    """Gộp vài nến liền nhau thành một; `nhan`: chữ trên trục."""
    return dict(t=f"{nen[0]['t'].split('|')[0]}|{nhan}", o=nen[0]["o"], h=max(x["h"] for x in nen), l=min(x["l"] for x in nen), c=nen[-1]["c"], v=sum(x["v"] for x in nen))


def tuan(d):
    """Nến ngày thành nến tuần (5 phiên một nến), nhãn trục là tháng/năm."""
    b = d["bars"]
    out = [gop(b[i: i + 5], f"{b[i]['t'][5:7]}/{b[i]['t'][2:4]}") for i in range(0, len(b), 5)]
    return {"bars": out, "at": {k: v // 5 for k, v in d["at"].items()}}


def cat(d, i, j=None):
    """Cắt một đoạn của biểu đồ, giữ các mốc còn nằm trong đoạn."""
    j = len(d["bars"]) if j is None else j
    return {"bars": d["bars"][i:j], "at": {k: v - i for k, v in d["at"].items() if i <= v < j}}


def nhan_vol(d, k):
    for x in d["bars"]:
        x["v"] = int(round(x["v"] * k / 100) * 100)
    return d


def ngay0(nam, thang=1, ngay=5):
    import datetime as dt
    return dt.date(nam, thang, ngay)


# ---------- Phần 1: vì sao có chu kỳ (4.1 đến 4.4) ----------

def nhieu_nam(rng):
    """Khoảng ba năm rưỡi, hai chu kỳ: đi ngang 10-12, lên 24, đi ngang cao, về 13, đi ngang 12,5-14,5, lên 27, rồi yếu đi (4.1)."""
    c = Chart(rng, 11.6).rng_(99, 10.0, 12.0, waves=2.5, phase=0.6, vf0=0.8, vf1=0.6, end=11.8).mark("n1").leg(130, 24.0, 0.009, 1.1).mark("d1").rng_(80, 21.5, 25.0, waves=2.2, phase=0.6, vf0=1.3, vf1=1.1, end=22.0).mark("p1")
    c.leg(90, 13.4, 0.009, 1.0).mark("g1").rng_(100, 12.5, 14.5, waves=2.4, phase=0.6, vf0=0.8, vf1=0.6, end=14.3).mark("n2").leg(120, 27.0, 0.009, 1.1).mark("d2").rng_(60, 25.0, 28.5, waves=2.0, phase=0.6, vf0=1.3, vf1=1.1, end=25.4).mark("p2").leg(30, 21.5, 0.009, 1.0).mark("cuoi")
    d = c.done(ngay0(2022, 6, 6))
    b, a = d["bars"], d["at"]
    assert max(q["c"] for q in b[a["n1"]: a["d1"] + 1]) <= 25 and min(q["c"] for q in b[a["p1"]: a["g1"] + 1]) >= 12.6 and max(q["c"] for q in b[a["n2"]: a["d2"] + 1]) <= 28
    assert min(q["c"] for q in b[a["n1"]: a["d1"]]) >= 11.2 and min(q["c"] for q in b[a["n2"]: a["d2"]]) >= 13.6
    return tuan(d)


def chuyen_tay(rng):
    """Vùng 30-33 đúng 100 phiên, khối lượng nhỏ dần, rồi tăng 18 phiên lên trên 41 với khối lượng gần như cũ (4.3).
    Khối lượng nhân lên để vùng đi ngang giao dịch trung bình 2 triệu cổ phiếu một phiên."""
    c = Chart(rng, 38.0).leg(9, 31.6, 0.008, 1.3).mark("vung").rng_(100, 30.0, 33.0, waves=3.2, phase=3.4, vf0=1.1, vf1=0.5, end=32.6).mark("het").leg(18, 41.6, 0.004, 0.85, lo=32.4).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "het", 30.0, 33.0) and d["bars"][-1]["c"] > 41 and vol(d, "het", "cuoi") < 1.2 * vol(d, "vung", "het")
    return nhan_vol(d, 2e6 / vol(d, "vung", "het"))


# ---------- Phần 2: một chiến dịch trọn vẹn, dùng suốt 4.5 đến 4.10 ----------

def chien_dich(rng):
    """Một cổ phiếu qua đủ bốn giai đoạn: gom 24,5-27 (80 phiên), tăng lên 45,5, đi ngang 43-47,5 (62 phiên), giảm về quanh 31, đi ngang 30-33.
    Khối lượng nhân lên để vùng gom giao dịch trung bình 2 triệu cổ phiếu một phiên."""
    c = Chart(rng, 34.0).leg(10, 26.0, 0.008, 1.3).mark("vung").rng_(80, 24.5, 27.0, waves=2.6, phase=3.4, vf0=1.1, vf1=0.5, end=26.7).mark("het1").bar("vuot", 26.8, 28.0, 26.7, 27.9, 2.2)
    c.leg(4, 27.5, 0.004, 0.6, lo=27.0).mark("l1").leg(14, 34.0, 0.005, 1.1, lo=27.0).mark("d1").leg(5, 32.6, 0.004, 0.45).mark("h1").leg(15, 40.5, 0.005, 1.1, lo=32.2).mark("d2").leg(5, 38.9, 0.004, 0.45).mark("h2").leg(12, 45.5, 0.005, 1.15, lo=38.5).mark("dinh")
    c.rng_(62, 43.0, 47.5, waves=2.4, phase=0.6, vf0=1.5, vf1=1.25, end=43.8).mark("het3").leg(9, 38.0, 0.006, 0.9).mark("g1").leg(4, 39.6, 0.004, 0.5).mark("g2").leg(14, 31.4, 0.006, 1.0).mark("day").rng_(24, 30.0, 33.0, waves=1.0, phase=3.4, vf0=0.8, vf1=0.5, end=31.6).mark("cuoi")
    d = c.done()
    a = d["at"]
    assert trong(d, "vung", "vuot", 24.5, 27.0) and trong(d, "dinh", "het3", 43.0, 47.5) and trong(d, "day", "cuoi", 30.0, 33.0)
    assert vol(d, "d1", "h1") < 0.62 * vol(d, "l1", "d1") and vol(d, "d2", "h2") < 0.62 * vol(d, "h1", "d2")
    assert max(q["h"] for q in d["bars"][a["dinh"]:]) >= 47 and vol(d, "dinh", "het3") > 1.4 * vol(d, "vung", "het1")
    tb = sum(q["c"] for q in d["bars"][a["vung"] + 1: a["het1"] + 1]) / 80
    assert 25.6 <= tb <= 26.2 and 44.6 <= sum(q["c"] for q in d["bars"][a["dinh"] + 1: a["het3"] + 1]) / 62 <= 45.4
    return nhan_vol(d, 2e6 / vol(d, "vung", "het1"))


# ---------- Phần 3: cảm xúc của số đông (4.11) ----------

def cam_xuc(rng):
    """Lên 61,5 rồi giảm: phủ nhận quanh 56,5, hy vọng hồi 58,6, sợ hãi 49, hoảng loạn 39,8 khối lượng gấp 3,2; sau đó đi ngang 39-42,5 (4.11)."""
    c = Chart(rng, 41.0).rng_(16, 40.0, 42.5, waves=1.2, phase=3.4, vf0=0.6, vf1=0.5, end=42.0).mark("ngang").leg(9, 47.0, 0.005, 0.9).mark("tang1").leg(3, 46.0, 0.004, 0.5).leg(13, 59.0, 0.006, 1.2).leg(2, 58.0, 0.004, 0.7).leg(4, 61.5, 0.005, 1.5).mark("dinh")
    c.leg(7, 56.5, 0.005, 1.0).mark("pn").leg(6, 58.6, 0.004, 0.55, hi=59.4).mark("hv").leg(10, 49.0, 0.006, 1.1).mark("sh").leg(3, 50.2, 0.004, 0.5).leg(6, 42.4, 0.006, 1.4).mark("truoc").bar("hl", 41.9, 42.0, 39.5, 39.8, 3.2).leg(3, 41.4, 0.005, 1.1, lo=39.6).rng_(22, 39.2, 42.6, waves=1.0, phase=0.6, vf0=0.8, vf1=0.45, end=41.0).mark("cuoi")
    d = c.done()
    assert max(q["h"] for q in d["bars"]) <= 63.5 and gia(d, "truoc") <= 42.8 and min(q["l"] for q in d["bars"][d["at"]["hl"] + 1:]) >= 39.2
    return d


# ---------- Phần 4: chu kỳ không hoàn hảo (4.13 đến 4.16) ----------

def dut_doan(rng):
    """Vùng 52-56 khoảng ba tháng rưỡi, khối lượng nhỏ dần; tin gian lận kế toán, giảm 6,2% từ 54,5 còn 51,1 khối lượng gấp 3,6, rồi về dưới 43 (4.13)."""
    c = Chart(rng, 64.0).leg(9, 54.0, 0.008, 1.2).mark("vung").rng_(70, 52.0, 56.0, waves=2.5, phase=3.4, vf0=1.1, vf1=0.5, end=54.6).mark("het").bar("truoc", 54.6, 54.9, 54.3, 54.5, 0.6)
    c.bar("tin", 51.5, 51.8, 50.8, 51.1, 3.6).leg(9, 42.4, 0.006, 1.3, hi=51.6).mark("cuoi")
    d = c.done()
    n = d["at"]["vung"]
    v = lambda i, j: np.mean([q["v"] for q in d["bars"][n + i: n + j]])  # noqa: E731
    assert trong(d, "vung", "truoc", 52.0, 56.0) and v(1, 24) > 1.2 * v(24, 47) > 1.2 * 1.15 * v(47, 70)
    return d


def _gio(rng, gia0, ngay):
    """60 nến giờ (12 phiên, mỗi phiên 5 nến): rơi về 56 rồi đi ngang 55,8-58, khối lượng nhỏ dần."""
    c = Chart(rng, gia0)
    c.bars[0]["o"] = c.bars[0]["h"] = c.bars[0]["l"] = gia0
    c.leg(10, 56.2, 0.004, 0.32, lo=55.8).mark("ngang").rng_(50, 55.8, 58.0, waves=2.4, phase=3.4, vf0=0.30, vf1=0.12, end=57.6).mark("gcuoi")
    out = []
    for k, x in enumerate(c.bars[1:]):
        t = ngay[k // 5]
        out.append(dict(t=f"{t} {k % 5}|{('9h', '10h', '11h', '13h', '14h')[k % 5]} {t[8:10]}/{t[5:7]}", **{q: x[q] for q in "ohlc"}, v=int(round(x["v"] / 100) * 100)))
    return {"bars": out, "at": {k: v - 1 for k, v in c.at.items()}}


def dai_han(rng):
    """Khoảng hai năm tăng từ 20 lên 64 với ba lần điều chỉnh. Trả về ba khung khớp nhau: `daiHan` (tuần), `ngayNho` (ngày, lần điều chỉnh thứ hai:
    đủ bốn giai đoạn nhỏ), `ngayCuoi` (ngày, 110 phiên cuối: vùng cao 60-65 rồi thủng), `gioCuoi` (giờ, 12 phiên cuối: đi ngang 55,8-58) (4.14, 4.15)."""
    c = Chart(rng, 19.0).leg(10, 20.0, 0.008, 0.9).rng_(28, 19.0, 21.0, waves=1.2, phase=3.4, vf0=0.8, vf1=0.6, end=20.8).mark("nen").leg(70, 32.0, 0.008, 1.0).mark("d1").leg(24, 28.0, 0.007, 0.8).mark("c1").leg(60, 42.0, 0.008, 1.0).mark("d2")
    c.rng_(30, 40.0, 43.5, waves=1.6, phase=0.6, vf0=1.3, vf1=1.1, end=40.6).mark("pp").leg(12, 36.0, 0.006, 1.0).mark("c2").rng_(30, 35.0, 37.6, waves=1.4, phase=3.4, vf0=0.9, vf1=0.5, end=37.3).mark("tl").leg(22, 44.5, 0.006, 1.1, lo=37.0).mark("lai")
    c.leg(46, 55.0, 0.008, 1.0).mark("d3").leg(20, 50.5, 0.007, 0.8).mark("c3").leg(61, 63.5, 0.007, 1.0).mark("d4").rng_(56, 60.0, 65.0, waves=2.3, phase=0.6, vf0=1.45, vf1=1.25, end=60.8).mark("het").leg(8, 57.6, 0.005, 1.1).mark("thung")
    d0 = c.done(ngay0(2024, 1, 8))
    ngay = base.trading_days(ngay0(2024, 1, 8), len(d0["bars"]) + 12)[-12:]
    gio = _gio(rng, d0["bars"][-1]["c"], [str(x) for x in ngay])
    for i in range(0, 60, 5):
        x = gop(gio["bars"][i: i + 5], "")
        x["t"] = str(ngay[i // 5])
        d0["bars"].append(x)
    d0["at"]["cuoi"] = len(d0["bars"]) - 1
    a, b = d0["at"], d0["bars"]
    dem = lambda p, q: (min(x["c"] for x in b[a[p]: a[q] + 1]), max(x["c"] for x in b[a[p]: a[q] + 1]))  # noqa: E731
    assert dem("nen", "d1")[1] <= 33 and dem("d1", "c1")[1] <= 33 and dem("c1", "d2")[1] <= 43 and dem("lai", "d3")[1] <= 56.5 and dem("c3", "d4")[1] <= 65 and dem("d3", "c3")[1] <= 56.5
    assert trong(d0, "d2", "pp", 40.0, 43.5) and trong(d0, "c2", "tl", 35.0, 37.6) and trong(d0, "d4", "het", 60.0, 65.0)
    assert all(abs(q["c"] / p["c"] - 1) < 0.0655 for p, q in zip(b, b[1:])) and len(b) % 5 == 0, len(b)
    g = gio["at"]["ngang"]
    v = lambda i, j: np.mean([q["v"] for q in gio["bars"][i:j]])  # noqa: E731
    assert min(q["l"] for q in gio["bars"]) >= 55.7 and max(q["h"] for q in gio["bars"][g + 1:]) <= 58 and v(10, 26) > 1.2 * v(26, 43) > 1.2 * 1.15 * v(43, 60)
    return {"daiHan": tuan(d0), "ngayNho": cat(d0, a["d2"] - 16, a["lai"] + 1), "ngayCuoi": cat(d0, len(b) - 110), "gioCuoi": gio}


def _hai_vung(rng, lai: bool):
    """Cùng một đường giá, hai kiểu khối lượng: `lai` là tích lũy lại (lúc lùi khối lượng nhỏ dần), ngược lại là phân phối (lúc lùi khối lượng lớn dần)."""
    c = Chart(rng, 29.5).leg(12, 35.0, 0.006, 1.0).leg(4, 33.8, 0.004, 0.5).leg(14, 42.4, 0.005, 1.1, lo=33.4).mark("vung").rng_(56, 40.0, 44.0, waves=2.3, phase=0.6, vf0=1.0, vf1=1.0, end=42.0).mark("nay")
    i0, n = c.at["vung"], 56
    for i in range(i0 + 1, i0 + n + 1):
        u, giam = (i - i0) / n, c.bars[i]["c"] < c.bars[i - 1]["c"]
        muc = (0.85 - 0.5 * u if giam else 1.05 - 0.2 * u) if lai else (0.95 + 0.75 * u if giam else 0.95 - 0.35 * u)
        c.bars[i]["v"] = 0.85e6 * muc * (0.9 + 0.2 * ((i * 7) % 11) / 10)
    if lai:
        return c.leg(4, 43.6, 0.004, 0.8, hi=44.0).bar("ra", 43.7, 45.5, 43.6, 45.3, 2.3).leg(3, 44.9, 0.004, 0.6, lo=44.1).leg(10, 51.5, 0.005, 1.0, lo=44.1).mark("cuoi").done()
    return c.leg(4, 40.4, 0.004, 1.2, lo=40.0).bar("ra", 40.3, 40.4, 38.5, 38.6, 2.1).leg(3, 39.2, 0.004, 0.5, hi=39.9).leg(10, 34.0, 0.005, 1.0, hi=39.9).mark("cuoi").done()


def tich_luy_lai(rng):
    """Vùng 40-44 sau nhịp tăng từ 30: khối lượng các phiên lùi nhỏ dần, rồi vượt 44 lên trên 51 (4.16). Cặp với `vungPhanPhoi`, giá giống hệt tới `nay`."""
    s = rng.bit_generator.state
    a = _hai_vung(rng, True)
    rng.bit_generator.state = s
    b = _hai_vung(rng, False)
    i = a["at"]["nay"]
    assert [[x[k] for k in "ohlc"] for x in a["bars"][: i + 1]] == [[x[k] for k in "ohlc"] for x in b["bars"][: i + 1]] and trong(a, "vung", "nay", 40.0, 44.0)
    assert a["bars"][-1]["c"] >= 51 and b["bars"][-1]["c"] <= 34.6
    return a


def phan_phoi_lai(rng):
    """Giảm từ 62 về 45,5, nghỉ ở 44-47,5 khoảng hai tháng, lúc lùi khối lượng lớn hơn lúc hồi, rồi thủng 44 và về dưới 37 (4.16)."""
    c = Chart(rng, 62.0).leg(8, 55.0, 0.006, 1.1).leg(4, 57.0, 0.004, 0.6).leg(12, 45.6, 0.006, 1.2).mark("vung").rng_(42, 44.0, 47.5, waves=1.7, phase=3.4, vf0=0.9, vf1=0.9, end=44.8).mark("het")
    for i in range(c.at["vung"] + 1, c.at["het"] + 1):
        c.bars[i]["v"] *= 1.35 if c.bars[i]["c"] < c.bars[i - 1]["c"] else 0.7
    c.bar("thung", 44.6, 44.7, 42.5, 42.6, 1.9).leg(3, 43.2, 0.004, 0.5, hi=43.9).leg(10, 36.4, 0.005, 1.0, hi=43.9).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "thung", 44.0, 47.5) and d["bars"][-1]["c"] < 37
    return d


# ---------- Phần 5: khung nhận diện và ra quyết định (4.17, 4.18, 4.20) ----------

def nhan_dien(rng):
    """Giảm từ 96 về vùng 74-82, gần bốn tháng: `ht` xuống 74 khối lượng gấp 2,4 mà đóng gần đỉnh phiên, `nhe` xuống 76 với khối lượng nửa trung bình; hôm nay 80,5.
    Sau đó vượt 82 (85,0, khối lượng gấp 2,3) và giữ được mười phiên (4.17, 4.18)."""
    c = Chart(rng, 96.0).leg(10, 78.0, 0.007, 1.3).mark("vung").rng_(36, 75.4, 82.0, waves=1.6, phase=3.4, vf0=1.1, vf1=0.85, end=76.6).bar("ht", 76.4, 77.7, 74.0, 77.4, 2.4)
    c.rng_(26, 76.0, 82.0, waves=1.2, phase=0.6, vf0=0.8, vf1=0.6, end=76.9).bar("nhe", 76.8, 77.3, 76.0, 77.2, 0.5).rng_(10, 76.4, 82.0, waves=0.5, phase=0.3, vf0=0.6, vf1=0.65, end=80.6).mark("nay")
    c.leg(2, 81.0, 0.003, 0.7, hi=82.0).bar("vuot", 81.2, 85.3, 81.0, 85.0, 2.3).leg(4, 83.6, 0.004, 0.6, lo=82.4).leg(6, 86.0, 0.004, 0.8, lo=82.4).mark("giu").leg(7, 92.0, 0.005, 1.0, lo=82.4).mark("cuoi")
    d = c.done()
    assert trong(d, "vung", "vuot", 74.0, 82.0) and 80.0 <= gia(d, "nay") <= 81.0 and min(q["l"] for q in d["bars"][d["at"]["vuot"] + 1:]) >= 82.4
    return d


def on_tap(rng):
    """Vùng 27-30, tăng lên 48, đi ngang 46-50,5 hai tháng: `gia` đẩy lên 51,4 rồi đóng 48,0 khối lượng gấp 2,6; hôm nay 47,0. Sau đó thủng 46, về dưới 41 (4.20)."""
    c = Chart(rng, 33.0).leg(6, 28.4, 0.007, 1.1).mark("nen").rng_(24, 27.0, 30.0, waves=1.2, phase=3.4, vf0=0.8, vf1=0.6, end=29.7).mark("het").leg(12, 38.0, 0.005, 1.0, lo=29.0).leg(4, 36.8, 0.004, 0.5).leg(14, 48.0, 0.005, 1.1, lo=36.4).mark("dinh")
    c.rng_(24, 46.4, 50.5, waves=1.3, phase=0.6, vf0=1.2, vf1=1.2, end=49.6).bar("gia", 49.6, 51.4, 47.8, 48.0, 2.6).rng_(16, 46.2, 49.4, waves=1.0, phase=0.6, vf0=1.2, vf1=1.3, end=47.0).mark("nay").leg(2, 46.5, 0.003, 1.0, lo=46.1).bar("thung", 46.3, 46.4, 44.4, 44.6, 2.0).leg(3, 45.2, 0.004, 0.6, hi=45.9).leg(8, 40.6, 0.005, 1.0, hi=45.9).mark("cuoi")
    d = c.done()
    a = d["at"]
    assert trong(d, "dinh", "gia", 46.0, 50.5) and trong(d, "gia", "thung", 46.0, 49.5) and 46.6 <= gia(d, "nay") <= 47.4 and d["bars"][-1]["c"] < 41
    dn = [q["v"] for p, q in zip(d["bars"][a["dinh"]: a["nay"]], d["bars"][a["dinh"] + 1: a["nay"] + 1]) if q["c"] < p["c"]]
    up = [q["v"] for p, q in zip(d["bars"][a["dinh"]: a["nay"]], d["bars"][a["dinh"] + 1: a["nay"] + 1]) if q["c"] > p["c"]]
    assert np.mean(dn) > 1.2 * np.mean(up)
    return d


KHO = {"chuKy": (chu_ky, 2101), "nhieuNam": (nhieu_nam, 4101), "chuyenTay": (chuyen_tay, 4301), "chienDich": (chien_dich, 4501), "camXuc": (cam_xuc, 4111),
       "dutDoan": (dut_doan, 4131), "daiHan": (dai_han, 4141), "tichLuyLai": (tich_luy_lai, 4161), "phanPhoiLai": (phan_phoi_lai, 4162), "nhanDien": (nhan_dien, 4171), "onTap": (on_tap, 4201)}
CAP = {"tichLuyLai": ("vungPhanPhoi", lambda r: _hai_vung(r, False))}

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
    s, d = out["chienDich"]["seed"], out["chienDich"]
    out["chienDichTuan"] = {"seed": s, **tuan(d)}   # cùng cổ phiếu, nhìn trên nến tuần
    print("chienDichTuan", len(out["chienDichTuan"]["bars"]), out["chienDichTuan"]["at"])
    (HERE / "chuong4").mkdir(exist_ok=True)
    (HERE / "chuong4/bieu-do.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
