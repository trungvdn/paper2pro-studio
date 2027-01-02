import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Paper2ProLogo } from "../../components/Paper2ProLogo";
import { FONT_FAMILY } from "../../theme";
import { ConTro, Khoa } from "./CayNenDo";
import { BieuDoRoi, CHUOI0, HET_CHUOI, NEN } from "./BieuDoRoi";
import { TaiKhoan } from "./TaiKhoan";
import MOC from "../../../public/mxh/cay-nen-do-ngang/moc.json";

/**
 * "Cây nến đỏ" bản ngang 16:9: thấy trọn giao diện Paper2Pro. Mở đầu chậm, từ menu vào trang Phương pháp Wyckoff, rồi mới tua nhanh.
 * Chữ phụ (Tua nhanh, Độ tự tin) nằm trên thanh trình duyệt, không che trang. Quay bằng `scripts/mxh/cay-nen-do/quay_ngang.py`.
 */

export const { soKhung: N, moc: M } = MOC;
export const CAY_NEN_DO_NGANG_KHUNG = M.het;
export const CAY_NEN_DO_NGANG_CO = { width: 1920, height: 1080 };
export const THU = "mxh/cay-nen-do-ngang/";
export const TRANG = { w: 1680, h: 872 };             // cỡ trang lúc quay (px CSS)
const THANH = 84;                              // cao của thanh trình duyệt
const KH = { w: 1920, h: 1080 - THANH };       // khung nội dung trang
const S0 = KH.w / TRANG.w;
const DO = "#F87171", TOI = "#0E1014", VANG = "#FACC15", NGOC = "#2DD4BF";
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type May = { x: number; y: number; z: number };

/** Đường máy quay: đuổi theo gợi ý của script quay, có quán tính; tính một lần cho mọi khung. */
const DUONG: May[] = (() => {
  const ra: May[] = [];
  let s: May = { ...MOC.may[0] }, v: May = { x: 0, y: 0, z: 0 }, k = 0;
  for (let f = 0; f < N; f++) {
    while (k + 1 < MOC.may.length && MOC.may[k + 1].f <= f) k++;
    const d = MOC.may[k];
    const buoc = (a: number, b: number, c: number) => (a + (b - c) * 0.032) * 0.68;
    v = { x: buoc(v.x, d.x, s.x), y: buoc(v.y, d.y, s.y), z: buoc(v.z, d.z, s.z) };
    s = { x: s.x + v.x * 1.5, y: s.y + v.y * 1.5, z: s.z + v.z * 1.5 };
    ra.push(s);
  }
  return ra;
})();

/** Sau lúc quay: tiến vào vùng nến mới (nến cuối hơi lệch phải, dưới đồng hồ), lách theo cú rơi, rồi dồn vào chỗ cây nến cao trào mở ra */
const mayO = (f: number): May => {
  const a = DUONG[Math.min(f, N - 1)];
  if (f < N) return a;
  const em = Easing.inOut(Easing.cubic), di = (p: May, q: May, u: number): May => ({ x: p.x + (q.x - p.x) * u, y: p.y + (q.y - p.y) * u, z: p.z * Math.pow(q.z / p.z, u) });
  const ngam = di({ x: 880, y: 604, z: 2.02 }, { x: 884, y: 618, z: 2.14 }, interpolate(f, [CHUOI0, HET_CHUOI], [0, 1], kep));
  const vao = di(a, ngam, interpolate(f, [M.lang, CHUOI0 - 4], [0, 1], { ...kep, easing: em }));
  return di(vao, { x: NEN.x, y: NEN.y + 20, z: 2.4 }, interpolate(f, [HET_CHUOI - 6, M.nhich + 14], [0, 1], { ...kep, easing: em }));
};
/** Đổi px CSS của trang sang px video; khung nhìn không ra ngoài trang, riêng khoảng lặng cho lố đáy để nến nằm giữa màn hình. */
const chieu = (c: May, f: number) => {
  const s = S0 * c.z, qua = interpolate(f, [HET_CHUOI - 6, M.nhich + 14], [0, 500], { ...kep, easing: Easing.inOut(Easing.cubic) });
  const giu = (v: number, khung: number, trang: number, them = 0) => Math.min(0, Math.max(khung - trang * s - them, v));
  return { s, tx: giu(KH.w / 2 - c.x * s, KH.w, TRANG.w), ty: giu(KH.h / 2 - c.y * s, KH.h, TRANG.h, qua) };
};

