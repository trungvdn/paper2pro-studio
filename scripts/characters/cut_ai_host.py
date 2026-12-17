"""Tách 6 biểu cảm AI Host từ bảng ảnh, tạo mảnh khẩu hình và chớp mắt.

    python scripts/characters/cut_ai_host.py [--preview F]

Nguồn: assets/characters/ai-host/source/ai-host-sheet.webp (nền đã trong suốt). Kết quả ở public/characters/ai-host/:
- <biểu cảm>.png          ảnh bán thân 512x500, nền trong suốt, sáu ảnh khớp vị trí ghim áo để chuyển không bị giật thân;
- <biểu cảm>-mieng-N.png  mảnh vùng miệng mở dần (1 hé, 2 vừa, 3 rộng), đặt đè lên ảnh gốc;
- <biểu cảm>-mat-N.png    mảnh vùng mắt (1 khép nửa, 2 nhắm).
Ảnh gốc không bị sửa điểm nào. Mảnh miệng, mắt chỉ kéo giãn điểm ảnh có sẵn của chính biểu cảm đó, không dùng mô hình AI.
"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parents[2]
SHEET = ROOT / "assets/characters/ai-host/source/ai-host-sheet.webp"
OUT = ROOT / "public/characters/ai-host"
W, H = 512, 500
PIN = (376, 433)  # vị trí ghim áo trên mọi ảnh ra
SS = 4  # làm mảnh ở độ phân giải gấp 4 rồi thu lại cho mép mềm
OPEN = (3.0, 6.0, 9.0)

# Tọa độ trên bảng ảnh: ghim áo; đường tách môi (mép trên môi dưới) từ khóe trái sang khóe phải; đáy cằm;
# hai mắt, mỗi mắt (mí trên, mí dưới).
POSES: dict[str, dict] = {
    "vui": dict(pin=(376, 433), lip=[(232, 240), (245, 248), (258, 252), (275, 253), (290, 250), (305, 241), (313, 230)], chin=303,
                eyes=[([(203, 168), (215, 161), (225, 160), (235, 165), (242, 171)], [(203, 168), (215, 170), (228, 171), (242, 171)]),
                      ([(281, 165), (290, 154), (300, 149), (312, 148), (322, 150)], [(281, 165), (292, 163), (303, 162), (315, 156), (322, 150)])]),
    "bat_ngo": dict(pin=(891, 427), lip=[(753, 255), (765, 255), (772, 257), (785, 255), (790, 252), (799, 250)], chin=308,
                    eyes=[([(710, 160), (720, 153), (730, 151), (740, 156), (746, 164)], [(710, 160), (718, 166), (728, 169), (740, 167), (746, 164)]),
                          ([(787, 162), (795, 149), (805, 145), (815, 146), (825, 151)], [(787, 162), (797, 162), (808, 162), (818, 156), (825, 151)])]),
    "hoai_nghi": dict(pin=(1404, 432), lip=[(1295, 254), (1312, 255), (1330, 251), (1345, 243), (1361, 232)], chin=303,
                      eyes=[([(1252, 181), (1260, 174), (1270, 169), (1280, 170), (1291, 178)], [(1252, 181), (1262, 182), (1272, 182), (1283, 180), (1291, 178)]),
                            ([(1328, 164), (1335, 152), (1345, 145), (1355, 143), (1361, 146)], [(1328, 164), (1338, 163), (1347, 160), (1355, 154), (1361, 146)])]),
    "lo_lang": dict(pin=(386, 946), lip=[(255, 771), (270, 768), (285, 766), (300, 763), (315, 760)], chin=818,
                    eyes=[([(215, 689), (222, 681), (233, 676), (245, 679), (254, 687)], [(215, 689), (224, 690), (235, 690), (246, 688), (254, 687)]),
                          ([(294, 682), (300, 672), (310, 666), (322, 667), (330, 674)], [(294, 682), (302, 681), (313, 679), (323, 676), (330, 674)])]),
    "nghiem_tuc": dict(pin=(895, 941), lip=[(760, 774), (770, 780), (785, 782), (800, 779), (812, 770), (818, 765)], chin=824,
                       eyes=[([(717, 693), (725, 684), (736, 680), (747, 685), (756, 693)], [(717, 693), (726, 693), (738, 694), (748, 693), (756, 693)]),
                             ([(795, 687), (803, 675), (813, 669), (824, 669), (832, 671)], [(795, 687), (805, 685), (815, 683), (825, 677), (832, 671)])]),
    "than_thien": dict(pin=(1426, 939), lip=[(1286, 756), (1305, 756), (1322, 752), (1340, 744), (1355, 734)], chin=812,
                       eyes=[([(1240, 690), (1250, 681), (1262, 675), (1273, 676), (1281, 681)], [(1240, 690), (1252, 688), (1264, 688), (1274, 685), (1281, 681)]),
                             ([(1317, 672), (1324, 662), (1334, 654), (1344, 652), (1352, 655)], [(1317, 672), (1328, 670), (1338, 667), (1346, 661), (1352, 655)])]),
}


def pose(sheet: np.ndarray, labels: np.ndarray, pin: tuple[int, int]) -> np.ndarray:
    """Một biểu cảm trên khung chung. Chỉ lấy hình chứa ghim áo, bỏ vụn và phần của hình bên cạnh."""
    own = labels == labels[pin[1], pin[0]]
    near = ndi.binary_dilation(own, iterations=6)
    px = sheet.copy()
    px[..., 3] = np.where(near & ((labels == 0) | own), px[..., 3], 0)
    x0, y0 = pin[0] - PIN[0], pin[1] - PIN[1]
    out = np.zeros((H, W, 4), np.uint8)
    sx0, sy0 = max(0, x0), max(0, y0)
    sx1, sy1 = min(sheet.shape[1], x0 + W), min(sheet.shape[0], y0 + H)
    out[sy0 - y0: sy1 - y0, sx0 - x0: sx1 - x0] = px[sy0:sy1, sx0:sx1]
    return out


def column(img: np.ndarray, x: int, ys: np.ndarray) -> np.ndarray:
    grid = np.arange(img.shape[0])
    return np.stack([np.interp(ys, grid, img[:, x, c]) for c in range(3)], -1)


def curve(points, off, xs) -> np.ndarray:
    p = np.array(points, float) - off
    return ndi.gaussian_filter1d(np.interp(xs, p[:, 0], p[:, 1]), SS * 2, mode="nearest")


def mouth(big: np.ndarray, lip, chin: float, off, gap: float) -> tuple[np.ndarray, tuple[int, int, int, int]]:
    """Hạ môi dưới `gap` điểm ảnh; phần hở là khoang miệng tối, mờ dần về phía cằm nên viền mặt không đổi."""
    out = big.copy()
    x0, x1 = lip[0][0] - off[0], lip[-1][0] - off[0]
    ch = (chin - off[1]) * SS
    cols = np.arange(int(x0 * SS), int(x1 * SS) + 1)
    line = curve(lip, off, cols / SS) * SS
    u = np.linspace(-1, 1, len(cols))
    drop = gap * SS * np.clip(1 - u ** 2, 0, 1) ** 0.75
    for x, ly, d in zip(cols, line, drop):
        if d < 0.5:
            continue
        s = np.arange(0, ch - ly)
        soft = np.clip((s - 14 * SS) / max(1.0, ch - ly - 14 * SS), 0, 1)
        t = s + d * (1 - soft * soft * (3 - 2 * soft))  # điểm cách môi s chuyển tới t
        ys = np.arange(int(np.ceil(ly)), int(ch))
        rel = ys - ly
        new = column(big, x, ly + np.interp(rel, t, s))
        inside = np.clip((d - rel) / SS + 0.5, 0, 1)[:, None]
        depth = np.clip(rel / max(d, 1), 0, 1)[:, None]
        dark = np.array([74, 30, 32]) * (1 - depth) + np.array([40, 14, 18]) * depth
        out[ys, x, :3] = new * (1 - inside) + dark * inside
    return out, (int(x0) - 3, int(line.min() / SS) - 3, int(x1) + 4, int(chin - off[1]) + 2)


def blink(big: np.ndarray, eyes, off, amount: float) -> tuple[np.ndarray, tuple[int, int, int, int]]:
    """Kéo mí trên xuống `amount` (0..1): da mí giãn ra, hàng mi đi theo."""
    out = big.copy()
    xs, ys_all = [], []
    for up, low in eyes:
        x0, x1 = up[0][0] - off[0], up[-1][0] - off[0]
        cols = np.arange(int(x0 * SS), int(x1 * SS) + 1)
        a, b = curve(up, off, cols / SS) * SS, curve(low, off, cols / SS) * SS
        for x, u, l in zip(cols, a, b):
            move = max(0.0, (l - u) * amount)
            if move < 0.5:
                continue
            top, skin, edge = u - 7.5 * SS, u - 4.5 * SS, u + move
            ys = np.arange(int(top), int(edge))
            # Chỉ lấy dải da sạch trên nếp mí (không lấy hàng mi, con ngươi) rồi giãn xuống, tối dần về phía hàng mi
            px = column(big, x, np.interp(ys, [top, edge], [top, skin]))
            px = px * (1 - 0.13 * np.clip((ys - skin) / max(edge - skin, 1), 0, 1))[:, None]
            lash = np.clip(1 - np.abs(ys - (edge - 0.7 * SS)) / (0.9 * SS), 0, 1)[:, None] * min(1.0, move / (2 * SS))
            out[ys, x, :3] = px * (1 - 0.8 * lash) + np.array([48, 32, 30]) * 0.8 * lash
        xs += [x0, x1]
        ys_all += [a.min() / SS, b.max() / SS]
    return out, (int(min(xs)) - 3, int(min(ys_all)) - 10, int(max(xs)) + 4, int(max(ys_all)) + 5)


def patch(base: np.ndarray, big: np.ndarray, box) -> Image.Image:
    """Mảnh cùng khổ với ảnh gốc, chỉ hiện chỗ khác ảnh gốc, mép mềm."""
    small = np.array(Image.fromarray(big.astype(np.uint8)).resize((W, H), Image.Resampling.BOX).convert("RGB")).astype(float)
    ref = np.array(Image.fromarray(base).resize((W * SS, H * SS), Image.Resampling.BICUBIC).resize((W, H), Image.Resampling.BOX).convert("RGB")).astype(float)
    diff = np.abs(small - ref).max(-1) > 1.5
    keep = np.zeros((H, W), bool)
    x0, y0, x1, y1 = box
    keep[y0:y1, x0:x1] = True
    a = ndi.gaussian_filter(ndi.binary_dilation(ndi.binary_closing(diff & keep, iterations=2), iterations=2).astype(float), 0.8)
    out = np.dstack([small, np.clip(a * 255, 0, 255)]).astype(np.uint8)
    out[out[..., 3] == 0] = 0
    return Image.fromarray(out)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--preview", help="ghi ảnh lưới kiểm tra trên nền giấy")
    args = ap.parse_args()
    sheet = np.array(Image.open(SHEET).convert("RGBA"))
    labels, _ = ndi.label(sheet[..., 3] > 40)
    OUT.mkdir(parents=True, exist_ok=True)
    rows = []
    for name, p in POSES.items():
        off = np.array([p["pin"][0] - PIN[0], p["pin"][1] - PIN[1]])
        base = pose(sheet, labels, p["pin"])
        img = Image.fromarray(base)
        img.save(OUT / f"{name}.png", optimize=True)
        big = np.array(img.resize((W * SS, H * SS), Image.Resampling.BICUBIC)).astype(float)
        cells = [img]
        for i, gap in enumerate(OPEN, 1):
            m = patch(base, *mouth(big, p["lip"], p["chin"], off, gap))
            m.save(OUT / f"{name}-mieng-{i}.png", optimize=True)
            cells.append(Image.alpha_composite(img, m))
        for i, amount in enumerate((0.5, 1.0), 1):
            m = patch(base, *blink(big, p["eyes"], off, amount))
            m.save(OUT / f"{name}-mat-{i}.png", optimize=True)
            cells.append(Image.alpha_composite(img, m))
        rows.append(cells)
        print(name, "ok")
    if args.preview:
        box, k = (170, 90, 380, 320), 2
        w, h = (box[2] - box[0]) * k, (box[3] - box[1]) * k
        grid = Image.new("RGBA", (w * 6, h * len(rows)), (239, 230, 211, 255))
        for r, cells in enumerate(rows):
            for c, im in enumerate(cells):
                grid.alpha_composite(im.crop(box).resize((w, h), Image.Resampling.BICUBIC), (c * w, r * h))
        grid.convert("RGB").save(args.preview)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
