"""Viết hồ sơ `episodes/wyckoff/<bài>.md` cho bài dựng từ kịch bản, lấy thẳng từ file kịch bản và giọng đã đọc.

    python -X utf8 scripts/wyckoff/day-du/ho_so.py chuong2        # hoặc 2-1 2-2; ghi đè hồ sơ cũ; đặt P2P_APP_COURSE_DIR để ghi nhận video đã vào app

Chạy lại sau khi sửa kịch bản, đọc giọng hoặc render để cập nhật số từ, thời lượng, trạng thái.
"""
from __future__ import annotations

import json
import os
import re
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DAY = Path(__file__).resolve().parent
PHAN = ["Mở bài", "Khái niệm", "Làm mẫu", "Câu hỏi", "Áp dụng", "Tóm tắt"]
NGUON = {2: ("chapter-02-composite-man.md", "docs/wyckoff/chapter-02-composite-man.md"),
         3: ("chapter-03-three-laws.md", "docs/wyckoff/chapter-03-three-laws.md"),
         4: ("chapter-04-market-cycle.md", "docs/wyckoff/chapter-04-market-cycle.md"),
         5: ("chapter-05-accumulation.md", "docs/wyckoff/chapter-05-accumulation.md"),
         6: ("chapter-06-distribution.md", "docs/wyckoff/chapter-06-distribution.md")}
sach = lambda s: re.sub(r"\{:?\w+\}", "", s).strip()  # noqa: E731
o_bang = lambda s: re.sub(r"^[+\-~*](?=.)", "", s.strip())  # noqa: E731


def dong_cua(canh: str, khoi: str) -> list[list[str]]:
    m = re.search(rf"(?m)^> {khoi}\b[^\n]*\n((?:[^>|\n][^\n]*\n?)+)", canh)
    return [[x.strip() for x in d.split("|")] for d in m[1].strip().splitlines()] if m else []


def giay(bai: str) -> float | None:
    d = ROOT / f"public/wyckoff/day-du-{bai}"
    if not (d / "giong.sha").exists():
        return None
    t = 0.0
    for s in json.loads((d / "scenes.json").read_text(encoding="utf-8"))["scenes"]:
        with wave.open(str(d / f"{s['id']}.wav")) as w:
            t += w.getnframes() / w.getframerate() + float(s.get("padAfter", 0))
    return t


def viet(bai: str) -> None:
    chuong = int(bai.split("-")[0])
    src = (DAY / f"chuong{chuong}/{bai}.txt").read_text(encoding="utf-8")
    dau, *canh = re.split(r"(?m)^@canh ", src)
    ma, ten = [x.strip() for x in re.search(r"@bai (.*)", dau)[1].split("|")]
    tu = sum(len(sach(" ".join(x for x in c.splitlines()[1:] if x.strip())).split(">")[0].split()) for c in canh)
    t = giay(bai)
    video = ROOT / f"out/wyckoff-day-du-{bai}.mp4"
    tt = f"{int(t // 60)} phút {int(t % 60):02d} giây" if t else ""
    app = os.environ.get("P2P_APP_COURSE_DIR", "")  # out/ hay bị dọn cho đỡ đầy ổ, nên nhận cả bản đã ghi vào app
    da_vao_app = bool(app) and (Path(app) / f"video/{bai}.mp4").exists()
    trang_thai = f"video {tt}, đã ghi vào app (`data/course/video/{bai}.mp4`)" if t and da_vao_app else f"video `out/{video.name}` {tt}" if t and video.exists() else f"đã có giọng ({tt}), chưa render" if t else "chưa đọc giọng"
    ra = [f"# Bài {ma}: {ten} (bản giảng đầy đủ)", "",
          f"Khóa Phương pháp Wyckoff, chương {chuong}, phong cách \"Bàn phân tích\" ([docs/khoa-wyckoff.md](../../docs/khoa-wyckoff.md)). Nguồn nội dung:",
          f"tài liệu khóa học của app (`docs/wyckoff/{NGUON[chuong][0]}`, mục {ma}). Hồ sơ này do `scripts/wyckoff/day-du/ho_so.py` viết ra từ kịch bản.", "",
          f"Trạng thái: kịch bản `scripts/wyckoff/day-du/chuong{chuong}/{bai}.txt` (khoảng {round(tu, -1)} từ), giọng Zephyr, composition `Wyckoff-day-du-{bai}`,",
          f"{trang_thai}.", ""]
    nho = next((c for c in canh if "Ba điều cần nhớ" in c.splitlines()[0]), "")
    ra += ["## Ý chính", ""] + [f"- **{d[2]}**: {d[3] if len(d) > 3 else ''}" for d in dong_cua(nho, "cot")] + [""]
    bang = []
    for c in canh:
        for m in re.finditer(r"(?m)^> bang ([^\n]*)\n((?:[^>|\n][^\n]*\n?)+)", c):
            cot = [x.strip() for x in re.sub(r"(?:^|\s)[a-z]+=\S+", "", m[1]).split("|")]
            hang = [[o_bang(x) for x in d.split("|")[1:]] for d in m[2].strip().splitlines()]
            if sum(bool(re.search(r"\d", x)) for h in hang for x in h) >= 2:
                bang += [f"{c.splitlines()[0].split('|')[1].strip()}:", "", "| " + " | ".join(cot) + " |", "|" + "---|" * len(cot)]
                bang += ["| " + " | ".join((h + [""] * len(cot))[:len(cot)]) + " |" for h in hang] + [""]
    do = sorted(set(re.findall(r"(?m)^> nen (?:[a-z]+=\S+ )*(\w+)", src)))
    if do:
        bang += [f"Biểu đồ mô phỏng: {', '.join(f'`{x}`' for x in do)}, sinh bởi `scripts/wyckoff/day-du/ohlcv_chuong{chuong}.py`.", ""]
    if bang:
        ra += ["## Số liệu (đều là giả định hoặc mô phỏng)", ""] + bang
    ra += ["## Cảnh", ""]
    nhom: dict[int, list[str]] = {}
    for i, c in enumerate(canh, 1):
        p, tieu_de = [x.strip() for x in c.splitlines()[0].split("|")[:2]]
        nhom.setdefault(int(p), []).append(f"{i} {tieu_de}")
    ra += [f"- {PHAN[p]}: {' · '.join(x)}" for p, x in nhom.items()] + [""]
    m = re.search(r"(?m)^> dap (.*)$", src)
    if m:
        hoi, dung = [x.strip() for x in m[1].split("|")[:2]]
        chon = next(d for c in canh for d in dong_cua(c, "dap") if d[1] == dung)
        ra += ["## Câu hỏi nhanh", "", f"{hoi} Đáp án {dung}: {chon[2]}" + (f" ({chon[3]})." if len(chon) > 3 else "."), ""]
    viec = next((c for c in canh if re.search(r"(?m)^> viec ", c)), "")
    if viec:
        ra += ["## Thực hành", "", re.search(r"(?m)^> viec (.*)$", viec)[1].strip() + ":", ""]
        ra += [f"- {d[1]}: {d[2] if len(d) > 2 else ''}" for d in dong_cua(viec, "viec")] + [""]
    (ROOT / f"episodes/wyckoff/{bai}.md").write_text("\n".join(ra).rstrip() + "\n", encoding="utf-8", newline="\n")
    print(bai, tu, "từ,", trang_thai)


if __name__ == "__main__":
    for a in sys.argv[1:]:
        for b in sorted((f.stem for f in (DAY / a).glob("*-*.txt")), key=lambda s: int(s.split("-")[1])) if a.startswith("chuong") else [a]:
            viet(b)
