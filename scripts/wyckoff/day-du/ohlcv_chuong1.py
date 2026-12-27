"""Biểu đồ nến mô phỏng cho các bài 1.2 đến 1.5 bản giảng đầy đủ khóa Wyckoff (tất định, thử hạt giống tới khi đạt).

    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong1.py            # ghi public/wyckoff/day-du-<bài>/data/bieu-do.json
    python -X utf8 scripts/wyckoff/day-du/ohlcv_chuong1.py 1-3        # chỉ một bài

Mỗi biểu đồ ghép từ các đoạn: `leg` (nhịp có xu hướng), `rng` (đi ngang trong biên), `bar` (một phiên cố định OHLC mà
lời đọc nhắc tới, khối lượng tính theo lần trung bình 20 phiên trước đó). Giá nghìn đồng, bước giá và biên độ ±7% như
HOSE, ngày làm việc thật, mã giả định. `check` so lại đúng những con số lời đọc nói.
"""

from __future__ import annotations

import datetime as dt
import importlib.util
import json
import math
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location("ohlcv_gm01", ROOT / "scripts/mxh/giai-ma-wyckoff-01/ohlcv.py")
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)

VOL = 1_000_000


class Chart:
    def __init__(self, rng, start: float):
        self.rng, self.bars, self.at = rng, [], {}
        self.nam10 = None   # tên phiên duy nhất được theo biên độ ±10% (sàn HNX); mặc định mọi phiên ±7%
        self.bars.append(dict(o=base.tick(start * 0.997), h=base.tick(start * 1.006), l=base.tick(start * 0.99), c=base.tick(start), v=VOL * 0.8))

    def _add(self, o, h, l, c, v):
        ref = self.bars[-1]["c"]
        top, bot = base.ceiling(ref), base.floor_(ref)
        if self.nam10 and self.at.get(self.nam10) == len(self.bars):
            top, bot = ref * 1.1, ref * 0.9
        fit = lambda p: min(max(base.tick(p), bot), top)  # noqa: E731
        o, h, l, c = fit(o), fit(h), fit(l), fit(c)
        self.bars.append(dict(o=o, h=max(o, h, l, c), l=min(o, h, l, c), c=c, v=v))

    def leg(self, n: int, to: float, sigma=0.010, vf=1.0, lo=-1e9, hi=1e9):
        """n phiên đi tới giá `to`; giữ mọi giá trong [lo, hi]."""
        rng, ref0 = self.rng, self.bars[-1]["c"]
        for r in base.leg_returns(rng, n, to / ref0 - 1, sigma):
            ref = self.bars[-1]["c"]
            c = min(max(ref * math.exp(r), lo + 0.05), hi - 0.05)
            s = abs(r) + 0.007
            o = min(max(ref * (1 + rng.normal(0, 0.3 * s)), lo), hi)
            h = min(max(o, c) + abs(rng.normal(0, 0.5 * s)) * ref, hi)
            l = max(min(o, c) - abs(rng.normal(0, 0.5 * s)) * ref, lo)
            self._add(o, h, l, c, VOL * vf * (0.55 + 11 * abs(c / ref - 1)) * rng.lognormal(0, 0.2))
        return self

    def rng_(self, n: int, lo: float, hi: float, waves=1.5, phase=0.6, vf0=1.0, vf1=0.6, end=None):
        """n phiên đi ngang trong [lo, hi], khối lượng đổi dần từ vf0 tới vf1; `end`: giá phiên cuối dạt về."""
        rng, mid, x = self.rng, (lo + hi) / 2, self.bars[-1]["c"]
        for k in range(n):
            u = k / max(1, n - 1)
            t = mid + (hi - lo) * 0.33 * math.sin(2 * math.pi * waves * u + phase)
            if end is not None and u > 0.75:
                t = end
            x += 0.38 * (t - x) + rng.normal(0, 0.07 * (hi - lo))
            pad = 0.06 * (hi - lo)
            c, ref = min(max(x, lo + pad), hi - pad), self.bars[-1]["c"]
            sd = 0.06 * (hi - lo)
            o = min(max(ref + rng.normal(0, sd * 0.6), lo), hi)
            h, l = min(max(o, c) + abs(rng.normal(0, sd)), hi), max(min(o, c) - abs(rng.normal(0, sd)), lo)
            self._add(o, h, l, c, VOL * (vf0 + (vf1 - vf0) * u) * (0.6 + 9 * abs(c / ref - 1)) * rng.lognormal(0, 0.2))
            x = c
        return self

    def bar(self, name: str, o, h, l, c, x: float):
        """Phiên cố định, khối lượng = x lần trung bình 20 phiên trước."""
        self.at[name] = len(self.bars)
        self._add(o, h, l, c, x * base.ma20(self.bars, len(self.bars) - 1))
        b = self.bars[-1]
        assert (b["o"], b["h"], b["l"], b["c"]) == (o, h, l, c), ("phiên cố định bị cắt theo biên độ", name, b)
        return self

    def mark(self, name: str):
        self.at[name] = len(self.bars) - 1
        return self

    def done(self, day0=dt.date(2025, 5, 5)):
        days = base.trading_days(day0, len(self.bars))
        out = [dict(t=d, **{k: b[k] for k in "ohlc"}, v=int(round(b["v"] / 100) * 100)) for d, b in zip(days, self.bars)]
        for i, (a, b) in enumerate(zip(out, out[1:]), 1):
            if self.nam10 and self.at.get(self.nam10) == i:
                assert a["c"] * 0.9 <= b["l"] and b["h"] <= a["c"] * 1.1
                continue
            assert base.floor_(a["c"]) - 1e-9 <= b["l"] and b["h"] <= base.ceiling(a["c"]) + 1e-9
            assert b["l"] <= min(b["o"], b["c"]) and b["h"] >= max(b["o"], b["c"])
            assert abs(b["c"] / a["c"] - 1) < 0.0655, "không cần phiên trần, sàn"
        return {"bars": out, "at": self.at}


