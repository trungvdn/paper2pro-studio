"""Tách nền trắng của video người dẫn (HeyGen) thành WebM nền trong suốt cho <AIHostVideo>.

    python scripts/characters/tach_nen_host.py <video HeyGen.mp4> <ra .webm> [--preview F.png]

Nền là vùng trắng nối với mép trên, trái, phải của khung; áo trắng nằm trong áo khoác không bị mất. Mép tóc lấy độ trong theo
độ trắng và khử màu trắng. Khung được cắt gọn quanh người. Đổi về 30 fps cho khớp Remotion. Âm thanh bỏ (video dùng giọng gốc).
"""
from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

FF = imageio_ffmpeg.get_ffmpeg_exe()
FPS = 30
SIZE = 512  # cạnh khung ra; trên video chỉ hiện rộng khoảng 250 px


def background(rgb: np.ndarray, white: int = 236) -> np.ndarray:
    near = rgb.min(-1) >= white
    lab, _ = ndi.label(near)
    ids = np.unique(np.concatenate([lab[0], lab[: int(len(lab) * 0.8), 0], lab[: int(len(lab) * 0.8), -1]]))
    return np.isin(lab, ids[ids > 0])


def cut(rgb: np.ndarray) -> np.ndarray:
    bg = background(rgb)
    band = ndi.binary_dilation(bg, iterations=4) & ~bg
    c = rgb.astype(float)
    low = c.min(-1)
    a = np.ones(bg.shape)
    a[bg] = 0
    a[band] = np.clip((246 - low[band]) / 110, 0, 1)
    out = c.copy()
    m = band & (a > 0.02)
    out[m] = np.clip((c[m] - (1 - a[m])[:, None] * 250) / a[m][:, None], 0, 255)
    # Điểm gần như trong suốt lấy màu tối của tóc để không để lại viền trắng
    out[band & (a <= 0.02)] = 40
    out[bg] = 0
    return np.dstack([out, a * 255]).astype(np.uint8)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("src", type=Path)
    ap.add_argument("out", type=Path)
    ap.add_argument("--preview", type=Path)
    args = ap.parse_args()
    reader = imageio_ffmpeg.read_frames(str(args.src), output_params=["-vf", f"fps={FPS}"])
    meta = next(reader)
    w, h = meta["size"]
    print(f"nguồn {w}x{h}, {meta['fps']} fps, {meta['duration']:.2f}s")
    box = None
    enc = None
    shots, n = [], 0
    for raw in reader:
        rgb = np.frombuffer(raw, np.uint8).reshape(h, w, 3)
        if box is None:
            # Khung vuông cao bằng ảnh, canh giữa theo người (bỏ logo HeyGen nằm rời bên phải khỏi phép đo)
            lab, _ = ndi.label(~background(rgb))
            big = lab == np.argmax(np.bincount(lab.ravel())[1:]) + 1
            xs, ys = np.where(big.any(0))[0], np.where(big.any(1))[0]
            side = min(h, int(ys[-1] + 1))
            x0 = int(np.clip((xs[0] + xs[-1]) / 2 - side / 2, 0, w - side))
            box = (x0, int(ys[-1]) + 1 - side, x0 + side, int(ys[-1]) + 1)
            print("khung cắt", box, "người", xs[0], ys[0], xs[-1], ys[-1])
            args.out.parent.mkdir(parents=True, exist_ok=True)
            enc = subprocess.Popen([FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{SIZE}x{SIZE}", "-r", str(FPS), "-i", "-",
                                    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-crf", "18", "-b:v", "0", "-g", "30", "-row-mt", "1", "-cpu-used", "3", str(args.out)],
                                   stdin=subprocess.PIPE)
        px = cut(rgb[box[1]: box[3], box[0]: box[2]])
        pre = px.astype(np.float32)
        pre[..., :3] *= pre[..., 3:] / 255  # thu nhỏ trên màu nhân sẵn để mép không lẫn màu lạ
        small = np.dstack([np.array(Image.fromarray(pre[..., k]).resize((SIZE, SIZE), Image.Resampling.LANCZOS)) for k in range(4)])
        al = np.clip(small[..., 3:], 0, 255)
        rgbx = np.where(al > 1, small[..., :3] * 255 / np.maximum(al, 1), 30)
        img = np.dstack([np.clip(rgbx, 0, 255), al]).astype(np.uint8)
        enc.stdin.write(img.tobytes())
        if args.preview and n % 150 == 0:
            shots.append(img)
        n += 1
    enc.stdin.close()
    enc.wait()
    print(n, "khung ->", args.out, f"{args.out.stat().st_size / 1e6:.1f} MB")
    if args.preview:
        sheet = Image.new("RGBA", (SIZE * min(5, len(shots)), SIZE * -(-len(shots) // 5)), (239, 230, 211, 255))
        for i, s in enumerate(shots):
            sheet.alpha_composite(Image.fromarray(s), (i % 5 * SIZE, i // 5 * SIZE))
        sheet.convert("RGB").save(args.preview)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
