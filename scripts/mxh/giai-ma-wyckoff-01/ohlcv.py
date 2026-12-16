"""OHLCV mô phỏng cho Giải mã Wyckoff tập 01 (tất định: thử hạt giống từ `SEED` tới khi qua mọi kiểm tra).

    python scripts/mxh/giai-ma-wyckoff-01/ohlcv.py

Không dùng dữ liệu thật: mã giả định `DEMO`, ngày là ngày làm việc thật, giá nghìn đồng, bước giá HOSE (0,01 dưới 10;
0,05 từ 10 tới dưới 50; 0,1 từ 50), biên độ ±7% so với giá đóng cửa phiên trước, khối lượng làm tròn 100 cổ phiếu.

Yêu cầu biểu đồ (skill `/video-so-tay`, mục "Biểu đồ nến mô phỏng"):
- Giá là bước ngẫu nhiên có quán tính (AR(1)) và biến động thay đổi theo cụm, chia thành các nhịp: giảm, hồi nhỏ, giảm
  tiếp. Không nội suy tuyến tính cộng nhiễu (ra hình răng cưa).
- Thân, râu tự nhiên: giá mở lệch nhẹ khỏi giá đóng phiên trước, râu dài ngắn khác nhau, có phiên râu dài.
- Khối lượng theo diễn biến: phiên biến động mạnh và phiên giảm trong xu hướng giảm có khối lượng lớn hơn, nhịp hồi
  khối lượng thấp, có quán tính giữa các phiên.
- Mỗi biểu đồ có đúng một phiên tăng trần (đóng cửa đúng giá trần) trong một nhịp hồi; biểu đồ tô tím phiên này.

1. `no-luc-ket-qua.json` (cảnh 7): đợt giảm có nhịp hồi, rồi một phiên khối lượng gấp khoảng 3 lần MA20 nhưng giá
   đóng cửa gần như không đổi, râu dưới dài (nỗ lực lớn, kết quả nhỏ); các phiên sau không thủng đáy phiên đó.
2. `cau-hoi.json` (cảnh 8): đợt giảm có nhịp hồi, đi ngang trong biên, một phiên xuyên đáy biên khối lượng lớn rồi quay
   lại trong biên; các phiên cuối vẫn trong biên, chưa bứt lên (chưa đủ dữ liệu để kết luận).

Ghi `public/mxh/giai-ma-wyckoff-01/data/*.json`.
"""

from __future__ import annotations

import datetime as dt
import json
import math
from pathlib import Path

import numpy as np

OUT = Path(__file__).resolve().parents[3] / "public" / "mxh" / "giai-ma-wyckoff-01" / "data"
BAND = 0.07
NOTE = "Dữ liệu mô phỏng, mã giả định, không phải dữ liệu thị trường thật. Giá nghìn đồng, biên độ ±7%."

HOLIDAYS = {"2025-01-01", "2025-01-27", "2025-01-28", "2025-01-29", "2025-01-30", "2025-01-31", "2025-04-07",
            "2025-04-30", "2025-05-01", "2025-05-02", "2025-09-01", "2025-09-02"}


def step(p: float) -> float:
    return 0.01 if p < 10 else 0.05 if p < 50 else 0.1


def tick(p: float) -> float:
    s = step(p)
    return round(round(p / s) * s, 2)


def ceiling(ref: float) -> float:
    s = step(ref)
    return round(math.floor(ref * (1 + BAND) / s + 1e-9) * s, 2)


def floor_(ref: float) -> float:
    s = step(ref)
    return round(math.ceil(ref * (1 - BAND) / s - 1e-9) * s, 2)


def trading_days(start: dt.date, n: int) -> list[str]:
    out, d = [], start
    while len(out) < n:
        if d.weekday() < 5 and d.isoformat() not in HOLIDAYS:
            out.append(d.isoformat())
        d += dt.timedelta(days=1)
    return out


