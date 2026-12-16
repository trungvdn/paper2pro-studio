import React from "react";
import { AbsoluteFill, CalculateMetadataFunction, Html5Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, PaperPage, Stamp, useImpact } from "../../paper/kit";
import { Sfx, Splatter } from "../../paper/scene";
import { Camera, prog } from "./v4/kit";
import type { WordTiming } from "../../lib/captions";
import { Bar, DOWN, FinancialChart, Scales, UP, fmtPrice } from "../../components/chart/FinancialChart";
import { Captions, FPS, Grn, Headline, Hi, Line, Part, PartsCtx, Red, Rewind, keys, useCue, win } from "./WyckoffChuong1V4";
import DATA from "../../../public/mxh/wyckoff-chuong-1-v4/data/hai-day-that-bai.json";

/**
 * Cảnh "hai đáy thất bại" (đoạn 1 của Wyckoff Chương 1 V4, khoảng 10,6 giây) dựng lại bằng `FinancialChart` và OHLCV
 * minh họa (`scripts/mxh/wyckoff-chuong-1-v4/ohlcv.py`): phát lại thị trường tới phiên MUA, giá sập (gap, thủng đáy),
 * mộc "SAI Ở ĐÂU?", tua lại, phát lại quá trình hình thành mô hình có khoanh đáy 1, đáy 2, crosshair ở điểm mua, rồi
 * thủng cả hai đáy. Lãi/lỗ tính từ giá đóng cửa phiên MUA.
 *
 * `MXH-WyckoffChuong1V4-HaiDay`: bản xem trước để duyệt trước khi áp dụng cho cả video.
 */

const DIR = "mxh/wyckoff-chuong-1-v4";
const BARS = DATA.bars as Bar[];
const IX = DATA.index;
const COST = BARS[IX.buy].c;
const SUPPORT = { lo: IX.support, hi: IX.support + 0.45 };
const NECK = { lo: IX.neckline - 0.4, hi: IX.neckline };

/** Nội suy tuyến tính qua các mốc [khung, giá trị] (dùng cho phát lại: tốc độ phiên đều). */
const track = (frame: number, pts: [number, number][]) => {
  if (frame <= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) {
    const [a, va] = pts[k - 1];
    const [b, vb] = pts[k];
    if (frame <= b) return va + (vb - va) * ((frame - a) / Math.max(1, b - a));
  }
  return pts[pts.length - 1][1];
};
/** Khung đầu tiên mà `track` đạt `v` trên đoạn tăng [a, b]. */
const when = (v: number, a: [number, number], b: [number, number]) => a[0] + ((v - a[1]) / (b[1] - a[1])) * (b[0] - a[0]);

/** Vòng bút khoanh quanh điểm (cx, cy), vẽ dần theo `p`. */
const PenRing: React.FC<{ cx: number; cy: number; rx: number; ry: number; p: number; color?: string }> = ({ cx, cy, rx, ry, p, color = PAPER.red }) => (
  <InkPath d={`M${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx * 0.98} ${cy - ry * 0.25}`} progress={p} color={color} width={6} />
);

const CH = { x: 50, y: 404, w: 966, h: 752 } as const;

