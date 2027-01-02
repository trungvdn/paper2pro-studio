"""Đọc lại biểu đồ màn Đặt lệnh từ một khung quay, để composition vẽ tiếp nến ngay trên biểu đồ đó.

    python scripts/mxh/cay-nen-do/tach_nen.py --anh <tạm>/dat-lenh/0115.jpg

Ảnh phải là khung trước lúc gõ giá (chưa có đường lệnh), quay ở DSF 2. Ra `public/mxh/cay-nen-do-ngang/bieu-do.json`, mọi số đo tính bằng
px CSS của trang: nến [mở, cao, thấp, đóng, cao cột khối lượng], trục giá y = day - moi * giá, hai đường EMA.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image

RA = Path(__file__).resolve().parents[3] / "public" / "mxh" / "cay-nen-do-ngang" / "bieu-do.json"
X0, X1, Y0, DAY_KL = 473, 2116, 545, 1604           # khung biểu đồ trên ảnh (px ảnh)
DO, XANH, KL_DO, KL_XANH = (248, 113, 113), (45, 212, 191), (111, 51, 52), (33, 111, 103)
LUOI = {1349: 10.5, 1577: 8.5}                      # hai đường lưới biết giá


def gan(v: np.ndarray, mau: tuple[int, ...], d: float) -> np.ndarray:
    return np.abs(v - np.array(mau)).sum(-1) < d


def cum(m: np.ndarray, ho: int) -> list[tuple[int, int]]:
    """Các đoạn liền, cho phép hở vài điểm vì đường EMA đè lên nến."""
    ys = np.where(m)[0]
    return [(int(c[0]), int(c[-1]) + 1) for c in np.split(ys, np.where(np.diff(ys) > ho)[0] + 1)] if len(ys) else []


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("--anh", required=True, type=Path)
    b = np.asarray(Image.open(a.parse_args().anh).convert("RGB")).astype(int)
    (ya, ga), (yb, gb) = LUOI.items()
    moi = (yb - ya) / (ga - gb)
    day = ya + 0.5 + moi * ga
    gia = lambda y: round(float((day - y) / moi), 3)  # noqa: E731

    hang = b[1598:1602, X0:X1].mean(0)
    cot = sorted([(x + X0, y + X0, 1) for x, y in cum(gan(hang, KL_DO, 40), 1)] + [(x + X0, y + X0, 2) for x, y in cum(gan(hang, KL_XANH, 40), 1)])
    nen = []
    for x0, x1, loai in cot:
        giua = (x0 + x1 - 1) // 2
        o = b[Y0:1470, x0:x1]
        k = gan(o, DO if loai == 1 else XANH, 150) & (o[..., 2] - o[..., 1] < 14)          # bỏ điểm pha màu đường EMA
        bong = max(cum(k[:, giua - x0 - 1:giua - x0 + 3].any(1), 18), key=lambda c: c[1] - c[0])
        than = max((c for c in cum(k[:, 1:3].any(1) & k[:, -3:-1].any(1), 24) if c[0] >= bong[0] - 2 and c[1] <= bong[1] + 2), key=lambda c: c[1] - c[0])
        kl = cum(gan(b[1400:DAY_KL, x0 + 2:x1 - 2].mean(1), KL_DO if loai == 1 else KL_XANH, 45), 3)[-1]
        tren, duoi = gia(than[0] + Y0), gia(than[1] + Y0)
        mo, dong = (tren, duoi) if loai == 1 else (duoi, tren)
        nen.append([mo, gia(bong[0] + Y0), gia(bong[1] + Y0), dong, (kl[1] - kl[0]) / 2])
    giua = np.array([(x0 + x1) / 2 for x0, x1, _ in cot])
    buoc, dau = np.polyfit(np.arange(len(cot)), giua, 1)

    ema = {}
    for ky, mau in ((20, (78, 144, 198)), (50, (164, 122, 200))):
        # EMA là hàm bậc nhất của giá trị đầu: tìm giá trị đầu khớp nhất với đường trên ảnh
        he, tu_do, ca, y = 2 / (ky + 1), 0.0, [], []
        for i, n in enumerate(nen):
            if i:
                tu_do += (n[3] - tu_do) * he
            c = b[Y0:1450, int(giua[i])]
            lam, do_, tim = c[:, 2] - c[:, 0], c[:, 2], c[:, 1]
            m = (lam > 60) & (do_ > 120) if ky == 20 else (do_ - tim > 40) & (c[:, 0] - tim > 20) & (do_ > 120)
            ys = np.where(m)[0]
            if len(ys) and ys[-1] - ys[0] < 12:
                ca.append(((1 - he) ** i, tu_do))
                y.append(gia(ys.mean() + Y0 + 0.5))
        ca = np.array(ca)
        d = np.array(y) - ca[:, 1]
        dau_ema = float(np.median(d[:20] / ca[:20, 0]))
        ema[str(ky)] = round(dau_ema, 3)
        print(f"EMA{ky}: {len(y)} điểm, giá trị đầu {dau_ema:.2f}, lệch giữa {np.median(np.abs(d - ca[:, 0] * dau_ema)):.3f}, cuối {ca[-1, 1] + ca[-1, 0] * dau_ema:.2f}")
    RA.write_text(json.dumps({"moi": moi / 2, "day": day / 2, "buoc": float(buoc) / 2, "xCuoi": float(dau + buoc * (len(cot) - 1)) / 2, "ema": ema, "nen": nen},
                             separators=(",", ":")), encoding="utf-8")
    print(len(nen), "nến; mỗi giá", moi / 2, "px; bước", buoc / 2, "; nến cuối x", (dau + buoc * (len(cot) - 1)) / 2, nen[-1])


if __name__ == "__main__":
    main()