export const BAM = MOC.suKien.filter((s) => s.loai === "bam");
export const khungCua = (loai: string) => MOC.suKien.find((s) => s.loai === loai)?.f ?? 0;
export const TUA = khungCua("tua"), HET_TUA = khungCua("hetTua");
export const CHUYEN = MOC.suKien.filter((s) => s.loai === "trang").map((s) => s.f);

/* ---------- Thanh trình duyệt ---------- */

const BO_QUA = new Set(["điểm", "góc"]);
const TEN: Record<string, string> = { "Ẩn Watchlist": "Mở rộng biểu đồ", "Ice 11,19": "Kẻ Ice 11,19" };
const BUOC = BAM.filter((s) => s.f >= TUA && s.f <= HET_TUA);
/** Phần trăm tự tin và tên bước vừa xong ở khung `f` */
export const tuTin = (f: number) => {
  const qua = BUOC.filter((s) => s.f <= f), ten = [...qua].reverse().find((s) => !BO_QUA.has(s.nhan))?.nhan;
  return f >= HET_TUA ? { pt: 100, chu: "Chắc như đinh đóng cột" } : { pt: Math.round(8 + (qua.length / BUOC.length) * 91), chu: ten ? `✓ ${TEN[ten] ?? ten}` : "" };
};

const DoTuTin: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  if (f < TUA || f > HET_TUA + 44) return null;
  const day = f >= HET_TUA, { pt, chu } = tuTin(f);
  const vao = spring({ frame: f - TUA, fps, config: { damping: 16, stiffness: 200 } });
  const ra = interpolate(f, [HET_TUA + 36, HET_TUA + 44], [1, 0], kep);
  const to = day ? spring({ frame: f - HET_TUA, fps, config: { damping: 10, stiffness: 190 } }) : 0;   // đủ 100%: thẻ bung to
  return (
    <div style={{ position: "absolute", right: 20, top: 8, width: 500, height: 68, transformOrigin: "100% 0", transform: `translateY(${(1 - vao) * -60}px) scale(${1 + to * 0.62})`, opacity: vao * ra, boxSizing: "border-box", padding: "8px 18px 0", borderRadius: 16, background: "#12151B", border: `2px solid ${day ? VANG : "#3A4150"}`, boxShadow: day ? "0 18px 50px rgba(0,0,0,.6)" : undefined, fontFamily: FONT_FAMILY }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 32, whiteSpace: "nowrap" }}>
        <span style={{ color: "#fff", fontSize: 24, fontWeight: 700 }}>Độ tự tin</span>
        <span style={{ color: "#A8AFBD", fontSize: 20, fontWeight: 500, flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>{chu}</span>
        <span style={{ color: VANG, fontSize: 32, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{pt}%</span>
      </div>
      <div style={{ height: 9, borderRadius: 5, background: "#2B313D", marginTop: 5, overflow: "hidden" }}><div style={{ width: `${pt}%`, height: "100%", borderRadius: 5, background: VANG }} /></div>
    </div>
  );
};

const TuaNhanh: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [TUA, TUA + 4, HET_TUA - 2, HET_TUA + 2], [0, 1, 1, 0], kep);
  return (
    <div style={{ position: "absolute", right: 544, top: 16, height: 52, opacity: mo, display: "flex", alignItems: "center", gap: 12, fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 700, color: "#fff" }}>
      <svg width={42} height={26} viewBox="0 0 62 38" fill={VANG}>{[0, 30].map((x, i) => <path key={x} d={`M${x} 3 L${x + 28} 19 L${x} 35 Z`} opacity={Math.floor(f / 4) % 2 === i ? 1 : 0.35} />)}</svg>
      Tua nhanh
    </div>
  );
};