export const HaiDayScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const sap = cue(0, "sập", 33);
  const quen = cue(0, "quen", 54);
  const moHinh = cue(0, "mô hình hai", 87);
  const nhuSach = cue(0, "như sách", 132);
  const diemMua = cue(0, "điểm mua", 153);
  const vayMa = cue(0, "vậy mà", 189);
  const thung = cue(0, "thủng", 216);
  const muaDung = cue(0, "mua đúng", 258);

  // Phát lại thị trường (số phiên đã hiện)
  const fwdA: [number, number] = [moHinh + 12, 15];
  const fwdB: [number, number] = [diemMua - 2, IX.buy + 1];
  const dropA: [number, number] = [vayMa + 2, IX.buy + 1];
  const dropB: [number, number] = [thung + 14, BARS.length];
  const replay = track(frame, [
    [0, IX.buy + 1],
    [4, IX.buy + 1],
    [sap - 4, IX.buy + 1.9],
    [sap + 20, IX.buy + 6],
    [moHinh - 6, IX.buy + 6],
    [moHinh + 8, 15],
    fwdA,
    fwdB,
    dropA,
    dropB,
  ]);
  const tB1 = when(IX.b1 + 1, fwdA, fwdB);
  const tB2 = when(IX.b2 + 1, fwdA, fwdB);
  const tBreak = when(IX.break + 1, dropA, dropB);
  const tGap = when(IX.gap + 0.3, dropA, dropB);

  // Máy quay của biểu đồ: cửa sổ phiên (zoom, lia theo dữ liệu)
  const from = keys(frame, [
    { at: 0, v: -1 },
    { at: sap - 4, v: 16, d: 18 },
    { at: moHinh - 6, v: -1, d: 12 },
    { at: diemMua - 4, v: 20, d: 16 },
    { at: vayMa, v: 12, d: 14 },
    { at: muaDung, v: -1, d: 18 },
  ]);
  const to = keys(frame, [
    { at: 0, v: 62 },
    { at: sap - 4, v: 59, d: 18 },
    { at: moHinh - 6, v: 62, d: 12 },
    { at: diemMua - 4, v: 57, d: 16 },
    { at: vayMa, v: 59, d: 14 },
    { at: muaDung, v: 61, d: 18 },
  ]);

  const shake1 = useImpact(tGap - 5, 7);
  const shake2 = useImpact(quen - 2, 14);
  const shake3 = useImpact(tBreak - 5, 9);
  const shake = { x: shake1.x + shake2.x + shake3.x, y: shake1.y + shake2.y + shake3.y };

  const stamp = win(frame, quen - 2, moHinh - 8, 6);
  const dim = interpolate(stamp, [0, 1], [1, 0.4]);
  const zonesOn = Math.max(win(frame, nhuSach - 4, moHinh + 999, 10) * (frame >= moHinh ? 1 : 0), 0);
  const brokeRed = prog(frame, tBreak - 2, 8);
  const cross = win(frame, diemMua, vayMa - 2, 6);
  const toast = win(frame, -10, sap - 6, 6);

  const lines: Line[] = [
    { at: -100, node: <>Vừa mua xong thì…</> },
    { at: sap - 2, node: <>Vừa mua xong thì <Red>SẬP!</Red></> },
    { at: moHinh, node: <>Hai đáy, đẹp <Hi at={nhuSach}>như sách</Hi></> },
    { at: diemMua, node: <>Điểm mua <Grn>chuẩn chỉnh</Grn></> },
    { at: thung - 2, node: <>Vậy mà <Red>thủng cả hai đáy</Red></> },
    { at: muaDung, node: <>Đúng mô hình. <Red>Vẫn thua?</Red></> },
  ];

  const annotate = (s: Scales) => {
    const b1 = BARS[IX.b1];
    const b2 = BARS[IX.b2];
    const br = BARS[IX.break];
    const p1 = replay >= IX.b1 + 1 && frame >= moHinh ? prog(frame, tB1, 10) : 0;
    const p2 = replay >= IX.b2 + 1 && frame >= moHinh ? prog(frame, tB2, 10) : 0;
    const p3 = replay >= IX.break + 1 && frame >= vayMa ? prog(frame, tBreak, 10) : 0;
    const vis1 = frame < muaDung + 999 ? 1 : 0;
    return (
      <g>
        {p1 > 0 ? (
          <g opacity={vis1}>
            <PenRing cx={s.x(IX.b1)} cy={s.y(b1.l) + 6} rx={s.bw * 1.6} ry={34} p={p1} color={PAPER.blue} />
            <text x={s.x(IX.b1) - s.bw * 1.6 - 8} y={s.y(b1.l) + 20} textAnchor="end" fontFamily={PAPER.hand} fontSize={40} fill={PAPER.blue} opacity={p1}>
              đáy 1
            </text>
          </g>
        ) : null}
        {p2 > 0 ? (
          <g>
            <PenRing cx={s.x(IX.b2)} cy={s.y(b2.l) + 6} rx={s.bw * 1.6} ry={34} p={p2} color={PAPER.blue} />
            <text x={s.x(IX.b2) - s.bw * 1.6 - 8} y={s.y(b2.l) + 20} textAnchor="end" fontFamily={PAPER.hand} fontSize={40} fill={PAPER.blue} opacity={p2}>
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
            <text x={s.x(IX.break) - s.bw * 1.9 - 10} y={s.y(br.l) - 30} textAnchor="end" fontFamily={PAPER.hand} fontSize={42} fill={DOWN} opacity={p3 * (1 - prog(frame, muaDung - 4, 8))}>
              thủng đáy ↘
            </text>
          </g>
        ) : null}
      </g>
    );
  };

  return (
    <PaperPage logo={staticFile("brand/logo-paper2pro-mark.png")} page="Wyckoff">
      <Camera shots={[{ at: 0, scale: 1, x: 540, y: 780 }, { at: quen - 2, scale: 1.03, x: 540, y: 780, d: 8 }, { at: moHinh - 6, scale: 1, x: 540, y: 780, d: 10 }]} shake={shake}>
        {/* tờ giấy phân tích dán lên sổ */}
        <div style={{ position: "absolute", left: CH.x - 22, top: CH.y - 52, width: CH.w + 40, height: CH.h + 74, background: PAPER.sheet, borderRadius: 8, transform: "rotate(-0.35deg)", boxShadow: "0 20px 34px -14px rgba(60,40,10,0.4)" }}>
          <div style={{ position: "absolute", top: -20, left: "50%", marginLeft: -85, width: 170, height: 44, background: PAPER.tape, transform: "rotate(-2deg)" }} />
        </div>
        <div style={{ position: "absolute", left: CH.x, top: CH.y, opacity: dim, filter: stamp > 0.5 ? "saturate(0.6)" : undefined }}>
          <FinancialChart
            bars={BARS}
            width={CH.w}
            height={CH.h}
            replay={replay}
            from={from}
            to={to}
            zones={[
              { lo: SUPPORT.lo, hi: SUPPORT.hi, label: "vùng hai đáy", labelAt: 27, color: brokeRed > 0 ? DOWN : PAPER.blue, opacity: Math.max(zonesOn, brokeRed) },
              { lo: NECK.lo, hi: NECK.hi, label: "đỉnh giữa", labelAt: 41, color: PAPER.inkSoft, opacity: zonesOn },
            ]}
            buy={{ index: IX.buy, label: "MUA" }}
            cost={{ price: COST, from: IX.buy }}
            crosshair={{ index: IX.buy, opacity: cross }}
            annotate={annotate}
          />
        </div>
        {/* lệnh khớp */}
        <div style={{ position: "absolute", left: 452, top: 512, padding: "10px 22px", background: UP, color: "#fff", fontFamily: PAPER.body, fontWeight: 700, fontSize: 38, borderRadius: 14, opacity: toast, transform: `scale(${0.85 + 0.15 * toast}) rotate(-2deg)`, boxShadow: "0 12px 22px -12px rgba(10,80,60,0.8)" }}>
          ✓ Đã khớp MUA {fmtPrice(COST)}
        </div>
        <div style={{ opacity: stamp > 0 ? 1 : 0 }}>
          <Splatter at={quen} color={PAPER.red} cx={520} cy={720} />
          <div style={{ opacity: Math.min(1, stamp * 1.2) }}>
            <Stamp at={quen} size={122} rotate={-7} style={{ left: 110, top: 640, width: 840, whiteSpace: "nowrap" }}>
              SAI Ở ĐÂU?
            </Stamp>
          </div>
        </div>
      </Camera>
      <Headline lines={lines} />
      <Rewind at={moHinh - 8} />
      <Captions />

      <Sfx dir={DIR} name="khop-lenh.wav" at={3} volume={0.55} />
      <Sfx dir={DIR} name="sap.wav" at={tGap - 2} volume={0.55} />
      <Sfx name="cop.wav" at={quen + 3} volume={0.6} />
      <Sfx dir={DIR} name="tua.wav" at={moHinh - 8} volume={0.5} />
      <Sfx name="da-quang.wav" at={nhuSach} volume={0.3} />
      <Sfx name="ting.wav" at={diemMua} volume={0.3} />
      <Sfx dir={DIR} name="sap.wav" at={tBreak - 2} volume={0.6} />
      <Sfx name="khoanh.wav" at={tBreak + 2} volume={0.3} />
    </PaperPage>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */

type Props = { parts: Part[] | null };

const calculate: CalculateMetadataFunction<Props> = async () => {
  const audio = staticFile(`${DIR}/scene1.mp3`);
  const seconds = await getAudioDurationInSeconds(audio);
  const words = ((await (await fetch(staticFile(`${DIR}/scene1.json`))).json()) as WordTiming[]).filter((w) => w.text.trim());
  const frames = Math.ceil(seconds * FPS) + 2;
  return { durationInFrames: frames, props: { parts: [{ audio, words, from: 0, frames }] } };
};

const Video: React.FC<Props> = ({ parts }) => {
  if (!parts) return null;
  return (
    <PartsCtx.Provider value={parts}>
      <AbsoluteFill style={{ background: PAPER.paper }}>
        <HaiDayScene />
        <Html5Audio src={parts[0].audio} />
        <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.5} />
      </AbsoluteFill>
    </PartsCtx.Provider>
  );
};

export const WyckoffV4HaiDay = { Video, calculate };
