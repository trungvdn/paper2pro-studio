"""OHLCV minh họa cho Giải mã Wyckoff tập 01 (seeded random, chạy lại ra đúng file cũ).

    python scripts/mxh/giai-ma-wyckoff-01/ohlcv.py

Không dùng dữ liệu thật (như `scripts/mxh/wyckoff-chuong-1-v4/ohlcv.py`): mã giả định, ngày giao dịch là ngày làm việc
thật, giá theo nghìn đồng, bước giá 0,05 (HOSE, giá 10–50 nghìn), khối lượng theo cổ phiếu, làm tròn 100.

1. `no-luc-ket-qua.json` (cảnh 7, Price · Volume · Result): đợt giảm, rồi một phiên khối lượng gấp khoảng 3 lần MA20
   nhưng biên độ hẹp, đóng cửa gần giá mở (nỗ lực lớn, kết quả nhỏ), vài phiên sau giá ngừng giảm.
2. `cau-hoi.json` (cảnh 8, câu hỏi cuối): đợt giảm rồi đi ngang trong biên; một phiên xuyên đáy biên khối lượng lớn rồi
   quay lại trong biên, các phiên cuối vẫn trong biên. Cố ý chưa có xác nhận (không bứt lên, không thủng hẳn): đủ để
   nêu giả thuyết gom hoặc xả nhưng chưa đủ để kết luận.

Ghi `public/mxh/giai-ma-wyckoff-01/data/*.json` và kiểm tra các tính chất trên (dừng nếu sai).
"""

from __future__ import annotations

import datetime as dt
import json
from pathlib import Path

import numpy as np

OUT = Path(__file__).resolve().parents[3] / "public" / "mxh" / "giai-ma-wyckoff-01" / "data"
TICK = 0.05

HOLIDAYS = {"2025-01-01", "2025-01-27", "2025-01-28", "2025-01-29", "2025-01-30", "2025-01-31", "2025-04-07",
            "2025-04-30", "2025-05-01", "2025-05-02", "2025-09-01", "2025-09-02"}


def tick(x: float) -> float:
    return round(round(x / TICK) * TICK, 2)


def trading_days(start: dt.date, n: int) -> list[str]:
    out, d = [], start
    while len(out) < n:
        if d.weekday() < 5 and d.isoformat() not in HOLIDAYS:
            out.append(d.isoformat())
        d += dt.timedelta(days=1)
    return out


def path(rng, start: float, phases: list[tuple[int, float, float, float]]):
    closes, vmul = [start], [1.0]
    for n, target, noise, vm in phases:
        s = closes[-1]
        for k in range(1, n + 1):
            base = s + (target - s) * (k / n)
            closes.append(base * (1 + rng.normal(0, noise)))
            vmul.append(vm * rng.uniform(0.85, 1.15))
    return closes, vmul


def candles(rng, closes, vmul, base_vol, day0):
    bars, prev = [], closes[0] * 1.006
    for c in closes:
        o = prev * (1 + rng.normal(0, 0.004))
        body = abs(c - o)
        up = abs(rng.normal(0, 0.006)) * c + 0.15 * body
        dn = abs(rng.normal(0, 0.006)) * c + 0.15 * body
        bars.append([o, max(o, c) + up, min(o, c) - dn, c])
        prev = c
    days = trading_days(day0, len(bars))
    out = []
    for i, (o, h, l, c) in enumerate(bars):
        o, c = tick(o), tick(c)
        ret = abs(c / tick(bars[i - 1][3]) - 1) if i else 0.01
        v = base_vol * vmul[i] * (0.7 + 14 * ret) * rng.lognormal(0, 0.16)
        out.append({"t": days[i], "o": o, "h": tick(max(h, o, c)), "l": tick(min(l, o, c)), "c": c, "v": int(round(v / 100) * 100)})
    return out


def ma20(bars, i):
    seg = bars[max(0, i - 19):i + 1]
    return sum(b["v"] for b in seg) / len(seg)