def x20(d, name):
    i = d["at"][name]
    return d["bars"][i]["v"] / base.ma20(d["bars"], i - 1)


# ---------- Bài 1.2 ----------

def hai_day(rng):
    """Hai đáy đẹp (22,0 và 22,1), vượt đường viền cổ 24,3 rồi thất bại, thủng cả hai đáy."""
    c = Chart(rng, 26.6).leg(6, 25.0, vf=1.0).leg(3, 25.5, vf=0.7).leg(6, 22.6, vf=1.2)
    c.bar("day1", 22.6, 22.75, 22.0, 22.4, 1.6).leg(9, 24.1, vf=0.8, lo=22.2, hi=24.3).leg(9, 22.55, vf=0.8, lo=22.3, hi=24.3)
    c.bar("day2", 22.5, 22.7, 22.1, 22.6, 1.1).leg(8, 24.1, vf=0.9, lo=22.3, hi=24.3)
    c.bar("vuot", 24.1, 24.75, 24.05, 24.6, 1.7).leg(2, 24.75, 0.004, 0.8).mark("tin").leg(4, 23.7, vf=1.1).leg(3, 23.9, vf=0.6).leg(7, 21.3, vf=1.3)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert min(q["l"] for q in b[: a["tin"] + 1]) == 22.0 and max(q["h"] for q in b[a["day1"]: a["vuot"]]) <= 24.3
    assert max(q["h"] for q in b[a["day1"] + 3: a["day2"]]) >= 24.05
    assert max(q["c"] for q in b[a["vuot"]:]) < 25.2 and b[-1]["c"] <= 21.5 and all(q["c"] > 24.3 for q in b[a["vuot"]: a["tin"] + 1])
    d["at"]["thung"] = next(i for i in range(a["tin"], len(b)) if b[i]["c"] < 22.0)
    return d


