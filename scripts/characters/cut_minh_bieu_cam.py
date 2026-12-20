"""Cắt 8 biểu cảm thêm của Minh từ bảng ngày 17/12/2026 (assets/characters/minh/source/minh-bieu-cam-2.webp).

    python scripts/characters/cut_minh_bieu_cam.py              # ghi public/characters/minh/<khóa>.png
    python scripts/characters/cut_minh_bieu_cam.py --preview F  # thêm ảnh lưới kiểm tra trên nền sáng và nền tối

Bảng này đã có nền trong suốt (khác bảng đầu của `cut_minh.py`): mỗi hình gom các mảng có tâm nằm trong ô của nó, gồm cả
ký hiệu cảm xúc đi kèm. Logo ba cột trên áo thay bằng logo ngôi sao chính thức.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cut_minh import MARK, OUT, ROOT, paste  # noqa: E402

SHEET = ROOT / "assets" / "characters" / "minh" / "source" / "minh-bieu-cam-2.webp"
ROW_Y = 437  # ranh giới hai hàng
# khóa: (hàng, x đầu ô, x cuối ô, khung logo cũ trên bảng)
CELLS: dict[str, tuple[int, int, int, tuple[int, int, int, int]]] = {
    "nghi_ngo": (0, 0, 460, (271, 339, 306, 368)),
    "hao_hung": (0, 460, 880, (752, 325, 778, 347)),
    "hoi_tiec": (0, 880, 1320, (1203, 350, 1234, 376)),
    "cang_thang": (0, 1320, 1774, (1618, 333, 1647, 362)),
    "nguong_ngung": (1, 0, 455, (332, 796, 365, 824)),
    "buc_xuc": (1, 455, 900, (760, 791, 788, 816)),
    "kiet_suc": (1, 900, 1340, (1178, 783, 1204, 812)),
    "nhe_nhom": (1, 1340, 1774, (1651, 793, 1676, 816)),
}


def swap_logo(rgba: np.ndarray, box: tuple[int, int, int, int]) -> np.ndarray:
    """Xóa ba cột xanh trong `box`, lấp bằng màu áo xung quanh, đặt logo ngôi sao vào đúng chỗ."""
    x0, y0, x1, y1 = box
    pad = 8
    ys, xs = slice(y0 - pad, y1 + pad), slice(x0 - pad, x1 + pad)
    sub = rgba[ys, xs, :3].astype(float)
    # xanh lá hơn hẳn đỏ: nét logo và mép mờ của nó; da, dây áo có đỏ cao nên không dính
    green = (sub[..., 1] - sub[..., 0] > 8) & (sub[..., 1] - sub[..., 2] > -6)
    light = (sub.max(-1) > 75) & ~green
    hole = (ndi.binary_dilation(green, iterations=2)) & ~light
    cloth = ~hole & ~ndi.binary_dilation(light, iterations=2) & (sub.max(-1) < 75)   # chỉ lấy màu từ vải áo
    near = ndi.distance_transform_edt(~cloth, return_distances=False, return_indices=True)
    fill = ndi.gaussian_filter(sub[near[0], near[1]], (2, 2, 0))
    sub[hole] = fill[hole]
    rgba[ys, xs, :3] = sub.astype(np.uint8)
    img = Image.fromarray(rgba, "RGBA")
    paste(img, Image.open(MARK).convert("RGBA"), (x0 - 2, y0 - 2, x1 + 2, y1 + 2), 0.95, 6)
    return np.asarray(img).copy()


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--preview", help="ghi ảnh lưới kiểm tra vào file này")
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
        img = Image.fromarray(swap_logo(one, logo), "RGBA")
        x0b, y0b, x1b, y1b = img.getchannel("A").getbbox()
        img = img.crop((x0b, y0b, x1b, y1b - 3))   # bỏ 3 px mép đáy bán trong suốt, để lộ thành vệt sáng
        img.save(OUT / f"{name}.png", optimize=True)
        tiles.append(img)
        print(f"  {name:13s} {img.width}x{img.height}  {(OUT / f'{name}.png').stat().st_size // 1024} KB, {len(ids)} mảng")
    if args.preview:
        c = 460
        grid = Image.new("RGB", (4 * c, 4 * c))
        for i, t in enumerate(tiles):
            for k, bg in enumerate([(233, 243, 239), (40, 60, 90)]):
                cell = Image.new("RGBA", (c, c), bg + (255,))
                cell.alpha_composite(t, ((c - t.width) // 2, c - t.height))
                grid.paste(cell.convert("RGB"), (i % 4 * c, (i // 4 * 2 + k) * c))
        grid.save(args.preview)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
