"""Tải lại từ R2 các tài nguyên lớn không còn trên máy (sau cleanup_local.py), theo assets/manifest.json.

    python scripts/storage/restore_assets.py                                  # dry-run: liệt kê file thiếu
    python scripts/storage/restore_assets.py --apply                          # tải tất cả file thiếu
    python scripts/storage/restore_assets.py --apply --only public/mxh/s1-03-vang/   # chỉ một tập trước khi render

Mỗi file tải vào file tạm cạnh đích, kiểm tra kích thước và sha256 theo manifest rồi mới đổi tên; sai thì bỏ file tạm,
giữ nguyên trạng thái. Chỉ đọc R2, không bao giờ ghi hay xóa trên R2.
"""
from __future__ import annotations

import argparse
import os
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, connect_r2, human, load_manifest, save_manifest, sha256  # noqa: E402


def missing(doc: dict, only: str = "", root: Path = ROOT) -> list[str]:
    """Đường dẫn có bản xác minh trên R2 nhưng không có (hoặc khác) trên máy."""
    out = []
    for rel, it in doc["assets"].items():
        if not rel.startswith(only) or it["status"] != "verified":
            continue
        p = root / rel
        if not p.is_file() or p.stat().st_size != it["size"]:
            out.append(rel)
    return out


def fetch(r2, rel: str, it: dict, root: Path = ROOT) -> str | None:
    """Tải một file; trả lỗi (chuỗi) hoặc None nếu đúng."""
    dest = root / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_name(dest.name + ".part")
    try:
        r2.client.download_file(r2.bucket, it["remote_key"], str(tmp))
        if tmp.stat().st_size != it["size"] or sha256(tmp) != it["sha256"]:
            return "nội dung tải về không khớp manifest"
        os.replace(tmp, dest)
        return None
    except Exception as e:  # noqa: BLE001 - báo từng file, không dừng cả lượt
        return type(e).__name__
    finally:
        if tmp.exists():
            tmp.unlink()


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--apply", action="store_true", help="tải thật (mặc định chỉ in)")
    ap.add_argument("--only", default="", help="chỉ đường dẫn bắt đầu bằng chuỗi này")
    ap.add_argument("--workers", type=int, default=8)
    args = ap.parse_args()

    doc = load_manifest()
    todo = missing(doc, args.only)
    print(f"{len(todo)} file cần tải về, tổng {human(sum(doc['assets'][r]['size'] for r in todo))}")
    if not todo:
        return 0
    if not args.apply:
        for rel in todo:
            print(f"  [dry-run] {doc['assets'][rel]['remote_key']} -> {rel}")
        print("Dry-run: chưa tải gì. Thêm --apply để tải về.")
        return 0

    r2 = connect_r2()
    failed = 0
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        results = pool.map(lambda rel: (rel, fetch(r2, rel, doc["assets"][rel])), todo)
        for rel, err in results:
            if err:
                failed += 1
                print(f"  LỖI {rel}: {err}", file=sys.stderr)
            else:
                doc["assets"][rel]["local"] = True
                print(f"  OK {rel}")
    save_manifest(doc)
    print(f"Xong: {len(todo) - failed} đã tải về và kiểm tra, {failed} lỗi")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
