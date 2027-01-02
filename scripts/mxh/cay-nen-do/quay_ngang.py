"""Quay bản ngang 16:9 của "Cây nến đỏ" (composition MXH-CayNenDo-Ngang): thấy trọn giao diện Paper2Pro ở màn rộng 1680.

    python scripts/mxh/cay-nen-do/quay_ngang.py phan-tich --tam <thư mục>   # Thị trường -> menu Công cụ -> trang Phương pháp Wyckoff
    python scripts/mxh/cay-nen-do/quay_ngang.py dat-lenh --tam <thư mục>    # Bảng giá -> Đặt lệnh -> xác nhận
    ... --nhap                                                              # chạy thử: 12 khung mới chụp một, đủ để soi bố cục

Cần cửa sổ Chrome như `quay.py` (cổng 9377, người dùng tự đăng nhập). Khác bản dọc: KHÔNG gửi lệnh nào. Yêu cầu đặt lệnh giả lập được
trả lời ngay trong cửa sổ quay, mọi yêu cầu ghi khác tới tài khoản giả lập bị chặn, nên không có gì phải hủy sau khi quay.
"""

from __future__ import annotations

import argparse
import base64
import json
import math
import re
import time
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import Page, sync_playwright

import quay
from quay import GAN, May, chan, mo

quay.RONG, quay.CAO = 1680, 872
NET = 2
TOAN = (840, 436, 1.0)          # toàn cảnh
CHE = quay.CHE + """
section[aria-label="Tài khoản giả lập"] dl { visibility: hidden !important; }
.che-gia { filter: blur(6px) !important; }
[data-chart-box], [data-chart-box]:focus-visible { outline: none !important; box-shadow: none !important; }
"""
# Câu có mục tiêu giá P&F (tab 3 quy luật): mờ ngay khi vừa hiện ra, video không đưa dự đoán giá
CHE_GIA = """() => { if (window.__cheGia) return; window.__cheGia = 1;
  const xet = () => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (n.data.includes('Mục tiêu P&F')) n.parentElement.classList.add('che-gia'); };
  new MutationObserver(xet).observe(document.body, { childList: true, subtree: true, characterData: true }); xet(); }"""
LENH = {"id": 0, "symbol": "VIX", "exchange": "HOSE", "side": "buy", "kind": "LO", "price": 10.2, "limit_price": None, "quantity": 1000, "filled": 0,
        "prior_filled": 0, "done": 0, "remaining": 1000, "status": "pending", "reason": None, "session_date": "2027-01-04", "lock_vnd": 10_215_300, "lock_shares": 0}


class MayNgang(May):
    """Chụp có `clip`: thiếu nó thì lúc chụp ở độ nét 2, Chrome chia đôi tọa độ chuột, menu và vạch chữ thập nhảy sai chỗ."""

    nhap = False

    def khung(self, k: int = 1) -> None:
        vung = {"x": 0, "y": 0, "width": quay.RONG, "height": quay.CAO, "scale": 1}
        for _ in range(k):
            if self.nhap and self.n % 12:
                self.khung_hinh.append([round(self.x, 1), round(self.y, 1), self.p.url.replace("https://", "")])
                continue
            r = self.cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 93, "optimizeForSpeed": True, "captureBeyondViewport": False, "clip": vung})
            (self.dir / f"{self.n:04d}.jpg").write_bytes(base64.b64decode(r["data"]))
            self.khung_hinh.append([round(self.x, 1), round(self.y, 1), self.p.url.replace("https://", "")])

    def viet(self, chu: str, moi: int = 4) -> None:
        """Gõ nhanh `moi` ký tự mỗi khung; xuống dòng bằng Shift+Enter, Enter để xong."""
        for i, dong in enumerate(chu.split("\n")):
            if i:
                self.p.keyboard.press("Shift+Enter")
            for k in range(0, len(dong), moi):
                self.ghi("go", dong[k:k + moi])
                self.p.keyboard.type(dong[k:k + moi])
                self.khung()
        self.p.keyboard.press("Enter")
        self.p.wait_for_timeout(120)
        self.khung()


