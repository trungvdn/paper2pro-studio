import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY } from "../../theme";
import { BieuDoRoi, CHUOI0, HET_CHUOI, NEN } from "./BieuDoRoi";
import { ConTro, Ket, ThanhTrinhDuyet } from "./CayNenDo";
import { BAM, CHUYEN, DongHo, doSau, HET_MO, HET_TUA, M, N, rungO, Tang, TANG, thapNhat, THU, TRANG, TUA, tuTin } from "./CayNenDoNgang";
import { TaiKhoan } from "./TaiKhoan";
import MOC from "../../../public/mxh/cay-nen-do-ngang/moc.json";

/**
 * "Cây nến đỏ" bản dọc 9:16, dùng chung bản quay, mốc thời gian và âm thanh với bản ngang. Nửa trên là trọn giao diện, nửa dưới là kính phóng
 * đi theo con trỏ. Lệnh vừa nhận thì nửa trên thu lại, biểu đồ chiếm cả màn hình cho cú rơi.
 */

export const CAY_NEN_DO_DOC_KHUNG = M.het;
const W = 1080, THANH = 232;
const S_TOAN = W / TRANG.w, CAO_TOAN = Math.round(TRANG.h * S_TOAN), CAO_DAI = 118;
const DAY_AN_TOAN = 1550;                                 // dưới mức này TikTok đặt chữ
const DO = "#F87171", TOI = "#0E1014", VANG = "#FACC15", NGOC = "#2DD4BF";
const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const em = Easing.inOut(Easing.cubic);

/** Điểm `p` của trang (px CSS) nằm tại điểm `q` của video, phóng `s` lần */
type Kinh = { px: number; py: number; qx: number; qy: number; s: number };
const doi = (k: Kinh) => ({ s: k.s, tx: k.qx - k.px * k.s, ty: k.qy - k.py * k.s });

const caoToan = (f: number) => CAO_TOAN * interpolate(f, [M.lang, CHUOI0 - 14], [1, 0], { ...kep, easing: em });
const caoDai = (f: number) => CAO_DAI * interpolate(f, [TUA - 4, TUA + 10, HET_TUA + 44, HET_TUA + 56], [0, 1, 1, 0], { ...kep, easing: em });
const dinhKinh = (f: number) => THANH + caoToan(f) + caoDai(f);

/**
 * Kính phóng đi theo con trỏ, làm mượt hai phía nên không trễ, không giật. Con trỏ ghé thanh công cụ bên trái để lấy bút thì kính đứng yên trên biểu đồ,
 * đang gõ ghi chú thì kính dừng hẳn ở đó (lệch phải một chút vì chữ chạy từ con trỏ sang phải).
 */
