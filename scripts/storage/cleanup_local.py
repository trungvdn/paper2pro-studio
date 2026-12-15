"""Giải phóng dung lượng máy: xóa bản LOCAL của file đã sao lưu và xác minh trên R2. Mặc định CHỈ IN (dry-run).

    python scripts/storage/cleanup_local.py                     # dry-run, phạm vi out/ (video render)
    python scripts/storage/cleanup_local.py --scope all         # dry-run, gồm cả audio, ảnh nguồn trong public/
    python scripts/storage/cleanup_local.py --apply             # xóa thật sau khi kiểm tra lại R2 từng file
    python scripts/storage/cleanup_local.py --scope all --only public/mxh/fpt/   # chỉ một thư mục
Tải lại bằng scripts/storage/restore_assets.py.

Điều kiện xóa một file (đủ cả bốn):
  1. Có trong assets/manifest.json với trạng thái `verified`.
  2. sha256 của file trên máy bằng sha256 trong manifest (file không bị sửa sau khi sao lưu).
  3. Ngay lúc xóa, R2 vẫn có khóa đó với đúng kích thước và sha256 (kiểm tra lại, không tin manifest).
  4. Nằm trong phạm vi `--scope`; mặc định chỉ `out/`, asset nguồn trong public/ chỉ xóa khi ghi rõ `--scope all`.
Không bao giờ xóa trên R2. File chưa sao lưu luôn được giữ.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, connect_r2, human, load_manifest, save_manifest, sha256  # noqa: E402

SCOPES = {"renders": ("out/",), "all": ("out/", "public/", "assets/")}


def candidates(doc: dict, scope: str, root: Path = ROOT) -> tuple[list[str], list[str]]:
    """(được xóa, giữ lại kèm lý do) chỉ dựa trên manifest và file trên máy; chưa hỏi R2."""
    ok, keep = [], []
    for rel, it in doc["assets"].items():
        if not rel.startswith(SCOPES[scope]) or not (root / rel).is_file():
            continue
        if it["status"] != "verified":
            keep.append(f"{rel}: chưa sao lưu ({it['status']})")
        elif sha256(root / rel) != it["sha256"]:
            keep.append(f"{rel}: file trên máy đã đổi so với bản sao lưu")
        else:
            ok.append(rel)
    return ok, keep


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--apply", action="store_true", help="xóa thật (mặc định chỉ in)")
    ap.add_argument("--scope", choices=list(SCOPES), default="renders")
    ap.add_argument("--only", default="", help="chỉ đường dẫn bắt đầu bằng chuỗi này (trong phạm vi)")
    args = ap.parse_args()

    doc = load_manifest()
    ok, keep = candidates(doc, args.scope)
    ok = [r for r in ok if r.startswith(args.only)]
    keep = [k for k in keep if k.startswith(args.only)]
    for k in keep:
        print(f"  GIỮ {k}")
    size = sum(doc["assets"][r]["size"] for r in ok)
    print(f"{len(ok)} file đủ điều kiện xóa bản trên máy ({human(size)}), {len(keep)} file giữ lại")
    if not args.apply:
        for r in ok:
            print(f"  [dry-run] sẽ xóa {r}")
        print("Dry-run: chưa xóa gì. Thêm --apply để xóa.")
        return 0
    if not ok:
        return 0
    r2 = connect_r2()
    for rel in ok:
        it = doc["assets"][rel]
        if not r2.verified(it["remote_key"], it["size"], it["sha256"]):
            print(f"  GIỮ {rel}: R2 không còn bản khớp, đánh dấu cần tải lại", file=sys.stderr)
            it["status"] = "missing_remote"
            continue
        (ROOT / rel).unlink()
        it["local"] = False
        print(f"  Đã xóa bản trên máy {rel} (còn ở {it['url']})")
    save_manifest(doc)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
