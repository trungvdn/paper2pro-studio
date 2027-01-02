"""Quay thao tác thật trên paper2pro.com cho video vui "Cây nến đỏ" (composition MXH-CayNenDo), từng khung hình một.

    python scripts/mxh/cay-nen-do/quay.py phan-tich --tam <thư mục>            # đoạn phân tích trang VIX
    python scripts/mxh/cay-nen-do/quay.py dat-lenh --tam <thư mục> [--apply]   # Bảng giá -> Đặt lệnh -> xác nhận

Cần một cửa sổ Chrome mở sẵn với `--remote-debugging-port=9377 --user-data-dir=<hồ sơ riêng>`, người dùng tự đăng nhập
trong đó. Script không đọc, không nhập mật khẩu. Mỗi khung hình của video ứng với một lần chụp trang, nên chuyển động mượt
dù máy chụp chậm; con trỏ vẽ sau ở Remotion theo tọa độ trong `<đoạn>.json`.

An toàn:
- Nút Mua, Bán DNSE (tiền thật) ở trang cổ phiếu bị ẩn, mọi yêu cầu ghi tới DNSE bị chặn.
- Nét vẽ chỉ nằm ở cửa sổ quay: yêu cầu lưu nét vẽ được trả lời tại chỗ, không tới máy chủ.
- `dat-lenh` mặc định dừng ở bước xem lại; `--apply` mới bấm Xác nhận đặt lệnh (lệnh giả lập, tiền ảo).
- Số dư, ảnh đại diện được che.
"""

from __future__ import annotations

import argparse
import base64
import json
import math
import re
import shutil
from pathlib import Path

from playwright.sync_api import Locator, Page, sync_playwright

GOC = "https://paper2pro.com"
RONG, CAO, NET = 1280, 2000, 1.75
CHE = """
button[aria-label^="Mua "][aria-haspopup="dialog"], button[aria-label^="Bán "][aria-haspopup="dialog"] { display: none !important; }
button[aria-label^="Tài khoản giả lập"], button[aria-label^="Tài khoản:"] { visibility: hidden !important; }
section[aria-label="Tài khoản giả lập"] dl, section[aria-label="Danh mục và lệnh trong ngày"] [role=tabpanel],
form[aria-label="Đặt lệnh giả lập"] button[title^="Điền khối lượng tối đa"],
section[aria-label="Xác nhận lệnh giả lập"] table td { filter: blur(7px) !important; }
html { scrollbar-width: none !important; } ::-webkit-scrollbar { display: none !important; }
nextjs-portal { display: none !important; }
"""
GAN = """(css) => { let s = document.getElementById('__che');
  if (!s) { s = document.createElement('style'); s.id = '__che'; document.head.appendChild(s); } s.textContent = css; }"""


