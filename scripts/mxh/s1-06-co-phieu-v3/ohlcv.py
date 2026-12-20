"""OHLCV mô phỏng cho Tập 6 V3 (tất định), dùng lại bộ sinh của `giai-ma-wyckoff-01/ohlcv.py`.

    python scripts/mxh/s1-06-co-phieu-v3/ohlcv.py

Một đường giá cho cảnh 3 và 4, khớp lời đọc: mở đầu 10,00; Minh mua đúng 20,00 (giá đóng cửa phiên mua); đi qua đúng
16,00; kết thúc đúng 12,00 nghìn đồng. Mỗi phiên trong biên độ ±7%, đúng bước giá HOSE. Không phải dữ liệu thật.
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
spec = importlib.util.spec_from_file_location("g", ROOT / "scripts/mxh/giai-ma-wyckoff-01/ohlcv.py")
g = importlib.util.module_from_spec(spec)
spec.loader.exec_module(g)
OUT = ROOT / "public/mxh/s1-06-co-phieu-v3/data/nen.json"

# (số phiên, giá cuối nhịp, sigma, hệ số khối lượng)
UP = [(6, 12.0, 0.013, 0.7), (3, 11.3, 0.010, 0.5), (7, 14.6, 0.014, 1.0), (3, 13.7, 0.010, 0.6), (6, 17.4, 0.014, 1.3), (2, 16.8, 0.010, 0.8), (5, 20.0, 0.013, 1.9)]
DOWN = [(5, 17.2, 0.014, 1.7), (2, 17.9, 0.010, 0.8), (3, 16.0, 0.013, 1.5), (3, 16.9, 0.010, 0.7), (6, 13.6, 0.014, 1.6), (2, 14.1, 0.009, 0.7), (5, 12.0, 0.014, 1.5)]


def build(seed: int):
    rng = np.random.default_rng(seed)
    p, legs, ends, k = 10.0, [], [], 0
    for n, e, s, v in UP + DOWN:
        legs.append((n, e / p - 1, s, v))
        p = e
        k += n
        ends.append((k, e))
    bars = g.simulate(rng, 10.0, legs, None, 900_000)
    bars[0][4] *= 0.4  # phiên đầu không nổi bật
    # sai số làm tròn bước giá: ép giá đóng cửa cuối nhịp về đúng mốc rồi nới râu
    for i, e in ends:
        b = bars[i]
        assert abs(b[3] - e) / e < 0.012, "lệch mốc"
        b[3] = e
        b[1], b[2] = max(b[1], e), min(b[2], e)
    return g.finish(bars, dt.date(2026, 2, 2)), [i for i, _ in ends]


def check(b, ends) -> dict:
    buy = ends[len(UP) - 1]
    mid = ends[len(UP) + 2]
    for i, x in enumerate(b):
        assert x["l"] <= min(x["o"], x["c"]) and x["h"] >= max(x["o"], x["c"])
        for q in (x["o"], x["h"], x["l"], x["c"]):
            assert abs(q / g.step(q) - round(q / g.step(q))) < 1e-6, "bước giá"
        if i:
            ref = b[i - 1]["c"]
            assert g.floor_(ref) - 1e-9 <= x["l"] and x["h"] <= g.ceiling(ref) + 1e-9, "biên độ"
            assert x["c"] < g.ceiling(ref) - 1e-9, "không cần phiên trần"
    c = np.array([x["c"] for x in b])
    assert (b[0]["c"], c[buy], c[mid], c[-1]) == (10.0, 20.0, 16.0, 12.0), "mốc lời đọc"
    assert max(x["h"] for x in b) <= 20.6 and c.argmax() == buy, "điểm mua phải là đỉnh đóng cửa"
    assert min(x["l"] for x in b[buy:]) >= 11.8 and b[buy]["c"] > b[buy]["o"], "đáy, phiên mua tăng"
    assert min(c[buy:mid]) > 16.0, "chạm 16 lần đầu ở mốc"
    sg = np.sign(np.diff(c))
    assert (sg[1:] * sg[:-1] < 0).mean() < 0.5, "răng cưa"
    r, v = np.abs(np.diff(c) / c[:-1]), np.array([x["v"] for x in b[1:]])
    assert r.std() / r.mean() > 0.55 and np.corrcoef(r, v)[0, 1] > 0.3, "biến động, khối lượng"
    return {"buy": buy, "p16": mid, "end": len(b) - 1}


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    err: dict[str, int] = {}
    for seed in range(600, 30000):
        try:
            b, ends = build(seed)
            ix = check(b, ends)
        except AssertionError as e:
            err[str(e)] = err.get(str(e), 0) + 1
            continue
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps({"note": "Dữ liệu mô phỏng, không phải mã thật. Giá nghìn đồng, biên độ ±7%.", "seed": seed, "index": ix, "bars": b}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(seed, len(b), ix, b[ix["buy"]]["t"], b[-1]["t"], [x["c"] for x in b])
        return
    raise SystemExit(str(err))


if __name__ == "__main__":
    main()
