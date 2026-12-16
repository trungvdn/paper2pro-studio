import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PAPER } from "../../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, usePop } from "../../../paper/kit";
import { Sfx, Splatter } from "../../../paper/scene";
import { Camera, prog } from "./kit";
import { Bar, DOWN, FinancialChart, Scales, UP, autoRange, fmtPct, fmtPrice, fmtVol } from "../../../components/chart/FinancialChart";
import HAI_DAY from "../../../../public/mxh/wyckoff-chuong-1-v4/data/hai-day-that-bai.json";
import CTX_A from "../../../../public/mxh/wyckoff-chuong-1-v4/data/boi-canh-a.json";
import CTX_B from "../../../../public/mxh/wyckoff-chuong-1-v4/data/boi-canh-b.json";

/**
 * Biểu đồ giao dịch của Wyckoff Chương 1 V4 trên `FinancialChart`, OHLCV minh họa ở
 * `public/mxh/wyckoff-chuong-1-v4/data/` (sinh bằng `scripts/mxh/wyckoff-chuong-1-v4/ohlcv.py`):
 *
 * - `TradeStage`: giao dịch hai đáy thất bại. Đoạn 1 phát lại tới phiên MUA, sập, tua lại, phát lại quá trình hình
 *   thành, thủng đáy; đoạn 4 tua về lúc mua và hỏi nhân chứng khối lượng (đáy 2 so với đáy 1, nhịp hồi lên); đoạn 5 thu
 *   biểu đồ xuống dưới câu hỏi lớn, vẽ điều kiện vô hiệu rồi phát lại phiên thủng đáy.
 * - `CtxPanel`: khung bối cảnh A (cuối đợt giảm dài) hoặc B (đỉnh đợt tăng dài); cận cảnh chỉ thấy cây nến cuối (OHLCV
 *   hai bên giống hệt), lùi ra thấy cả đợt.
 */

const DIR = "mxh/wyckoff-chuong-1-v4";
export const BARS = HAI_DAY.bars as Bar[];
export const IX = HAI_DAY.index;
export const COST = BARS[IX.buy].c;
const SUPPORT = { lo: IX.support, hi: IX.support + 0.45 };
const NECK = { lo: IX.neckline - 0.4, hi: IX.neckline };
/** Mốc chưa dùng (bản xem trước chỉ có đoạn 1). */
export const NEVER = 1e6;