def vuot_khang_cu(rng):
    """Vùng 30–32,5; phiên vượt đóng cửa 33,0 (hôm nay), rồi quay lại vùng và thủng đáy vùng."""
    c = Chart(rng, 27.6).leg(8, 31.6, vf=1.1).mark("vung").rng_(34, 30.0, 32.5, waves=1.6, vf0=1.0, vf1=0.7, end=32.0)
    c.bar("vuot", 32.2, 33.2, 32.1, 33.0, 1.8).bar("sau1", 33.0, 33.3, 32.7, 32.8, 0.8).bar("sau2", 32.8, 32.9, 32.3, 32.4, 0.9)
    c.bar("vohieu", 32.4, 32.45, 31.6, 31.7, 1.5).leg(4, 31.0, vf=1.0).leg(2, 31.3, vf=0.6).leg(6, 29.5, vf=1.3)
    d = c.done()
    b, a = d["bars"], d["at"]
    r = b[a["vung"] + 1: a["vuot"]]
    assert all(30.0 <= q["l"] and q["h"] <= 32.5 for q in r) and min(q["l"] for q in r) <= 30.3 and max(q["h"] for q in r) >= 32.3
    assert b[-1]["c"] < 30.0 and max(q["h"] for q in b[a["vohieu"] + 1:]) < 32.3
    return d


# ---------- Bài 1.3 ----------

SAME = (33.9, 34.1, 32.1, 32.3)  # mở, cao, thấp, đóng; phiên trước đóng 34,0 → giảm 5%


def sau_giam(rng):
    c = Chart(rng, 46.0).leg(8, 42.0, vf=0.9).leg(4, 43.2, vf=0.6).leg(9, 37.8, vf=1.0).leg(3, 38.6, vf=0.6).leg(7, 34.0, 0.008, 1.0).mark("truoc")
    c.bar("phien", *SAME, 2.5).bar("sau", 32.4, 33.6, 32.3, 33.4, 1.3).leg(5, 34.0, vf=0.8, lo=32.4).leg(4, 33.2, vf=0.5, lo=32.4).leg(9, 36.4, vf=0.9, lo=32.4)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert b[a["truoc"]]["c"] == 34.0 and b[-1]["c"] > 36.0 and min(q["l"] for q in b[a["phien"] + 1:]) > 32.1 and b[a["truoc"]]["l"] > 32.6
    return d


def sau_tang(rng):
    c = Chart(rng, 23.6).leg(8, 26.6, vf=0.9).leg(4, 25.9, vf=0.6).leg(9, 30.2, vf=1.0).leg(3, 29.4, vf=0.6).leg(7, 34.0, 0.008, 1.0).mark("truoc")
    c.bar("phien", *SAME, 2.5).bar("sau", 32.4, 32.8, 31.8, 32.0, 1.2).leg(5, 32.9, vf=0.6, hi=33.9).leg(5, 30.8, vf=1.1, hi=33.9).leg(3, 31.2, vf=0.6).leg(5, 28.9, vf=1.2)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert b[a["truoc"]]["c"] == 34.0 and b[-1]["c"] < 29.3 and max(q["h"] for q in b[a["phien"] + 1:]) < 34.0
    assert max(q["h"] for q in b[: a["phien"]]) < 34.8
    return d


def ba_lan(rng):
    """Vùng 24,0–26,5 khoảng tám tuần, ba lần về đáy vùng: khối lượng 1,8 rồi 1,1 rồi 0,6 lần trung bình."""
    lo, hi = 24.0, 26.5
    c = Chart(rng, 28.4).leg(7, 24.9, vf=1.1).mark("vung")
    c.leg(3, 24.6, 0.005, 1.0, lo=24.2, hi=hi).bar("t1", 24.6, 24.7, 24.05, 24.3, 1.8).leg(7, 26.1, 0.008, 0.9, lo=24.2, hi=hi).leg(6, 24.6, 0.007, 0.8, lo=24.3, hi=hi)
    c.bar("t2", 24.6, 24.75, 24.15, 24.45, 1.1).leg(7, 26.0, 0.008, 0.75, lo=24.3, hi=hi).leg(6, 24.8, 0.007, 0.65, lo=24.4, hi=hi)
    c.bar("t3", 24.8, 24.9, 24.3, 24.7, 0.6).leg(6, 25.7, 0.006, 0.65, lo=24.5, hi=hi)
    d = c.done()
    b, a = d["bars"], d["at"]
    r = b[a["vung"] + 1:]
    assert all(24.0 <= q["l"] and q["h"] <= 26.5 for q in r) and 37 <= len(r) <= 42
    assert all(min(q["l"] for q in b[max(a["vung"], a[k] - 4): a[k] + 5]) == b[a[k]]["l"] for k in ("t1", "t2", "t3"))
    assert b[a["t1"]]["v"] > b[a["t2"]]["v"] * 1.25 > b[a["t3"]]["v"] * 1.6 and max(q["h"] for q in r) >= 26.2
    return d


