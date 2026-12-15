from pathlib import Path

import build_manifest
import cleanup_local
from common import is_large_asset, remote_key


def _file(root: Path, rel: str, data: bytes) -> Path:
    p = root / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes(data)
    return p


def test_khoa_r2_gan_ma_bam():
    assert remote_key("out/tap-1.mp4", "abcdef0123456789") == "studio/out/tap-1.abcdef012345.mp4"


def test_anh_nho_khong_tinh_la_tai_nguyen_lon(tmp_path):
    assert not is_large_asset(_file(tmp_path, "a.png", b"x" * 10))
    assert is_large_asset(_file(tmp_path, "a.mp3", b"x"))
    assert not is_large_asset(_file(tmp_path, "a.tsx", b"x"))


def test_manifest_tang_phien_ban_khi_doi_noi_dung(tmp_path):
    doc = {"version": 1, "assets": {}}
    f = _file(tmp_path, "out/a.mp4", b"v1")
    assert build_manifest.update(doc, [f], tmp_path) == [f"mới v1 out/a.mp4 (2.0 B)"]
    assert build_manifest.update(doc, [f], tmp_path) == []
    f.write_bytes(b"v2!")
    build_manifest.update(doc, [f], tmp_path)
    it = doc["assets"]["out/a.mp4"]
    assert it["version"] == 2 and it["status"] == "local" and it["previous"][0]["version"] == 1


def test_cleanup_khong_xoa_file_chua_sao_luu_hoac_da_doi(tmp_path):
    a = _file(tmp_path, "out/a.mp4", b"a")
    b = _file(tmp_path, "out/b.mp4", b"b")
    c = _file(tmp_path, "public/c.mp3", b"c")
    doc = {"version": 1, "assets": {}}
    build_manifest.update(doc, [a, b, c], tmp_path)
    for rel in doc["assets"]:
        doc["assets"][rel]["status"] = "verified"
    doc["assets"]["out/b.mp4"]["status"] = "local"
    ok, keep = cleanup_local.candidates(doc, "renders", tmp_path)
    assert ok == ["out/a.mp4"]          # c nằm ngoài phạm vi mặc định, b chưa sao lưu
    assert any("out/b.mp4" in k for k in keep)
    a.write_bytes(b"sua")
    ok, _ = cleanup_local.candidates(doc, "renders", tmp_path)
    assert ok == []


def test_restore_missing_lists_only_verified_absent(tmp_path):
    import restore_assets
    (tmp_path / "public").mkdir()
    (tmp_path / "public/a.mp3").write_bytes(b"abc")
    doc = {"assets": {
        "public/a.mp3": {"status": "verified", "size": 3},       # có trên máy
        "public/b.mp3": {"status": "verified", "size": 5},       # đã dọn -> cần tải
        "public/c.mp3": {"status": "local", "size": 5},          # chưa sao lưu -> không tải được
        "out/d.mp4": {"status": "verified", "size": 9},          # ngoài --only
    }}
    assert restore_assets.missing(doc, "public/", tmp_path) == ["public/b.mp3"]
