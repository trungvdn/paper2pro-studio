import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Paper2ProLogo } from "../../components/Paper2ProLogo";
import { FONT_FAMILY } from "../../theme";
import MOC from "../../../public/mxh/cay-nen-do/moc.json";

/**
 * Video vui "Cây nến đỏ": thao tác thật trên paper2pro.com (quay từng khung bằng `scripts/mxh/cay-nen-do/quay.py`), phân tích tua nhanh,
 * đặt lệnh giả lập, khoảng lặng, rồi một cây nến đỏ vẽ thêm rơi xuyên trang web và tràn màn hình. Kịch bản: `scripts/mxh/cay-nen-do/kich-ban.md`.
 * Thanh địa chỉ do video vẽ, địa chỉ lấy đúng từ trang đang quay.
 */

const { soKhung: N, moc: M } = MOC;
export const CAY_NEN_DO_KHUNG = M.het;
const THU = "mxh/cay-nen-do/";
const TRANG = { w: 1280, h: 2000 };            // cỡ trang lúc quay (px CSS)
const THANH = 232;                             // cao của thanh trình duyệt
const KH = { w: 1080, h: 1920 - THANH };       // khung nội dung trang
const S0 = KH.w / TRANG.w;
/** Nến cuối trên biểu đồ màn Đặt lệnh và chỗ cây nến vẽ thêm (px CSS của trang) */
const NEN = { x: 661.8, y: 1437, rong: 3.2 };
const DO = "#F87171";
const TOI = "#0E1014";
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type May = { x: number; y: number; z: number };

/** Đường máy quay: đuổi theo gợi ý của `quay.py`, kéo nhẹ về phía con trỏ, có quán tính. Tính một lần cho mọi khung. */
const DUONG: May[] = (() => {
  const ra: May[] = [];
  let s: May = { ...MOC.may[0] }, v: May = { x: 0, y: 0, z: 0 }, k = 0;
  for (let f = 0; f < N; f++) {
    while (k + 1 < MOC.may.length && MOC.may[k + 1].f <= f) k++;
    const g = MOC.may[k], [cx, cy] = MOC.khung[f] as number[];
    const keo = g.z > 1.05 ? 0.14 : 0;
    const d: May = { x: g.x + (cx - g.x) * keo, y: g.y + (cy - g.y) * keo, z: g.z };
    const buoc = (a: number, b: number, c: number) => (a + (b - c) * 0.045) * 0.66;
    v = { x: buoc(v.x, d.x, s.x) , y: buoc(v.y, d.y, s.y), z: buoc(v.z, d.z, s.z) };
    s = { x: s.x + v.x * 1.6, y: s.y + v.y * 1.6, z: s.z + v.z * 1.6 };
    ra.push(s);
  }
  return ra;
})();

const Z_LANG = 2.9;
const mayO = (f: number): May => {
  const a = DUONG[Math.min(f, N - 1)];
  if (f < N) return a;
  const u = interpolate(f, [M.lang, M.nhich - 6], [0, 1], { ...kep, easing: Easing.inOut(Easing.cubic) });
  const z = a.z * Math.pow(Z_LANG / a.z, u);
  return { x: a.x + (NEN.x - 40 - a.x) * u, y: a.y + (NEN.y + 60 - a.y) * u, z };
};
/** Kéo quá đáy trang tối đa chừng này px: nút ở đáy trang lên khỏi vùng TikTok đặt chữ. */
const QUA_DAY = 510;
/** Đổi px CSS của trang sang px video; giữ khung nhìn nằm trong trang. */
const chieu = (c: May) => {
  const s = S0 * c.z;
  const giu = (v: number, khung: number, trang: number, qua = 0) => Math.min(0, Math.max(khung - trang * s - qua, v));
  return { s, tx: giu(KH.w / 2 - c.x * s, KH.w, TRANG.w), ty: giu(KH.h / 2 - c.y * s, KH.h, TRANG.h, QUA_DAY) };
};

/* ---------- Thanh trình duyệt ---------- */