def leg_returns(rng, n: int, total: float, sigma: float) -> list[float]:
    """n lợi suất ngày có quán tính và biến động theo cụm, tổng log đúng bằng log(1 + total)."""
    eps, prev, vol = [], 0.0, 1.0
    for _ in range(n):
        vol = 0.6 * vol + 0.4 * rng.lognormal(0, 0.45)
        e = 0.3 * prev + rng.normal(0, sigma * vol)
        eps.append(e)
        prev = e
    arr = np.array(eps)
    arr += (math.log(1 + total) - arr.sum()) / n
    return list(np.clip(arr, -0.062, 0.062))


def simulate(rng, start: float, legs: list[tuple[int, float, float, float]], ceil_at: int | None, base_vol: float):
    """legs: (số phiên, lợi suất cả nhịp, sigma, hệ số khối lượng). Trả về danh sách [o, h, l, c, v] chưa có ngày."""
    rets, vfac = [], []
    for n, total, sig, vf in legs:
        rets += leg_returns(rng, n, total, sig)
        vfac += [vf] * n
    c0 = tick(start)
    bars = [[tick(c0 * 1.004), tick(c0 * 1.012), tick(c0 * 0.993), c0, base_vol]]
    vmem = 1.0
    for k, r in enumerate(rets, start=1):
        ref = bars[-1][3]
        hi_lim, lo_lim = ceiling(ref), floor_(ref)
        c = min(max(tick(ref * math.exp(r)), lo_lim), hi_lim)
        if k == ceil_at:
            c = hi_lim
        sig = abs(r) + 0.008
        o = min(max(tick(ref * (1 + rng.normal(0, 0.35 * sig))), lo_lim), hi_lim)
        if k == ceil_at:
            o = tick(ref * (1 + abs(rng.normal(0.006, 0.004))))
        up = abs(rng.normal(0, 0.55 * sig)) * ref
        dn = abs(rng.normal(0, 0.55 * sig)) * ref
        if rng.random() < 0.18:  # thỉnh thoảng một râu dài
            if rng.random() < 0.6:
                dn *= 2.6
            else:
                up *= 2.6
        h = min(tick(max(o, c) + up), hi_lim)
        l = max(tick(min(o, c) - dn), lo_lim)
        if k == ceil_at:
            h = c
        vmem = 0.55 * vmem + 0.45 * rng.lognormal(0, 0.3)
        down_day = 1.18 if c < ref else 0.9
        v = base_vol * vfac[k - 1] * (0.55 + 11 * abs(c / ref - 1)) * down_day * vmem
        if k == ceil_at:
            v *= 1.5
        bars.append([o, max(h, o, c), min(l, o, c), c, v])
    return bars


def finish(bars, day0):
    days = trading_days(day0, len(bars))
    return [{"t": days[i], "o": o, "h": h, "l": l, "c": c, "v": int(round(v / 100) * 100)} for i, (o, h, l, c, v) in enumerate(bars)]


def ma20(bars, i):
    seg = bars[max(0, i - 19):i + 1]
    return sum(b["v"] for b in seg) / len(seg)