class May:
    """Máy quay từng khung: mỗi `khung()` chụp trang một lần và ghi chỗ con trỏ."""

    def __init__(self, page: Page, cdp, ra: Path, ten: str) -> None:
        self.p, self.cdp, self.ten = page, cdp, ten
        self.dir = ra / ten
        shutil.rmtree(self.dir, ignore_errors=True)
        self.dir.mkdir(parents=True)
        self.ra = ra
        self.x, self.y = RONG * 0.62, CAO * 0.55
        self.khung_hinh: list[list] = []
        self.su_kien: list[dict] = []
        self.may: list[dict] = []

    @property
    def n(self) -> int:
        return len(self.khung_hinh)

    def khung(self, k: int = 1) -> None:
        for _ in range(k):
            r = self.cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 93, "optimizeForSpeed": True})
            (self.dir / f"{self.n:04d}.jpg").write_bytes(base64.b64decode(r["data"]))
            self.khung_hinh.append([round(self.x, 1), round(self.y, 1), self.p.url.replace("https://", "")])

    def nhin(self, x: float, y: float, z: float) -> None:
        """Gợi ý máy quay từ khung này: tâm (x, y) của trang, độ phóng `z` (1 = vừa bề ngang)."""
        self.may.append({"f": self.n, "x": x, "y": y, "z": z})

    def ghi(self, loai: str, nhan: str = "") -> None:
        self.su_kien.append({"f": self.n, "loai": loai, "nhan": nhan})

    def toi(self, x: float, y: float, k: int = 5, cong: float = 0.08) -> None:
        """Đưa chuột tới (x, y) trong `k` khung, đường hơi cong, chậm dần ở cuối như tay người."""
        x0, y0 = self.x, self.y
        dx, dy = x - x0, y - y0
        for i in range(1, k + 1):
            u = i / k
            e = u * u * u * (10 - 15 * u + 6 * u * u)
            b = math.sin(math.pi * e) * cong
            self.x, self.y = x0 + dx * e - dy * b, y0 + dy * e + dx * b
            self.p.mouse.move(self.x, self.y)
            self.khung()
        self.x, self.y = x, y

    def bam(self, nhan: str = "") -> None:
        self.p.mouse.move(self.x, self.y)
        self.ghi("bam", nhan)
        self.p.mouse.down()
        self.khung()
        self.p.mouse.up()
        self.khung()

    def nut(self, loc: Locator, nhan: str, k: int = 5) -> None:
        b = loc.first.bounding_box(timeout=3000)
        assert b, nhan
        self.toi(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, k)
        self.bam(nhan)

    def diem(self, x: float, y: float, nhan: str, k: int = 5) -> None:
        self.toi(x, y, k)
        self.bam(nhan)

    def go(self, chu: str, moi: int = 1) -> None:
        for c in chu:
            self.ghi("go", c)
            self.p.keyboard.type(c)
            self.khung(moi)

    def xong(self) -> None:
        (self.ra / f"{self.ten}.json").write_text(json.dumps(
            {"khung": self.khung_hinh, "suKien": self.su_kien, "may": self.may}, ensure_ascii=False), encoding="utf-8")
        print(self.ten, self.n, "khung", round(self.n / 30, 1), "giây")


def mo(page: Page, duong: str, cho: str) -> None:
    page.goto(GOC + duong, wait_until="commit", timeout=15_000)
    page.locator(cho).first.wait_for(state="visible", timeout=15_000)
    page.wait_for_timeout(1500)
    page.evaluate(GAN, CHE)


def chan(page: Page) -> None:
    page.route(lambda u: "/drawings" in u, lambda r: r.fulfill(status=204, body="") if r.request.method != "GET" else r.continue_())
    page.route(lambda u: "dnse" in u.lower(), lambda r: r.abort() if r.request.method != "GET" else r.continue_())


