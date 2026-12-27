"""Đổi file kịch bản một bài (lời đọc + hình) thành lời đọc từng cảnh, scenes.json và bai.json cho `BaiKichBan.tsx`.

    python -X utf8 scripts/wyckoff/day-du/soan_bai.py 2-1 2-2      # hoặc chuong2 cho cả chương
    python -X utf8 scripts/wyckoff/day-du/soan_bai.py chuong2 --kiem   # chỉ kiểm tra, không ghi

Định dạng `scripts/wyckoff/day-du/chuong<N>/<bài>.txt` (mô tả đầy đủ ở docs/khoa-wyckoff.md, mục "Bài dựng từ kịch bản"):

    @bai 2.1 | Tên bài
    @canh 1 | Tiêu đề cảnh | nghi=5        phần 0..5 (Mở bài, Khái niệm, Làm mẫu, Câu hỏi, Áp dụng, Tóm tắt); nghi: giây nghỉ thêm
    Lời đọc. {a}Mốc đặt ngay trước từ sẽ hiện hình, {:vui}đổi nét mặt người dẫn.
    > the cot=2 cao=150                    khối hình: tên, tham số k=v, rồi các ô cách nhau bằng |
    a | icon | Tiêu đề | Chữ nhỏ | tông
    ||                                     từ đây là cột phải
    > hang ... > /hang                     xếp các khối bên trong theo hàng ngang
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DAY = Path(__file__).resolve().parent
KHOI = {"the", "buoc", "cot", "dai", "ghi", "cau", "chuoi", "dong", "bang", "chia", "thanh", "tin", "so", "binh", "luoi", "app", "vong", "tangbang", "nen", "phac", "nghi", "nham", "hoi", "dap", "viec", "luuy"}
MAT = {"than_thien", "nghiem_tuc", "vui", "hoai_nghi", "lo_lang", "bat_ngo"}
DAI = {2: [range(1, 5), range(5, 11), range(11, 17), range(17, 21), range(21, 25)],
       3: [range(1, 4), range(4, 9), range(9, 14), range(14, 19), range(19, 23)],
       4: [range(1, 5), range(5, 9), range(9, 13), range(13, 17), range(17, 21)],
       5: [range(1, 6), range(6, 12), range(12, 17), range(17, 21), range(21, 28), range(28, 33), range(33, 38), range(38, 42)]}
DAI[6] = DAI[5]   # chương 6 chia tám phần giống hệt chương 5
TEN_NGAN = json.loads((DAY / "ten-ngan.json").read_text(encoding="utf-8"))
_TSX = (ROOT / "src/compositions/wyckoff/BaiKichBan.tsx").read_text(encoding="utf-8").partition("const ICON")[2]
ICON = set(re.findall(r"(\w+): [A-Z]\w+", _TSX.partition("= {")[2].partition("};")[0]))   # tên biểu tượng màn hình vẽ được
CAM = re.compile(r"[—–]|giáo trình|chắc chắn lãi|khuyến nghị mua", re.I)


def loi(where, msg):
    raise SystemExit(f"{where}: {msg}")


def norm(w):
    return re.sub(r"[.,:;!?…\"“”()]", "", w.lower())


def tach_moc(raw: str, where: str):
    """Bỏ {mốc}, trả lời đọc sạch, mốc -> [số từ, từ], danh sách nét mặt [cụm từ duy nhất, tên]."""
    words, moc, mat = [], {}, []
    for tok in raw.split():
        while m := re.match(r"\{(:?)(\w+)\}", tok):
            if m[1]:
                m[2] in MAT or loi(where, f"nét mặt lạ {m[2]}")
                mat.append([len(words), m[2]])
            else:
                m[2] in moc and loi(where, f"mốc {m[2]} đặt hai lần")
                moc[m[2]] = len(words)
            tok = tok[m.end():]
        "{" in tok and loi(where, f"mốc phải đứng đầu từ: {tok}")
        tok and words.append(tok)
    flat = [norm(w) for w in words]
    host = []
    for i, name in mat:
        for n in range(1, 9):
            hit = [k for k in range(len(flat) - n + 1) if flat[k:k + n] == flat[i:i + n]]
            if hit[0] == i:
                break
        else:
            loi(where, f"không có cụm duy nhất cho nét mặt ở từ {i}")
        host.append([" ".join(words[i:i + n]), name])
    if not host or mat[0][0] != 0:
        host.insert(0, [words[0], "than_thien"])
    return " ".join(words), {k: [v, words[v]] for k, v in moc.items()}, host


def doc_khoi(lines, where):
    trai, phai, stack = [], None, []
    dich, cur = trai, None
    for ln in lines:
        if ln == "||":
            phai = dich = []
            cur = None
        elif ln == "> /hang":
            stack.pop()
            cur = None
        elif ln.startswith(">"):
            head = ln[1:].strip()
            name, _, rest = head.partition(" ")
            first, bar, tail = rest.partition("|")   # tham số k=v đứng đâu cũng được trong ô đầu tiên
            opts = dict(re.findall(r"(?:^|\s)([a-z]+)=(\S+)", first))
            rest = re.sub(r"(?:^|\s)[a-z]+=\S+", "", first).strip() + bar + tail
            b = {"k": name, "o": opts, "h": [x.strip() for x in rest.split("|")] if rest.strip() else [], "r": []}
            (stack[-1]["c"] if stack else dich).append(b)
            if name == "hang":
                b["c"] = []
                stack.append(b)
                cur = None
            else:
                name in KHOI or loi(where, f"khối lạ {name}")
                # "> cau mốc | nhãn | câu": thiếu một vế thì câu bị thu thành nhãn trên ô trống (từng gặp ở bài 4.12)
                name == "cau" and (len(b["h"]) < 3 or not b["h"][2]) and loi(where, f"khối cau thiếu câu: {ln}")
                cur = b
        else:
            cur is None and loi(where, f"dòng không thuộc khối nào: {ln}")
            cur["r"].append([x.strip() for x in ln.split("|")])
    stack and loi(where, "thiếu > /hang")
    return trai, phai


def moc_dung(b):
    """Các mốc một khối nhắc tới (để kiểm tra có đủ trong lời đọc)."""
    k, h, r = b["k"], b["h"], b["r"]
    out = [x for c in b.get("c", []) for x in moc_dung(c)]
    if k in {"dai", "ghi", "cau", "chia", "luoi", "nghi", "luuy"}:
        out.append(h[0])
    if k == "thanh" or k == "dap":
        out.append(h[2])
    if k == "vong" and "ve" in b["o"]:
        out.append(b["o"]["ve"])
    if k != "chia":
        for x in r:
            out += x[0].split(",") + ([x[1]] if k == "nham" else [])
    return [x for x in out if x not in ("0", "-")]


def icon_la(bs):
    """Tên biểu tượng không có trong ICON của BaiKichBan.tsx: chỉ lộ ra khi render tới cảnh ấy (từng gặp ở bài 5.17)."""
    out = [x for b in bs for x in icon_la(b.get("c", []))]
    for b in bs:
        ten = [r[1] for r in b["r"]] if b["k"] in ("the", "buoc", "cot") else b["h"][2:3] if b["k"] == "ghi" else []
        out += [x for x in ten if x not in ICON and x not in ("", "-")]
    return out


def phang(bs):
    """Mọi khối, kể cả khối nằm trong `hang`."""
    return [x for b in bs for x in (b, *phang(b.get("c", [])))]


def phien_la(bs, kho):
    """Tên phiên trong khối `nen` không có trong bieu-do.json: khung hình sẽ lỗi lúc vẽ."""
    out = [x for b in bs for x in phien_la(b.get("c", []), kho)]
    for b in (x for x in bs if x["k"] == "nen"):
        co = kho.get(b["h"][0], {}).get("at", {})
        ten = [b["o"][k] for k in ("tu", "hien", "den") if k in b["o"]] + [r[2] for r in b["r"] if r[1] in ("chay", "sang", "nhan")]
        out += [f"{b['h'][0]}.{x}" for x in ten if not x.isdigit() and re.sub(r"[+-]\d+$", "", x) not in co]
    return out


def co_dung(bs):
    """Cảnh có khối chờ trả lời, kể cả khi nằm trong > hang."""
    return any(b["k"] in ("hoi", "nghi") or co_dung(b.get("c", [])) for b in bs)


def ten_bieu_do(bs):
    return {b["h"][0] for b in bs if b["k"] == "nen"} | {n for b in bs for n in ten_bieu_do(b.get("c", []))}


def soan(bai: str, ghi: bool):
    chuong, so = map(int, bai.split("-"))
    src = (DAY / f"chuong{chuong}/{bai}.txt").read_text(encoding="utf-8")
    m = CAM.search(src)
    m and loi(bai, f"chữ cần tránh: {m[0]!r}")
    head, *scenes = re.split(r"(?m)^@canh ", src)
    ma, ten = [x.strip() for x in re.search(r"@bai (.*)", head)[1].split("|")]
    ma == bai.replace("-", ".") or loi(bai, "mã bài không khớp tên file")
    canh, seq, texts, charts = [], [], [], set()
    bd = DAY / f"chuong{chuong}/bieu-do.json"
    kho = json.loads(bd.read_text(encoding="utf-8")) if bd.exists() else {}
    pf = DAY / f"chuong{chuong}/phong.json"      # hệ số phóng từng cảnh, đo từ khung chụp thử
    phong = json.loads(pf.read_text(encoding="utf-8")).get(bai, {}) if pf.exists() else {}
    for i, s in enumerate(scenes, 1):
        where = f"{bai} cảnh {i}"
        first, *lines = [x.strip() for x in s.strip().splitlines() if x.strip()]
        phan, title, *opt = [x.strip() for x in first.split("|")]
        cut = next((k for k, x in enumerate(lines) if x.startswith(">")), len(lines))
        text, moc, host = tach_moc(" ".join(lines[:cut]), where)
        trai, phai = doc_khoi(lines[cut:], where)
        dung = set(moc_dung_all := [x for b in trai + (phai or []) for x in moc_dung(b)])
        thieu, thua = dung - set(moc), set(moc) - dung
        thieu and loi(where, f"thiếu mốc {sorted(thieu)}")
        thua and loi(where, f"mốc không dùng {sorted(thua)}")
        la = icon_la(trai + (phai or []))
        la and loi(where, f"biểu tượng không có trong BaiKichBan.tsx: {la}")
        any("," in r[0] for b in phang(trai + (phai or [])) if b["k"] != "bang" for r in b["r"]) and loi(where, "nhiều mốc 'a,b' chỉ dùng được trong khối bang")
        any(r[0] == "-" for b in phang(trai + (phai or [])) if b["k"] != "nen" for r in b["r"]) and loi(where, "mốc '-' chỉ dùng được trong khối nen")
        ngo = phien_la(trai + (phai or []), kho)
        ngo and loi(where, f"tên phiên không có trong bieu-do.json: {ngo}")
        charts |= ten_bieu_do(trai + (phai or []))
        pad = 1.0 + sum(float(x.split("=")[1]) for x in opt if x.startswith("nghi="))
        if co_dung(trai + (phai or [])):
            pad = max(pad, 6.0)
        canh.append({"phan": int(phan), "ten": title, "phong": phong.get(str(i), 1), "moc": moc, "host": host, "trai": trai, "phai": phai})
        seq.append({"id": f"scene{i}", "title": title, "padAfter": pad})
        texts.append(text)
    phans = [c["phan"] for c in canh]
    phans == sorted(phans) or loi(bai, "thứ tự phần bị lùi")
    nhom = next(r for r in DAI[chuong] if so in r)
    out = {"ma": ma, "ten": ten, "dai": {"hien": so - nhom[0], "bai": [{"code": f"{chuong}.{n}", "title": TEN_NGAN[f"{chuong}-{n}"]} for n in nhom]},
           "canh": canh, "bieuDo": {n: {"bars": kho[n]["bars"], "at": kho[n]["at"]} for n in sorted(charts)}}
    words = sum(len(t.split()) for t in texts)
    print(f"{bai}: {len(canh)} cảnh, {words} từ, ước tính {(words / 3.55 + sum(s['padAfter'] for s in seq)) / 60:.1f} phút")
    if not ghi:
        return
    sd, pd = ROOT / f"scripts/wyckoff/day-du-{bai}", ROOT / f"public/wyckoff/day-du-{bai}"
    sd.mkdir(parents=True, exist_ok=True)
    (pd / "data").mkdir(parents=True, exist_ok=True)
    for f in sd.glob("scene*.txt"):
        if int(f.stem[5:]) > len(texts):
            f.unlink()
    for i, t in enumerate(texts, 1):
        (sd / f"scene{i}.txt").write_text(t + "\n", encoding="utf-8", newline="\n")
    dump = lambda f, d, n=1: f.write_text(json.dumps(d, ensure_ascii=False, indent=n) + "\n", encoding="utf-8", newline="\n")  # noqa: E731
    dump(pd / "scenes.json", {"course": "wyckoff", "lesson": bai, "title": ten, "scenes": seq})
    dump(pd / "data/bai.json", out, None)


def muc_luc(chuong: int):
    """Ghi danh sách bài đã soạn cho Root.tsx (webpack cần import tĩnh)."""
    ds = sorted((int(d.name.split("-")[-1]) for d in (ROOT / "public/wyckoff").glob(f"day-du-{chuong}-*") if (d / "data/bai.json").exists()))
    ten = lambda n: f"B{chuong}_{n}"  # noqa: E731
    dong = ["// Tạo bởi scripts/wyckoff/day-du/soan_bai.py, không sửa tay", 'import type { Bai } from "./BaiKichBan";']
    dong += [f'import {ten(n)} from "../../../public/wyckoff/day-du-{chuong}-{n}/data/bai.json";' for n in ds]
    dong += ["", f"export const BAI_CHUONG_{chuong} = [{', '.join(ten(n) for n in ds)}] as unknown as Bai[];", ""]
    (ROOT / f"src/compositions/wyckoff/baiChuong{chuong}.ts").write_text("\n".join(dong), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    todo = []
    for a in args:
        todo += sorted((f.stem for f in (DAY / a).glob("*-*.txt")), key=lambda s: int(s.split("-")[1])) if a.startswith("chuong") else [a]
    for b in todo:
        soan(b, "--kiem" not in sys.argv)
    if "--kiem" not in sys.argv:
        for c in {int(b.split("-")[0]) for b in todo}:
            muc_luc(c)