def build_effort():
    rng = np.random.default_rng(2611)
    closes, vmul = path(rng, 48.6, [(26, 41.2, 0.010, 1.0), (1, 40.2, 0.0, 1.2)])
    # phiên nỗ lực: mở gần đóng cửa trước, râu dưới dài, đóng gần giá mở
    closes += [40.35, 40.6, 40.45, 40.9, 41.1, 41.0]
    vmul += [1.0, 0.8, 0.7, 0.75, 0.8, 0.7]
    bars = candles(rng, closes, vmul, 1_500_000, dt.date(2025, 6, 2))
    e = 28
    bars[e].update(o=40.3, h=40.55, l=39.4, c=40.2)
    bars[e]["v"] = int(ma20(bars, e - 1) * 3.2 // 100 * 100)
    # các phiên sau không thủng đáy phiên nỗ lực
    for b in bars[e + 1:]:
        b["l"] = max(b["l"], 39.75)
        b["l"] = min(b["l"], b["o"], b["c"])
    return bars, {"effort": e}


def check_effort(bars, ix):
    e = ix["effort"]
    for b in bars:
        assert b["l"] <= min(b["o"], b["c"]) and b["h"] >= max(b["o"], b["c"]), b
    b = bars[e]
    assert b["v"] > 2.8 * ma20(bars, e - 1), "phiên nỗ lực phải có khối lượng gấp nhiều lần MA20"
    assert abs(b["c"] - bars[e - 1]["c"]) / bars[e - 1]["c"] < 0.012, "kết quả (giá đóng cửa) phải thay đổi rất ít"
    assert bars[0]["c"] > b["c"] * 1.15, "trước đó phải là đợt giảm"
    assert min(x["l"] for x in bars[e + 1:]) > b["l"], "sau đó giá không thủng đáy phiên nỗ lực"
    return {**ix, "effort_vol_x_ma20": round(b["v"] / ma20(bars, e - 1), 2)}


def build_question():
    rng = np.random.default_rng(3107)
    lo, hi = 18.6, 20.4
    closes, vmul = path(rng, 25.8, [(22, 19.0, 0.010, 1.1)])
    # đi ngang trong biên [lo, hi], khối lượng thấp dần
    for k in range(30):
        u = k / 30
        mid = (lo + hi) / 2 + np.sin(u * np.pi * 3.2) * (hi - lo) * 0.36
        closes.append(mid * (1 + rng.normal(0, 0.006)))
        vmul.append(0.95 - 0.35 * u)
    # xuyên đáy biên rồi quay lại, sau đó vẫn trong biên
    closes += [18.3, 18.95, 19.2, 19.45, 19.3, 19.6, 19.55]
    vmul += [2.4, 1.3, 0.9, 0.8, 0.7, 0.75, 0.7]
    bars = candles(rng, closes, vmul, 1_400_000, dt.date(2025, 3, 3))
    for b in bars[23:53]:
        b["h"] = min(b["h"], hi)
        b["l"] = max(b["l"], lo)
        b["o"] = min(max(b["o"], b["l"]), b["h"])
        b["c"] = min(max(b["c"], b["l"]), b["h"])
    s = 53
    bars[s].update(o=18.75, h=18.85, l=17.9, c=18.3)
    bars[s]["v"] = int(ma20(bars, s - 1) * 2.6 // 100 * 100)
    return bars, {"rangeStart": 23, "spring": s, "lo": lo, "hi": hi}


def check_question(bars, ix):
    for b in bars:
        assert b["l"] <= min(b["o"], b["c"]) and b["h"] >= max(b["o"], b["c"]), b
    s = ix["spring"]
    assert bars[s]["l"] < ix["lo"], "phải có phiên xuyên đáy biên"
    assert bars[s]["v"] > 2 * ma20(bars, s - 1)
    tail = bars[s + 1:]
    assert all(ix["lo"] <= b["c"] <= ix["hi"] for b in tail), "các phiên cuối phải nằm lại trong biên (chưa xác nhận)"
    assert max(b["h"] for b in tail) < ix["hi"], "chưa bứt lên khỏi biên"
    return ix


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, build, check in (("no-luc-ket-qua", build_effort, check_effort), ("cau-hoi", build_question, check_question)):
        bars, ix = build()
        info = check(bars, ix)
        f = OUT / f"{name}.json"
        f.write_text(json.dumps({"note": "Dữ liệu minh họa (seeded random), mã giả định, không phải dữ liệu thị trường thật. Giá nghìn đồng.",
                                 "index": info, "bars": bars}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f, len(bars), "phiên", info)