const S_KINH = 1.62, CHOT = BAM.filter((b) => b.f < HET_TUA).pop()?.f ?? HET_TUA;
const GO = MOC.suKien.filter((e) => e.loai === "go" && e.f > TUA && e.f < CHOT).map((e) => e.f);
const KINH: Kinh[] = (() => {
  const dich = Array.from({ length: N }, (_, f) => {
    const [x, y] = MOC.khung[f] as number[], chot = f >= CHOT && f < HET_TUA + 40;
    const go = GO.some((g) => f >= g - 3 && f <= g + 9);
    return chot ? { x: 690, y: 250, s: 2.5, w: 3 } : go ? { x: x + 70, y, s: S_KINH, w: 5 } : { x, y, s: S_KINH, w: x < 70 && f > TUA && f < HET_TUA ? 0.02 : 1 };
  });
  return dich.map((_, f) => {
    let w = 0, x = 0, y = 0, s = 0;
    for (let g = Math.max(0, f - 45); g <= Math.min(N - 1, f + 45); g++) {
      const d = dich[g], h = Math.exp(-((g - f) ** 2) / (2 * 13 ** 2)) * d.w;
      w += h; x += d.x * h; y += d.y * h; s += d.s * h;
    }
    return { px: x / w, py: y / w, qx: W / 2, qy: 0, s: s / w };
  });
})();
const kinhO = (f: number): Kinh => {
  const k = KINH[Math.min(f, N - 1)], dinh = dinhKinh(Math.min(f, N - 1)), { s } = k;
  const kx = W / 2 / s, px = Math.min(TRANG.w - kx, Math.max(kx, k.px)), qy = dinh + (DAY_AN_TOAN - dinh) * 0.5;
  // không lộ mép trên trang; mép dưới chỉ kéo lên tới trên vùng chữ của TikTok
  const ty = Math.min(dinh, Math.max(DAY_AN_TOAN + 20 - TRANG.h * s, qy - k.py * s));
  const quay: Kinh = { px, py: k.py, qx: W / 2, qy: ty + k.py * s, s };
  if (f < N) return quay;
  const tron = (a: Kinh, b: Kinh, u: number): Kinh => ({ px: a.px + (b.px - a.px) * u, py: a.py + (b.py - a.py) * u, qx: a.qx + (b.qx - a.qx) * u, qy: a.qy + (b.qy - a.qy) * u, s: a.s * Math.pow(b.s / a.s, u) });
  const ngam: Kinh = { px: 912, py: 281, qx: W / 2, qy: 506, s: interpolate(f, [CHUOI0, HET_CHUOI], [1.96, 2.04], kep) };
  const vao = tron(quay, ngam, interpolate(f, [M.lang, CHUOI0 - 4], [0, 1], { ...kep, easing: em }));
  return tron(vao, { px: NEN.x, py: NEN.y, qx: W / 2, qy: 962, s: 2.5 }, interpolate(f, [HET_CHUOI - 6, M.nhich + 14], [0, 1], { ...kep, easing: em }));
};

const Trang: React.FC<{ s: number; tx: number; ty: number; loc?: string }> = ({ s, tx, ty, loc }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: TRANG.w, height: TRANG.h, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})`, filter: loc }}>
    {useCurrentFrame() < N ? <OffthreadVideo src={staticFile(`${THU}quay.mp4`)} muted style={{ width: TRANG.w, height: TRANG.h }} /> : <Img src={staticFile(`${THU}cuoi.jpg`)} style={{ width: TRANG.w, height: TRANG.h }} />}
    <TaiKhoan f={useCurrentFrame()} />
  </div>
);

/** Dải giữa hai nửa: tua nhanh, bước vừa xong, độ tự tin */
const DaiTuTin: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), { pt, chu } = tuTin(f), day = f >= HET_TUA;
  const nay = day ? spring({ frame: f - HET_TUA, fps, config: { damping: 8, stiffness: 240 } }) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: dinhKinh(f) - CAO_DAI, width: W, height: CAO_DAI, boxSizing: "border-box", padding: "14px 36px 0", background: day ? "#2B2410" : "#171B22", borderTop: "2px solid #2F3541", borderBottom: "2px solid #2F3541", fontFamily: FONT_FAMILY }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, height: 62, whiteSpace: "nowrap" }}>
        {!day && <svg width={52} height={32} viewBox="0 0 62 38" fill={VANG} style={{ flex: "none" }}>{[0, 30].map((x, i) => <path key={x} d={`M${x} 3 L${x + 28} 19 L${x} 35 Z`} opacity={Math.floor(f / 4) % 2 === i ? 1 : 0.35} />)}</svg>}
        <span style={{ color: "#fff", fontSize: 40, fontWeight: 700 }}>Độ tự tin</span>
        <span style={{ color: day ? "#fff" : "#B9BFCC", fontSize: 34, fontWeight: 500, flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>{chu}</span>
        <span style={{ color: VANG, fontSize: 60, fontWeight: 900, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + nay * 0.16})`, transformOrigin: "100% 50%" }}>{pt}%</span>
      </div>
      <div style={{ height: 16, borderRadius: 8, background: "#2B313D", marginTop: 6, overflow: "hidden" }}><div style={{ width: `${pt}%`, height: "100%", borderRadius: 8, background: VANG }} /></div>
    </div>
  );
};