const ThanhTrinhDuyet: React.FC<{ diaChi: string; sang: number }> = ({ diaChi, sang }) => {
  const [mien, ...con] = diaChi.split("/");
  return (
    <div style={{ position: "absolute", inset: "0 0 auto 0", height: THANH, background: "#23272F", borderBottom: "1px solid #343A46", boxSizing: "border-box", fontFamily: FONT_FAMILY }}>
      <Img src={staticFile("brand/logo-paper2pro-mark.png")} style={{ position: "absolute", left: 26, top: 21, height: 42 }} />
      <svg width={84} height={40} viewBox="0 0 88 44" fill="none" stroke="#B9BFCC" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 96, top: 22 }}><path d="M34 22H8M18 11 7 22l11 11" /><path d="M54 22h26M70 11l11 11-11 11" stroke="#626A7A" /></svg>
      <div style={{ position: "absolute", left: 206, top: 12, width: 900, height: 60, boxSizing: "border-box", borderRadius: 30, background: "#12151B", boxShadow: `0 0 0 ${2 + sang * 2}px rgba(45,212,191,${0.25 + sang * 0.75})`, display: "flex", alignItems: "center", gap: 14, padding: "0 24px", whiteSpace: "nowrap" }}>
        <Khoa co={28} mau={NGOC} />
        <span style={{ fontSize: 35, fontWeight: 700, color: "#fff", letterSpacing: -0.3 }}>{mien}<span style={{ color: "#8C93A3", fontWeight: 500 }}>{con.length ? `/${con.join("/")}` : ""}</span></span>
      </div>
      <TuaNhanh />
      <DoTuTin />
    </div>
  );
};

/* ---------- Câu mở đầu ---------- */

export const HET_MO = (BAM[0]?.f ?? 60) - 14;
const MoDau: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const vao = spring({ frame: f + 4, fps, config: { damping: 15, stiffness: 170 } });
  const ra = interpolate(f, [HET_MO - 10, HET_MO], [1, 0], kep);
  return (
    <div style={{ position: "absolute", left: 72, bottom: 64, opacity: ra, transform: `translateY(${(1 - vao) * 70}px) rotate(-1.2deg)`, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 78, lineHeight: 1.14, color: "#0B0C10" }}>
      {["Phân tích thật kỹ", "rồi mới mua"].map((d, i) => (
        <div key={d}><span style={{ display: "inline-block", background: i ? "#fff" : VANG, padding: "4px 28px 10px", borderRadius: 14, marginTop: i ? -6 : 0, boxShadow: "0 14px 40px rgba(0,0,0,.45)" }}>{d}</span></div>
      ))}
    </div>
  );
};

/* ---------- Đồng hồ: đếm từ lúc lệnh được nhận, rơi theo khi nến lao ---------- */

