"""Dựng nền phòng làm việc dọc 1080x1920 (không có người) và mặt bàn gỗ từ ảnh AI Host trong văn phòng.

    python scripts/characters/nen_van_phong.py [--preview F.jpg]

Nguồn: assets/characters/ai-host/source/van-phong.png (1672x941). Lấy rèm cửa ở mép trái, tủ, sách và chậu cây ở mép phải,
phần giữa (chỗ có người) thay bằng màu tường; kéo tường lên cao cho đủ khung dọc, làm mờ nhẹ như hậu cảnh. Mặt bàn lấy vân gỗ
của tủ. Kết quả: public/characters/ai-host/van-phong.jpg, ban-go.jpg.
"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets/characters/ai-host/source/van-phong.png"
OUT = ROOT / "public/characters/ai-host"
W, H = 1080, 1920
SCALE = 1.35
SHELF_Y = 1180  # mép trên mặt tủ trên khung dọc


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--preview", type=Path)
    args = ap.parse_args()
    a = np.asarray(Image.open(SRC).convert("RGB")).astype(float)
    w, h = int(np.ceil(W / SCALE)), int(np.ceil(H / SCALE))
    top = int(SHELF_Y / SCALE) - 664  # ảnh gốc đặt từ hàng này; phía trên là tường kéo dài
    # Tường: màu trung vị theo hàng ở vùng trống hai bên người, làm trơn
    strip = np.concatenate([a[:, 185:240], a[:, 960:1130]], 1)[:600]
    row = ndi.gaussian_filter1d(np.median(strip, 1), 25, axis=0)
    rows = np.vstack([np.repeat(row[:1], top, 0), row, np.repeat(row[-1:], h, 0)])[:h]
    plate = np.repeat(rows[:, None], w, 1)
    ys = np.arange(h) - top

    def block(x0: int, x1: int, at: int, soft_left: int, soft_right: int) -> None:
        """Dán cột x0..x1 của ảnh gốc vào cột `at`; mép trái, phải tan dần vào tường."""
        if x0 == 0:  # rèm cửa: kéo giãn dọc cho phủ tới mép trên
            yy = np.clip(np.where(ys < 760, (ys + top) * 760 / (760 + top), ys), 0, 940).astype(int)
            fade = np.ones(h)
        else:
            yy = np.clip(ys, 0, 940)
            fade = np.clip(ys / 120, 0, 1)  # phía trên ảnh gốc chỉ còn tường
        px = a[yy][:, x0:x1]
        m = np.ones(x1 - x0)
        if soft_left:
            m[:soft_left] = np.linspace(0, 1, soft_left)
        if soft_right:
            m[-soft_right:] = np.linspace(1, 0, soft_right)
        m = (m * m * (3 - 2 * m))[None, :, None] * fade[:, None, None]
        e = min(w, at + x1 - x0)
        n = e - at
        plate[:, at:e] = plate[:, at:e] * (1 - m[:, :n]) + px[:, :n] * m[:, :n]

    block(0, 240, 0, 0, 60)
    block(1150, 1672, w - 522, 30, 0)
    img = Image.fromarray(np.clip(plate, 0, 255).astype(np.uint8)).resize((W, H), Image.Resampling.LANCZOS)
    img = img.filter(ImageFilter.GaussianBlur(5))
    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / "van-phong.jpg", quality=90)

    wood = a[722:902, 1205:1418]
    tile = np.concatenate([wood, wood[:, ::-1]], 1)
    tile = np.concatenate([tile] * 3, 1)
    desk = Image.fromarray(tile.astype(np.uint8)).resize((2160, 520), Image.Resampling.LANCZOS).crop((540, 0, 1620, 520))
    g = np.asarray(desk).astype(float)
    g = ndi.gaussian_filter1d(g, 14, axis=1)
    light = np.linspace(1.08, 0.8, 520)[:, None, None]
    desk = Image.fromarray(np.clip(g * light, 0, 255).astype(np.uint8))
    desk.save(OUT / "ban-go.jpg", quality=90)
    if args.preview:
        p = img.copy()
        p.paste(desk, (0, 1440))
        p.resize((540, 960)).save(args.preview)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