# ---------- Bài 1.4 ----------

def tang_manh(rng):
    """Tăng từ 20 lên gần 28 rồi ba lần chạm vùng 28 với khối lượng lớn, đóng cửa đều thấp hơn 28."""
    c = Chart(rng, 20.0).leg(8, 22.4, vf=0.8).leg(3, 21.9, vf=0.5).leg(8, 25.4, vf=0.9).leg(3, 24.9, vf=0.6).leg(6, 27.1, vf=1.0, hi=27.7).mark("cao")
    c.bar("t1", 27.2, 28.2, 27.0, 27.2, 2.2).leg(4, 26.5, 0.006, 0.7, hi=27.6).leg(3, 27.2, 0.006, 0.8, hi=27.7)
    c.bar("t2", 27.3, 28.1, 26.9, 27.0, 2.0).leg(4, 26.4, 0.006, 0.8, hi=27.5).leg(3, 27.1, 0.006, 0.8, hi=27.6)
    c.bar("t3", 27.2, 28.1, 26.6, 26.7, 2.1).leg(3, 26.4, 0.006, 0.9, hi=27.2)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert all(q["h"] < 27.9 for i, q in enumerate(b) if i not in (a["t1"], a["t2"], a["t3"])) and all(q["c"] < 28 for q in b)
    assert min(q["l"] for q in b[a["cao"]:]) > 25.7
    return d


def di_ngang(rng):
    """Đi ngang 14,0–15,2 khoảng ba tháng, các lần về đáy khối lượng nhỏ dần, giá giữ được vùng."""
    lo, hi = 14.0, 15.2
    c = Chart(rng, 16.2).leg(5, 14.5, vf=1.2).mark("vung")
    c.leg(2, 14.35, 0.004, 1.0, lo=14.15, hi=hi).bar("t1", 14.35, 14.4, 14.05, 14.2, 1.6).leg(9, 15.0, 0.006, 1.0, lo=14.15, hi=hi).leg(9, 14.35, 0.006, 0.9, lo=14.15, hi=hi)
    c.bar("t2", 14.35, 14.4, 14.1, 14.25, 1.0).leg(9, 15.0, 0.006, 0.75, lo=14.2, hi=hi).leg(10, 14.45, 0.005, 0.6, lo=14.25, hi=hi)
    c.bar("t3", 14.45, 14.5, 14.2, 14.4, 0.6).leg(8, 14.95, 0.005, 0.6, lo=14.3, hi=hi)
    d = c.done()
    b, a = d["bars"], d["at"]
    r = b[a["vung"] + 1:]
    assert all(lo <= q["l"] and q["h"] <= hi for q in r) and 48 <= len(r) <= 62
    assert all(min(q["l"] for q in b[max(a["vung"], a[k] - 4): a[k] + 5]) == b[a[k]]["l"] for k in ("t1", "t2", "t3"))
    assert b[a["t1"]]["v"] > b[a["t2"]]["v"] * 1.3 > b[a["t3"]]["v"] * 1.8
    return d


# ---------- Bài 1.5 ----------

def phien_giam(rng):
    """Xu hướng tăng, hỗ trợ gần nhất 40,0; một phiên giảm 5% (41,0 → 38,95), khối lượng gấp đôi, đóng gần thấp nhất."""
    c = Chart(rng, 33.4).leg(9, 37.6, vf=0.9).leg(4, 36.8, vf=0.6).leg(9, 42.0, vf=1.0).leg(4, 40.6, 0.007, 0.7, lo=40.15).bar("hotro", 40.5, 40.9, 40.0, 40.8, 1.0)
    c.leg(5, 42.2, 0.007, 0.8, lo=40.3).leg(3, 41.0, 0.006, 0.7, lo=40.4).mark("truoc").bar("phien", 40.9, 41.05, 38.85, 38.95, 2.0)
    d = c.done()
    b, a = d["bars"], d["at"]
    assert b[a["truoc"]]["c"] == 41.0 and max(q["h"] for q in b) < 43.4
    return d