def phan_tich(m: May) -> None:
    p = m.p
    mo(p, "/co-phieu/VIX", "[role=tab]")
    p.evaluate("""() => { localStorage.removeItem('wyckoff:pro:indicators'); localStorage.removeItem('wyckoff:pro:columns');
      for (const k of Object.keys(localStorage)) if (k.includes('draw')) localStorage.removeItem(k); }""")
    mo(p, "/co-phieu/VIX", "[role=tab]")

    def nut(ten, **kw):
        return p.get_by_role("button", name=ten, **kw)

    def tab(ten):
        return p.get_by_role("tab", name=ten, exact=True)

    # 1. Toàn cảnh, con trỏ vào khung
    m.nhin(640, 1000, 1.0)
    m.khung(22)
    m.toi(560, 900, 12)
    m.ghi("tua")
    # 2. Rộng biểu đồ, lướt nến
    m.nut(nut("Ẩn Watchlist"), "Ẩn Watchlist", 6)
    p.wait_for_timeout(350)
    m.nhin(430, 1000, 1.45)
    m.toi(140, 1000, 4)
    for i in range(18):
        u = (i + 1) / 18
        m.x, m.y = 140 + 640 * u, 1020 + 260 * math.sin(u * 9) + 120 * u
        p.mouse.move(m.x, m.y)
        m.khung()
    m.ghi("zoom")
    for d in (-260,) * 7 + (260,) * 8:
        p.mouse.wheel(0, d)
        m.khung()
    ve = nut(re.compile("Về|ban đầu|Đặt lại khung"))
    if ve.count():
        ve.first.click()
    # 3. Chỉ báo
    m.nhin(640, 820, 1.55)
    m.nut(nut(re.compile("^Chỉ báo")), "Chỉ báo", 6)
    p.wait_for_timeout(250)
    for ten in ("EMA", "VP", "RSI", "MACD"):
        m.nut(nut(f"Thêm {ten}", exact=True), ten, 5)
        m.khung(2)
    p.keyboard.press("Escape")
    p.wait_for_timeout(500)
    m.nhin(440, 1000, 1.3)
    m.khung(4)
    m.nhin(440, 1760, 1.75)
    m.toi(700, 1790, 6)
    for i in range(10):
        m.x, m.y = 700 - 42 * i, 1790 + 60 * math.sin(i * 0.9)
        p.mouse.move(m.x, m.y)
        m.khung()
    # 4. Vẽ: Trading Range, hỗ trợ, xu hướng, đo biến động
    m.nhin(440, 1050, 1.5)
    m.nut(nut("Vẽ Trading Range"), "Trading Range", 6)
    m.diem(126, 742, "góc", 5)
    m.toi(780, 1438, 11)
    m.bam("góc")
    m.nut(nut("Kẻ đường ngang"), "Hỗ trợ", 6)
    m.diem(520, 1278, "điểm", 5)
    m.nut(nut("Vẽ đường xu hướng"), "Xu hướng", 6)
    m.nhin(450, 960, 1.75)
    m.diem(303, 738, "điểm", 5)
    m.toi(597, 938, 8)
    m.bam("điểm")
    m.nut(nut("Đo biến động"), "Đo biến động", 6)
    m.diem(330, 742, "điểm", 4)
    m.toi(467, 1484, 9)
    m.bam("điểm")
    m.khung(3)
    # 5. Ba quy luật (xem phần Nỗ lực và Động lượng), Mức giá, Sự kiện
    m.nhin(1010, 1150, 1.9)
    m.nut(tab("3 quy luật"), "3 quy luật", 6)
    m.toi(1060, 800, 5)
    m.toi(1120, 940, 8)
    m.khung(3)
    m.nhin(1010, 560, 1.9)
    m.nut(tab("Mức giá"), "Mức giá", 5)
    m.toi(1040, 420, 6)
    m.nut(tab("Sự kiện"), "Sự kiện", 5)
    b = p.get_by_role("tabpanel").first.locator("li button")
    m.nhin(720, 900, 1.15)
    for i in range(min(4, b.count())):
        m.nut(b.nth(i), "Sự kiện", 4)
        m.khung(2)
    # 6. Đa khung
    m.nhin(640, 1000, 1.25)
    m.nut(nut("Đa khung", exact=True), "Đa khung", 7)
    p.wait_for_timeout(1800)
    for x in (320, 640, 960):
        m.toi(x, 1010, 5)
    p.keyboard.press("Escape")
    p.wait_for_timeout(300)
    # 7. Chốt luận điểm: viết lên biểu đồ
    m.nhin(430, 760, 1.85)
    m.nut(nut("Viết chữ"), "Viết chữ", 7)
    m.diem(430, 610, "điểm", 5)
    p.wait_for_timeout(150)
    m.go("Kèo này chắc ăn!")
    p.keyboard.press("Enter")
    p.wait_for_timeout(200)
    m.khung(2)
    m.nut(nut(re.compile("^Cỡ chữ")), "Viết chữ", 4)
    m.nut(nut(re.compile("^Màu chữ")), "Viết chữ", 3)
    p.wait_for_timeout(120)
    m.nut(nut("Màu vàng", exact=True), "Viết chữ", 3)
    m.nhin(500, 640, 2.7)
    m.ghi("hetTua")
    m.toi(610, 690, 10)
    m.khung(22)
    # 8. Sang Đầu tư giả lập, tốc độ thường
    m.nhin(460, 420, 1.5)
    m.nut(p.get_by_role("link", name="Đầu tư giả lập", exact=True), "Đầu tư giả lập", 13)


