"""Cắt và tách nền ảnh Minh từ bảng thiết kế (assets/characters/minh/source/minh-character-sheet.png).

    python scripts/characters/cut_minh.py              # ghi public/characters/minh/<khóa>.png
    python scripts/characters/cut_minh.py --preview F  # thêm ảnh lưới kiểm tra trên nền sáng và nền tối

Nền bảng thiết kế là xanh đêm hơi ngả lục (G - R >= 8), tóc và áo Minh không có đặc điểm này, nét viền đen chặn vùng
loang. Cách làm: loang nền từ mép khung cắt, thêm vùng nền bị bao kín, làm mềm mép và khử màu nền ở mép, giữ hình
chính và chi tiết đi kèm (dấu hỏi, bóng đèn, sách...). Sau đó thay logo ba cột trên áo, laptop bằng logo ngôi sao.
Không cần mô hình AI, kết quả tất định.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parents[2]
SHEET = ROOT / "assets" / "characters" / "minh" / "source" / "minh-character-sheet.png"
OUT = ROOT / "public" / "characters" / "minh"
MARK = ROOT / "public" / "brand" / "logo-paper2pro-mark.png"
WORD = ROOT / "public" / "brand" / "logo-paper2pro-wordmark.png"

# Khung cắt (x0, y0, x1, y1) trên bảng 1672x941. `solo`: chỉ giữ hình lớn nhất (bỏ chữ, biểu đồ nền).
BOXES: dict[str, tuple[tuple[int, int, int, int], bool]] = {
    "view_front": ((700, 64, 832, 394), True),
    "view_side": ((898, 64, 1015, 394), True),
    "view_back": ((1068, 64, 1205, 394), True),
    "thac_mac": ((668, 455, 830, 641), False),
    "vui": ((830, 455, 1000, 641), False),
    "ngac_nhien": ((1000, 455, 1158, 641), False),
    "lo_lang": ((1155, 455, 1322, 641), False),
    "quyet_tam": ((1320, 455, 1496, 641), False),
    "dong_y": ((1496, 455, 1656, 641), False),
    "doc_sach": ((574, 712, 808, 915), False),
    "laptop": ((806, 712, 1026, 915), False),
    "phan_tich": ((1024, 712, 1258, 915), False),
    "y_tuong": ((1256, 700, 1442, 915), False),
    "vang": ((1440, 712, 1652, 915), False),
    "hero": ((0, 88, 668, 941), True),
}


def bg_like(px: np.ndarray, bg: np.ndarray, tol: float) -> np.ndarray:
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    near = np.linalg.norm(px - bg, axis=-1) < tol
    return near & (g - r >= 8) & (b - g >= 6) & (px.max(-1) < 110)


# Biểu đồ phát sáng phía sau hero (tọa độ trên bảng): điểm ngả lục (G >= B) ở đây là nền. Áo Minh có viền sáng xanh
# dương (B > G) nên không bị bỏ. Hai hình chữ nhật để tránh logo trên ngực (x 370-415, y >= 489).
HERO_CHART = [(380, 150, 668, 488), (430, 488, 668, 522)]
HALO_MAX_X = 330   # hero bắt đầu ở x = 0 của bảng nên tọa độ trong khung trùng tọa độ bảng


def matte(rgb: np.ndarray, solo: bool, chart: list[tuple[int, int, int, int]] | None = None,
          protect: np.ndarray | None = None):
    """(alpha 0..1, màu nền) cho một khung cắt. `chart`: vùng biểu đồ nền cần bỏ, `protect`: vùng luôn giữ (logo
    trên áo), tọa độ trong khung."""
    h, w, _ = rgb.shape
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    cand = border[(border[:, 1] - border[:, 0] >= 8) & (border.max(1) < 110)]
    bg = np.median(cand, 0) if len(cand) else np.array([10.0, 24.0, 42.0])
    mask = bg_like(rgb, bg, 34)
    green = np.zeros((h, w), bool)
    for x0, y0, x1, y1 in chart or []:
        x0, y0 = max(x0, 0), max(y0, 0)
        sub = rgb[y0:y1, x0:x1]
        green[y0:y1, x0:x1] = (sub[..., 1] - sub[..., 0] >= 12) & (sub[..., 1] >= sub[..., 2] - 5)
    if chart:
        # ánh xanh mòng két tối của nền quanh hero (G - R >= 15, B - G <= 14); viền sáng áo có B - G >= 16
        r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
        green |= (g - r >= 15) & (b - g <= 14) & (rgb.max(-1) < 95) & (r < 50)
    mask |= green
    if chart:
        # quầng tối quanh hero cùng màu áo: chỉ bỏ phần nối liền mép khung, nét viền đen chặn không cho loang vào áo
        r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
        loose = mask | ((g - r >= 4) & (b - r >= 14) & (rgb.max(-1) < 75))
        loose[:, HALO_MAX_X:] = mask[:, HALO_MAX_X:]   # quầng chỉ ở bên trái (tay, balo); bên phải dễ loang vào mũ áo
        if protect is not None:
            loose &= ~protect
        ll, _ = ndi.label(loose)
        le = np.unique(np.concatenate([ll[0], ll[-1], ll[:, 0], ll[:, -1]]))
        mask |= np.isin(ll, le[le > 0])
    if protect is not None:
        mask &= ~protect
    lab, n = ndi.label(mask)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    back = np.isin(lab, edge[edge > 0])
    # vùng nền bị bao kín (khe giữa tay và thân): đủ lớn, rất sát màu nền; trong vùng biểu đồ thì mọi mảng ngả lục
    sizes = ndi.sum(mask, lab, range(1, n + 1))
    gsizes = ndi.sum(green, lab, range(1, n + 1))
    for i, (s, gs) in enumerate(zip(sizes, gsizes), 1):
        if i in edge:
            continue
        if (s >= 60 and np.linalg.norm(rgb[lab == i].mean(0) - bg) < 14) or gs >= 30:
            back |= lab == i
    fg = ~back
    fg = ndi.binary_opening(fg, iterations=1)
    lab, n = ndi.label(fg)
    if n == 0:
        return np.zeros((h, w))
    sizes = ndi.sum(fg, lab, range(1, n + 1))
    main = int(np.argmax(sizes)) + 1
    keep = lab == main
    if not solo:
        for i, s in enumerate(sizes, 1):
            if i == main or s < 25:
                continue
            ys, xs = np.nonzero(lab == i)
            if xs.min() == 0 or xs.max() == w - 1:   # mẩu của hình bên cạnh
                continue
            keep |= lab == i
    # mép mềm: dải 1 px quanh biên lấy alpha theo khoảng cách màu tới nền
    inner = ndi.binary_erosion(keep, iterations=1)
    band = keep & ~inner
    dist = np.linalg.norm(rgb - bg, axis=-1)
    alpha = keep.astype(float)
    alpha[band] = np.clip((dist[band] - 8) / 55.0, 0.0, 1.0)
    alpha = ndi.gaussian_filter(alpha, 0.5) * keep   # mép mượt, không tràn ra ngoài
    alpha[inner] = 1.0
    return alpha, bg


def decontaminate(rgb: np.ndarray, alpha: np.ndarray, bg: np.ndarray) -> np.ndarray:
    a = np.clip(alpha, 1e-3, 1)[..., None]
    out = (rgb - (1 - a) * bg) / a
    return np.clip(out, 0, 255)


def harmonic_fill(img: np.ndarray, hole: np.ndarray, iters: int = 400) -> np.ndarray:
    """Lấp vùng `hole` bằng màu chuyển mượt từ viền (giải Laplace), giữ nếp áo xung quanh."""
    out = img.copy()
    k = np.array([[0, .25, 0], [.25, 0, .25], [0, .25, 0]])
    for c in range(3):
        ch = out[..., c]
        ch[hole] = ch[~hole].mean()
        for _ in range(iters):
            sm = ndi.convolve(ch, k, mode="nearest")
            ch[hole] = sm[hole]
    return out


def paste(base: Image.Image, logo: Image.Image, box: tuple[int, int, int, int], opacity: float = 1.0,
          rotate: float = 0.0) -> None:
    x0, y0, x1, y1 = box
    lg = logo.copy()
    lg.thumbnail((x1 - x0, y1 - y0), Image.LANCZOS)
    if rotate:
        lg = lg.rotate(rotate, resample=Image.BICUBIC, expand=True)
    if opacity < 1:
        a = lg.getchannel("A").point(lambda v: int(v * opacity))
        lg.putalpha(a)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    base.alpha_composite(lg, (cx - lg.width // 2, cy - lg.height // 2))


# Logo ba cột cũ trên bảng thiết kế (tọa độ trên bảng): vùng xóa, vùng đặt logo mới, góc nghiêng
OLD_LOGOS = {
    # áo hero: ba cột + chữ Paper2Pro
    "hero_chest_mark": ((370, 490, 415, 535), (371, 489, 415, 533), 0),
    "hero_chest_word": ((341, 537, 444, 568), (342, 539, 446, 566), -2),
    # nắp laptop hero
    "hero_laptop": ((532, 549, 581, 598), (536, 552, 580, 596), -10),
    # lưng áo (view_back)
    "back": ((1121, 151, 1153, 182), (1122, 151, 1153, 182), 0),
    # nắp laptop hoạt cảnh laptop
    "laptop_lid": ((948, 849, 980, 877), (950, 849, 979, 877), -6),
}


def fix_logos(sheet: Image.Image) -> Image.Image:
    rgb = np.asarray(sheet.convert("RGB")).astype(float)
    hole = np.zeros(rgb.shape[:2], bool)
    for (x0, y0, x1, y1), _, _ in OLD_LOGOS.values():
        sub = rgb[y0:y1, x0:x1]
        # chỉ xóa nét logo: điểm xanh lục sáng hoặc chữ trắng, không xóa nếp áo
        g = (sub[..., 1] - np.maximum(sub[..., 0], sub[..., 2]) > 25) | (sub.min(-1) > 150)
        g = ndi.binary_dilation(g, iterations=2)
        hole[y0:y1, x0:x1] |= g
    filled = harmonic_fill(rgb, hole)
    out = Image.fromarray(filled.astype(np.uint8)).convert("RGBA")
    mark = Image.open(MARK).convert("RGBA")
    word = Image.open(WORD).convert("RGBA")
    for name, (_, place, rot) in OLD_LOGOS.items():
        paste(out, word if name.endswith("_word") else mark, place, 0.95, rot)
    return out


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--preview", help="ghi ảnh lưới kiểm tra vào file này")
    ap.add_argument("--only", nargs="*")
    args = ap.parse_args()
    sheet = Image.open(SHEET).convert("RGB")
    fixed = fix_logos(sheet)
    src = np.asarray(sheet).astype(float)           # tách nền trên ảnh gốc (logo mới sáng, không lẫn nền)
    fx = np.asarray(fixed.convert("RGB")).astype(float)
    OUT.mkdir(parents=True, exist_ok=True)
    tiles = []
    for name, ((x0, y0, x1, y1), solo) in BOXES.items():
        if args.only and name not in args.only:
            continue
        chart = [(a - x0, b - y0, c - x0, d - y0) for a, b, c, d in HERO_CHART] if name == "hero" else None
        protect = np.zeros((y1 - y0, x1 - x0), bool)
        for (a, b, c, d), _, _ in OLD_LOGOS.values():   # logo trên áo, laptop luôn thuộc hình
            protect[max(b - y0 - 3, 0):max(d - y0 + 3, 0), max(a - x0 - 3, 0):max(c - x0 + 3, 0)] = True
        alpha, bg = matte(src[y0:y1, x0:x1], solo, chart, protect)
        rgb = decontaminate(fx[y0:y1, x0:x1], alpha, bg)
        rgba = np.dstack([rgb, alpha * 255]).astype(np.uint8)
        img = Image.fromarray(rgba, "RGBA")
        bbox = img.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        img = img.crop(bbox)
        scale = 3 if name != "hero" else 1.4             # phóng mượt cho video 1080p; hero 1,4 lần để file < 1 MB (commit được)
        img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
        img.save(OUT / f"{name}.png", optimize=True)
        tiles.append((name, img))
        print(f"  {name:11s} {img.width}x{img.height}  {(OUT / f'{name}.png').stat().st_size // 1024} KB")
    if args.preview:
        cell = 300
        cols = 5
        rows = (len(tiles) + cols - 1) // cols
        sheet_out = Image.new("RGB", (cols * cell, rows * cell * 2), (245, 240, 230))
        for i, (_, im) in enumerate(tiles):
            t = im.copy()
            t.thumbnail((cell - 10, cell - 10))
            for k, bgc in enumerate([(245, 240, 230), (40, 160, 90)]):
                box = Image.new("RGBA", (cell, cell), bgc + (255,))
                box.alpha_composite(t, ((cell - t.width) // 2, (cell - t.height) // 2))
                sheet_out.paste(box.convert("RGB"), ((i % cols) * cell, (i // cols) * cell * 2 + k * cell))
        sheet_out.save(args.preview)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
