"""Hai diễn biến mô phỏng tiếp theo của cùng một biểu đồ, cho bài 1.1 bản giảng đầy đủ (cảnh 14, 15).

    python -X utf8 scripts/wyckoff/day-du-1-1/ohlcv.py

Quá khứ chung lấy nguyên từ `public/mxh/giai-ma-wyckoff-01/data/cau-hoi.json` (60 phiên, mã giả định): giảm, đi ngang
18,6–20,4, một phiên xuyên đáy tới 17,9 rồi trở lại vùng. Từ phiên 60 nối hai nhánh:

- `a`: đóng cửa vượt 20,4 với khối lượng trên MA20, rồi giữ trên vùng (kịch bản A).
- `b`: quay đầu, đóng cửa dưới 17,9 và không lấy lại được (kịch bản B).

Tất định: thử hạt giống từ `SEED` tới khi qua mọi kiểm tra. Ghi `public/wyckoff/day-du-1-1/data/bieu-do.json`.
"""

from __future__ import annotations

import datetime as dt
import importlib.util
import json
import math
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / "public/mxh/giai-ma-wyckoff-01/data/cau-hoi.json"
OUT = ROOT / "public/wyckoff/day-du-1-1/data/bieu-do.json"

spec = importlib.util.spec_from_file_location("ohlcv_gm01", ROOT / "scripts/mxh/giai-ma-wyckoff-01/ohlcv.py")
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)

LO, HI, SPRING_LOW = 18.6, 20.4, 17.9
BASE_VOL = 1_000_000
N = 20
SEED = 1101


def branch(rng, past: list[dict], legs: list[tuple[int, float, float, float]]) -> list[dict]:
    rets, vfac = [], []
    for n, total, sigma, vf in legs:
        rets += base.leg_returns(rng, n, total, sigma)
        vfac += [vf] * n
    days = base.trading_days(dt.date.fromisoformat(past[-1]["t"]) + dt.timedelta(days=1), len(rets))
    bars, ref = [], past[-1]["c"]
    for day, r, vf in zip(days, rets, vfac):
        top, bottom = base.ceiling(ref), base.floor_(ref)
        fit = lambda p: min(max(base.tick(p), bottom), top)  # noqa: E731
        c = fit(ref * math.exp(r))
        sig = abs(r) + 0.006
        o = fit(ref * (1 + rng.normal(0, 0.3 * sig)))
        h = fit(max(o, c) + abs(rng.normal(0, 0.5 * sig)) * ref)
        l = fit(min(o, c) - abs(rng.normal(0, 0.5 * sig)) * ref)
        v = BASE_VOL * vf * (0.55 + 10 * abs(c / ref - 1)) * rng.lognormal(0, 0.18)
        bars.append({"t": day, "o": o, "h": max(h, o, c), "l": min(l, o, c), "c": c, "v": int(round(v / 100) * 100)})
        ref = c
    return bars


def check(past, bars, up: bool) -> int:
    """Trả về chỉ số (trong cả chuỗi) của phiên đóng cửa đầu tiên vượt mốc; AssertionError nếu không đạt."""
    whole = past + bars
    prev = past[-1]["c"]
    for b in bars:
        assert base.floor_(prev) - 1e-9 <= b["l"] <= min(b["o"], b["c"]) <= max(b["o"], b["c"]) <= b["h"] <= base.ceiling(prev) + 1e-9
        assert b["c"] < base.ceiling(prev) - 1e-9 and b["c"] > base.floor_(prev) + 1e-9, "không cần phiên trần, sàn"
        prev = b["c"]
    signs = [b["c"] > a["c"] for a, b in zip(whole[59:], whole[60:])]
    assert any(signs) and not all(signs), "phải có nhịp ngược chiều"
    cross = next(i for i, b in enumerate(bars) if (b["c"] > HI if up else b["c"] < SPRING_LOW))
    k = len(past) + cross
    assert 5 <= cross <= 11, "mốc nằm giữa nhánh để kịp nhìn"
    assert whole[k]["v"] > 1.3 * base.ma20(whole, k - 1), "phiên vượt mốc có khối lượng tăng"
    rest = bars[cross:]
    if up:
        assert all(b["l"] > SPRING_LOW for b in bars) and all(b["c"] > HI for b in rest) and rest[-1]["c"] > 21.4
    else:
        assert all(b["h"] < HI for b in bars) and all(b["c"] < LO for b in rest) and rest[-1]["c"] < 17.2
    return k


def find(past, legs, up: bool):
    for seed in range(SEED, SEED + 20000):
        bars = branch(np.random.default_rng(seed), past, legs)
        try:
            return seed, bars, check(past, bars, up)
        except (AssertionError, StopIteration):
            continue
    raise SystemExit("không tìm được hạt giống")


def main() -> None:
    src = json.loads(SRC.read_text(encoding="utf-8"))
    past = src["bars"]
    sa, a, ka = find(past, [(4, 0.025, 0.009, 0.8), (6, 0.055, 0.011, 1.5), (3, -0.012, 0.007, 0.7), (7, 0.055, 0.010, 1.1)], True)
    sb, b, kb = find(past, [(3, 0.012, 0.008, 0.7), (7, -0.105, 0.012, 1.5), (3, 0.018, 0.008, 0.7), (7, -0.07, 0.012, 1.2)], False)
    info = {**src["index"], "past": len(past), "breakA": ka, "breakB": kb, "springLow": SPRING_LOW}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"note": "Dữ liệu mô phỏng, không phải giá thật", "seed": {"a": sa, "b": sb}, "index": info,
                               "past": past, "a": a, "b": b}, ensure_ascii=False, indent=1), encoding="utf-8")
    s = src["index"]["spring"]
    print(info, "KL phiên thủng / MA20:", round(past[s]["v"] / base.ma20(past, s - 1), 2), "đóng cửa", past[s]["c"], past[s + 1]["c"])
    print("A", [x["c"] for x in a], "\nB", [x["c"] for x in b])


if __name__ == "__main__":
    main()