def dat_lenh(m: May, that: bool) -> None:
    p = m.p
    mo(p, "/dau-tu-gia-lap/bang-gia", "main")
    d = p.get_by_role("dialog", name="Hướng dẫn sử dụng")
    if d.count():
        d.get_by_role("button", name="Đóng hướng dẫn").click()
    p.get_by_role("group", name="Lọc theo nhóm").get_by_role("button", name="HOSE", exact=True).click()
    o = p.get_by_role("searchbox", name="Tìm mã hoặc tên công ty")
    hang = p.locator('tr[data-row="VIX"]')
    b = o.bounding_box()
    m.x, m.y = b["x"] + 190, b["y"] + 120
    m.ghi("vaoBang")
    m.nhin(640, 620, 1.45)
    m.khung(5)
    m.nut(o, "Tìm mã", 7)
    m.go("VIX", 3)
    hang.wait_for(state="visible", timeout=5000)
    p.wait_for_timeout(300)
    m.khung(3)
    m.toi(300, hang.bounding_box()["y"] + 18, 9)
    m.bam("VIX")
    mua = p.get_by_role("button", name="Mua VIX", exact=True)
    mua.wait_for(state="visible", timeout=5000)
    p.wait_for_timeout(500)
    m.nhin(1000, 1800, 1.6)
    m.nut(mua, "Mua VIX", 16)
    f = p.locator("form[aria-label='Đặt lệnh giả lập']")
    f.wait_for(state="visible", timeout=8000)
    p.wait_for_timeout(1800)
    p.evaluate(GAN, CHE)
    # Màn Đặt lệnh: giá 10,20, khối lượng 1.000
    m.ghi("datLenh")
    m.nhin(640, 1000, 1.0)
    m.khung(10)
    m.nhin(975, 560, 2.1)
    gia, kl = f.get_by_label("Giá (nghìn đồng)"), f.get_by_label("Khối lượng (cổ phiếu)")
    assert f.get_by_label("Mã", exact=True).input_value().upper() == "VIX"
    m.nut(gia, "Giá", 10)
    p.keyboard.press("Control+A")
    m.go("10.2", 2)
    m.nut(kl, "Khối lượng", 7)
    p.keyboard.press("Control+A")
    m.go("1000", 3)
    p.wait_for_timeout(900)
    m.khung(6)
    gui = f.get_by_role("button", name="Đặt lệnh Mua", exact=True)
    m.nhin(975, 1840, 2.1)
    m.nut(gui, "Đặt lệnh Mua", 16)
    xem = p.locator("section[aria-label='Xác nhận lệnh giả lập']")
    xem.wait_for(state="visible", timeout=8000)
    p.wait_for_timeout(300)
    chu = xem.inner_text()
    print(re.sub(r"\s+", " ", chu)[:160])
    assert "1.000" in chu and "VIX" in chu and "10.20" in chu and "Tiền ảo" in chu, "phiếu xem lại không đúng lệnh đã duyệt"
    m.nhin(975, 450, 2.1)
    m.khung(14)
    ok = xem.get_by_role("button", name="Xác nhận đặt lệnh", exact=True)
    m.nhin(1000, 1850, 1.95)
    bo = ok.bounding_box()
    m.toi(bo["x"] + bo["width"] / 2, bo["y"] + bo["height"] / 2, 18)
    m.khung(14)                     # do dự trước nút
    if not that:
        print("dry-run: dừng trước nút Xác nhận đặt lệnh, chưa có lệnh nào được gửi")
        return
    m.bam("Xác nhận đặt lệnh")
    p.get_by_text("Đã nhận lệnh mua").first.wait_for(state="visible", timeout=8000)
    m.ghi("daNhan")
    m.khung(20)


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("doan", choices=["phan-tich", "dat-lenh"])
    a.add_argument("--tam", required=True, type=Path)
    a.add_argument("--cong", type=int, default=9377)
    a.add_argument("--apply", action="store_true", help="bấm Xác nhận đặt lệnh giả lập")
    o = a.parse_args()
    with sync_playwright() as pw:
        ctx = pw.chromium.connect_over_cdp(f"http://127.0.0.1:{o.cong}").contexts[0]
        page = next(x for x in ctx.pages if "paper2pro.com" in x.url)
        page.set_default_timeout(4000)
        cdp = ctx.new_cdp_session(page)
        cdp.send("Emulation.setDeviceMetricsOverride", {"width": RONG, "height": CAO, "deviceScaleFactor": NET, "mobile": False})
        chan(page)
        m = May(page, cdp, o.tam, o.doan)
        try:
            phan_tich(m) if o.doan == "phan-tich" else dat_lenh(m, o.apply)
        finally:
            m.xong()


if __name__ == "__main__":
    main()