const MoDau: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const vao = spring({ frame: f + 5, fps, config: { damping: 15, stiffness: 190 } });
  return (
    <div style={{ position: "absolute", left: 60, top: 1200, opacity: interpolate(f, [HET_MO - 10, HET_MO], [1, 0], kep), transform: `translateY(${(1 - vao) * 90}px) rotate(-1.5deg)`, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 92, lineHeight: 1.14, color: "#0B0C10" }}>
      {["Phân tích thật kỹ", "rồi mới mua"].map((d, i) => (
        <div key={d}><span style={{ display: "inline-block", background: i ? "#fff" : VANG, padding: "6px 30px 12px", borderRadius: 14, marginTop: i ? -6 : 0, boxShadow: "0 14px 40px rgba(0,0,0,.45)" }}>{d}</span></div>
      ))}
    </div>
  );
};

export const CayNenDoDoc: React.FC<{ vungAnToan?: boolean }> = ({ vungAnToan = false }) => {
  const f = useCurrentFrame(), quay = f < N;
  const c = doi(kinhO(f)), dinh = dinhKinh(f), cao = caoToan(f);
  const [cx, cy, dc] = MOC.khung[Math.min(f, N - 1)] as number[];
  const truoc = f > TUA && f < HET_TUA ? (MOC.khung[f - 1] as number[]) : null;
  const bamGan = BAM.reduce((a, b) => (b.f <= f ? Math.max(a, b.f) : a), -99), nhan = quay ? interpolate(f - bamGan, [0, 1, 5], [1, 1, 0], kep) : 0;
  const sau = doSau(f), nx = c.tx + NEN.x * c.s, ny0 = c.ty + NEN.y * c.s;
  const troi = f < M.roi ? 0 : Math.max(0, ny0 + sau - interpolate(f, [M.roi, M.roi + 26], [1480, 1230], kep));   // trang trôi lên để đầu nến luôn trong khung
  const [rx, ry] = rungO(f), ny = ny0 - troi;
  const lut = interpolate(f, [M.lut, M.lut + 9], [0, 1], { ...kep, easing: Easing.in(Easing.cubic) });
  const rong = NEN.rong * c.s + interpolate(f, [M.roi, M.lut], [0, 200], kep) + lut * 2400;
  const dayTrang = c.ty + TRANG.h * c.s - troi;
  const sang = Math.max(interpolate(f, [4, 14, HET_MO, HET_MO + 10], [0, 1, 1, 0], kep), ...CHUYEN.map((g) => interpolate(f, [g - 1, g + 4, g + 26, g + 38], [0, 1, 1, 0], kep)));
  const tat = interpolate(f, [M.lang, M.lang + 14, CHUOI0 - 16, CHUOI0 - 4, M.nhich, M.nhich + 16], [0, 1, 1, 0, 0, 1], kep);
  const chuyen = Math.max(0, ...CHUYEN.map((g) => interpolate(f, [g - 1, g, g + 7], [0, 1, 0], kep)));
  const o = { x: Math.max(0, -c.tx / c.s), y: Math.max(0, (dinh - c.ty) / c.s), x1: Math.min(TRANG.w, (W - c.tx) / c.s), y1: Math.min(TRANG.h, (1920 - c.ty) / c.s) };      // phần trang đang được phóng

  return (
    <AbsoluteFill style={{ background: TOI }}>
      {f < M.ngo && (
        <AbsoluteFill style={{ transform: `translate(${rx}px, ${ry}px)` }}>
          <div style={{ position: "absolute", left: -60, right: -60, top: dayTrang, height: 6400, background: f < M.lang ? "#12151B" : "linear-gradient(#1A140F 0%, #2A1B12 28%, #4A2413 55%, #A13A12 80%, #FF7A1A 100%)" }} />
          <div style={{ position: "absolute", left: 0, top: dinh, width: W, height: 1920 - dinh, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: -dinh, width: W, height: 1920 }}>
              <Trang s={c.s} tx={c.tx} ty={c.ty - troi} loc={tat ? `saturate(${1 - tat * 0.45}) brightness(${1 - tat * 0.12})` : undefined} />
              {f >= CHUOI0 - 12 && (
                <div style={{ position: "absolute", left: 0, top: 0, width: TRANG.w, height: TRANG.h, transformOrigin: "0 0", transform: `translate(${c.tx}px, ${c.ty - troi}px) scale(${c.s})`, opacity: interpolate(f, [CHUOI0 - 12, CHUOI0 - 4], [0, 1], kep) }}><BieuDoRoi f={f} sau={sau / c.s} xNhan={664} /></div>
              )}
              {truoc && <ConTro x={c.tx + ((truoc[0] + cx) / 2) * c.s} y={c.ty + ((truoc[1] + cy) / 2) * c.s} nhan={0} mo={0.3} />}
              {quay && f - bamGan < 9 && <div style={{ position: "absolute", left: c.tx + cx * c.s - 56, top: c.ty + cy * c.s - 56, width: 112, height: 112, boxSizing: "border-box", borderRadius: 56, border: `6px solid ${NGOC}`, transform: `scale(${0.3 + (f - bamGan) * 0.13})`, opacity: 1 - (f - bamGan) / 9 }} />}
              {f < M.roi && <ConTro x={c.tx + cx * c.s} y={c.ty + cy * c.s} nhan={nhan} />}
              {chuyen > 0 && <AbsoluteFill style={{ background: TOI, opacity: chuyen * 0.85 }} />}
            </div>
          </div>
          {cao > 1 && (
            <div style={{ position: "absolute", left: 0, top: THANH, width: W, height: cao, overflow: "hidden", borderBottom: `3px solid ${NGOC}`, boxSizing: "border-box" }}>
              <div style={{ position: "absolute", left: 0, top: cao - CAO_TOAN, width: W, height: CAO_TOAN }}>
                <Trang s={S_TOAN} tx={0} ty={0} />
                <div style={{ position: "absolute", left: o.x * S_TOAN, top: o.y * S_TOAN, width: (o.x1 - o.x) * S_TOAN, height: (o.y1 - o.y) * S_TOAN, boxSizing: "border-box", border: `3px solid ${NGOC}`, borderRadius: 8, boxShadow: "0 0 0 2000px rgba(8,10,14,.16)" }} />
                <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${cx * S_TOAN}px, ${cy * S_TOAN}px) scale(.62)` }}><ConTro x={0} y={0} nhan={nhan} /></div>
                {chuyen > 0 && <AbsoluteFill style={{ background: TOI, opacity: chuyen * 0.85 }} />}
              </div>
            </div>
          )}
          {caoDai(f) > 1 && <div style={{ position: "absolute", left: 0, top: THANH + cao, width: W, height: caoDai(f), overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: -(THANH + cao) }}><DaiTuTin /></div></div>}
          {f >= M.nhich + 24 && TANG.map((t, i) => { const y = ny + t.d; return y > -250 && y < 2170 ? <Tang key={t.ten} y={y} i={i} x={nx} rong={rong} ngang={W} le={48} co={60} /> : null; })}
        </AbsoluteFill>
      )}
      {f < M.ngo && <ThanhTrinhDuyet diaChi={MOC.diaChi[dc].split("?")[0]} sang={sang} />}
      <DongHo trai={190} tren={THANH + 38} tranh={0} />
      {f >= M.nhich && f < M.roi && <div style={{ position: "absolute", left: nx - 1.5, top: ny, width: 3, height: thapNhat(f), background: DO }} />}
      {f >= M.nhich && f < M.ngo && (
        <div style={{ position: "absolute", left: nx - rong / 2 + rx, top: lut ? -300 : ny + ry, width: rong, height: lut ? ny + sau + 300 + lut * 1400 : sau, background: DO, boxShadow: f >= M.roi ? "0 0 90px rgba(248,113,111,.55)" : undefined }} />
      )}
      {f >= M.ngo && <AbsoluteFill style={{ background: DO }} />}
      {f < HET_MO && <MoDau />}
      {f >= M.ngo && <Ket ngo={M.ngo} ket={M.ket} veThem="Cú rơi sau khi đặt lệnh" />}
      <Audio src={staticFile(`${THU}am-thanh.wav`)} />
      {vungAnToan && <div style={{ position: "absolute", left: 0, top: 130, width: 960, height: 1420, border: "4px dashed #0f0" }} />}
    </AbsoluteFill>
  );
};