export const Khoa: React.FC<{ co: number; mau: string }> = ({ co, mau }) => (
  <svg width={co} height={co} viewBox="0 0 24 24" fill="none" stroke={mau} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <rect x={5} y={11} width={14} height={9} rx={2} /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const ThanhTrinhDuyet: React.FC<{ diaChi: string; sang: number }> = ({ diaChi, sang }) => {
  const [mien, ...con] = diaChi.split("/");
  return (
    <div style={{ position: "absolute", inset: "0 0 auto 0", height: THANH, background: "#1D2027", borderBottom: "2px solid #2C3038", fontFamily: FONT_FAMILY }}>
      <div style={{ position: "absolute", left: 28, top: 26, height: 72, width: 470, borderRadius: "20px 20px 0 0", background: "#2A2E37", display: "flex", alignItems: "center", gap: 16, padding: "0 22px" }}>
        <Img src={staticFile("brand/logo-paper2pro-mark.png")} style={{ height: 40 }} />
        <span style={{ color: "#F2F4F8", fontSize: 32, fontWeight: 700 }}>Paper2Pro</span>
        <span style={{ marginLeft: "auto", color: "#8C93A3", fontSize: 34 }}>×</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 98, bottom: 0, background: "#2A2E37", display: "flex", alignItems: "center", padding: "0 28px", gap: 26 }}>
        <svg width={88} height={44} viewBox="0 0 88 44" fill="none" stroke="#B9BFCC" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round"><path d="M34 22H8M18 11 7 22l11 11" /><path d="M54 22h26M70 11l11 11-11 11" stroke="#626A7A" /></svg>
        <div style={{ flex: 1, height: 88, borderRadius: 44, background: "#14171D", boxShadow: `0 0 0 ${3 + sang * 3}px rgba(45,212,191,${0.25 + sang * 0.75})`, display: "flex", alignItems: "center", gap: 18, padding: "0 32px", overflow: "hidden", whiteSpace: "nowrap" }}>
          <Khoa co={38} mau="#2DD4BF" />
          <span style={{ fontSize: 48, fontWeight: 700, color: "#fff", letterSpacing: -0.5, overflow: "hidden", textOverflow: "ellipsis" }}>{mien}<span style={{ color: "#8C93A3", fontWeight: 500 }}>{con.length ? `/${con.join("/")}` : ""}</span></span>
        </div>
      </div>
    </div>
  );
};

/* ---------- Con trỏ ---------- */

export const ConTro: React.FC<{ x: number; y: number; nhan: number; mo?: number }> = ({ x, y, nhan, mo = 1 }) => (
  <svg width={66} height={66} viewBox="0 0 24 24" style={{ position: "absolute", left: x - 11, top: y - 5.5, opacity: mo, transform: `scale(${1 - nhan * 0.16})`, transformOrigin: "17% 8%", filter: "drop-shadow(0 4px 6px rgba(0,0,0,.55))" }}>
    <path d="M4 2 L4 19 L8.6 14.8 L11.6 21.4 L14.4 20.2 L11.4 13.7 L17.6 13.7 Z" fill="#fff" stroke="#111" strokeWidth={1.3} strokeLinejoin="round" />
  </svg>
);

const BAM = MOC.suKien.filter((s) => s.loai === "bam");
const khungCua = (loai: string) => MOC.suKien.find((s) => s.loai === loai)?.f ?? 0;
/** Lúc mở tab 3 quy luật: che câu có mục tiêu giá P&F, video không đưa dự đoán giá */
const bamCua = (nhan: string) => BAM.find((s) => s.nhan === nhan)?.f ?? 0;
const QUY_LUAT = [bamCua("3 quy luật"), bamCua("Mức giá") + 2];
const TUA = khungCua("tua"), HET_TUA = khungCua("hetTua"), DAT = khungCua("datLenh");

/* ---------- Lớp chữ đoạn phân tích ---------- */

const MoDau: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const vao = spring({ frame: f + 5, fps, config: { damping: 15, stiffness: 190 } });
  const ra = interpolate(f, [TUA + 2, TUA + 9], [1, 0], kep);
  return (
    <div style={{ position: "absolute", left: 60, right: 150, top: 1180, opacity: ra, transform: `translateY(${(1 - vao) * 90}px) rotate(-1.5deg)`, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 92, lineHeight: 1.14, color: "#0B0C10" }}>
      {["Phân tích thật kỹ", "rồi mới mua"].map((d, i) => (
        <div key={d}><span style={{ display: "inline-block", background: i ? "#fff" : "#FACC15", padding: "6px 30px 12px", borderRadius: 14, marginTop: i ? -6 : 0 }}>{d}</span></div>
      ))}
    </div>
  );
};

const BO_QUA = new Set(["điểm", "góc"]);
const TEN: Record<string, string> = { "Ẩn Watchlist": "Mở rộng biểu đồ", VP: "Volume Profile", "Hỗ trợ": "Kẻ đường ngang", "Viết chữ": "Ghi kết luận" };
const BUOC = BAM.filter((s) => s.f >= TUA && s.f <= HET_TUA);

