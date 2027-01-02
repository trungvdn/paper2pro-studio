"""Âm thanh cho "Cây nến đỏ", tổng hợp hết bằng code (không dùng nhạc có bản quyền), khớp mốc trong moc.json.

    python scripts/mxh/cay-nen-do/am_thanh.py [--ngang]

Nhạc dồn lúc tua nhanh, mỏng dần khi đặt lệnh, tắt hẳn ở khoảng lặng; cây nến rơi có tiếng trượt, vỡ từng tầng, tiếng nổ rồi kèn buồn.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np

from tieng import SR, chuong, dat, go_phim, loc, on, rng, t, thich, truot, vut, xuat

NGANG = "--ngang" in sys.argv
RA = Path(__file__).resolve().parents[3] / "public" / "mxh" / ("cay-nen-do-ngang" if NGANG else "cay-nen-do")
J = json.loads((RA / "moc.json").read_text(encoding="utf-8"))
M = J["moc"]
G = lambda f: f / 30  # noqa: E731
PHACH = 0.4           # 150 nhịp/phút
SAU, NHU, TANG = 7000, 58, (760, 1620, 2640, 3900, 5450)  # cùng số với CayNenDo.tsx
if NGANG:                                                  # bản ngang: cùng số với CayNenDoNgang.tsx, phần còn lại đọc từ moc.json
    SAU, NHU, TANG = 4900, J["nhip"][-1][1], J["tang"]


def moc(loai: str) -> float:
    return G(next(s["f"] for s in J["suKien"] if s["loai"] == loai))


def hz(n: float) -> float:
    return 440 * 2 ** ((n - 69) / 12)


def rang_cua(f: float, s: float, sang: float, tat: float) -> np.ndarray:
    x = t(s)
    y = sum(np.sin(2 * np.pi * f * k * x) / k * np.exp(-x * k * 2.2) for k in range(1, 9) if f * k < sang)
    return on(y, 0.004, tat)


def ken_buon(n0: float, n1: float, s: float) -> np.ndarray:
    """Kèn đồng giả: nhiều bồi âm, miệng kèn mở dần ra "qua", rung ở cuối."""
    x = t(s)
    cao = np.interp(x, [0, s * 0.7, s], [n0, n0, n1]) + 0.25 * np.sin(2 * np.pi * 5.6 * x) * np.clip((x - 0.25) / 0.3, 0, 1)
    pha = 2 * np.pi * np.cumsum(440 * 2 ** ((cao - 69) / 12)) / SR
    mo = np.interp(x, [0, 0.09, s * 0.75, s], [0.25, 1, 0.75, 0.15])
    y = sum(np.sin(k * pha) / k ** (0.75 + 1.1 * (1 - mo)) for k in range(1, 12))
    return y * np.minimum(1, x / 0.03) * np.minimum(1, (s - x) / 0.07) / 3


def main() -> None:
    dai = G(M["het"])
    nhac, hieu = np.zeros(int(SR * dai)), np.zeros(int(SR * dai))
    tua, het_tua, dat_lenh, nhan = moc("tua"), moc("hetTua"), moc("datLenh"), moc("daNhan")
    bam = [(G(s["f"]), s["nhan"]) for s in J["suKien"] if s["loai"] == "bam"]
    xac_nhan = bam[-1][0]

    # Nhạc: La thứ, bốn ô Am F C G
    tram, rai = (45, 41, 48, 43), ((69, 72, 76, 81), (65, 69, 72, 77), (67, 72, 76, 79), (67, 71, 74, 79))
    buoc = PHACH / 4
    for i in range(int((xac_nhan - 0.15) / buoc)):
        luc = i * buoc
        o = int(luc / (4 * PHACH)) % 4
        k = i % 16
        if luc < tua:                                       # mở đầu: nhịp đếm nhẹ
            if k % 4 == 0:
                dat(nhac, rang_cua(hz(tram[o]), 0.35, 900, 0.2), luc, 0.16)
            if NGANG:                                       # mở đầu chậm: rải chuông thong thả, hai phách cuối dồn trống vào đoạn tua
                if k % 2 == 0 and luc < tua - 2 * PHACH:
                    dat(nhac, chuong(hz(rai[o][(k // 2) % 4]), 1.1), luc, 0.045)
                if luc >= tua - 2 * PHACH:
                    dat(nhac, on(loc(rng.normal(0, 1, int(SR * 0.09)), 900, 5000), 0.001, 0.03), luc, 0.05 + 0.12 * (1 - (tua - luc) / (2 * PHACH)))
            continue
        if luc < het_tua:                                   # tua nhanh: dồn dần
            u = (luc - tua) / (het_tua - tua)
            if k % 4 == 0:
                dat(nhac, thich(88), luc, 0.42)
            dat(nhac, rang_cua(hz(tram[o] + (12 if k % 4 == 2 else 0)), 0.16, 500 + 1500 * u, 0.09), luc, 0.20)
            dat(nhac, rang_cua(hz(rai[o][(i * 3) % 4] + (12 if u > 0.5 and k % 8 >= 4 else 0)), 0.3, 2600 + 2600 * u, 0.10), luc, 0.05 + 0.06 * u)
            if k % 2 == 0:
                dat(nhac, on(loc(rng.normal(0, 1, int(SR * 0.05)), 6000, 12000), 0.001, 0.014), luc, 0.10 if k % 4 == 2 else 0.05)
            if k in (4, 12):
                dat(nhac, on(loc(rng.normal(0, 1, int(SR * 0.16)), 900, 5000), 0.001, 0.05), luc, 0.13)
            continue
        if luc < dat_lenh:                                  # sang màn Đặt lệnh: còn bè trầm
            if k % 4 == 0:
                dat(nhac, rang_cua(hz(tram[o]), 0.4, 700, 0.22), luc, 0.18)
            continue
        if k % 8 == 0 and luc < xac_nhan - 0.5:             # trước nút xác nhận: nhịp tim
            dat(nhac, thich(70), luc, 0.34)
            dat(nhac, thich(62), luc + 0.17, 0.2)
    x = t(xac_nhan - dat_lenh)                              # dây căng dần rồi đứt ở cú bấm
    cang = loc(sum(np.sin(2 * np.pi * hz(n) * (1 + d) * x) for n in (57, 64, 68.9) for d in (0, 0.004)), 150, 1800) * (x / x[-1]) ** 1.6
    cang[-int(0.02 * SR):] *= np.linspace(1, 0, int(0.02 * SR))
    dat(nhac, cang, dat_lenh, 0.05)

    # Hiệu ứng theo thao tác
    for luc, ten in bam:
        dat(hieu, go_phim(), luc, 0.5)
        dat(hieu, on(np.sin(2 * np.pi * 1500 * t(0.04)), 0.001, 0.008), luc, 0.16)
        if ten in ("Ẩn Watchlist", "Chỉ báo", "3 quy luật", "Đa khung", "Viết chữ", "Mua VIX", "Đầu tư giả lập", "Phương pháp Wyckoff", "Khung tuần", "Khung ngày", "Thu nhỏ"):
            dat(hieu, vut(0.28), luc, 0.22)
    for s in J["suKien"]:
        if s["loai"] == "go":
            dat(hieu, go_phim(), G(s["f"]), 0.34)
    dat(hieu, vut(0.5), moc("zoom"), 0.25)
    dat(hieu, chuong(1318, 0.9), het_tua, 0.10)
    dat(hieu, chuong(1760, 1.1), het_tua + 0.09, 0.10)
    dat(hieu, thich(110), xac_nhan, 0.5)
    for i, f in enumerate((1046, 1568)):
        dat(hieu, chuong(f, 0.9), nhan + i * 0.11, 0.13)

    if NGANG:
        mo = next((luc for luc, ten in bam if ten == "Toàn màn hình"), None)
        if mo:                                              # mở toàn màn hình: tiếng vút lớn rồi chũm chọe
            dat(hieu, vut(0.55), mo, 0.4)
            dat(hieu, on(loc(rng.normal(0, 1, int(SR * 1.3)), 3500, 11000), 0.002, 0.35), mo + 0.12, 0.16)
            dat(hieu, thich(70), mo + 0.12, 0.5)
        # Đồng hồ: tích tắc mỗi nửa giây, tim đập gần lại khi nến bắt đầu rơi
        roi_, nhich_, chuoi_ = G(M["roi"]), G(M["nhich"]), G(J["chuoi"][0]["f"])
        k = 1
        while nhan + k * 0.5 < roi_ + 0.25:
            luc, chan_ = nhan + k * 0.5, k % 2 == 0
            dat(hieu, on(np.sin(2 * np.pi * (2450 if chan_ else 1750) * t(0.05)) + 0.5 * loc(rng.normal(0, 1, int(SR * 0.05)), 2500, 7000), 0.0005, 0.009), luc, 0.30 if chan_ else 0.17)
            k += 1
        luc = nhan + 1.0
        while luc < roi_ - 0.1:
            to = 0.34 if luc < chuoi_ else 0.40 if luc < chuoi_ + 2.6 else 0.5
            dat(hieu, thich(64), luc, to)
            dat(hieu, thich(56), luc + 0.16, to * 0.6)
            luc += 1.0 if luc < chuoi_ else 0.72 if luc < chuoi_ + 3 else 0.5
        # Chuỗi nến rơi: mỗi phiên một tiếng gõ nhẹ lúc mở cửa và một tiếng trượt theo giá, càng về sau càng rõ
        cao_gia = lambda p: 330 + 62 * (p - 6.2) ** 1.55  # noqa: E731
        for i, c in enumerate(J["chuoi"]):
            luc, dai_, (mo_, _, _, dong_), u = G(c["f"]), c["dai"] / 30, c["n"], i / len(J["chuoi"])
            dat(hieu, on(np.sin(2 * np.pi * cao_gia(mo_) * 2 * t(0.08)), 0.001, 0.02), luc, 0.10 + 0.05 * u)
            dat(hieu, truot(cao_gia(mo_), cao_gia(dong_), dai_ * 0.9), luc, 0.05 + 0.09 * u)
            dat(hieu, thich(95 - 2 * i), luc + dai_ * 0.8, 0.10 + 0.26 * u if dong_ < mo_ else 0.06)
        x = t(roi_ - chuoi_)
        dat(hieu, loc(rng.normal(0, 1, len(x)), 40, 260) * (x / x[-1]) ** 1.5, chuoi_, 0.20)
        # Nến giật từng nấc: mỗi nhịp xuống một tiếng trượt ngắn trầm dần, mỗi nhịp hồi một tiếng nhích lên
        for (f0, d0), (f1, d1) in zip(J["nhip"], J["nhip"][1:]):
            dai_, cao = (f1 - f0) / 30, lambda d: 980 - 1.25 * d
            dat(hieu, truot(cao(d0), cao(d1), dai_), nhich_ + f0 / 30, 0.05 + 0.10 * min(1, abs(d1 - d0) / 90))

    # Khoảng lặng: chỉ một tiếng tích khi nến nhú ra, rồi rơi
    dat(hieu, on(np.sin(2 * np.pi * 2100 * t(0.06)), 0.001, 0.012), G(M["nhich"]), 0.22)
    roi, lut = G(M["roi"]), G(M["lut"])
    dat(hieu, truot(1700, 110, lut - roi), roi, 0.20)
    x = t(lut - roi)
    dat(hieu, loc(rng.normal(0, 1, len(x)), 40, 420) * (x / x[-1]) ** 2, roi, 0.55)
    for i, d in enumerate(TANG):
        luc = roi + (lut - roi) * ((d - NHU) / SAU) ** (1 / 1.75)
        dat(hieu, on(loc(rng.normal(0, 1, int(SR * 0.3)), 500, 6000), 0.001, 0.06), luc, 0.42)
        dat(hieu, thich(120 - 9 * i), luc, 0.5 + 0.06 * i)
    dat(hieu, thich(60), lut, 1.0)
    dat(hieu, on(loc(rng.normal(0, 1, int(SR * 1.0)), 30, 1400), 0.002, 0.22), lut, 0.8)
    ngo = G(M["ngo"]) + 8 / 30
    for i, (a, b, s) in enumerate(((58, 58, 0.25), (57, 57, 0.25), (56, 56, 0.25), (55, 53.6, 0.72))):
        dat(hieu, ken_buon(a, b, s), ngo + i * 0.27, 0.44)
    ket = G(M["ket"])
    for i, n in enumerate((69, 73, 76, 81)):                 # La trưởng: nhẹ nhõm
        dat(hieu, chuong(hz(n), 2.4), ket + 0.45 + i * 0.07, 0.14)
    dat(hieu, thich(80), ket + 0.03, 0.35)
    xuat(nhac, hieu, RA)


if __name__ == "__main__":
    main()
