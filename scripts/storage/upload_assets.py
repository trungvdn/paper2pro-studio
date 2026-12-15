"""Đưa tài nguyên lớn trong assets/manifest.json lên Cloudflare R2. Mặc định CHỈ IN (dry-run).

    python scripts/storage/upload_assets.py                 # dry-run: liệt kê file sẽ tải lên, không cần khóa R2
    python scripts/storage/upload_assets.py --apply         # tải lên thật, kiểm tra lại kích thước và sha256 trên R2
    python scripts/storage/upload_assets.py --apply --only out/

Không ghi đè: khóa R2 gắn mã băm nội dung, bản đã có trên R2 với cùng sha256 thì bỏ qua.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, connect_r2, human, load_manifest, now_iso, save_manifest, sha256  # noqa: E402

CONTENT_TYPES = {".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime", ".mp3": "audio/mpeg",
                 ".wav": "audio/wav", ".m4a": "audio/mp4", ".png": "image/png", ".jpg": "image/jpeg",
                 ".jpeg": "image/jpeg", ".webp": "image/webp"}


def create_bucket() -> int:
    """Tạo bucket một lần; bucket đã có thì chỉ báo. Không đổi quyền công khai (bucket R2 mặc định riêng tư)."""
    from botocore.exceptions import ClientError
    r2 = connect_r2()
    try:
        r2.client.head_bucket(Bucket=r2.bucket)
        print(f"Bucket {r2.bucket} đã có")
        return 0
    except ClientError as e:
        if e.response.get("Error", {}).get("Code") not in ("404", "NoSuchBucket", "NotFound"):
            print(f"Không kiểm tra được bucket: {e.response.get('Error', {}).get('Code')}", file=sys.stderr)
            return 1
    r2.client.create_bucket(Bucket=r2.bucket)
    print(f"Đã tạo bucket {r2.bucket} (riêng tư)")
    return 0


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--apply", action="store_true", help="tải lên thật (mặc định chỉ in)")
    ap.add_argument("--only", default="", help="chỉ đường dẫn bắt đầu bằng chuỗi này")
    ap.add_argument("--create-bucket", action="store_true",
                    help="tạo bucket R2_BUCKET nếu chưa có (cần token R2 quyền Admin Read & Write), rồi dừng")
    args = ap.parse_args()

    if args.create_bucket:
        return create_bucket()

    doc = load_manifest()
    todo = [(rel, it) for rel, it in doc["assets"].items()
            if rel.startswith(args.only) and it.get("local", True) and it["status"] != "verified"]
    if not todo:
        print("Không có file cần tải lên (chạy build_manifest.py trước nếu vừa render)")
        return 0
    print(f"{len(todo)} file, tổng {human(sum(it['size'] for _, it in todo))}")
    if not args.apply:
        for rel, it in todo:
            print(f"  [dry-run] {rel} -> {it['remote_key']} ({human(it['size'])})")
        print("Dry-run: chưa tải gì. Thêm --apply để tải lên.")
        return 0

    r2 = connect_r2()
    failed = 0
    for rel, it in todo:
        path = ROOT / rel
        if sha256(path) != it["sha256"]:
            print(f"  BỎ QUA {rel}: nội dung đổi sau khi ghi manifest, chạy lại build_manifest.py", file=sys.stderr)
            failed += 1
            continue
        try:
            if not r2.verified(it["remote_key"], it["size"], it["sha256"]):
                r2.client.upload_file(str(path), r2.bucket, it["remote_key"], ExtraArgs={
                    "Metadata": {"sha256": it["sha256"], "source": rel},
                    "ContentType": CONTENT_TYPES.get(path.suffix.lower(), "application/octet-stream")})
            ok = r2.verified(it["remote_key"], it["size"], it["sha256"])
        except Exception as e:  # noqa: BLE001 - một file lỗi mạng không dừng cả lượt; chạy lại sẽ tải tiếp
            print(f"  LỖI {rel}: {type(e).__name__}", file=sys.stderr)
            ok = False
        if ok:
            it.update(status="verified", url=r2.url(it["remote_key"]), uploaded_at=now_iso())
            print(f"  OK {rel}")
        else:
            it["status"] = "upload_failed"
            failed += 1
            print(f"  LỖI {rel}: R2 không khớp kích thước hoặc sha256", file=sys.stderr)
        save_manifest(doc)  # ghi sau từng file: dừng giữa chừng vẫn giữ tiến độ
    print(f"Xong: {len(todo) - failed} đã xác minh, {failed} lỗi")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