class Thuoc:
    """Đổi (ngày, giá) sang điểm ảnh của biểu đồ đang hiện. Đo ngoài khung hình: kẻ hai đường ngang rồi hoàn tác để biết thang giá
    (yêu cầu lưu nét vẽ đã bị chặn, chỉ đọc nội dung), rê chuột tìm chỗ đổi nến để biết bề ngang mỗi nến."""

    def __init__(self, m: "MayNgang", khung_gio: str, y1: float = 190, y2: float = 400) -> None:
        p, gui = m.p, []
        nghe = lambda r: gui.append(r.post_data) if "/drawings" in r.url and r.method != "GET" else None  # noqa: E731
        p.on("request", nghe)
        self.ngay = p.evaluate("(tf) => fetch('/api/analysis/VIX?tf=' + tf).then((r) => r.json()).then((d) => d.bars.map((b) => b.t))", khung_gio)
        for y in (y1, y2):
            p.get_by_role("button", name="Kẻ đường ngang").first.click()
            p.mouse.move(700, y)
            p.mouse.down()
            p.mouse.up()
            p.wait_for_timeout(120)
        gia: dict[str, float] = {}
        for _ in range(50):
            p.wait_for_timeout(100)
            for g in gui:
                for n in json.loads(g or "{}").get("put", []):
                    if n["kind"] == "hline":
                        gia[n["id"]] = n["a"]["price"]
            if len(gia) >= 2:
                break
        assert len(gia) == 2, f"không đo được thang giá: {gia}"
        for _ in range(2):
            p.get_by_role("button", name="Hoàn tác nét vẽ").first.click()
            p.wait_for_timeout(120)
        p.get_by_role("button", name="Con trỏ", exact=True).first.click()
        cao, thap = max(gia.values()), min(gia.values())
        self.moi_gia = (y2 - y1) / (cao - thap)
        self.goc_gia = (cao, y1)

        def nen(x: float) -> int:
            p.mouse.move(x, y1)
            p.wait_for_timeout(45)
            d, t, n = re.search(r"(\d\d)/(\d\d)/(\d{4})", p.evaluate("document.querySelector('[data-chart-box]').closest('section').querySelector('b').innerText")).groups()
            return self.ngay.index(f"{n}-{t}-{d}")

        def mep(x: float) -> tuple[float, int]:
            dau = nen(x)
            while (i := nen(x)) == dau:
                x += 1
            return x, i
        (xa, ia), (xb, ib) = mep(260), mep(1380)
        self.rong = (xb - xa) / (ib - ia)
        self.goc_x = (xa - 0.5, ia)
        p.remove_listener("request", nghe)
        p.mouse.move(m.x, m.y)
        p.wait_for_timeout(80)
        print(khung_gio, "mỗi nến", round(self.rong, 2), "px; mỗi đồng giá", round(self.moi_gia, 1), "px")

    def __call__(self, ngay: str, gia: float) -> tuple[float, float]:
        i = next(k for k, t in enumerate(self.ngay) if t >= ngay)
        return self.goc_x[0] + (i - self.goc_x[1] + 0.5) * self.rong, self.goc_gia[1] + (self.goc_gia[0] - gia) * self.moi_gia


def chan_lenh(page: Page) -> None:
    """Không yêu cầu ghi nào của Đầu tư giả lập tới máy chủ, trừ bước kiểm tra lệnh (chỉ tính, không ghi)."""
    def xu_ly(r) -> None:
        duong = urlparse(r.request.url).path.rstrip("/")
        if r.request.method == "GET" or duong == "/api/paper/orders/check":
            r.continue_()
        elif duong == "/api/paper/orders" and r.request.method == "POST":
            r.fulfill(status=200, content_type="application/json", headers={"x-quay": "1"}, body=json.dumps(LENH))
        else:
            r.abort()
    page.route(lambda u: "/api/paper/" in u, xu_ly)


def thu_chan(page: Page) -> None:
    """Gửi thử một lệnh rỗng: phải do cửa sổ quay trả lời, không thì dừng."""
    dau = page.evaluate("fetch('/api/paper/orders', { method: 'POST', body: '{}' }).then((r) => r.headers.get('x-quay'))")
    assert dau == "1", "yêu cầu đặt lệnh chưa bị chặn, dừng"