const DoTuTin: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const qua = BUOC.filter((s) => s.f <= f);
  const day = f >= HET_TUA;
  const pt = day ? 100 : Math.round(8 + (qua.length / BUOC.length) * 91);
  const ten = [...qua].reverse().find((s) => !BO_QUA.has(s.nhan))?.nhan ?? "Bắt đầu";
  const vao = spring({ frame: f - TUA - 8, fps, config: { damping: 16, stiffness: 200 } });
  const ra = interpolate(f, [HET_TUA + 30, HET_TUA + 38], [1, 0], kep);
  const nay = day ? spring({ frame: f - HET_TUA, fps, config: { damping: 8, stiffness: 260 } }) : 0;
  return (
    <div style={{ position: "absolute", left: 50, top: 1330, width: 850, boxSizing: "border-box", padding: "24px 32px 30px", borderRadius: 28, background: "rgba(12,14,19,.93)", border: `3px solid ${day ? "#FACC15" : "#2F3541"}`, boxShadow: "0 18px 50px rgba(0,0,0,.55)", opacity: vao * ra, transform: `translateY(${(1 - vao) * 60}px) scale(${1 + nay * 0.04})`, fontFamily: FONT_FAMILY }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <span style={{ color: "#fff", fontSize: 46, fontWeight: 700 }}>Độ tự tin</span>
        <span style={{ color: "#FACC15", fontSize: 76, lineHeight: 1, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{pt}%</span>
      </div>
      <div style={{ height: 22, borderRadius: 11, background: "#262B35", marginTop: 16, overflow: "hidden" }}><div style={{ width: `${pt}%`, height: "100%", borderRadius: 11, background: "#FACC15" }} /></div>
      <div style={{ color: "#B9BFCC", fontSize: 36, fontWeight: 500, marginTop: 14 }}>{day ? "Chắc như đinh đóng cột" : `✓ ${TEN[ten] ?? ten}`}</div>
    </div>
  );
};

const TuaNhanh: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [TUA, TUA + 4, HET_TUA - 2, HET_TUA + 2], [0, 1, 1, 0], kep);
  return (
    <div style={{ position: "absolute", left: 50, top: THANH + 34, opacity: mo, display: "flex", alignItems: "center", gap: 16, background: "rgba(12,14,19,.9)", borderRadius: 18, padding: "12px 26px", fontFamily: FONT_FAMILY, fontSize: 42, fontWeight: 700, color: "#fff" }}>
      <svg width={62} height={38} viewBox="0 0 62 38" fill="#FACC15">{[0, 30].map((x, i) => <path key={x} d={`M${x} 3 L${x + 28} 19 L${x} 35 Z`} opacity={Math.floor(f / 4) % 2 === i ? 1 : 0.35} />)}</svg>
      Tua nhanh
    </div>
  );
};

/* ---------- Cây nến rơi ---------- */

const SAU = 7000;
/** Mẩu nến nhú ra dưới nhãn lệnh mua trước khi rơi (px) */
const NHU = 58;
const TANG = [
  { d: 760, ten: "Hỗ trợ 1", mau: "#2DD4BF" }, { d: 1620, ten: "Hỗ trợ 2", mau: "#2DD4BF" }, { d: 2640, ten: "Hỗ trợ cứng", mau: "#FACC15" },
  { d: 3900, ten: "Tầng hầm B3", mau: "#B9BFCC" }, { d: 5450, ten: "Lõi Trái Đất", mau: "#FF9F45" },
];
const doSau = (f: number) => {
  if (f < M.nhich) return 0;
  if (f < M.roi) return NHU - 14 * interpolate(f, [M.nhich, M.nhich + 4], [1, 0], kep);
  return NHU + SAU * Math.pow(interpolate(f, [M.roi, M.lut], [0, 1], kep), 1.75);
};
/** Khung mà đầu nến chạm từng tầng */
const CHAM = TANG.map((t) => { let f = M.roi; while (f < M.lut && doSau(f) < t.d) f++; return f; });
const rungO = (f: number) => {
  let r = 0;
  for (const c of CHAM) if (f >= c) r += 26 * Math.exp(-(f - c) / 3.2);
  if (f >= M.lut) r += 46 * Math.exp(-(f - M.lut) / 5);
  return [(random(`x${f}`) - 0.5) * 2 * r, (random(`y${f}`) - 0.5) * 2 * r];
};

