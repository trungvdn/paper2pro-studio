"""Ghép khung hình đã quay (quay.py) thành video và file mốc cho composition MXH-CayNenDo.

    python scripts/mxh/cay-nen-do/ghep.py --tam <thư mục quay>           # bản dọc, khung từ quay.py
    python scripts/mxh/cay-nen-do/ghep.py --tam <thư mục quay> --ngang   # bản ngang, khung từ quay_ngang.py

Ra `public/mxh/cay-nen-do/` (bản ngang: `cay-nen-do-ngang/`): `quay.mp4` (không commit), `cuoi.jpg` (khung cuối, dùng cho khoảng lặng), `moc.json` (con trỏ, sự kiện,
gợi ý máy quay, mốc các đoạn sau khi đặt lệnh, tính bằng khung 30 hình/giây).
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
from pathlib import Path

GOC = Path(__file__).resolve().parents[3]
DOAN = ("phan-tich", "dat-lenh")
# Số khung của từng đoạn sau khi lệnh được nhận
LANG, NHICH, ROI, LUT, NGO_NGANG, KET = 62, 20, 78, 26, 46, 116
# Giữ hình: (thao tác, lệch khung so với cú bấm, số khung giữ thêm). Bỏ: khung trang đang tải sau cú bấm
GIU = (("Mua VIX", -1, 16), ("Đặt lệnh Mua", -1, 6), ("Đặt lệnh Mua", 15, 20))
BO = (("Mua VIX", 1),)
# Bản ngang: nhịp đã giữ sẵn lúc quay; màn kết dài hơn một chút
KET_NGANG = 135
# Sau khi lệnh được nhận: chờ CHO khung, vẽ tiếp một chuỗi nến thật trên biểu đồ (đúng dáng cú giảm tháng 7/2026 của chính VIX, lấy từ bieu-do.json),
# nghỉ NGHI khung, rồi cây cao trào: giật vài nấc theo NHIP (khung tính từ lúc nến mở, độ sâu px video), chạm "Hỗ trợ 1" sát đáy màn hình, hồi một chút rồi lao.
CHO_NGANG, NGHI_NGANG, LAO_NGANG = 96, 20, 74
MAU_ROI, DAI_ROI, MANH, BIEN = range(4, 19), (16, 14, 13, 12, 12, 11, 11, 10, 10, 9, 9, 8, 12, 8, 8), 1.35, 0.069
NHIP = ((0, 4), (7, 30), (12, 18), (21, 96), (27, 70), (37, 204), (43, 172), (53, 334), (59, 300), (68, 448), (72, 470), (80, 424), (90, 432))
TANG_NGANG = (478, 1134, 1848, 2730, 3815)


def chuoi_nen(dau: int) -> list[dict]:
    """Nến vẽ thêm: mỗi phiên lặp lại tỉ lệ so với giá đóng cửa trước đó của đoạn mẫu, mạnh tay hơn một chút nhưng không quá biên độ 7%."""
    bd = json.loads((GOC / "public/mxh/cay-nen-do-ngang/bieu-do.json").read_text(encoding="utf-8"))["nen"]
    ra, gia, f = [], 10.2, dau
    for i, dai in zip(MAU_ROI, DAI_ROI):
        o, h, l, c = (gia * min(1 + BIEN, max(1 - BIEN, (x / bd[i - 1][3]) ** MANH)) for x in bd[i][:4])
        ra.append({"f": f, "dai": dai, "n": [round(x, 2) for x in (o, max(o, h, c), min(o, l, c), c)], "kl": round(max(bd[i][4], 16 + 2 * len(ra)), 1)})
        gia, f = c, f + dai
    return ra


def doc_thanh(video: Path) -> list[list[float]]:
    """Thanh trên cùng của trang (bản ngang) ở từng khung, để TaiKhoan.tsx vẽ bù số dư và ảnh đại diện: [từ khung, độ rõ, dời trái px CSS].
    Rõ 1 là bình thường, dưới 1 là đang tối sau hộp thoại, 0 là không có thanh (biểu đồ toàn màn hình). Đo trên `quay.mp4` chứ không
    đo trên ảnh gốc: ffmpeg ghép ảnh ra video trễ một khung, đo trên ảnh thì lớp vẽ bù đổi sớm hơn trang."""
    loc = "[0]split[a][b];[a]crop=2:2:2732:120[nen];[b]crop=2:2:3224:120[goc];[nen][goc]hstack"     # nền thanh; chỗ nút "Đặt lệnh" ở góc
    tho = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-filter_complex", loc, "-fps_mode", "passthrough", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         check=True, capture_output=True).stdout
    do = []
    for k in range(0, len(tho), 24):                                                                 # mỗi khung 4×2 điểm, 3 byte một điểm
        r, g, sang = tho[k], tho[k + 1], tho[k + 6]
        co = g - r > 10                                                                              # xanh ngọc, kể cả lúc tối; nền biểu đồ xám nên r gần bằng g
        do.append((1 if g > 80 else 0.25 if co else 0, 92 if sang > 200 else 0))                     # trang Bảng giá có thêm nút nên các mục dời sang trái
    return [[f, *d] for f, d in enumerate(do) if f == 0 or d != do[f - 1]]


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("--tam", required=True, type=Path)
    a.add_argument("--ngang", action="store_true")
    a.add_argument("--chi-moc", action="store_true", help="chỉ tính lại moc.json, không nén lại quay.mp4")
    o = a.parse_args()
    tam, ngang = o.tam, o.ngang
    RA = GOC / "public" / "mxh" / ("cay-nen-do-ngang" if ngang else "cay-nen-do")
    RA.mkdir(parents=True, exist_ok=True)
    khung, su_kien, may, anh = [], [], [], []
    for d in DOAN:
        j = json.loads((tam / f"{d}.json").read_text(encoding="utf-8"))
        bu = len(khung)
        khung += j["khung"]
        su_kien += [{**s, "f": s["f"] + bu} for s in j["suKien"]]
        may += [{**s, "f": s["f"] + bu} for s in j["may"]]
        anh += [tam / d / f"{i:04d}.jpg" for i in range(len(j["khung"]))]
    assert all(x.exists() for x in anh), "thiếu khung hình"
    bam = {s["nhan"]: s["f"] for s in su_kien if s["loai"] == "bam"}
    lap = {} if ngang else {bam[t] + k: n for t, k, n in GIU}
    bo = set() if ngang else {bam[t] + k for t, k in BO}
    chon = [f for f in range(len(khung)) if f not in bo for _ in range(1 + lap.get(f, 0))]
    moi = lambda f: next(i for i, c in enumerate(chon) if c >= f)  # noqa: E731
    khung, anh = [khung[f] for f in chon], [anh[f] for f in chon]
    su_kien, may = [{**s, "f": moi(s["f"])} for s in su_kien], [{**s, "f": moi(s["f"])} for s in may]
    ds = tam / "ds.txt"
    ds.write_text("".join(f"file '{x.resolve().as_posix()}'\nduration {1 / 30:.8f}\n" for x in anh), encoding="utf-8")
    if not o.chi_moc:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(ds), "-r", "30", "-frames:v", str(len(anh)),
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "13", "-g", "10", "-pix_fmt", "yuv420p",
                        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-vf", "scale=out_color_matrix=bt709:out_range=tv",
                        str(RA / "quay.mp4")], check=True)
    shutil.copy(anh[-1], RA / "cuoi.jpg")
    if ngang:                       # ảnh trang Wyckoff nguyên vẹn cho màn kết: giữa đoạn ngắm toàn cảnh
        shutil.copy(anh[next(s["f"] for s in su_kien if s["loai"] == "ngam") + 12], RA / "wyckoff.jpg")
    n = len(khung)
    moc = {"lang": n}
    for ten, truoc, dai in (("nhich", "lang", LANG), ("roi", "nhich", NHICH), ("lut", "roi", ROI), ("ngo", "lut", LUT), ("ket", "ngo", NGO_NGANG), ("het", "ket", KET_NGANG if ngang else KET)):
        moc[ten] = moc[truoc] + dai
        if ngang and ten == "nhich":
            chuoi = chuoi_nen(next(s["f"] for s in su_kien if s["loai"] == "daNhan") + CHO_NGANG)
            moc[ten] = chuoi[-1]["f"] + chuoi[-1]["dai"] + NGHI_NGANG
        elif ngang and ten == "roi":
            moc[ten] = moc["nhich"] + NHIP[-1][0]
        elif ngang and ten == "lut":
            moc[ten] = moc["roi"] + LAO_NGANG
    dia_chi = sorted({k[2] for k in khung})
    (RA / "moc.json").write_text(json.dumps({
        "soKhung": n, "moc": moc, "diaChi": dia_chi, "khung": [[k[0], k[1], dia_chi.index(k[2])] for k in khung],
        "suKien": su_kien, "may": may, **({"chuoi": chuoi, "nhip": NHIP, "tang": TANG_NGANG, "thanh": doc_thanh(RA / "quay.mp4")} if ngang else {})}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(n, "khung quay,", round(moc["het"] / 30, 1), "giây cả video;", dia_chi)


if __name__ == "__main__":
    main()