def ap_che(page: Page) -> None:
    page.evaluate(GAN, CHE)
    page.evaluate(CHE_GIA)
    page.evaluate("document.documentElement.spellcheck = false")      # không gạch chân đỏ dưới chữ đang gõ


def cho_du(page: Page, lau: int = 1500) -> None:
    """Chờ thanh chỉ số và hàng menu hiện đủ rồi mới quay."""
    page.get_by_text("VNINDEX").first.wait_for(state="visible", timeout=30_000)
    page.get_by_role("link", name="Thử thách").first.wait_for(state="visible", timeout=30_000)
    page.wait_for_timeout(lau)
    ap_che(page)


def phan_tich(m: May) -> None:
    p = m.p

    def nut(ten, **kw):
        return p.get_by_role("button", name=ten, **kw)

    def tab(ten):
        return p.get_by_role("tab", name=ten, exact=True)

    mo(p, "/co-phieu/HPG", "[data-chart-box]")  # xóa cột đã cất, chỉ báo, nét vẽ cũ trong cửa sổ quay
    p.evaluate("""() => { for (const k of Object.keys(localStorage)) if (k.includes('draw') || k.startsWith('wyckoff:pro:')) localStorage.removeItem(k); }""")
    mo(p, "/thi-truong", "nav[aria-label=Trang]")
    cho_du(p, 4500)
    # 1. Chậm: trang Thị trường, mở menu Công cụ, chọn Phương pháp Wyckoff
    m.x, m.y = 1040, 470
    m.nhin(*TOAN)
    m.khung(30)
    b = p.get_by_role("link", name="Công cụ", exact=True).first.bounding_box()
    m.toi(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, 26)
    p.wait_for_timeout(250)
    m.khung(9)
    vao = p.get_by_role("link", name="Phương pháp Wyckoff", exact=True).first
    b = vao.bounding_box()
    m.toi(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, 16)
    m.khung(7)
    m.bam("Phương pháp Wyckoff")
    p.wait_for_url("**/co-phieu/HPG*", wait_until="commit", timeout=8000)
    tab("Tổng quan").wait_for(state="visible", timeout=30_000)
    cho_du(p, 2500)
    # 2. Chậm: vào trang Wyckoff (menu mở mã mặc định HPG), tìm VIX trong Watchlist
    m.ghi("trang")
    m.khung(18)
    m.nut(p.get_by_placeholder("Tìm cổ phiếu"), "Tìm cổ phiếu", 18)
    m.khung(2)
    m.go("VIX", 4)
    vix = p.locator("a[href='/co-phieu/VIX']").filter(visible=True).first
    vix.wait_for(timeout=5000)
    p.wait_for_timeout(400)
    m.khung(6)
    m.nut(vix, "VIX", 9)
    p.wait_for_url("**/co-phieu/VIX*", wait_until="commit", timeout=8000)
    p.get_by_role("heading", name="Markdown tiềm năng").or_(p.get_by_text("Công ty Cổ phần Chứng khoán VIX")).first.wait_for(timeout=8000)
    cho_du(p, 2500)
    # Ngắm trọn trang VIX, lướt dọc theo các pha, sang bảng Cấu trúc
    m.ghi("ngam")
    m.khung(26)
    m.toi(430, 560, 16)
    for i in range(44):
        u = (i + 1) / 44
        m.x, m.y = 430 + 690 * u, 560 - 70 * math.sin(u * math.pi * 1.2) + 40 * u
        p.mouse.move(m.x, m.y)
        m.khung()
    m.nhin(1180, 440, 1.15)
    m.toi(1440, 334, 18)
    m.khung(10)
    m.toi(1520, 470, 16)
    m.khung(8)
    m.nhin(*TOAN)
    # 3. Từ đây tua nhanh. Đọc bảng bên phải: ba quy luật, mức giá, sự kiện
    b = tab("3 quy luật").first.bounding_box()
    m.toi(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, 12)
    m.ghi("tua")
    m.nhin(1180, 440, 1.12)
    m.bam("3 quy luật")
    m.khung(3)
    m.toi(1400, 360, 4)
    m.toi(1500, 640, 8)
    m.nut(tab("Mức giá"), "Mức giá", 5)
    m.toi(1500, 380, 4)
    m.nut(tab("Sự kiện"), "Sự kiện", 5)
    b = p.get_by_role("tabpanel").first.locator("li button")
    for i in range(min(5, b.count())):           # chỉ rê qua: bấm vào thì trang để lại vệt sáng ở nến đó
        o = b.nth(i).bounding_box()
        m.toi(o["x"] + 150, o["y"] + o["height"] / 2, 3)
    # 4. Đa khung: ngày, tuần, tháng
    m.nhin(*TOAN)
    m.nut(nut("Đa khung", exact=True), "Đa khung", 6)
    p.get_by_text("Tháng · 1M").first.wait_for(timeout=8000)
    p.wait_for_timeout(350)
    for x in (520, 840, 1160):
        m.toi(x, 330, 5)
        m.khung()
    p.keyboard.press("Escape")
    p.wait_for_timeout(300)
    # 5. Cất hai cột hai bên rồi mở biểu đồ toàn màn hình
    m.nut(nut("Ẩn Watchlist"), "Ẩn Watchlist", 6)
    p.wait_for_timeout(350)
    m.khung(3)
    m.nut(nut("Ẩn cột phân tích"), "Ẩn Watchlist", 7)
    p.wait_for_timeout(350)
    m.khung(3)
    m.nut(nut("Tập trung vào biểu đồ"), "Toàn màn hình", 7)
    p.wait_for_timeout(700)
    m.khung(10)
    # 6. Khung tuần: bối cảnh lớn
    m.nut(p.get_by_role("link", name="1W", exact=True), "Khung tuần", 7)
    p.wait_for_url("**tf=1W*", wait_until="commit", timeout=8000)
    p.wait_for_timeout(2500)
    ap_che(p)
    t = Thuoc(m, "1W")
    m.khung(4)

    def doan(ten: str, nhan: str, a: tuple, b: tuple, k: int = 7) -> None:
        """Chọn công cụ rồi bấm hai điểm."""
        m.nut(nut(ten), nhan, 5)
        m.diem(*a, "điểm", 5)
        m.toi(*b, k)
        m.bam("điểm")

    def chu(cho: tuple, noi: str, nhan: str, moi: int = 4) -> None:
        m.nut(nut("Viết chữ"), nhan, 5)
        m.diem(*cho, "điểm", 5)
        p.wait_for_timeout(120)
        m.viet(noi, moi)

    def mau(ten: str) -> None:
        m.nut(nut(re.compile("^Màu chữ")), "điểm", 3)
        p.wait_for_timeout(120)
        m.nut(nut(f"Màu {ten}", exact=True), "điểm", 2)

    doan("Vẽ đường xu hướng", "Xu hướng tuần", t("2025-10-17", 32.53), t("2026-05-15", 18.91), 8)
    doan("Vẽ đường xu hướng", "Xu hướng tuần", t("2026-05-15", 18.91), t("2026-09-04", 14.65), 6)
    doan("Đo biến động", "Đo sóng tuần", t("2025-10-17", 32.53), t("2026-12-31", 10.2), 8)
    m.nhin(620, 330, 1.2)
    chu(t("2026-02-06", 27.5), "Khung tuần: giảm từ 32,53 về 10,20\nĐã mất hỗ trợ 11,65", "Ghi khung tuần")
    m.nut(nut("Khung nền của chữ"), "điểm", 3)
    mau("vàng")
    m.khung(8)
    # 7. Khung ngày: phóng to thu nhỏ, đi qua từng sự kiện Wyckoff
    m.nhin(*TOAN)
    m.nut(p.get_by_role("link", name="1D", exact=True), "Khung ngày", 8)
    p.wait_for_url(lambda u: "tf=1W" not in u, wait_until="commit", timeout=8000)
    p.wait_for_timeout(2200)
    ap_che(p)
    m.khung(3)
    m.toi(1000, 430, 6)
    m.ghi("zoom")
    for d in (260,) * 6 + (-260,) * 7:
        p.mouse.wheel(0, d)
        m.khung()
    ve = nut("Về khung nhìn ban đầu")
    if ve.count():
        ve.first.click()
    p.wait_for_timeout(300)
    p.mouse.move(m.x, m.y)
    p.locator("[data-chart-box]").focus()
    m.ghi("bam", "Đọc sự kiện")
    for _ in range(5):
        m.ghi("go", "⇧←")
        p.keyboard.press("Shift+ArrowLeft")
        p.wait_for_timeout(120)
        m.khung(6)
    t = Thuoc(m, "1D")
    # 8. Cấu trúc: Trading Range, Ice, nửa vùng, đường cung, đo từng nhịp sóng
    doan("Vẽ Trading Range", "Trading Range", t("2026-07-16", 14.65), t("2026-12-23", 11.175), 11)
    m.nut(nut("Kẻ đường ngang"), "Ice 11,19", 5)
    m.diem(*t("2026-09-22", 11.184), "điểm", 5)
    m.nut(nut("Kẻ đường ngang"), "Nửa vùng 12,92", 5)
    m.diem(*t("2026-10-01", 12.914), "điểm", 5)
    doan("Vẽ đường xu hướng", "Đường cung", t("2026-08-27", 14.65), t("2026-11-10", 13.7), 8)
    doan("Vẽ đường xu hướng", "Đường cung", t("2026-11-10", 13.7), t("2026-12-16", 12.3), 6)
    m.nhin(760, 400, 1.12)
    doan("Đo biến động", "Đo sóng", t("2026-08-27", 14.65), t("2026-10-09", 11), 7)
    doan("Đo biến động", "Đo sóng", t("2026-10-09", 11), t("2026-11-10", 13.7), 6)
    doan("Đo biến động", "Đo sóng", t("2026-11-10", 13.7), t("2026-12-31", 10.2), 7)
    # 9. Ghi chú từng bằng chứng
    m.nhin(640, 560, 1.28)
    chu(t("2026-07-08", 10.72), "Cao trào bán 22/07\nKL 2,38× TB20", "Cao trào bán")
    m.nut(nut("Khung nền của chữ"), "điểm", 3)
    mau("vàng")
    chu(t("2026-10-14", 10.78), "ST: KL 1,53×\ncạn hơn cao trào bán", "Kiểm định đáy")
    m.nhin(*TOAN)
    chu(t("2026-10-30", 15.75), "LPSY 13,70: KL tới 3,3×\nNỗ lực lớn, kết quả nhỏ", "Nỗ lực, kết quả")
    mau("đỏ")
    chu(t("2026-11-26", 10.75), "24/12 phá Ice 11,19\nKL 1,67×, cung áp đảo", "Phá Ice")
    m.khung(6)
    # 10. Chỉ báo đối chiếu: EMA 10/20, EMA 20/50, Volume Profile (đổi 40 mức), RSI, MACD
    m.nhin(840, 400, 1.12)
    m.nut(nut(re.compile("^Chỉ báo")), "Chỉ báo", 6)
    p.wait_for_timeout(250)
    for ten, nhan in (("EMA", "EMA 10/20"), ("EMA", "EMA 20/50"), ("VP", "Volume Profile"), ("RSI", "RSI"), ("MACD", "MACD")):
        m.nut(nut(f"Thêm {ten}", exact=True), nhan, 4)
        m.khung(2)
    m.nut(p.get_by_role("textbox", name=re.compile("^Số mức của VP")), "Volume Profile", 5)
    p.keyboard.press("Control+A")
    m.go("40", 2)
    p.keyboard.press("Enter")
    p.keyboard.press("Escape")
    m.nhin(*TOAN)
    p.wait_for_timeout(1600)
    m.khung(6)
    b = p.get_by_role("separator", name="Chiều cao làn RSI").bounding_box()      # kéo cao làn RSI
    m.toi(900, b["y"] + b["height"] / 2, 6)
    m.ghi("bam", "RSI")
    p.mouse.down()
    m.toi(900, b["y"] - 34, 7, 0)
    p.mouse.up()
    m.khung(2)
    t = Thuoc(m, "1D", 170, 330)
    # 11. Soi từng nến ở hai chỗ quyết định: ba lần khối lượng đầu tháng 11, phiên thủng Ice
    for dau, cuoi, nhan in (("2026-11-04", "2026-11-13", "Soi từng nến"), ("2026-12-22", "2026-12-31", "Soi từng nến")):
        ds = [x for x in t.ngay if dau <= x <= cuoi]
        m.nhin(t(ds[4], 12)[0], 400, 1.3)
        m.toi(*t(ds[0], 12.4 if dau < "2026-12" else 11.6), 7)
        m.ghi("bam", nhan)
        for k, x in enumerate(ds[1:]):
            m.toi(*t(x, (12.4 if dau < "2026-12" else 11.6) - 0.1 * (k % 3)), 3, 0)
    m.nhin(*TOAN)
    m.toi(900, 690, 8)                                                          # dò RSI và MACD
    for i in range(8):
        m.toi(900 + 78 * i, 690 - 16 * math.sin(i * 1.1), 1, 0)
    # 12. Lùi ra ngắm cả bản phân tích rồi chốt
    m.toi(1180, 250, 8)
    m.khung(14)
    chu(t("2026-09-09", 16.25), "Kèo này chắc ăn!", "Ghi kết luận", 1)
    mau("vàng")
    m.nut(nut(re.compile("^Cỡ chữ")), "điểm", 2)
    x, y = t("2026-09-09", 16.25)
    m.nhin(x + 110, y + 90, 1.9)
    m.ghi("hetTua")
    m.toi(x + 330, y + 120, 10)
    m.khung(30)
    m.nhin(*TOAN)
    m.nut(nut("Thoát chế độ tập trung"), "Thu nhỏ", 14)
    p.wait_for_timeout(500)
    m.khung(3)
    # 9. Sang Đầu tư giả lập, tốc độ thường
    m.nhin(*TOAN)
    m.nut(p.get_by_role("link", name="Đầu tư giả lập", exact=True), "Đầu tư giả lập", 15)