def check_common(bars, trend_end: int) -> int:
    """Hợp lệ OHLC, bước giá, biên độ; không răng cưa; có nhịp hồi; khối lượng theo biến động; đúng một phiên trần."""
    for i, b in enumerate(bars):
        assert b["l"] <= min(b["o"], b["c"]) and b["h"] >= max(b["o"], b["c"]), b
        for p in (b["o"], b["h"], b["l"], b["c"]):
            assert abs(p / step(p) - round(p / step(p))) < 1e-6, ("lệch bước giá", b)
        if i:
            ref = bars[i - 1]["c"]
            assert floor_(ref) - 1e-9 <= b["l"] and b["h"] <= ceiling(ref) + 1e-9, ("vượt biên độ", i, b)
    ch = [bars[i]["c"] - bars[i - 1]["c"] for i in range(1, trend_end)]
    signs = [1 if d > 0 else -1 if d < 0 else 0 for d in ch]
    flips = sum(1 for a, b in zip(signs, signs[1:]) if a and b and a != b)
    assert flips / max(1, len(signs) - 1) < 0.55, "đổi chiều quá đều (răng cưa)"
    runs, cur = [], 1
    for a, b in zip(signs, signs[1:]):
        cur = cur + 1 if a == b and a else 1
        runs.append((b, cur))
    assert any(s < 0 and n >= 3 for s, n in runs), "thiếu chuỗi giảm liên tiếp"
    assert any(s > 0 and n >= 2 for s, n in runs), "thiếu nhịp hồi"
    closes = np.array([b["c"] for b in bars[:trend_end]])
    rets = np.abs(np.diff(closes) / closes[:-1])
    assert rets.std() / rets.mean() > 0.55, "biến động quá đều"
    vols = np.array([b["v"] for b in bars[1:trend_end]])
    assert np.corrcoef(rets, vols)[0, 1] > 0.3, "khối lượng không theo biến động"
    ceil_days = [i for i in range(1, len(bars)) if bars[i]["c"] >= ceiling(bars[i - 1]["c"]) - 1e-9]
    assert len(ceil_days) == 1, ("cần đúng một phiên trần", ceil_days)
    return ceil_days[0]


