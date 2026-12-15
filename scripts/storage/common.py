"""Phần chung của script lưu trữ: manifest tài nguyên lớn và kết nối Cloudflare R2 (S3 API).

Khóa R2 chỉ đọc từ biến môi trường (.env không commit):
    R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_BASE_URL (tùy chọn)
"""
from __future__ import annotations

import hashlib
import json
import os
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "assets" / "manifest.json"
MANIFEST_VERSION = 1

# Thư mục và đuôi file coi là tài nguyên lớn: không commit, sao lưu lên R2.
KINDS: dict[str, tuple[str, ...]] = {
    "video": (".mp4", ".webm", ".mov"),
    "audio": (".mp3", ".wav", ".m4a"),
    "image": (".png", ".jpg", ".jpeg", ".webp"),
}
SCAN_DIRS = ("out", "public", "assets/characters", "assets/illustrations")
IMAGE_MIN_BYTES = 1_000_000     # ảnh nhỏ hơn 1 MB vẫn commit vào Git (logo, icon, minh họa nhẹ)


def load_env(path: Path = ROOT / ".env") -> None:
    """Đọc .env đơn giản (KEY=VALUE) vào os.environ nếu chưa có; không in giá trị."""
    if not path.is_file():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def sha256(path: Path, chunk: int = 1 << 20) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while b := f.read(chunk):
            h.update(b)
    return h.hexdigest()


def kind_of(path: Path) -> str | None:
    ext = path.suffix.lower()
    for kind, exts in KINDS.items():
        if ext in exts:
            return kind
    return None


def is_large_asset(path: Path) -> bool:
    kind = kind_of(path)
    if kind is None:
        return False
    if kind == "image":
        return path.stat().st_size >= IMAGE_MIN_BYTES
    return True


def scan(root: Path = ROOT) -> list[Path]:
    out: list[Path] = []
    for d in SCAN_DIRS:
        base = root / d
        if base.is_dir():
            out += [p for p in base.rglob("*") if p.is_file() and ".work" not in p.parts and is_large_asset(p)]
    return sorted(out)


def remote_key(rel: str, digest: str) -> str:
    """Khóa trên R2 gắn mã băm: mỗi phiên bản một khóa, không ghi đè bản cũ."""
    p = Path(rel)
    return f"studio/{p.parent.as_posix()}/{p.stem}.{digest[:12]}{p.suffix}".replace("//", "/")


def now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def load_manifest(path: Path = MANIFEST) -> dict[str, Any]:
    if path.is_file():
        return json.loads(path.read_text(encoding="utf-8"))
    return {"version": MANIFEST_VERSION, "assets": {}}


def save_manifest(doc: dict[str, Any], path: Path = MANIFEST) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    doc["assets"] = dict(sorted(doc["assets"].items()))
    path.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


@dataclass
class R2:
    client: Any
    bucket: str
    public_base: str

    def head(self, key: str) -> dict[str, Any] | None:
        from botocore.exceptions import ClientError
        try:
            return self.client.head_object(Bucket=self.bucket, Key=key)
        except ClientError as e:
            if e.response.get("Error", {}).get("Code") in ("404", "NoSuchKey", "NotFound"):
                return None
            raise

    def verified(self, key: str, size: int, digest: str) -> bool:
        h = self.head(key)
        return bool(h) and h["ContentLength"] == size and h.get("Metadata", {}).get("sha256") == digest

    def url(self, key: str) -> str:
        return f"{self.public_base.rstrip('/')}/{key}" if self.public_base else f"r2://{self.bucket}/{key}"


def connect_r2() -> R2:
    load_env()
    missing = [k for k in ("R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET") if not os.environ.get(k)]
    if missing:
        raise SystemExit(f"Thiếu biến môi trường: {', '.join(missing)} (xem .env.example)")
    import boto3  # chỉ cần khi chạy thật: pip install -r requirements.txt
    client = boto3.client(
        "s3",
        endpoint_url=f"https://{os.environ['R2_ACCOUNT_ID']}.r2.cloudflarestorage.com",
        aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
        region_name="auto",
        # mạng chập chờn khi tải video lớn: thử lại nhiều lần, chờ lâu hơn
        config=__import__("botocore.config", fromlist=["Config"]).Config(
            retries={"max_attempts": 10, "mode": "adaptive"}, connect_timeout=30, read_timeout=120),
    )
    return R2(client, os.environ["R2_BUCKET"], os.environ.get("R2_PUBLIC_BASE_URL", ""))


def human(n: float) -> str:
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024:
            return f"{n:.1f} {unit}"
        n /= 1024
    return f"{n:.1f} TB"
