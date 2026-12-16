"""OHLCV minh họa cho cảnh "hai đáy thất bại" của Wyckoff Chương 1 V4 (seeded random, chạy lại ra đúng file cũ).

    python scripts/mxh/wyckoff-chuong-1-v4/ohlcv.py

Không dùng dữ liệu thật: Studio không có kho OHLCV riêng, và dữ liệu DNSE qua app không được dùng cho nội dung công
khai (skill video-so-tay). Đây là một mã giả định, ngày giao dịch là ngày làm việc thật (không có ngày lễ trong khoảng),
giá theo nghìn đồng, bước giá 0,05 (HOSE, giá 10–50 nghìn), khối lượng theo cổ phiếu, làm tròn 100.

Diễn biến: đợt giảm, phiên bán tháo tạo đáy 1 (khối lượng lớn), hồi lên vùng đỉnh giữa (đường viền cổ), giảm lại tạo
đáy 2 (khối lượng còn lớn hơn đáy 1: lực bán chưa yếu đi), hồi lên với khối lượng thấp dần, phiên vượt đỉnh giữa (điểm
MUA theo sách, khớp giá đóng cửa), rồi đảo chiều: gap giảm, thủng cả hai đáy trong vài phiên.

Ghi `public/mxh/wyckoff-chuong-1-v4/data/hai-day-that-bai.json` và kiểm tra các tính chất trên (dừng nếu sai).
"""

from __future__ import annotations

import datetime as dt
import json
from pathlib import Path

import numpy as np

OUT = Path(__file__).resolve().parents[3] / "public" / "mxh" / "wyckoff-chuong-1-v4" / "data" / "hai-day-that-bai.json"
SEED = 1207
TICK = 0.05
rng = np.random.default_rng(SEED)


def tick(x: float) -> float:
    return round(round(x / TICK) * TICK, 2)


# Ngày nghỉ lễ sàn chứng khoán Việt Nam năm 2025 (Tết dương lịch, Tết Nguyên đán, Giỗ Tổ, 30/4, 1/5, Quốc khánh)
HOLIDAYS = {"2025-01-01", "2025-01-27", "2025-01-28", "2025-01-29", "2025-01-30", "2025-01-31", "2025-04-07",
            "2025-04-30", "2025-05-01", "2025-05-02", "2025-09-01", "2025-09-02"}


def trading_days(start: dt.date, n: int) -> list[str]:
    out, d = [], start
    while len(out) < n:
        if d.weekday() < 5 and d.isoformat() not in HOLIDAYS:
            out.append(d.isoformat())
        d += dt.timedelta(days=1)
    return out


# (số phiên, giá đóng cửa đích, độ nhiễu, hệ số khối lượng) của từng giai đoạn
PHASES = [
    (14, 25.9, 0.012, 1.0),   # đợt giảm
    (2, 24.15, 0.004, 2.6),   # bán tháo, đáy 1
    (9, 26.95, 0.011, 1.05),  # hồi lên đỉnh giữa
    (4, 26.2, 0.010, 0.9),    # rời đỉnh giữa
    (8, 24.4, 0.009, 1.25),   # giảm về đáy 2, khối lượng tăng
    (10, 27.0, 0.008, 0.75),  # hồi lên, khối lượng thấp dần
]