/** Nội suy tuyến tính qua các mốc [khung, giá trị] (phát lại: tốc độ phiên đều). */
const track = (frame: number, pts: [number, number][]) => {
  if (frame <= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) {
    const [a, va] = pts[k - 1];
    const [b, vb] = pts[k];
    if (frame <= b) return va + (vb - va) * ((frame - a) / Math.max(1, b - a));
  }
  return pts[pts.length - 1][1];
};
const when = (v: number, a: [number, number], b: [number, number]) => a[0] + ((v - a[1]) / (b[1] - a[1])) * (b[0] - a[0]);
const ease = (frame: number, ks: { at: number; v: number; d?: number }[]) => {
  let v = ks[0].v;
  for (let i = 1; i < ks.length; i++) v += (ks[i].v - v) * prog(frame, ks[i].at, ks[i].d ?? 12);
  return v;
};
const win = (frame: number, a: number, b: number, d = 8) => Math.min(interpolate(frame, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(frame, [b, b + d], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const PenRing: React.FC<{ cx: number; cy: number; rx: number; ry: number; p: number; color?: string }> = ({ cx, cy, rx, ry, p, color = PAPER.red }) => (
  <InkPath d={`M${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx * 0.98} ${cy - ry * 0.25}`} progress={p} color={color} width={6} />
);

export type TradeCues = {
  sap: number;
  quen: number;
  moHinh: number;
  nhuSach: number;
  diemMua: number;
  vayMa: number;
  thung: number;
  muaDung: number;
  s2: number;
  s4: number;
  chiNhin: number;
  quenHoi: number;
  lanThu: number;
  lucGia: number;
  moHinh4: number;
  giaThuyet: number;
  ketLuan: number;
  s5: number;
  minhSai: number;
  thungDay: number;
  conBan: number;
};

export const TradeStage: React.FC<{ t: TradeCues }> = ({ t }) => {
  const frame = useCurrentFrame();

  // Phát lại thị trường (số phiên đã hiện)
  const fwdA: [number, number] = [t.moHinh + 12, 15];
  const fwdB: [number, number] = [t.diemMua - 2, IX.buy + 1];
  const dropA: [number, number] = [t.vayMa + 2, IX.buy + 1];
  const dropB: [number, number] = [t.thung + 14, BARS.length];
  const endA: [number, number] = [t.thungDay - 2, IX.buy + 1];
  const endB: [number, number] = [t.thungDay + 26, BARS.length];
  const replay = track(frame, [
    [0, IX.buy + 1],
    [4, IX.buy + 1],
    [t.sap - 4, IX.buy + 1.9],
    [t.sap + 20, IX.buy + 6],
    [t.moHinh - 6, IX.buy + 6],
    [t.moHinh + 8, 15],
    fwdA,
    fwdB,
    dropA,
    dropB,
    [t.s4 + 2, BARS.length],
    [t.s4 + 18, IX.buy + 1],
    endA,
    endB,
  ]);
  const tB1 = when(IX.b1 + 1, fwdA, fwdB);
  const tB2 = when(IX.b2 + 1, fwdA, fwdB);
  const tBreak = when(IX.break + 1, dropA, dropB);
  const tGap = when(IX.gap + 0.3, dropA, dropB);
  const tBreak5 = when(IX.break + 1, endA, endB);

  // Cửa sổ phiên (zoom, lia theo dữ liệu)
  const from = ease(frame, [
    { at: 0, v: -1 },
    { at: t.sap - 4, v: 16, d: 18 },
    { at: t.moHinh - 6, v: -1, d: 12 },
    { at: t.diemMua - 4, v: 20, d: 16 },
    { at: t.vayMa, v: 12, d: 14 },
    { at: t.muaDung, v: -1, d: 18 },
    { at: t.lanThu - 4, v: 6, d: 14 },
    { at: t.lucGia - 4, v: 26, d: 14 },
    { at: t.moHinh4 - 4, v: -1, d: 14 },
  ]);
  const to = ease(frame, [
    { at: 0, v: 62 },
    { at: t.sap - 4, v: 59, d: 18 },
    { at: t.moHinh - 6, v: 62, d: 12 },
    { at: t.diemMua - 4, v: 57, d: 16 },
    { at: t.vayMa, v: 59, d: 14 },
    { at: t.muaDung, v: 61, d: 18 },
    { at: t.lanThu - 4, v: 50, d: 14 },
    { at: t.lucGia - 4, v: 54, d: 14 },
    { at: t.moHinh4 - 4, v: 58, d: 14 },
    { at: t.s5, v: 61, d: 14 },
  ]);

  // Đoạn 5: biểu đồ thu xuống dưới câu hỏi lớn
  const shrink = prog(frame, t.s5 - 2, 16);
  const box = { x: 50, y: lerp(404, 676, shrink), w: 966, h: lerp(752, 560, shrink) };

  const shake1 = useImpact(tGap - 5, 7);
  const shake2 = useImpact(t.quen - 2, 14);
  const shake3 = useImpact(tBreak - 5, 9);
  const shake4 = useImpact(tBreak5 - 5, 6);
  const shake = { x: shake1.x + shake2.x + shake3.x + shake4.x, y: shake1.y + shake2.y + shake3.y + shake4.y };

  const visible = Math.max(win(frame, -20, t.s2 - 4, 10), win(frame, t.s4 - 2, t.conBan - 2, 10));
  const stamp1 = win(frame, t.quen - 2, t.moHinh - 8, 6);
  const stamp2 = win(frame, t.giaThuyet - 2, t.s5 - 6, 6);
  const dim = interpolate(stamp1, [0, 1], [1, 0.4]) * interpolate(stamp2, [0, 1], [1, 0.25]);
  const zonesOn = frame >= t.moHinh ? prog(frame, t.nhuSach - 4, 10) : 0;
  const brokeRed = Math.max(frame < t.s4 ? prog(frame, tBreak - 2, 8) : 0, prog(frame, tBreak5 - 2, 8));
  const cross = win(frame, t.diemMua, t.vayMa - 2, 6);
  const toast = win(frame, -10, t.sap - 6, 6);
  const bigQ = win(frame, t.s5 + 2, t.conBan - 4, 8);

  // Đoạn 4: hình mô hình, nhân chứng khối lượng
  const shape = win(frame, t.chiNhin, t.quenHoi + 10, 8);
  const witness = win(frame, t.quenHoi, t.s5 - 4, 8);
  const vq1 = win(frame, t.lanThu + 2, t.s5 - 4, 8);
  const vq2 = win(frame, t.lucGia + 18, t.s5 - 4, 8);
  const invalid = win(frame, t.minhSai, t.conBan, 8);

  const annotate = (s: Scales) => {
    const b1 = BARS[IX.b1];
    const b2 = BARS[IX.b2];
    const br = BARS[IX.break];
    const inS1 = frame < t.s2;
    const p1 = inS1 ? (replay >= IX.b1 + 1 && frame >= t.moHinh ? prog(frame, tB1, 10) : 0) : frame >= t.s4 + 18 && frame < t.s5 ? 1 : 0;
    const p2 = inS1 ? (replay >= IX.b2 + 1 && frame >= t.moHinh ? prog(frame, tB2, 10) : 0) : frame >= t.s4 + 18 && frame < t.s5 ? 1 : 0;
    const p3 = inS1 ? (replay >= IX.break + 1 && frame >= t.vayMa ? prog(frame, tBreak, 10) : 0) : replay >= IX.break + 1 && frame >= t.s5 ? prog(frame, tBreak5, 10) : 0;
    const p3Text = inS1 ? p3 * (1 - prog(frame, t.muaDung - 4, 8)) : p3;
    const bottom = s.plot.volTop + s.plot.volHeight;
    const rally0 = IX.b2 + 2;
    const rally1 = IX.buy - 1;
    const avgV = (a: number, b: number) => BARS.slice(a, b + 1).reduce((x, bar) => x + bar.v, 0) / (b - a + 1);
    const shapePts = [
      [0, BARS[0].h],
      [IX.b1, b1.l],
      [IX.neck, BARS[IX.neck].h],
      [IX.b2, b2.l],
      [IX.buy, BARS[IX.buy].c],
    ];
    return (
      <g>
        {shape > 0 ? (
          <polyline points={shapePts.map(([i, p]) => `${s.x(i)},${s.y(p)}`).join(" ")} fill="none" stroke={PAPER.marker} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.75 * shape} />
        ) : null}
        {p1 > 0 ? (
          <g>
            <PenRing cx={s.x(IX.b1)} cy={s.y(b1.l) + 6} rx={s.bw * 1.6} ry={34} p={p1} color={PAPER.blue} />
            <text x={s.x(IX.b1) - s.bw * 1.6 - 8} y={s.y(b1.l) + 20} textAnchor="end" fontFamily={PAPER.hand} fontSize={40} fill={PAPER.blue} opacity={p1 * (1 - witness)}>
              đáy 1
            </text>
          </g>
        ) : null}
        {p2 > 0 ? (
          <g>
            <PenRing cx={s.x(IX.b2)} cy={s.y(b2.l) + 6} rx={s.bw * 1.6} ry={34} p={p2} color={PAPER.blue} />
            <text x={s.x(IX.b2) - s.bw * 1.6 - 8} y={s.y(b2.l) + 20} textAnchor="end" fontFamily={PAPER.hand} fontSize={40} fill={PAPER.blue} opacity={p2 * (1 - witness)}>
              đáy 2
            </text>
          </g>
        ) : null}
        {cross > 0 ? (
          <text x={s.x(IX.buy) - 30} y={s.y(BARS[IX.buy].h) - 34} textAnchor="end" fontFamily={PAPER.hand} fontSize={42} fill={UP} opacity={cross}>
            vượt đỉnh giữa →
          </text>
        ) : null}
        {p3 > 0 ? (
          <g>
            <PenRing cx={s.x(IX.break)} cy={s.y(br.l) + 4} rx={s.bw * 1.9} ry={40} p={p3} color={DOWN} />
            <text x={s.x(IX.break) - s.bw * 1.9 - 10} y={inS1 ? s.y(br.l) - 30 : s.y(BARS[IX.gap].h) - 24} textAnchor="end" fontFamily={PAPER.hand} fontSize={42} fill={DOWN} opacity={inS1 ? p3Text : 0}>
              {inS1 ? "thủng đáy ↘" : "✗ thủng, không lực cầu đỡ ↘"}
            </text>
          </g>
        ) : null}
        {/* nhân chứng khối lượng */}
        {witness > 0 ? (
          <g opacity={witness}>
            <rect x={s.plot.left + 4} y={s.plot.volTop - 4} width={s.plot.width - 8} height={s.plot.volHeight + 2} rx={10} fill="none" stroke={PAPER.blue} strokeWidth={4} strokeDasharray="12 8" />
          </g>
        ) : null}
        {vq1 > 0 ? (
          <g opacity={vq1}>
            {[
              { i: IX.b1, c: PAPER.blue, txt: fmtVol(b1.v) },
              { i: IX.b2, c: DOWN, txt: `${fmtVol(b2.v)} ↑` },
            ].map(({ i, c, txt }) => {
              const top = s.yv(BARS[i].v);
              return (
                <g key={i}>
                  <PenRing cx={s.x(i)} cy={(top + bottom) / 2} rx={s.bw * 1.5 + 6} ry={(bottom - top) / 2 + 12} p={prog(frame, t.lanThu + (i === IX.b2 ? 2 : 12), 10)} color={c} />
                  <text x={s.x(i) + s.bw * 1.5 + 12} y={top + 30} fontFamily={PAPER.body} fontWeight={800} fontSize={30} fill={c}>
                    {txt}
                  </text>
                </g>
              );
            })}
          </g>
        ) : null}
        {vq2 > 0 ? (
          <g opacity={vq2}>
            <InkPath d={`M${s.x(rally0)} ${s.yv(avgV(rally0, rally0 + 2)) - 14} L ${s.x(rally1)} ${s.yv(avgV(rally1 - 2, rally1)) - 14}`} progress={prog(frame, t.lucGia + 18, 12)} color={PAPER.blue} width={6} />
            <text x={s.x(rally1) - 10} y={s.yv(avgV(rally1 - 2, rally1)) - 34} textAnchor="end" fontFamily={PAPER.hand} fontSize={40} fill={PAPER.blue}>
              hồi lên, khối lượng thấp dần
            </text>
          </g>
        ) : null}
        {/* điều kiện vô hiệu */}
        {invalid > 0 ? (
          <g opacity={invalid}>
            <line x1={s.plot.left} x2={s.plot.width} y1={s.y(IX.support)} y2={s.y(IX.support)} stroke={DOWN} strokeWidth={4} strokeDasharray="14 8" />
            <text x={s.plot.left + 14} y={s.plot.volTop + 78} fontFamily={PAPER.hand} fontSize={40} fill={DOWN}>
              {`- - - sai nếu đóng cửa dưới ${fmtPrice(IX.support)}`}
            </text>
          </g>
        ) : null}
      </g>
    );
  };

  return (
    <AbsoluteFill style={{ opacity: visible }}>
      <Camera shots={[{ at: 0, scale: 1, x: 540, y: 780 }, { at: t.quen - 2, scale: 1.03, x: 540, y: 780, d: 8 }, { at: t.moHinh - 6, scale: 1, x: 540, y: 780, d: 10 }]} shake={shake}>
        {/* tờ giấy phân tích dán lên sổ */}
        <div style={{ position: "absolute", left: box.x - 22, top: box.y - 40, width: box.w + 40, height: box.h + 62, background: PAPER.sheet, borderRadius: 8, transform: "rotate(-0.35deg)", boxShadow: "0 20px 34px -14px rgba(60,40,10,0.4)" }}>
          <div style={{ position: "absolute", top: -20, left: "50%", marginLeft: -85, width: 170, height: 44, background: PAPER.tape, transform: "rotate(-2deg)" }} />
        </div>
        <div style={{ position: "absolute", left: box.x, top: box.y, opacity: dim, filter: stamp1 > 0.5 ? "saturate(0.6)" : undefined }}>
          <FinancialChart
            bars={BARS}
            width={box.w}
            height={box.h}
            replay={replay}
            from={from}
            to={to}
            headroom={lerp(150, 130, shrink)}
            zones={[
              { lo: SUPPORT.lo, hi: SUPPORT.hi, label: frame < t.s5 && witness < 0.5 ? "vùng hai đáy" : undefined, labelAt: 27, color: brokeRed > 0 ? DOWN : PAPER.blue, opacity: Math.max(zonesOn, brokeRed) * (1 - invalid * 0.5) },
              { lo: NECK.lo, hi: NECK.hi, label: witness < 0.5 ? "đỉnh giữa" : undefined, labelAt: 41, color: PAPER.inkSoft, opacity: zonesOn },
            ]}
            buy={{ index: IX.buy, label: "MUA" }}
            cost={{ price: COST, from: IX.buy }}
            crosshair={{ index: IX.buy, opacity: cross }}
            annotate={annotate}
          />
        </div>
        <Hand size={40} color={PAPER.blue} style={{ position: "absolute", left: box.x + 20, top: box.y + box.h + 14, opacity: witness * (1 - shrink) }}>
          ↑ nhân chứng bị bỏ qua: khối lượng
        </Hand>
        <div style={{ position: "absolute", left: 452, top: 512, padding: "10px 22px", background: UP, color: "#fff", fontFamily: PAPER.body, fontWeight: 700, fontSize: 38, borderRadius: 14, opacity: toast, transform: `scale(${0.85 + 0.15 * toast}) rotate(-2deg)`, boxShadow: "0 12px 22px -12px rgba(10,80,60,0.8)" }}>
          ✓ Đã khớp MUA {fmtPrice(COST)}
        </div>
        <div style={{ opacity: stamp1 > 0 ? 1 : 0 }}>
          <Splatter at={t.quen} color={PAPER.red} cx={520} cy={720} />
          <div style={{ opacity: Math.min(1, stamp1 * 1.2) }}>
            <Stamp at={t.quen} size={122} rotate={-7} style={{ left: 110, top: 640, width: 840, whiteSpace: "nowrap" }}>
              SAI Ở ĐÂU?
            </Stamp>
          </div>
        </div>
        <div style={{ opacity: stamp2 }}>
          <Stamp at={t.giaThuyet} size={120} rotate={-5} style={{ left: 150, top: 640, width: 780, whiteSpace: "nowrap" }}>
            GIẢ THUYẾT
          </Stamp>
          <Hand size={52} color={PAPER.ink} at={t.ketLuan} style={{ position: "absolute", top: 850, left: 0, right: 0, textAlign: "center" }}>
            chưa phải <span style={{ color: PAPER.red }}>kết luận</span>
          </Hand>
        </div>
      </Camera>
      {/* Đoạn 5: câu hỏi lớn */}
      <div style={{ position: "absolute", left: 90, top: 372, width: 880, opacity: bigQ }}>
        <Sheet at={t.s5 + 2} rotate={-1.2} color={PAPER.sticky} tape style={{ padding: "22px 30px", textAlign: "center" }}>
          <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 80, lineHeight: 1.05, color: PAPER.ink, letterSpacing: "-0.02em" }}>
            Điều gì sẽ chứng minh{" "}
            <Marker progress={prog(frame, t.minhSai, 10)}>
              <span style={{ color: PAPER.red }}>mình sai?</span>
            </Marker>
          </div>
        </Sheet>
      </div>

      <Sfx dir={DIR} name="khop-lenh.wav" at={3} volume={0.55} />
      <Sfx dir={DIR} name="sap.wav" at={tGap - 2} volume={0.55} />
      <Sfx name="cop.wav" at={t.quen + 3} volume={0.6} />
      <Sfx dir={DIR} name="tua.wav" at={t.moHinh - 8} volume={0.5} />
      <Sfx name="da-quang.wav" at={t.nhuSach} volume={0.3} />
      <Sfx name="ting.wav" at={t.diemMua} volume={0.3} />
      <Sfx dir={DIR} name="sap.wav" at={tBreak - 2} volume={0.6} />
      <Sfx name="khoanh.wav" at={tBreak + 2} volume={0.3} />
      <Sfx name="da-quang.wav" at={t.chiNhin + 8} volume={0.3} />
      <Sfx name="lat-the.wav" at={t.quenHoi} volume={0.3} />
      <Sfx name="khoanh.wav" at={t.lanThu + 4} volume={0.4} />
      <Sfx name="khoanh.wav" at={t.lucGia + 20} volume={0.35} />
      <Sfx name="cop.wav" at={t.giaThuyet + 3} volume={0.6} />
      <Sfx name="lat-the.wav" at={t.s5} volume={0.35} />
      <Sfx name="da-quang.wav" at={t.minhSai} volume={0.3} />
      <Sfx dir={DIR} name="sap.wav" at={tBreak5 - 2} volume={0.45} />
      <Sfx name="gach.wav" at={tBreak5 + 8} volume={0.35} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Khung bối cảnh A / B                                                                                               */
/* ---------------------------------------------------------------------------------------------------------------- */

export type Rect = { x: number; y: number; w: number; h: number };
const CTX = { A: CTX_A.bars as Bar[], B: CTX_B.bars as Bar[] };
export const CTX_LAST = CTX.A[CTX.A.length - 1];
export const CTX_CHG = (CTX_LAST.c / CTX.A[CTX.A.length - 2].c - 1) * 100;
export { fmtPct, fmtVol };

/** `z`: 0 cận cảnh cây nến cuối, 1 toàn cảnh. */
export const CtxPanel: React.FC<{ kind: "A" | "B"; rect: Rect; z: number; ring: number; warn: number; badgePulse: number; appear: number }> = ({ kind, rect, z, ring, warn, badgePulse, appear }) => {
  const bars = CTX[kind];
  const n = bars.length - 1;
  const last = bars[n];
  // cận cảnh: cửa sổ 1,3 phiên, cây nến cuối ở giữa, phiên trước nằm ngoài khung
  const from = lerp(n - 0.15, -1, z);
  const to = lerp(n + 1.15, n + 4, z);
  const [alo, ahi] = autoRange(bars, bars.length, from, to);
  const pad = (last.h - last.l) * 0.12;
  const pMin = lerp(last.l - pad, alo, z);
  const pMax = lerp(last.h + pad, ahi, z);
  const p = usePop(appear, 13);
  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.w,
        height: rect.h,
        background: PAPER.sheet,
        borderRadius: 10,
        boxShadow: warn > 0 ? `0 0 0 ${6 * warn}px rgba(195,53,43,${0.85 * warn}), 0 18px 30px -12px rgba(60,40,10,0.35)` : "0 18px 30px -12px rgba(60,40,10,0.35)",
        overflow: "hidden",
        opacity: Math.min(1, p * 1.6),
        transform: `translateY(${(1 - p) * 60}px) rotate(${(kind === "A" ? -0.8 : 0.8) * (1 - z) + (1 - p) * 3}deg)`,
      }}
    >
      <div style={{ position: "absolute", left: 12, top: 12 }}>
        <FinancialChart
          bars={bars}
          width={rect.w - 16}
          height={rect.h - 20}
          replay={bars.length}
          from={from}
          to={to}
          pMin={pMin}
          pMax={pMax}
          headroom={lerp(110, 70, z)}
          legend={false}
          ma20={z > 0.5}
          annotate={(s) => (
            <PenRing cx={s.x(n)} cy={s.y((last.h + last.l) / 2)} rx={s.bw * 1.4 + 10} ry={(s.y(last.l) - s.y(last.h)) / 2 + 22} p={ring} color={DOWN} />
          )}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 18,
          top: 16,
          width: 86,
          height: 86,
          borderRadius: 43,
          background: PAPER.ink,
          color: PAPER.sheet,
          fontFamily: PAPER.serif,
          fontWeight: 900,
          fontSize: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${1 + 0.25 * badgePulse})`,
          boxShadow: badgePulse > 0.05 ? `0 0 0 ${10 * badgePulse}px ${PAPER.marker}` : undefined,
        }}
      >
        {kind}
      </div>
    </div>
  );
};