def build_effort(seed):
    rng = np.random.default_rng(seed)
    legs = [(5, -0.065, 0.014, 1.0), (3, 0.05, 0.012, 0.75), (6, -0.085, 0.015, 1.05), (2, 0.022, 0.01, 0.7),
            (7, -0.095, 0.016, 1.15), (2, 0.018, 0.01, 0.75), (3, -0.045, 0.013, 1.1)]
    raw = simulate(rng, 48.6, legs, ceil_at=7, base_vol=1_400_000)
    e = len(raw)  # 28
    prev = raw[-1][3]
    o = tick(prev * 0.997)
    raw.append([o, tick(o * 1.008), tick(prev * 0.972), tick(prev * 0.999), 0])
    floor_after = tick(raw[e][2] + 0.3)
    for r in (0.004, 0.007, -0.003, 0.011, 0.005):
        ref = raw[-1][3]
        c = tick(ref * (1 + r))
        o2 = tick(ref * (1 + rng.normal(0, 0.003)))
        h2 = tick(max(o2, c) * (1 + abs(rng.normal(0, 0.004))))
        l2 = max(tick(min(o2, c) * (1 - abs(rng.normal(0, 0.004)))), floor_after)
        raw.append([o2, h2, min(l2, o2, c), c, 1_400_000 * rng.uniform(0.55, 0.8)])
    bars = finish(raw, dt.date(2025, 6, 2))
    bars[e]["v"] = int(ma20(bars, e - 1) * 3.2 // 100 * 100)
    return bars, {"effort": e}


def check_effort(bars, ix):
    e = ix["effort"]
    c = check_common(bars, e)
    b = bars[e]
    assert b["v"] > 2.8 * ma20(bars, e - 1), "phiên nỗ lực phải có khối lượng gấp nhiều lần MA20"
    assert abs(b["c"] - bars[e - 1]["c"]) / bars[e - 1]["c"] < 0.012, "kết quả (giá đóng cửa) phải thay đổi rất ít"
    assert (min(b["o"], b["c"]) - b["l"]) > 2 * abs(b["c"] - b["o"]), "phiên nỗ lực có râu dưới dài"
    assert bars[0]["c"] > b["c"] * 1.15, "trước đó phải là đợt giảm"
    assert min(x["l"] for x in bars[e + 1:]) > b["l"], "sau đó giá không thủng đáy phiên nỗ lực"
    assert 3 <= c < e - 3, "phiên trần nằm trong nhịp hồi của đợt giảm"
    return {**ix, "ceiling": c, "effort_vol_x_ma20": round(b["v"] / ma20(bars, e - 1), 2)}


def build_question(seed):
    rng = np.random.default_rng(seed)
    lo, hi = 18.6, 20.4
    legs = [(6, -0.10, 0.015, 1.05), (3, 0.05, 0.012, 0.75), (7, -0.14, 0.016, 1.2), (2, 0.025, 0.01, 0.7),
            (4, -0.10, 0.014, 1.15)]
    raw = simulate(rng, 25.8, legs, ceil_at=8, base_vol=1_300_000)
    start = len(raw)  # 23
    # đi ngang: hồi về quanh giữa biên (OU), biến động và khối lượng giảm dần
    mid = (lo + hi) / 2
    x = raw[-1][3]
    for k in range(30):
        u = k / 30
        target = mid + (hi - lo) * 0.28 * math.sin(u * math.pi * 2.3 + 0.6)
        if k >= 26:  # mấy phiên cuối dạt về đáy biên, trước phiên xuyên đáy
            target = lo + 0.35
        x = x + 0.35 * (target - x) + rng.normal(0, 0.18 * (1 - 0.4 * u))
        c = tick(min(max(x, lo + 0.1), hi - 0.1))
        ref = raw[-1][3]
        o = tick(min(max(ref + rng.normal(0, 0.08), lo + 0.05), hi - 0.05))
        h = tick(min(max(o, c) + abs(rng.normal(0, 0.12)), hi))
        l = tick(max(min(o, c) - abs(rng.normal(0, 0.12)), lo))
        v = 1_300_000 * (0.95 - 0.4 * u) * (0.6 + 9 * abs(c / ref - 1)) * rng.lognormal(0, 0.22)
        raw.append([o, max(h, o, c), min(l, o, c), c, v])
        x = c
    s = len(raw)  # 53
    raw.append([18.75, 18.85, 17.9, 18.3, 0])
    for c, vf in ((18.95, 1.2), (19.2, 0.85), (19.45, 0.8), (19.3, 0.7), (19.6, 0.75), (19.55, 0.7)):
        ref = raw[-1][3]
        o = tick(ref + rng.normal(0.02, 0.06))
        raw.append([o, tick(max(o, c) + abs(rng.normal(0, 0.08))), tick(min(o, c) - abs(rng.normal(0, 0.08))), c, 1_300_000 * 0.6 * vf])
    bars = finish(raw, dt.date(2025, 3, 3))
    bars[s]["v"] = int(ma20(bars, s - 1) * 2.6 // 100 * 100)
    return bars, {"rangeStart": start, "spring": s, "lo": lo, "hi": hi}


def check_question(bars, ix):
    c = check_common(bars, ix["rangeStart"])
    s = ix["spring"]
    for b in bars[ix["rangeStart"]:s]:
        assert ix["lo"] <= b["l"] and b["h"] <= ix["hi"], ("đi ngang phải nằm trong biên", b)
    assert bars[s]["l"] < ix["lo"], "phải có phiên xuyên đáy biên"
    assert bars[s]["v"] > 2 * ma20(bars, s - 1)
    tail = bars[s + 1:]
    assert all(ix["lo"] <= b["c"] <= ix["hi"] for b in tail), "các phiên cuối phải nằm lại trong biên (chưa xác nhận)"
    assert max(b["h"] for b in tail) < ix["hi"], "chưa bứt lên khỏi biên"
    assert c < ix["rangeStart"], "phiên trần nằm trong đợt giảm, không phải trong biên"
    return {**ix, "ceiling": c}


SEED = {"no-luc-ket-qua": 2611, "cau-hoi": 3107}

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, build, check in (("no-luc-ket-qua", build_effort, check_effort), ("cau-hoi", build_question, check_question)):
        last = None
        for seed in range(SEED[name], SEED[name] + 5000):
            bars, ix = build(seed)
            try:
                info = check(bars, ix)
                break
            except AssertionError as err:
                last = err
        else:
            raise SystemExit(f"{name}: không tìm được hạt giống qua mọi kiểm tra ({last})")
        f = OUT / f"{name}.json"
        f.write_text(json.dumps({"note": NOTE, "seed": seed, "index": info, "bars": bars}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f.name, len(bars), "phiên, hạt giống", seed, info)
