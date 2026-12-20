"""Cắt 6 cảnh đời thường của Minh từ bảng thứ ba ngày 17/12/2026 (assets/characters/minh/source/minh-bieu-cam-3.webp).

    python scripts/characters/cut_minh_bieu_cam_3.py [--preview F]   # ghi public/characters/minh/<khóa>.png

Cách làm như `cut_minh_bieu_cam.py`: nền trong suốt sẵn, gom mảng theo ô, thay logo ba cột trên áo bằng logo ngôi sao.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cut_minh_bieu_cam import OUT, ROOT, swap_logo  # noqa: E402

SHEET = ROOT / "assets" / "characters" / "minh" / "source" / "minh-bieu-cam-3.webp"
ROW_Y = 505
# khóa: (hàng, x đầu ô, x cuối ô, khung logo cũ trên bảng)
CELLS: dict[str, tuple[int, int, int, tuple[int, int, int, int] | None]] = {
    "dien_thoai_tang": (0, 0, 508, (266, 364, 300, 401)),
    "dat_mua": (0, 508, 1010, (773, 371, 806, 404)),
    "tai_khoan_giam": (0, 1010, 1536, (1296, 375, 1331, 408)),
    "mat_ngu": (1, 0, 495, None),   # gối che logo
    "tinh_lo": (1, 495, 1030, (752, 853, 790, 889)),
    "sung_so": (1, 1030, 1536, (1295, 879, 1331, 915)),
}


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--preview")
    args = ap.parse_args()
    sheet = np.asarray(Image.open(SHEET).convert("RGBA")).copy()
    lab, n = ndi.label(sheet[..., 3] > 8)
    sizes = ndi.sum(lab > 0, lab, range(1, n + 1))
    mid = ndi.center_of_mass(lab > 0, lab, range(1, n + 1))
    tiles = []
    for name, (row, x0, x1, logo) in CELLS.items():
        ids = [i for i, (s, (cy, cx)) in enumerate(zip(sizes, mid), 1) if s >= 30 and x0 <= cx < x1 and int(cy >= ROW_Y) == row]
        one = sheet.copy()
        one[~np.isin(lab, ids)] = 0
        img = Image.fromarray(swap_logo(one, logo) if logo else one, "RGBA")
        a, b, c, d = img.getchannel("A").getbbox()
        img = img.crop((a, b, c, d - 3))
        img.save(OUT / f"{name}.png", optimize=True)
        tiles.append(img)
        print(f"  {name:16s} {img.width}x{img.height}  {(OUT / f'{name}.png').stat().st_size // 1024} KB, {len(ids)} mảng")
    if args.preview:
        s = 520
        grid = Image.new("RGB", (6 * s, 2 * s))
        for i, t in enumerate(tiles):
            for k, bg in enumerate([(233, 243, 239), (40, 60, 90)]):
                cell = Image.new("RGBA", (s, s), bg + (255,))
                cell.alpha_composite(t, ((s - t.width) // 2, s - t.height))
                grid.paste(cell.convert("RGB"), (i * s, k * s))
        grid.save(args.preview)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