const NHAN = khungCua("daNhan");
/** `trai`, `tren`: góc trên trái (px video); `tranh`: né sang trái bao nhiêu lúc cao trào */
export const DongHo: React.FC<{ trai?: number; tren?: number; tranh?: number }> = ({ trai = 610, tren = THANH + 42, tranh = 570 }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  if (f < NHAN || f >= M.lut) return null;
  const s = (f - NHAN) / fps, du = s % 1, roi = Math.max(0, f - M.roi - 7);
  const vao = spring({ frame: f - NHAN, fps, config: { damping: 15, stiffness: 190 } });
  const gap = interpolate(f, [CHUOI0 + 30, CHUOI0 + 110], [0, 1], kep);            // giá bắt đầu rơi: chuyển dần sang đỏ
  const mau = gap === 0 ? "#fff" : `rgb(255,${Math.round(255 - 117 * gap)},${Math.round(255 - 117 * gap)})`;
  const dap = Math.exp(-du * 9) * (s >= 1 ? 1 : 0);                              // nảy nhẹ ở mỗi giây
  const ne = interpolate(f, [HET_CHUOI - 6, M.nhich + 14], [0, tranh], { ...kep, easing: Easing.inOut(Easing.cubic) });   // né sang trái, chừa chỗ cho cú rơi
  const so = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
  return (
    <div style={{ position: "absolute", left: trai - ne, top: tren, width: 700, height: 196, boxSizing: "border-box", borderRadius: 32, background: "rgba(14,16,20,.93)", border: `3px solid ${gap < 0.5 ? "#3A4150" : DO}`, boxShadow: "0 26px 70px rgba(0,0,0,.6)", display: "flex", alignItems: "center", gap: 30, padding: "0 36px", fontFamily: FONT_FAMILY, opacity: Math.min(1, vao * 2),
      transform: `translateY(${(1 - vao) * -120 + roi * roi * 1.5}px) rotate(${Math.min(roi * 2.1, 60)}deg) scale(${1 + dap * 0.035})`, transformOrigin: "50% 50%" }}>
      <svg width={138} height={150} viewBox="0 0 138 150" fill="none" style={{ flex: "none" }}>
        <path d="M57 6h24M69 6v14M114 30l9 9" stroke={VANG} strokeWidth={9} strokeLinecap="round" />
        <circle cx={69} cy={84} r={57} fill="#1B1F27" stroke={VANG} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M69 ${i % 3 ? 38 : 36}v${i % 3 ? 6 : 12}`} stroke="#8C93A3" strokeWidth={i % 3 ? 3 : 5} strokeLinecap="round" transform={`rotate(${i * 30} 69 84)`} />)}
        <path d="M69 94V47" stroke={mau} strokeWidth={7} strokeLinecap="round" transform={`rotate(${du * 360} 69 84)`} />
        <circle cx={69} cy={84} r={7} fill={VANG} />
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 34, fontWeight: 600, color: "#C4CAD6", whiteSpace: "nowrap" }}>Từ lúc đặt lệnh</div>
        <div style={{ display: "flex", alignItems: "baseline", marginTop: 12, fontWeight: 900, color: mau, fontVariantNumeric: "tabular-nums", letterSpacing: -2 }}>
          <span style={{ fontSize: 112 }}>{so}</span><span style={{ fontSize: 66, opacity: 0.8 }}>,{String(Math.floor(du * 100)).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
};

/* ---------- Cây nến rơi: ba nhịp lấy từ moc.json (ghep.py), am_thanh.py đọc cùng số nên khớp tiếng ---------- */

const SAU = 4900, NHIP = MOC.nhip as number[][], HET_NHIP = NHIP[NHIP.length - 1][1];
export const TANG = [{ ten: "Hỗ trợ 1", mau: NGOC }, { ten: "Hỗ trợ 2", mau: NGOC }, { ten: "Hỗ trợ cứng", mau: VANG }, { ten: "Tầng hầm B3", mau: "#B9BFCC" }, { ten: "Lõi Trái Đất", mau: "#FF9F45" }]
  .map((t, i) => ({ ...t, d: MOC.tang[i] }));
export const doSau = (f: number) => {
  if (f < M.nhich) return 0;
  if (f < M.roi) return interpolate(f - M.nhich, NHIP.map((n) => n[0]), NHIP.map((n) => n[1]), { ...kep, easing: Easing.inOut(Easing.quad) });
  return HET_NHIP + SAU * Math.pow(interpolate(f, [M.roi, M.lut], [0, 1], kep), 1.75);
};
/** Giá thấp nhất đã chạm: phần dưới thân là bóng nến */
export const thapNhat = (f: number) => NHIP.reduce((a, n) => (M.nhich + n[0] <= f ? Math.max(a, n[1]) : a), doSau(f));

const CHAM = TANG.map((t) => { let f = M.roi; while (f < M.lut && doSau(f) < t.d) f++; return f; });
export const rungO = (f: number) => {
  let r = 0;
  for (const c of CHAM) if (f >= c) r += 22 * Math.exp(-(f - c) / 3.2);
  if (f >= M.lut) r += 40 * Math.exp(-(f - M.lut) / 5);
  return [(random(`x${f}`) - 0.5) * 2 * r, (random(`y${f}`) - 0.5) * 2 * r];
};

export const Tang: React.FC<{ y: number; i: number; x: number; rong: number; ngang?: number; le?: number; co?: number }> = ({ y, i, x, rong, ngang = 1920, le = 110, co = 72 }) => {
  const f = useCurrentFrame(), t = TANG[i], vo = f - CHAM[i], gay = vo >= 0;
  const ho = gay ? rong / 2 + 26 + vo * 6 : 0, goc = gay ? Math.min(vo * 1.1, 9) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: ngang }}>
      <svg width={ngang} height={400} style={{ position: "absolute", top: -200, overflow: "visible" }}>
        <path d={`M0 200 H${x - ho}`} stroke={t.mau} strokeWidth={8} strokeDasharray="34 16" transform={`rotate(${goc} 0 200)`} />
        <path d={`M${x + ho} 200 H${ngang}`} stroke={t.mau} strokeWidth={8} strokeDasharray="34 16" transform={`rotate(${-goc} ${ngang} 200)`} />
        {gay && Array.from({ length: 18 }, (_, k) => {
          const g = random(`g${i}${k}`) * Math.PI * 2, v = 10 + random(`v${i}${k}`) * 30, px = x + Math.cos(g) * v * vo, py = 200 + Math.sin(g) * v * vo - 10 * vo + vo * vo * 0.9;
          return <rect key={k} x={px} y={py} width={22} height={12} fill={t.mau} opacity={Math.max(0, 1 - vo / 16)} transform={`rotate(${vo * 25} ${px} ${py})`} />;
        })}
      </svg>
      <span style={{ position: "absolute", left: le, top: -24 - co, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: co, color: t.mau, whiteSpace: "nowrap", textShadow: "0 4px 18px rgba(0,0,0,.9)", transform: `rotate(${goc}deg)`, transformOrigin: `${-le}px 100%` }}>{t.ten}</span>
    </div>
  );
};

/* ---------- Kết: câu chốt bên trái, cửa sổ Paper2Pro bên phải ---------- */

const Ket: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const o = f - M.ngo, k = f - M.ket;
  const hien = (tre: number) => spring({ frame: k - tre, fps, config: { damping: 16, stiffness: 150 } });
  if (k < 0) {
    return o < 8 ? null : (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 320, color: "#fff" }}>
        <span style={{ transform: `translateY(-30px) rotate(${interpolate(o, [8, 46], [-3, 3], kep)}deg)` }}>Ơ…</span>
      </AbsoluteFill>
    );
  }
  const cua = hien(10), rw = 1030, rh = (rw * TRANG.h) / TRANG.w;
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, color: "#fff" }}>
      <div style={{ position: "absolute", left: 96, top: 216, fontWeight: 900, fontSize: 122, lineHeight: 1.08, transform: `scale(${0.85 + hien(0) * 0.15})`, transformOrigin: "0 50%", opacity: Math.min(1, hien(0) * 2) }}>May mà là<br />tiền ảo</div>
      <div style={{ position: "absolute", left: 96, top: 548, width: 640, boxSizing: "border-box", borderRadius: 34, background: TOI, padding: "36px 40px 34px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26, boxShadow: "0 24px 60px rgba(90,10,10,.45)", transform: `translateY(${(1 - hien(20)) * 110}px)`, opacity: Math.min(1, hien(20) * 2) }}>
        <Paper2ProLogo height={86} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, background: "#1D2027", borderRadius: 50, padding: "14px 34px", boxShadow: `0 0 0 3px ${NGOC}` }}><Khoa co={42} mau={NGOC} /><span style={{ fontSize: 56, fontWeight: 700 }}>paper2pro.com</span></div>
        <span style={{ fontSize: 33, fontWeight: 500, color: "#D5DAE4" }}>Tập đầu tư bằng tiền ảo trước đã</span>
      </div>
      <div style={{ position: "absolute", left: 824, top: 206, width: rw, perspective: 2200, opacity: Math.min(1, cua * 2) }}>
        <div style={{ borderRadius: 20, overflow: "hidden", background: "#23272F", boxShadow: "0 50px 110px rgba(70,8,8,.6), 0 0 0 2px rgba(255,255,255,.14)", transform: `translateX(${(1 - cua) * 240}px) rotateY(${-9 + interpolate(k, [10, 130], [0, 4], kep)}deg)`, transformOrigin: "0 50%" }}>
          <div style={{ height: 46, display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((m) => <span key={m} style={{ width: 15, height: 15, borderRadius: 8, background: m }} />)}
            <span style={{ marginLeft: 14, flex: 1, height: 30, borderRadius: 15, background: "#12151B", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", fontSize: 18, fontWeight: 700 }}><Khoa co={15} mau={NGOC} />paper2pro.com</span>
          </div>
          <div style={{ position: "relative", width: rw, height: rh, overflow: "hidden" }}>
            <Img src={staticFile(`${THU}wyckoff.jpg`)} style={{ display: "block", width: rw, height: rh }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: TRANG.w, height: TRANG.h, transformOrigin: "0 0", transform: `scale(${rw / TRANG.w})` }}><TaiKhoan /></div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 96, right: 96, bottom: 52, fontSize: 27, fontWeight: 700, color: "#4A0F10", opacity: Math.min(1, hien(28)) }}>Video vui. Cú rơi sau khi đặt lệnh là vẽ thêm, không phải giá thật của VIX. Không phải khuyến nghị đầu tư.</div>
    </AbsoluteFill>
  );
};

/* ---------- Cả video ---------- */

export const CayNenDoNgang: React.FC = () => {
  const f = useCurrentFrame();
  const quay = f < N;
  const c = chieu(mayO(f), f);
  const [cx, cy, dc] = MOC.khung[Math.min(f, N - 1)] as number[];
  const truoc = f > TUA && f < HET_TUA ? (MOC.khung[f - 1] as number[]) : null;
  const bamGan = BAM.reduce((a, s) => (s.f <= f ? Math.max(a, s.f) : a), -99);
  const nhan = interpolate(f - bamGan, [0, 1, 5], [1, 1, 0], kep);
  const sau = doSau(f);
  const nx = c.tx + NEN.x * c.s, ny0 = THANH + c.ty + NEN.y * c.s;
  const troi = f < M.roi ? 0 : Math.max(0, ny0 + sau - interpolate(f, [M.roi, M.roi + 26], [1000, 800], kep));  // trang trôi lên để đầu nến luôn trong khung
  const [rx, ry] = rungO(f);
  const ny = ny0 - troi;
  const lut = interpolate(f, [M.lut, M.lut + 9], [0, 1], { ...kep, easing: Easing.in(Easing.cubic) });
  const rong = NEN.rong * c.s + interpolate(f, [M.roi, M.lut], [0, 210], kep) + lut * 4200;
  const dayTrang = THANH + c.ty + TRANG.h * c.s - troi;
  const sang = Math.max(interpolate(f, [4, 14, HET_MO, HET_MO + 10], [0, 1, 1, 0], kep), ...CHUYEN.map((g) => interpolate(f, [g - 1, g + 4, g + 26, g + 38], [0, 1, 1, 0], kep)));
  const tat = interpolate(f, [M.lang, M.lang + 14, CHUOI0 - 16, CHUOI0 - 4, M.nhich, M.nhich + 16], [0, 1, 1, 0, 0, 1], kep);
  const chuyen = Math.max(0, ...CHUYEN.map((g) => interpolate(f, [g - 1, g, g + 7], [0, 1, 0], kep)));

  return (
    <AbsoluteFill style={{ background: TOI }}>
      {f < M.ngo && (
        <AbsoluteFill style={{ transform: `translate(${rx}px, ${ry}px)` }}>
          <div style={{ position: "absolute", left: -60, right: -60, top: dayTrang, height: 5200, background: "linear-gradient(#1A140F 0%, #2A1B12 28%, #4A2413 55%, #A13A12 80%, #FF7A1A 100%)" }} />
          <div style={{ position: "absolute", left: 0, top: THANH, width: KH.w, height: KH.h, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: TRANG.w, height: TRANG.h, transformOrigin: "0 0", transform: `translate(${c.tx}px, ${c.ty - troi}px) scale(${c.s})`, filter: tat ? `saturate(${1 - tat * 0.45}) brightness(${1 - tat * 0.12})` : undefined }}>
              {quay ? <OffthreadVideo src={staticFile(`${THU}quay.mp4`)} muted style={{ width: TRANG.w, height: TRANG.h }} /> : <Img src={staticFile(`${THU}cuoi.jpg`)} style={{ width: TRANG.w, height: TRANG.h }} />}
              <TaiKhoan f={f} />
            </div>
            {f >= CHUOI0 - 12 && (
              <div style={{ position: "absolute", left: 0, top: 0, width: TRANG.w, height: TRANG.h, transformOrigin: "0 0", transform: `translate(${c.tx}px, ${c.ty - troi}px) scale(${c.s})`, opacity: interpolate(f, [CHUOI0 - 12, CHUOI0 - 4], [0, 1], kep) }}><BieuDoRoi f={f} sau={sau / c.s} /></div>
            )}
            {chuyen > 0 && <AbsoluteFill style={{ background: TOI, opacity: chuyen * 0.85 }} />}
          </div>
          {f >= M.nhich + 24 && TANG.map((t, i) => { const y = ny + t.d; return y > -250 && y < 1330 ? <Tang key={t.ten} y={y} i={i} x={nx} rong={rong} /> : null; })}
          {f < M.roi && (
            <div style={{ position: "absolute", left: 0, top: THANH, width: KH.w, height: KH.h, overflow: "hidden" }}>
              {truoc && <ConTro x={c.tx + ((truoc[0] + cx) / 2) * c.s} y={c.ty + ((truoc[1] + cy) / 2) * c.s} nhan={0} mo={0.3} />}
              {quay && f - bamGan < 9 && <div style={{ position: "absolute", left: c.tx + cx * c.s - 46, top: c.ty + cy * c.s - 46, width: 92, height: 92, boxSizing: "border-box", borderRadius: 46, border: `5px solid ${NGOC}`, transform: `scale(${0.3 + (f - bamGan) * 0.13})`, opacity: 1 - (f - bamGan) / 9 }} />}
              <ConTro x={c.tx + cx * c.s} y={c.ty + cy * c.s} nhan={quay ? nhan : 0} />
            </div>
          )}
        </AbsoluteFill>
      )}
      {f < M.ngo && <ThanhTrinhDuyet diaChi={MOC.diaChi[dc].split("?")[0]} sang={sang} />}
      <DongHo />
      {f >= M.nhich && f < M.roi && <div style={{ position: "absolute", left: nx - 1.5, top: ny, width: 3, height: thapNhat(f), background: DO }} />}
      {f >= M.nhich && f < M.ngo && (
        <div style={{ position: "absolute", left: nx - rong / 2 + rx, top: lut ? -300 : ny + ry, width: rong, height: lut ? ny + sau + 300 + lut * 1400 : sau, background: DO, boxShadow: f >= M.roi ? "0 0 90px rgba(248,113,111,.55)" : undefined }} />
      )}
      {f >= M.ngo && <AbsoluteFill style={{ background: DO }} />}
      {f < HET_MO && <MoDau />}
      {f >= M.ngo && <Ket />}
      <Audio src={staticFile(`${THU}am-thanh.wav`)} />
    </AbsoluteFill>
  );
};