const Tang: React.FC<{ y: number; i: number; x: number; rong: number }> = ({ y, i, x, rong }) => {
  const f = useCurrentFrame(), t = TANG[i], vo = f - CHAM[i], gay = vo >= 0;
  const ho = gay ? rong / 2 + 26 + vo * 5 : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080 }}>
      <svg width={1080} height={400} style={{ position: "absolute", top: -200, overflow: "visible" }}>
        <path d={`M0 200 H${x - ho}`} stroke={t.mau} strokeWidth={9} strokeDasharray="34 16" transform={gay ? `rotate(${Math.min(vo * 1.6, 14)} 0 200)` : undefined} />
        <path d={`M${x + ho} 200 H1080`} stroke={t.mau} strokeWidth={9} strokeDasharray="34 16" transform={gay ? `rotate(${-Math.min(vo * 1.6, 14)} 1080 200)` : undefined} />
        {gay && Array.from({ length: 14 }, (_, k) => {
          const g = random(`g${i}${k}`) * Math.PI * 2, v = 9 + random(`v${i}${k}`) * 26;
          return <rect key={k} x={x + Math.cos(g) * v * vo} y={200 + Math.sin(g) * v * vo - 10 * vo + vo * vo * 0.9} width={22} height={12} fill={t.mau} opacity={Math.max(0, 1 - vo / 16)} transform={`rotate(${vo * 25} ${x + Math.cos(g) * v * vo} ${200 + Math.sin(g) * v * vo})`} />;
        })}
      </svg>
      <span style={{ position: "absolute", left: 56, top: -104, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 74, color: t.mau, whiteSpace: "nowrap", textShadow: "0 4px 18px rgba(0,0,0,.9)", transform: gay ? `rotate(${Math.min(vo * 1.6, 14)}deg)` : undefined, transformOrigin: "0 100%" }}>{t.ten}</span>
    </div>
  );
};

/* ---------- Kết ---------- */

export const Ket: React.FC<{ ngo?: number; ket?: number; veThem?: string }> = ({ ngo = M.ngo, ket = M.ket, veThem = "Cây nến cuối" }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const o = f - ngo, k = f - ket;
  const hien = (tre: number) => spring({ frame: k - tre, fps, config: { damping: 15, stiffness: 180 } });
  if (k < 0) {
    return o < 8 ? null : (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 330, color: "#fff" }}>
        <span style={{ transform: `translateY(-90px) rotate(${interpolate(o, [8, 46], [-3, 3], kep)}deg)` }}>Ơ…</span>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, color: "#fff" }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 470, textAlign: "center", fontWeight: 900, fontSize: 148, lineHeight: 1.1, transform: `scale(${0.8 + hien(0) * 0.2})`, opacity: Math.min(1, hien(0) * 2) }}>May mà là<br />tiền ảo</div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 890, borderRadius: 44, background: TOI, padding: "56px 40px 60px", display: "flex", flexDirection: "column", alignItems: "center", gap: 40, boxShadow: "0 30px 80px rgba(90,10,10,.5)", transform: `translateY(${(1 - hien(16)) * 160}px)`, opacity: Math.min(1, hien(16) * 2) }}>
        <Paper2ProLogo height={128} />
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#1D2027", borderRadius: 60, padding: "20px 44px", boxShadow: "0 0 0 4px #2DD4BF" }}><Khoa co={50} mau="#2DD4BF" /><span style={{ fontSize: 68, fontWeight: 700 }}>paper2pro.com</span></div>
        <span style={{ fontSize: 42, fontWeight: 500, color: "#D5DAE4" }}>Tập đầu tư bằng tiền ảo trước đã</span>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1420, textAlign: "center", textWrap: "balance", fontSize: 34, lineHeight: 1.4, fontWeight: 700, color: "#4A0F10", opacity: Math.min(1, hien(26)) }}>Video vui. {veThem} là vẽ thêm, không phải giá thật của VIX. Không phải khuyến nghị đầu tư.</div>
    </AbsoluteFill>
  );
};

/* ---------- Cả video ---------- */