def build() -> list[dict]:
    closes, vmul = [31.4], [1.0]
    for n, target, noise, vm in PHASES:
        start = closes[-1]
        for k in range(1, n + 1):
            base = start + (target - start) * (k / n) ** 1.1
            closes.append(base * (1 + rng.normal(0, noise)))
            vmul.append(vm * (1 - 0.35 * (k / n)) if vm < 0.8 else vm)
    # phiên vượt đỉnh giữa (MUA), một phiên đi ngang, rồi đảo chiều
    tail = [(27.85, 1.15), (27.6, 0.95), (26.85, 1.5), (25.4, 2.4), (24.6, 2.1), (23.55, 2.9), (23.0, 2.2)]
    for c, vm in tail:
        closes.append(c)
        vmul.append(vm)

    bars = []
    prev = closes[0] * 1.01
    for i, c in enumerate(closes):
        gap = rng.normal(0, 0.004)
        o = prev * (1 + gap)
        body = abs(c - o)
        up = abs(rng.normal(0, 0.006)) * c + 0.15 * body
        dn = abs(rng.normal(0, 0.006)) * c + 0.15 * body
        bars.append({"o": o, "h": max(o, c) + up, "l": min(o, c) - dn, "c": c})
        prev = c

    n0 = 1 + PHASES[0][0]
    # đáy 1: phiên bán tháo râu dưới dài
    b1 = n0 + 1
    bars[b1]["l"] = 23.62
    bars[b1]["o"] = bars[b1 - 1]["c"] * 0.995
    bars[b1]["c"] = 24.25
    bars[b1]["h"] = bars[b1]["o"] * 1.004
    # đáy 2: thấp hơn đáy 1 một chút, không đối xứng
    b2 = n0 + 2 + PHASES[2][0] + PHASES[3][0] + PHASES[4][0] - 1
    bars[b2]["l"] = 23.8
    bars[b2]["c"] = max(bars[b2]["c"], 24.3)
    bars[b2]["o"] = bars[b2]["c"] + 0.35
    bars[b2]["h"] = bars[b2]["o"] + 0.15
    # phiên MUA và các phiên sau: gap, râu, thân theo diễn biến
    buy = len(closes) - len(tail)
    fixed = {
        buy: (27.05, 27.95, 26.95, 27.85),
        buy + 1: (27.9, 28.1, 27.45, 27.6),
        buy + 2: (27.45, 27.55, 26.7, 26.85),
        buy + 3: (26.3, 26.45, 25.25, 25.4),   # gap giảm
        buy + 4: (25.3, 25.75, 24.45, 24.6),
        buy + 5: (24.5, 24.6, 23.4, 23.55),    # thủng cả hai đáy
        buy + 6: (23.5, 23.85, 22.85, 23.0),
    }
    for i, (o, h, l, c) in fixed.items():
        bars[i].update(o=o, h=h, l=l, c=c)

    days = trading_days(dt.date(2025, 5, 12), len(bars))
    out = []
    for i, b in enumerate(bars):
        o, c = tick(b["o"]), tick(b["c"])
        h, l = tick(max(b["h"], o, c)), tick(min(b["l"], o, c))
        ret = abs(c / tick(bars[i - 1]["c"]) - 1) if i else 0.01
        v = 1_650_000 * vmul[i] * (0.7 + 18 * ret) * rng.lognormal(0, 0.18)
        out.append({"t": days[i], "o": o, "h": h, "l": l, "c": c, "v": int(round(v / 100) * 100)})
    # khối lượng phiên đáy theo kịch bản
    out[b1]["v"] = int(out[b1]["v"] * 1.0 + 2_400_000)
    out[b2]["v"] = max(out[b2]["v"], int(out[b1]["v"] * 1.18 // 100 * 100))
    # ba phiên quanh đáy 2 (nhịp giảm vào đáy) bán mạnh hơn ba phiên quanh đáy 1 khoảng 10%
    w1 = sum(b["v"] for b in out[b1 - 1:b1 + 2])
    w2 = sum(b["v"] for b in out[b2 - 1:b2 + 2])
    if w2 < w1 * 1.1:
        for j in (b2 - 1, b2 + 1):
            out[j]["v"] = int((out[j]["v"] + (w1 * 1.1 - w2) / 2) // 100 * 100)
    return out, {"b1": b1, "b2": b2, "buy": buy}


def check(bars: list[dict], ix: dict) -> dict:
    b1, b2, buy = ix["b1"], ix["b2"], ix["buy"]
    for b in bars:
        assert b["l"] <= min(b["o"], b["c"]) and b["h"] >= max(b["o"], b["c"]), b
        assert b["v"] > 0
    low1 = min(b["l"] for b in bars[b1 - 3:b1 + 4])
    low2 = min(b["l"] for b in bars[b2 - 3:b2 + 4])
    assert bars[b1]["l"] == low1 and bars[b2]["l"] == low2, (low1, low2)
    assert 0.002 < abs(low2 - low1) / low1 < 0.03, "hai đáy phải gần nhau nhưng không bằng nhau"
    neck_i = max(range(b1 + 1, b2), key=lambda i: bars[i]["h"])
    neck = bars[neck_i]["h"]
    assert bars[buy]["c"] > neck, ("phiên MUA phải đóng cửa trên đỉnh giữa", bars[buy]["c"], neck)
    assert max(b["h"] for b in bars[b2 + 1:buy]) <= neck + 0.3
    v1 = np.mean([b["v"] for b in bars[b1 - 1:b1 + 2]])
    v2 = np.mean([b["v"] for b in bars[b2 - 1:b2 + 2]])
    assert v2 > v1, ("khối lượng đáy 2 phải lớn hơn đáy 1", v1, v2)
    rally = [b["v"] for b in bars[b2 + 1:buy]]
    slope = np.polyfit(range(len(rally)), rally, 1)[0]
    assert slope < 0, "khối lượng nhịp hồi lên phải thấp dần"
    gaps = [i for i in range(buy + 1, len(bars)) if bars[i]["h"] < bars[i - 1]["l"]]
    assert gaps, "cần ít nhất một gap giảm sau điểm mua"
    support = min(low1, low2)
    brk = next(i for i in range(buy, len(bars)) if bars[i]["c"] < support)
    cost = bars[buy]["c"]
    last = bars[-1]["c"]
    return {
        "b1": b1, "b2": b2, "neck": neck_i, "buy": buy, "break": brk, "gap": gaps[0],
        "neckline": neck, "support": support, "cost": cost,
        "pnl_last": round((last - cost) / cost * 100, 2),
        "vol_b1": int(v1), "vol_b2": int(v2), "rally_vol_slope": int(slope),
    }


# Cây nến cuối của hai bối cảnh: giống hệt nhau (cùng OHLC, cùng khối lượng, cùng giá đóng cửa phiên trước)
LAST = {"o": 24.6, "h": 24.8, "l": 22.9, "c": 23.05, "v": 6_300_000}
PREV_CLOSE = 24.6


def build_ctx(kind: str) -> list[dict]:
    """A: đợt giảm dài 45 phiên rồi nến đỏ khối lượng lớn. B: đợt tăng dài 45 phiên rồi đúng cây nến đó."""
    r = np.random.default_rng(SEED + (1 if kind == "A" else 2))
    n = 45
    start, end = (34.2, PREV_CLOSE) if kind == "A" else (15.3, PREV_CLOSE)
    closes = []
    for k in range(1, n + 1):
        u = k / n
        base = start + (end - start) * u
        # sóng nhỏ ngược xu hướng cho giống thị trường thật, triệt tiêu ở cuối
        wave = np.sin(u * np.pi * 5.3) * (start - end) * 0.035 * (1 - u)
        closes.append(base + wave + r.normal(0, 0.006) * base)
    closes[-1] = PREV_CLOSE
    bars, prev = [], start * (1.004 if kind == "A" else 0.996)
    for c in closes:
        o = prev * (1 + r.normal(0, 0.003))
        body = abs(c - o)
        up = abs(r.normal(0, 0.005)) * c + 0.12 * body
        dn = abs(r.normal(0, 0.005)) * c + 0.12 * body
        bars.append((o, max(o, c) + up, min(o, c) - dn, c))
        prev = c
    days = trading_days(dt.date(2025, 3, 3) if kind == "A" else dt.date(2025, 8, 11), n + 1)
    out = []
    for i, (o, h, l, c) in enumerate(bars):
        o, c = tick(o), tick(c)
        v = 2_200_000 * r.lognormal(0, 0.22) * (1 + 6 * abs(c / tick(bars[i - 1][3]) - 1) if i else 1)
        out.append({"t": days[i], "o": o, "h": tick(max(h, o, c)), "l": tick(min(l, o, c)), "c": c, "v": int(round(v / 100) * 100)})
    out.append({"t": days[n], **LAST})
    return out


def check_ctx(a: list[dict], b: list[dict]) -> None:
    for bars in (a, b):
        for x in bars:
            assert x["l"] <= min(x["o"], x["c"]) and x["h"] >= max(x["o"], x["c"]), x
        assert bars[-2]["c"] == PREV_CLOSE
        assert bars[-1]["v"] > 2.2 * max(x["v"] for x in bars[-21:-1]) / 1.5
    assert {k: a[-1][k] for k in "ohlcv"} == {k: b[-1][k] for k in "ohlcv"}
    assert a[0]["c"] > a[-2]["c"] * 1.25, "A phải là đợt giảm dài"
    assert b[0]["c"] < b[-2]["c"] * 0.75, "B phải là đợt tăng dài"


if __name__ == "__main__":
    ca, cb = build_ctx("A"), build_ctx("B")
    check_ctx(ca, cb)
    for name, bars in (("boi-canh-a", ca), ("boi-canh-b", cb)):
        f = OUT.parent / f"{name}.json"
        f.write_text(json.dumps({"note": "Dữ liệu minh họa (seeded random), mã giả định.", "bars": bars}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f, len(bars), "phiên", bars[0]["t"], "→", bars[-1]["t"], "nến cuối", bars[-1])

    bars, ix = build()
    info = check(bars, ix)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({
        "note": "Dữ liệu minh họa (seeded random, seed %d), mã giả định, không phải dữ liệu thị trường thật. Giá nghìn đồng." % SEED,
        "index": info,
        "bars": bars,
    }, ensure_ascii=False, indent=1), encoding="utf-8")
    print(OUT, len(bars), "phiên")
    for k, v in info.items():
        print(f"  {k}: {v}")