def ba_nhanh(rng):
    """Vùng 16,0–17,5, phiên vượt đóng cửa 17,9 khối lượng 1,9 lần; ba diễn biến tiếp theo a, b, c mỗi nhánh 8 phiên."""
    c = Chart(rng, 18.3).leg(6, 16.6, vf=1.1).mark("vung").rng_(32, 16.0, 17.5, waves=1.6, phase=3.6, vf0=1.0, vf1=0.65, end=17.2)
    c.bar("vuot", 17.3, 18.0, 17.25, 17.9, 1.9)
    head = [dict(b) for b in c.bars]
    out = c.done()
    n = len(head)
    r = head[c.at["vung"] + 1: c.at["vuot"]]
    assert all(16.0 <= q["l"] and q["h"] <= 17.5 for q in r) and min(q["l"] for q in r) <= 16.15 and max(q["h"] for q in r) >= 17.35
    legs = {"a": [(5, 18.9, 0.007, 1.3), (1, 18.8, 0.004, 0.7), (2, 19.4, 0.006, 1.3)],
            "b": [(4, 17.6, 0.004, 0.55), (2, 17.65, 0.004, 0.4), (2, 17.75, 0.004, 0.45)],
            "c": [(3, 17.1, 0.006, 1.3), (1, 17.2, 0.004, 0.6), (4, 16.2, 0.007, 1.3)]}
    for k, ls in legs.items():
        q = Chart(rng, 1.0)
        q.bars = [dict(b) for b in head]
        for m, to, s, v in ls:
            q.leg(m, to, s, v, lo=17.45 if k == "b" else -1e9)
        full = q.done()["bars"]
        out[k] = full[n:]
        t = out[k]
        if k == "a":
            assert all(z["c"] > 17.5 for z in t) and t[-1]["c"] >= 19.2
        if k == "b":
            assert all(17.45 <= z["l"] and z["h"] < 18.1 for z in t) and max(z["v"] for z in t) < 0.75 * out["bars"][-1]["v"] and t[3]["c"] <= 17.7
        if k == "c":
            assert t[2]["c"] < 17.4 and t[-1]["c"] < 16.5 and max(z["h"] for z in t[3:]) < 17.5
    return out


BAI = {
    "1-2": {"haiDay": (hai_day, 1201), "vuot": (vuot_khang_cu, 1202)},
    "1-3": {"sauGiam": (sau_giam, 1301), "sauTang": (sau_tang, 1302), "baLan": (ba_lan, 1303)},
    "1-4": {"tang": (tang_manh, 1401), "ngang": (di_ngang, 1402)},
    "1-5": {"giam": (phien_giam, 1501), "nhanh": (ba_nhanh, 1502)},
}


def find(build, seed: int):
    last = None
    for s in range(seed, seed + 6000):
        try:
            return s, build(np.random.default_rng(s))
        except (AssertionError, StopIteration) as e:
            last = e
    raise SystemExit(f"{build.__name__}: không tìm được hạt giống ({last!r})")


def main() -> None:
    only = sys.argv[1:] or list(BAI)
    for bai in only:
        out = {"note": "Dữ liệu mô phỏng, mã giả định, không phải giá thật. Giá nghìn đồng."}
        for name, (build, seed) in BAI[bai].items():
            s, d = find(build, seed)
            out[name] = {"seed": s, **d}
            print(bai, name, "hạt giống", s, len(d["bars"]), "phiên", d["at"], {k: round(x20(d, k), 2) for k in d["at"] if d["at"][k] > 3})
        f = ROOT / f"public/wyckoff/day-du-{bai}/data/bieu-do.json"
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