export const CayNenDo: React.FC<{ vungAnToan?: boolean }> = ({ vungAnToan = false }) => {
  const f = useCurrentFrame();
  const quay = f < N;
  const c = chieu(mayO(f));
  const [cx, cy, dc] = MOC.khung[Math.min(f, N - 1)] as number[];
  const truoc = f > 1 && quay ? (MOC.khung[f - 1] as number[]) : null;
  const bamGan = BAM.reduce((a, s) => (s.f <= f ? Math.max(a, s.f) : a), -99);
  const nhan = interpolate(f - bamGan, [0, 1, 5], [1, 1, 0], kep);
  const sau = doSau(f);
  const troi = Math.max(0, sau - 560);                       // trang trôi lên để đầu nến luôn trong khung
  const [rx, ry] = rungO(f);
  const nx = c.tx + NEN.x * c.s, ny = THANH + c.ty + NEN.y * c.s - troi;
  const lut = interpolate(f, [M.lut, M.lut + 9], [0, 1], { ...kep, easing: Easing.in(Easing.cubic) });
  const rong = NEN.rong * c.s + interpolate(f, [M.roi, M.lut], [0, 190], kep) + lut * 2400;
  const dayTrang = THANH + c.ty + TRANG.h * c.s - troi;
  const noiBat = interpolate(f, [4, 12, TUA, TUA + 10], [0, 1, 1, 0], kep);
  const tat = interpolate(f, [M.lang, M.lang + 14], [0, 1], kep);
  const chuyen = interpolate(Math.abs(f - khungCua("vaoBang")), [0, 4], [1, 0], kep);

  return (
    <AbsoluteFill style={{ background: TOI }}>
      {f < M.ngo && (
        <AbsoluteFill style={{ transform: `translate(${rx}px, ${ry}px)` }}>
          {/* Lòng đất dưới trang web */}
          {troi > 0 && <div style={{ position: "absolute", left: -60, right: -60, top: dayTrang, height: 7000, background: "linear-gradient(#1A140F 0%, #2A1B12 28%, #4A2413 55%, #A13A12 80%, #FF7A1A 100%)" }} />}
          <div style={{ position: "absolute", left: 0, top: THANH, width: KH.w, height: KH.h, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: TRANG.w, height: TRANG.h, transformOrigin: "0 0", transform: `translate(${c.tx}px, ${c.ty - troi}px) scale(${c.s})`, filter: tat ? `saturate(${1 - tat * 0.45}) brightness(${1 - tat * 0.12})` : undefined }}>
              {quay ? <OffthreadVideo src={staticFile(`${THU}quay.mp4`)} muted style={{ width: TRANG.w, height: TRANG.h }} /> : <Img src={staticFile(`${THU}cuoi.jpg`)} style={{ width: TRANG.w, height: TRANG.h }} />}
              {f >= QUY_LUAT[0] && f <= QUY_LUAT[1] && <div style={{ position: "absolute", left: 940, top: 486, width: 304, height: 66, backdropFilter: "blur(7px)" }} />}
            </div>
            {chuyen > 0 && <AbsoluteFill style={{ background: "#fff", opacity: chuyen * 0.5 }} />}
          </div>
          {f >= M.roi && TANG.map((t, i) => { const y = ny + t.d; return y > -300 && y < 2200 ? <Tang key={t.ten} y={y} i={i} x={nx} rong={rong} /> : null; })}
          {f < M.roi + 6 && (
            <div style={{ position: "absolute", left: 0, top: THANH, width: KH.w, height: KH.h, overflow: "hidden" }}>
              {truoc && f < HET_TUA && f > TUA && <ConTro x={c.tx + ((truoc[0] + cx) / 2) * c.s} y={c.ty + ((truoc[1] + cy) / 2) * c.s} nhan={0} mo={0.3} />}
              {quay && f - bamGan < 9 && <div style={{ position: "absolute", left: c.tx + cx * c.s - 60, top: c.ty + cy * c.s - 60, width: 120, height: 120, boxSizing: "border-box", borderRadius: 60, border: "7px solid #2DD4BF", transform: `scale(${0.3 + (f - bamGan) * 0.13})`, opacity: 1 - (f - bamGan) / 9 }} />}
              <ConTro x={c.tx + cx * c.s} y={c.ty + cy * c.s} nhan={quay ? nhan : 0} />
            </div>
          )}
        </AbsoluteFill>
      )}
      {f < M.ngo && <ThanhTrinhDuyet diaChi={MOC.diaChi[dc].split("?")[0]} sang={noiBat} />}
      {f >= M.nhich && f < M.ngo && (
        <div style={{ position: "absolute", left: nx - rong / 2 + rx, top: lut ? -300 : ny + ry, width: rong, height: lut ? ny + sau + 300 + lut * 1400 : sau, background: DO, boxShadow: f >= M.roi ? "0 0 90px rgba(248,113,111,.55)" : undefined }} />
      )}
      {f >= M.ngo && <AbsoluteFill style={{ background: DO }} />}
      {f < TUA + 10 && <MoDau />}
      {f > TUA && f < HET_TUA + 3 && <TuaNhanh />}
      {f > TUA + 8 && f < HET_TUA + 38 && <DoTuTin />}
      {f >= M.ngo && <Ket />}
      <Sequence from={0}><Audio src={staticFile(`${THU}am-thanh.wav`)} /></Sequence>
      {vungAnToan && <div style={{ position: "absolute", left: 0, top: 130, width: 960, height: 1420, border: "4px dashed #0f0" }} />}
    </AbsoluteFill>
  );
};