def dat_lenh(m: May) -> None:
    p = m.p
    mo(p, "/dau-tu-gia-lap/bang-gia", "nav[aria-label=Trang]")
    o = p.get_by_role("searchbox", name="Tìm mã hoặc tên công ty")
    o.wait_for(state="visible", timeout=10_000)
    d = p.get_by_role("dialog", name="Hướng dẫn sử dụng")
    if d.count():
        d.get_by_role("button", name="Đóng hướng dẫn").click()
    p.get_by_role("group", name="Lọc theo nhóm").get_by_role("button", name="HOSE", exact=True).click()
    cho_du(p, 3000)
    hang = p.locator('tr[data-row="VIX"]')
    m.x, m.y = 700, 430
    m.ghi("trang")
    m.nhin(*TOAN)
    m.khung(16)
    m.nut(o, "Tìm mã", 12)
    m.go("VIX", 3)
    hang.wait_for(state="visible", timeout=5000)
    p.wait_for_timeout(400)
    m.khung(4)
    m.toi(330, hang.bounding_box()["y"] + 18, 12)
    m.bam("VIX")
    mua = p.get_by_role("button", name="Mua VIX", exact=True)
    mua.wait_for(state="visible", timeout=5000)
    p.wait_for_timeout(2500)
    m.khung(4)
    m.nhin(1140, 560, 1.1)
    bo = mua.bounding_box()
    m.toi(bo["x"] + bo["width"] / 2, bo["y"] + bo["height"] / 2, 18)
    m.khung(6)
    m.bam("Mua VIX")
    f = p.locator("form[aria-label='Đặt lệnh giả lập']")
    f.wait_for(state="visible", timeout=10_000)
    cho_du(p, 3500)
    khay = p.get_by_role("button", name="Thu gọn khay dưới")
    for _ in range(2):
        if khay.is_enabled():
            khay.click()
            p.wait_for_timeout(300)
    p.wait_for_timeout(900)
    # Màn Đặt lệnh: toàn cảnh, rồi giá 10,20, khối lượng 1.000
    m.ghi("trang")
    m.ghi("datLenh")
    m.nhin(*TOAN)
    m.khung(30)
    gia, kl = f.get_by_label("Giá (nghìn đồng)"), f.get_by_label("Khối lượng (cổ phiếu)")
    assert f.get_by_label("Mã", exact=True).input_value().upper() == "VIX"
    m.nhin(1300, 430, 1.18)
    m.nut(gia, "Giá", 15)
    p.keyboard.press("Control+A")
    m.go("10.2", 3)
    m.nut(kl, "Khối lượng", 8)
    p.keyboard.press("Control+A")
    m.go("1000", 3)
    p.wait_for_timeout(900)
    m.khung(10)
    m.nhin(1300, 600, 1.18)
    gui = f.get_by_role("button", name="Đặt lệnh Mua", exact=True)
    bo = gui.bounding_box()
    m.toi(bo["x"] + bo["width"] / 2, bo["y"] + bo["height"] / 2, 16)
    m.khung(5)
    m.bam("Đặt lệnh Mua")
    xem = p.locator("section[aria-label='Xác nhận lệnh giả lập']")
    xem.wait_for(state="visible", timeout=8000)
    p.wait_for_timeout(300)
    chu = xem.inner_text()
    print(re.sub(r"\s+", " ", chu)[:160])
    assert "1.000" in chu and "VIX" in chu and "10.20" in chu and "Tiền ảo" in chu, "phiếu xem lại không đúng lệnh"
    m.nhin(1300, 430, 1.18)
    m.khung(26)
    ok = xem.get_by_role("button", name="Xác nhận đặt lệnh", exact=True)
    m.nhin(1300, 600, 1.18)
    bo = ok.bounding_box()
    m.toi(bo["x"] + bo["width"] / 2, bo["y"] + bo["height"] / 2, 18)
    m.khung(16)                     # do dự trước nút
    thu_chan(p)
    m.bam("Xác nhận đặt lệnh")
    p.get_by_text("Đã nhận lệnh mua").first.wait_for(state="visible", timeout=8000)
    p.wait_for_timeout(250)
    m.ghi("daNhan")
    m.khung(26)


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("doan", choices=["phan-tich", "dat-lenh"])
    a.add_argument("--tam", required=True, type=Path)
    a.add_argument("--cong", type=int, default=9377)
    a.add_argument("--nhap", action="store_true")
    o = a.parse_args()
    luc = time.time()
    MayNgang.nhap = o.nhap
    with sync_playwright() as pw:
        ctx = pw.chromium.connect_over_cdp(f"http://127.0.0.1:{o.cong}").contexts[0]
        page = next(x for x in ctx.pages if "paper2pro.com" in x.url)
        page.bring_to_front()
        page.set_default_timeout(5000)
        cdp = ctx.new_cdp_session(page)
        # Chuột thật đi ngang cửa sổ cũng làm đổi trang đang quay: dời cửa sổ ra mép phải, chỉ chừa một dải hẹp
        cua = cdp.send("Browser.getWindowForTarget")["windowId"]
        cdp.send("Browser.setWindowBounds", {"windowId": cua, "bounds": {"windowState": "normal"}})
        cdp.send("Browser.setWindowBounds", {"windowId": cua, "bounds": {"left": page.evaluate("screen.width") - 50, "top": 200}})
        cdp.send("Emulation.setDeviceMetricsOverride", {"width": quay.RONG, "height": quay.CAO, "deviceScaleFactor": 1 if o.nhap else NET, "mobile": False})
        chan(page)
        chan_lenh(page)
        m = MayNgang(page, cdp, o.tam, o.doan)
        try:
            phan_tich(m) if o.doan == "phan-tich" else dat_lenh(m)
        finally:
            m.xong()
            print("quay trong", round(time.time() - luc), "giây")


if __name__ == "__main__":
    main()
