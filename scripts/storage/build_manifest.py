"""Quét tài nguyên lớn (video, audio, ảnh >= 1 MB) và cập nhật assets/manifest.json.

    python scripts/storage/build_manifest.py            # ghi manifest
    python scripts/storage/build_manifest.py --dry-run  # chỉ in thay đổi

Mỗi file một mục theo đường dẫn tương đối: kích thước, sha256, phiên bản (tăng khi nội dung đổi), khóa R2, trạng thái.
File đã xóa khỏi máy (sau cleanup) vẫn giữ mục với `local: false` để còn tải lại từ R2.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, human, kind_of, load_manifest, now_iso, remote_key, save_manifest, scan, sha256  # noqa: E402


def update(doc: dict, files: list[Path], root: Path = ROOT) -> list[str]:
    changes: list[str] = []
    seen = set()
    for p in files:
        rel = p.relative_to(root).as_posix()
        seen.add(rel)
        size, digest = p.stat().st_size, sha256(p)
        old = doc["assets"].get(rel)
        if old and old["sha256"] == digest:
            if not old.get("local", True):
                old["local"] = True
            continue
        version = (old["version"] + 1) if old else 1
        doc["assets"][rel] = {
            "kind": kind_of(p), "size": size, "sha256": digest, "version": version,
            "remote_key": remote_key(rel, digest), "status": "local", "url": None,
            "local": True, "updated_at": now_iso(),
            "previous": ([{"version": old["version"], "sha256": old["sha256"], "remote_key": old["remote_key"],
                           "status": old["status"]}] + old.get("previous", []))[:5] if old else [],
        }
        changes.append(f"{'đổi' if old else 'mới'} v{version} {rel} ({human(size)})")
    for rel, item in doc["assets"].items():
        if rel not in seen and item.get("local", True):
            item["local"] = False
            changes.append(f"không còn trên máy: {rel} (trạng thái {item['status']})")
    return changes


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    doc = load_manifest()
    files = scan()
    changes = update(doc, files)
    total = sum(p.stat().st_size for p in files)
    for c in changes:
        print(" ", c)
    print(f"{len(files)} file lớn trên máy, tổng {human(total)}; {len(changes)} thay đổi")
    if args.dry_run:
        print("--dry-run: không ghi manifest")
    elif changes:
        save_manifest(doc)
        print("Đã ghi assets/manifest.json")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
