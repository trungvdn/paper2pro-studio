import React from "react";
import { AbsoluteFill, Html5Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, PaperPage, Sheet, Stamp, Tape, useImpact, usePop, useProgress } from "../../paper/kit";
import { Sfx, useCue, useSceneTiming } from "../../paper/scene";
import type { WordTiming } from "../../lib/captions";
import { minhAssetPath } from "../../characters/minh/profile";
import { CEIL, DOWN, FinancialChart, UP, ceilingPrice, revealed } from "../../components/chart/FinancialChart";
import type { Bar, Scales } from "../../components/chart/FinancialChart";
import { Big, makeSeries } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { fade, makePage, useGrow } from "./s1kit";
import { CommentBubble, Thought } from "./s1story";
import type { MinhBeat } from "./s1story";
import NEN from "../../../public/mxh/s1-06-co-phieu-v3-1/data/nen.json";

/**
 * Seri 1 Tập 6 Cổ phiếu, bản V3.1 (tinh chỉnh `S1Tap6V3.tsx`, file V3 không sửa). Khác V3:
 * - Hook đọc "100 triệu còn 60 triệu"; bỏ dải chữ trùng phụ đề, thay bằng 100 → 60 triệu.
 * - Đổi nội dung trong cảnh bằng `Swap` (một mép gạt ngang): không chồng chữ, không có khung trống.
 * - Nến cao hơn 13%, tháng thu nhập vẽ đúng tỷ lệ, tên 4 mã và nguồn cụ thể, thẻ ba câu giữ lâu hơn.
 * - Minh cầm điện thoại, mất ngủ, bấm máy tính (`cut_minh_bieu_cam_3.py`).
 * Tọa độ trong trang: cộng 190 ra tọa độ màn hình. Nội dung nằm trong 100..1365 (màn hình 290..1555).
 * Kịch bản, phép tính, nguồn: `scripts/mxh/s1-06-co-phieu-v3-1/`.
 */

const DIR = "mxh/s1-06-co-phieu-v3-1";
const Page = makePage(6);
const CAP = 1122;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* Phụ đề, dòng nguồn, nhãn, Minh -------------------------------------------------------------------------------------- */

type Token = { text: string; startMs: number; key: boolean };
const PAIRS = new Set(["bao giờ", "bao nhiêu", "bình quân", "thu nhập", "cổ phiếu", "tài khoản", "chỉ số", "doanh nghiệp", "lợi nhuận", "đau nhất", "chuyến tàu", "ba câu", "đi làm", "công ty", "hội nhóm", "bạn bè", "thị trường"]);

/** "7 phần trăm" thành "7%", "40 triệu" thành một cụm. Dấu phẩy chỉ để giọng ngắt trước con số thì hiện thành "…". */
const tokens = (words: WordTiming[]): Token[] => {
  const out: Token[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const a = words[i + 1]?.text.toLowerCase() ?? "";
    const b = words[i + 2]?.text.toLowerCase() ?? "";
    const num = /^\d+$/.test(w.text);
    if (num && a === "phần" && b.startsWith("trăm")) {
      out.push({ text: `${w.text}%${b.slice(4)}`, startMs: w.startMs, key: true });
      i += 2;
    } else if (num && /^(triệu|nghìn|tháng|mã)/.test(a)) {
      out.push({ text: `${w.text} ${words[i + 1].text}`, startMs: w.startMs, key: true });
      i += 1;
    } else if (PAIRS.has(`${w.text} ${a}`.toLowerCase().replace(/[.,:?!]+$/, ""))) {
      out.push({ text: `${w.text} ${words[i + 1].text}`, startMs: w.startMs, key: false });
      i += 1;
    } else out.push({ text: /^(mất|gần),$/.test(w.text) ? `${w.text.slice(0, -1)}…` : w.text, startMs: w.startMs, key: /^\d/.test(w.text) });
  }
  return out;
};

/** Cụm phụ đề một dòng: ngắt theo dấu câu, dài quá 31 ký tự thì chia đều; con số sau khoảng lặng đứng riêng. */
const groupsOf = (ts: Token[], chars = 31): Token[][] => {
  const clauses: Token[][] = [];
  let cur: Token[] = [];
  ts.forEach((w) => {
    cur.push(w);
    if ((/[.?!]$/.test(w.text) && (cur.length >= 2 || w.key)) || /…$/.test(w.text) || (/[,:]$/.test(w.text) && cur.length >= 3)) {
      clauses.push(cur);
      cur = [];
    }
  });
  if (cur.length) clauses.push(cur);
  const len = (g: Token[]) => g.reduce((s, w) => s + w.text.length + 1, -1);
  return clauses.flatMap((c) => {
    const n = Math.ceil(len(c) / chars);
    if (n <= 1) return [c];
    const goal = len(c) / n;
    const parts: Token[][] = [[]];
    c.forEach((w) => {
      const last = parts[parts.length - 1];
      if (last.length && parts.length < n && len(last) + w.text.length / 2 > goal) parts.push([w]);
      else last.push(w);
    });
    return parts;
  });
};

const Caption: React.FC = () => {
  const { words, offset } = useSceneTiming();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = ((frame - offset) / fps) * 1000;
  const groups = React.useMemo(() => groupsOf(tokens(words)), [words]);
  const i = groups.findIndex((g, k) => ms >= (k === 0 ? -1 : g[0].startMs - 60) && ms < (groups[k + 1]?.[0].startMs ?? Infinity) - 60);
  if (i < 0) return null;
  const g = groups[i];
  let active = 0;
  g.forEach((w, k) => {
    if (ms >= w.startMs - 30) active = k;
  });
  return (
    <div style={{ position: "absolute", top: CAP, left: 50, width: 890, height: 130, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#FFFDF7", border: `4px solid ${PAPER.ink}`, borderRadius: 16, padding: "10px 26px 14px", fontFamily: PAPER.hand, fontSize: 64, lineHeight: 1.12, color: PAPER.ink, textAlign: "center", whiteSpace: "nowrap", boxShadow: "0 12px 20px -12px rgba(60,40,10,0.5)" }}>
        {g.map((w, k) => (
          <React.Fragment key={k}>
            <span style={{ color: w.key ? PAPER.red : PAPER.ink, fontWeight: w.key ? 700 : 400 }}>{k === active ? <Marker>{w.text}</Marker> : w.text}</span>
            {k < g.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

/** Nguồn và giả định: chữ 34, tối đa hai dòng. */
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Hand size={34} color="#4A4339" style={{ position: "absolute", top: 1276, left: 40, width: 910, textAlign: "center", lineHeight: 1.18 }}>
    {children}
  </Hand>
);

/** Nhãn loại dữ liệu: đặc là số có nguồn, nét đứt là giả định hoặc mô phỏng. */
const DataTag: React.FC<{ kind?: "nguon" | "gia-dinh"; text: string; style: React.CSSProperties }> = ({ kind = "gia-dinh", text, style }) => (
  <div style={{ position: "absolute", border: kind === "nguon" ? `3px solid ${PAPER.teal}` : `3px dashed ${PAPER.blue}`, background: kind === "nguon" ? PAPER.teal : "rgba(251,247,238,0.92)", color: kind === "nguon" ? "#FFFFFF" : PAPER.blue, fontFamily: PAPER.hand, fontSize: 38, lineHeight: 1.1, padding: "5px 16px 7px", borderRadius: 8, whiteSpace: "nowrap", ...style }}>{text}</div>
);

/** Đổi nội dung bằng một mép gạt từ trái sang (7 khung): mỗi điểm ảnh chỉ thuộc phần cũ hoặc phần mới. */
const Swap: React.FC<{ at: number; a: React.ReactNode; b: React.ReactNode }> = ({ at, a, b }) => {
  const p = interpolate(useCurrentFrame(), [at, at + 7], [0, 100], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  return (
    <>
      {p < 100 ? <AbsoluteFill style={{ clipPath: `inset(-300px 0 -300px ${p}%)` }}>{a}</AbsoluteFill> : null}
      {p > 0 ? <AbsoluteFill style={{ clipPath: `inset(-300px ${100 - p}% -300px 0)` }}>{b}</AbsoluteFill> : null}
    </>
  );
};

const Head: React.FC<{ kicker: string; color?: string; size?: number; children: React.ReactNode }> = ({ kicker, color = PAPER.teal, size = 92, children }) => (
  <div style={{ position: "absolute", top: 112, left: 90, width: 900 }}>
    <Hand size={46} color={color}>
      {kicker}
    </Hand>
    <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: size, lineHeight: 1.02, color: PAPER.ink, letterSpacing: "-0.03em", marginTop: 2, whiteSpace: "nowrap" }}>{children}</div>
  </div>
);

/** Minh trong khung ảnh dán. Đổi biểu cảm là cắt thẳng kèm nhún nhẹ, không chồng mờ hai gương mặt như `MinhCard`. */
const Minh: React.FC<{ beats: MinhBeat[]; x: number; y: number; width: number; rotate?: number; enter?: number; name?: boolean }> = ({ beats, x, y, width, rotate = -2, enter = 2, name = true }) => {
  const frame = useCurrentFrame();
  const pop = usePop(enter, 14);
  let cur = 0;
  beats.forEach((b, i) => {
    if (frame >= b.at) cur = i;
  });
  const since = frame - beats[cur].at;
  const nod = cur > 0 && since < 8 ? 1 + 0.035 * Math.sin((since / 8) * Math.PI) : 1;
  const h = width * 1.08;
  return (
    <div style={{ position: "absolute", left: x, top: y, width, opacity: Math.min(1, pop * 2), transform: `rotate(${rotate}deg) scale(${(0.88 + 0.12 * pop) * nod})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "relative", height: h, background: PAPER.sheet, borderRadius: 14, boxShadow: "0 20px 30px -20px rgba(40,25,5,0.65)", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 12, bottom: 0, background: "#E9F3EF", borderRadius: "8px 8px 0 0" }} />
        {beats.map((b, i) => (
          <Img key={i} src={staticFile(minhAssetPath(b.asset))} style={{ position: "absolute", left: 12, bottom: 0, width: width - 24, height: h - 20, objectFit: "contain", objectPosition: "50% 100%", opacity: i === cur ? 1 : 0 }} />
        ))}
      </div>
      <Tape x="50%" rotate={-5} width={width * 0.45} />
      {name ? <div style={{ position: "absolute", bottom: -16, right: -14, background: PAPER.teal, color: "#FFFFFF", fontFamily: PAPER.hand, fontSize: 44, lineHeight: 1.1, padding: "2px 18px 4px", borderRadius: 8, transform: "rotate(4deg)" }}>Minh</div> : null}
    </div>
  );
};

/** Cột rơi từ vạch 0: `k` px cho 1%, mọi cột trong một cảnh dùng chung `k`. */
const FallBar: React.FC<{ x: number; y: number; w: number; v: number; k: number; color: string }> = ({ x, y, w, v, k, color }) => (
  <svg width={w} height={Math.max(4, v * k)} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    <rect x={0} y={0} width={w} height={Math.max(1, v * k)} rx={5} fill={color} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
  </svg>
);

const ZeroLine: React.FC<{ y: number; x?: number; w?: number }> = ({ y, x = 80, w = 860 }) => (
  <svg width={w} height={20} style={{ position: "absolute", left: x, top: y - 10, overflow: "visible" }}>
    <line x1={0} y1={10} x2={w} y2={10} stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" filter="url(#ink-line)" />
  </svg>
);

/* 1. Hook: hai con số đứng sẵn từ khung 0 ------------------------------------------------------------------------------- */

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const sixty = cue("60 triệu", 26);
  const seven = cue("7 phần trăm", 94);
  const where = cue("minh đã", 118);
  const K = 17;
  const s0 = useImpact(-5, 16); // rung ngay khung đầu cùng tiếng trầm của nhạc
  const s1 = useImpact(sixty - 5, 16);
  const on = interpolate(frame, [sixty - 1, sixty + 3], [0, 1], clamp);
  const arrow = useGrow(sixty - 10, 9);
  const beat = (at: number, k: number) => 1 + k * Math.max(0, 1 - Math.abs(frame - at - 4) / 7);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${s0.x + s1.x}px, ${s0.y + s1.y}px)` }}>
        <Hand size={56} color={PAPER.blue} style={{ position: "absolute", top: 98, left: 60, width: 440, textAlign: "center" }}>
          <b>VN-Index</b>
        </Hand>
        <Hand size={56} color={PAPER.red} style={{ position: "absolute", top: 98, left: 490, width: 460, textAlign: "center" }}>
          <b>Tài khoản của Minh</b>
        </Hand>
        <ZeroLine y={178} w={870} />
        <FallBar x={140} y={178} w={280} v={7} k={K} color={PAPER.blue} />
        <Big size={138} color={PAPER.blue} style={{ position: "absolute", top: 305, left: 60, width: 440, textAlign: "center", transform: `scale(${beat(seven, 0.14)})` }}>
          −7%
        </Big>
        <FallBar x={520} y={178} w={400} v={40} k={K} color={PAPER.red} />
        <Big size={122} color="#FFFFFF" style={{ position: "absolute", top: 420, left: 520, width: 400, textAlign: "center", whiteSpace: "nowrap", transform: `scale(${interpolate(frame, [0, 6], [1.12, 1], clamp)})` }}>
          −40%
        </Big>
        <Minh beats={[{ at: -30, asset: "tai_khoan_giam" }, { at: where, asset: "thac_mac" }]} enter={-40} x={80} y={465} width={385} name={false} />
        <div style={{ position: "absolute", top: 905, left: 60, width: 890, height: 195, background: PAPER.sheet, border: `6px solid ${PAPER.ink}`, borderRadius: 18, boxSizing: "border-box", boxShadow: "0 18px 28px -16px rgba(40,25,5,0.6)" }}>
          <div style={{ position: "absolute", left: 30, top: 42 }}>
            <Big size={98} color={on > 0 ? PAPER.inkSoft : PAPER.ink} style={{ whiteSpace: "nowrap" }}>
              100 <span style={{ fontSize: 56 }}>triệu</span>
            </Big>
          </div>
          <svg width={878} height={183} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <InkPath d="M26 112 L 352 76" progress={on} color={PAPER.red} width={11} />
            <InkPath d="M390 94 L 482 94 M 454 66 L 484 94 L 454 122" progress={arrow} color={PAPER.ink} width={11} />
          </svg>
          <Big size={136} color={PAPER.inkSoft} style={{ position: "absolute", left: 500, top: 20, width: 360, textAlign: "center", opacity: frame < sixty - 1 ? 0.55 : 0 }}>
            ?
          </Big>
          <div style={{ position: "absolute", left: 500, top: 0, width: 360, height: 176, display: "flex", alignItems: "center", justifyContent: "center", opacity: on, transform: `scale(${interpolate(frame, [sixty - 1, sixty + 3], [1.35, 1], clamp)})` }}>
            <Big size={136} color={PAPER.red} style={{ whiteSpace: "nowrap" }}>
              60 <span style={{ fontSize: 58 }}>triệu</span>
            </Big>
          </div>
        </div>
      </AbsoluteFill>
      <Caption />
      <Note>
        VN-Index từ đầu năm 2026: MBS, Thời báo Ngân hàng 15/12/2026
        <br />
        Minh là nhân vật, số tiền là ví dụ minh họa
      </Note>
      <Sfx name="cop.wav" at={sixty} volume={0.5} />
    </Page>
  );
};

/* Rổ cổ phiếu: dùng ở cảnh 2 và 6 (cùng một hình, để cảnh 6 gọi lại) ------------------------------------------------------ */

const BIG4 = [
  [0, 0, 26, 31],
  [26, 0, 24, 31],
  [0, 31, 24, 29],
  [24, 31, 26, 29],
];
/** Bốn mã MBS loại trừ trong phép tính giả định (Thời báo Ngân hàng 15/12/2026). */
const GROUP4 = ["VIC", "VHM", "VRE", "VPL"];
const SMALL = Array.from({ length: 30 }, (_, i) => [50 + (i % 6) * (50 / 6), Math.floor(i / 6) * 12, 50 / 6, 12]);
const SMALL_UP = [2, 9, 13, 20, 28];

/** Ô to là công ty lớn. `shown(i)` là độ hiện của ô thứ i, `glow` làm nổi bốn ô lớn, `away` 0..1 nhấc chúng ra khỏi rổ. */
const Basket: React.FC<{ x: number; y: number; w: number; shown?: (i: number) => number; glow?: number; away?: number; names?: number }> = ({ x, y, w, shown = () => 1, glow = 0, away = 0, names = 0 }) => {
  const u = w / 100;
  const h = 60 * u;
  const tile = ([a, b, c, d]: number[]) => ({ x: a * u + 3, y: b * u + 3, width: c * u - 6, height: d * u - 6 });
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <path d={`M ${w * 0.14} -14 C ${w * 0.2} ${-h * 0.32}, ${w * 0.8} ${-h * 0.32}, ${w * 0.86} -14`} fill="none" stroke="#9C6B34" strokeWidth={13} strokeLinecap="round" filter="url(#ink-line)" />
      <path d={`M -16 -14 L ${w + 16} -14 L ${w + 6} ${h + 2} Q ${w + 4} ${h + 18} ${w - 14} ${h + 18} L 14 ${h + 18} Q -4 ${h + 18} -6 ${h + 2} Z`} fill="#E6CDA0" stroke="#9C6B34" strokeWidth={9} strokeLinejoin="round" filter="url(#ink-line)" />
      {SMALL.map((t, i) => (
        <rect key={i} {...tile(t)} rx={4} fill={SMALL_UP.includes(i) ? PAPER.green : PAPER.red} opacity={0.88 * shown(i + 4)} stroke={PAPER.ink} strokeWidth={2.5} />
      ))}
      {BIG4.map((t, i) => {
        const r = tile(t);
        return (
          <g key={i} opacity={shown(i) * (1 - away)} transform={`translate(0 ${-away * (120 + i * 14)})`}>
            <rect {...r} rx={6} fill={PAPER.green} stroke={glow > 0.5 ? "#F2B705" : PAPER.ink} strokeWidth={2.5 + 6 * glow} />
            {names > 0 ? (
              <text x={r.x + r.width / 2} y={r.y + r.height / 2 + 22} textAnchor="middle" fontFamily={PAPER.body} fontWeight={700} fontSize={62} fill="#FFFFFF" opacity={names}>
                {GROUP4[i]}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

/* 2. Rổ cổ phiếu đối chiếu danh mục một mã -------------------------------------------------------------------------------- */

const LoiGiai: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const basket = cue("là cả", 45);
  const minh = cue("còn minh", 98);
  const one = cue("đúng một", 142);
  const tease = cue("nhưng mất", 180);
  const worst = cue("chưa phải", 212);
  const focus = 0.5 + 0.5 * fade(frame, minh - 5, 6); // hai danh mục có mặt từ đầu, tờ của Minh rõ lên khi nói tới
  const mark = useProgress(one + 8, 12);
  return (
    <Page n={2}>
      <Head kicker="Cùng một thị trường">Sao lệch xa vậy?</Head>
      <Swap
        at={tease - 6}
        a={
          <>
            <Sheet at={-6} rotate={-0.8} tape={false} style={{ position: "absolute", top: 290, left: 60, width: 505, height: 640, boxSizing: "border-box", padding: "22px 20px" }}>
              <Hand size={60} color={PAPER.blue} style={{ textAlign: "center" }}>
                <b>VN-Index</b>
              </Hand>
            </Sheet>
            <Basket x={102} y={485} w={420} shown={(i) => fade(frame, 1 + i * 0.35, 4)} />
            <Hand size={54} color={PAPER.ink} at={basket} style={{ position: "absolute", top: 815, left: 60, width: 505, textAlign: "center" }}>
              mã tăng, mã giảm
            </Hand>
            <div style={{ opacity: focus }}>
              <Sheet at={-3} rotate={1} tape={false} color={PAPER.sticky} style={{ position: "absolute", top: 290, left: 590, width: 360, height: 640, boxSizing: "border-box", padding: "22px 16px" }}>
                <Hand size={60} color={PAPER.red} style={{ textAlign: "center" }}>
                  <b>Minh</b>
                </Hand>
                <div style={{ position: "absolute", top: 150, left: 35, width: 290, height: 310, borderRadius: 14, background: PAPER.red, border: `6px solid ${PAPER.ink}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.06 * Math.max(0, 1 - Math.abs(frame - one - 4) / 8)})` }}>
                  <Big size={112} color="#FFFFFF">
                    1 mã
                  </Big>
                  <Hand size={54} color="#FFFFFF">
                    100% số tiền
                  </Hand>
                </div>
                <Hand size={54} color={PAPER.ink} at={one} style={{ position: "absolute", top: 525, left: 0, width: 360, textAlign: "center" }}>
                  chỉ trông vào nó
                </Hand>
              </Sheet>
            </div>
            <Hand size={66} color={PAPER.ink} at={one + 4} style={{ position: "absolute", top: 990, left: 60, width: 890, textAlign: "center" }}>
              <Marker progress={mark}>
                <b>Rổ nhiều mã ≠ một mã</b>
              </Marker>
            </Hand>
          </>
        }
        b={
          <>
            <Minh beats={[{ at: tease - 10, asset: "nghi_ngo" }, { at: worst, asset: "lo_lang" }]} enter={tease - 40} x={80} y={325} width={480} />
            <Hand size={60} color={PAPER.inkSoft} style={{ position: "absolute", top: 300, left: 575, width: 370, textAlign: "center" }}>
              Mất
            </Hand>
            <Big size={176} color={PAPER.ink} style={{ position: "absolute", top: 362, left: 575, width: 370, textAlign: "center" }}>
              40%
            </Big>
            <div style={{ position: "absolute", top: 585, left: 620, width: 280, height: 280, borderRadius: 18, background: PAPER.sticky, border: `6px dashed ${PAPER.red}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(3deg) scale(${1 + 0.1 * Math.max(0, 1 - Math.abs(frame - worst - 4) / 7)})` }}>
              <Big size={226} color={PAPER.red}>
                ?
              </Big>
            </div>
            <Hand size={72} color={PAPER.red} at={worst - 4} style={{ position: "absolute", top: 950, left: 60, width: 890, textAlign: "center" }}>
              <b>Còn một con số đau hơn</b>
            </Hand>
          </>
        }
      />
      <Caption />
      <Note>
        Rổ cổ phiếu vẽ minh họa, không theo số mã, tỷ trọng thật
        <br />
        Minh là nhân vật, tình huống tự đặt
      </Note>
      <Sfx name="lat-the.wav" at={minh - 4} volume={0.3} />
      <Sfx name="vuot-giay.wav" at={tease - 6} volume={0.35} />
    </Page>
  );
};

/* Biểu đồ nến dùng chung cho cảnh 3 và 4 ----------------------------------------------------------------------------------- */

const BARS = NEN.bars as Bar[];
const IX = NEN.index;
const SHARES = 5000; // 100 triệu ÷ 20.000 đ

/** Giá hiện tại (nghìn đồng) đúng bằng nến đang vẽ. */
const priceAt = (replay: number) => {
  const s = revealed(BARS, replay);
  return s[s.length - 1].c;
};

/** Vẽ đậm thêm khối lượng (bản dùng chung để nhạt 50%) cho rõ trên điện thoại. */
const Vol: React.FC<{ s: Scales; replay: number; from: number }> = ({ s, replay, from }) => {
  const bars = revealed(BARS, replay);
  return (
    <g>
      {bars.map((b, i) => {
        if (i < from) return null;
        const ceil = i > 0 && b.c >= ceilingPrice(bars[i - 1].c, 0.07) - 1e-6;
        return <rect key={i} x={s.x(i) - s.bw / 2} y={s.yv(b.v)} width={s.bw} height={s.plot.volTop + s.plot.volHeight - s.yv(b.v)} fill={ceil ? CEIL : b.c >= b.o ? UP : DOWN} opacity={0.6} />;
      })}
    </g>
  );
};

/** Khung nến 912 × 530 px trên hình: cao hơn V3 (467) khoảng 13%, chữ trục to hơn 10%. */
const Nen: React.FC<{ replay: number; from: number; to: number; top: number; annotate: (s: Scales) => React.ReactNode }> = ({ replay, from, to, top, annotate }) => (
  <div style={{ position: "absolute", left: 45, top, width: 730, height: 424, transform: "scale(1.25)", transformOrigin: "0 0" }}>
    <FinancialChart
      bars={BARS}
      width={730}
      height={424}
      replay={replay}
      from={from}
      to={to}
      pMin={9}
      pMax={21.4}
      volPane={0.25}
      ma20={false}
      legend={false}
      headroom={40}
      band={0.07}
      dateEvery={10}
      annotate={(s) => (
        <>
          <Vol s={s} replay={replay} from={from} />
          {annotate(s)}
        </>
      )}
    />
  </div>
);

/** Điểm mua: vòng đặc, đường giá vốn và nhãn nền đen chữ trắng. */
const BuyRing: React.FC<{ s: Scales; o: number; right?: boolean }> = ({ s, o, right = false }) => {
  const x = s.x(IX.buy);
  const y = s.y(20);
  const left = right ? x + 24 : x - 24 - 266;
  return (
    <g opacity={o}>
      <line x1={x} x2={s.plot.width} y1={y} y2={y} stroke={PAPER.ink} strokeWidth={3.5} strokeDasharray="10 8" />
      <circle cx={x} cy={y} r={15} fill={PAPER.sticky} stroke={PAPER.ink} strokeWidth={6} />
      <rect x={left} y={y - 54} width={266} height={44} rx={9} fill={PAPER.ink} />
      <text x={left + 133} y={y - 21} textAnchor="middle" fontFamily={PAPER.hand} fontWeight={700} fontSize={37} fill="#FFFFFF">
        Minh mua 20.000 đ
      </text>
    </g>
  );
};

/* 3. Sợ lỡ chuyến tàu ------------------------------------------------------------------------------------------------------- */

const Fomo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const twenty = cue("20 nghìn", 60);
  const friends = cue("bạn bè", 92);
  const crowd = cue("hội nhóm", 122);
  const fear = cue("sợ lỡ", 176);
  const all = cue("mua hết", 212);
  const buy = cue("ngay giá", 249);
  const ten = cue("10 lên", 45);
  const replay = interpolate(frame, [4, twenty + 20], [2, IX.buy + 1], clamp);
  const shake = useImpact(buy - 3, 10);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Head kicker="Đầu năm, giá cứ thế mà lên" color={PAPER.red}>
          Sợ lỡ chuyến tàu
        </Head>
        <Nen replay={replay} from={-0.5} to={38} top={270} annotate={(s) => <BuyRing s={s} o={fade(frame, buy, 4)} />} />
        <DataTag text="Giá mô phỏng (nghìn đồng)" style={{ left: 60, top: 288, opacity: 1 - fade(frame, buy - 6, 5) }} />
        <Minh beats={[{ at: -20, asset: "laptop" }, { at: twenty, asset: "dien_thoai_tang" }, { at: crowd, asset: "hao_hung" }, { at: fear, asset: "dat_mua" }]} enter={-20} x={75} y={818} width={265} />
        <Swap
          at={all - 8}
          a={
            <>
              {frame < friends - 2 ? (
                <div style={{ position: "absolute", top: 828, left: 400, width: 550, textAlign: "center" }}>
                  <Big size={124} color={PAPER.green} style={{ whiteSpace: "nowrap", opacity: fade(frame, ten - 2, 4) }}>
                    10 <span style={{ fontFamily: PAPER.body, fontWeight: 700, fontSize: 92, opacity: frame >= twenty - 1 ? 1 : 0 }}>→</span> <span style={{ opacity: frame >= twenty - 1 ? 1 : 0 }}>20</span>
                  </Big>
                  <Hand size={56} color={PAPER.ink} at={ten} style={{ marginTop: 6 }}>
                    nghìn đồng một cổ phiếu
                  </Hand>
                </div>
              ) : null}
              <Thought at={friends} x={400} y={804} width={530} tail="left" color="#DDEFE6">
                <Hand size={56} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
                  “Lãi gấp đôi rồi!”
                </Hand>
              </Thought>
              <Thought at={crowd} x={400} y={938} width={530} tail="left" color={PAPER.sticky}>
                <Hand size={68} color={PAPER.red} style={{ whiteSpace: "nowrap" }}>
                  <b>“Còn lên nữa!”</b>
                </Hand>
              </Thought>
            </>
          }
          b={
            <div style={{ position: "absolute", top: 806, left: 400, width: 550, textAlign: "center" }}>
              <Hand size={54} color={PAPER.ink}>
                Dồn hết vào một mã
              </Hand>
              <Big size={138} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
                100 <span style={{ fontSize: 72 }}>triệu</span>
              </Big>
            </div>
          }
        />
        <Stamp at={buy - 8} size={74} rotate={-5} style={{ left: 560, top: 1008, whiteSpace: "nowrap", opacity: frame >= buy - 1 ? 0.93 : 0, transform: `rotate(-5deg) scale(${interpolate(frame, [buy - 1, buy + 3], [1.15, 1], clamp)})` }}>
          MUA!
        </Stamp>
      </AbsoluteFill>
      <Caption />
      <Note>
        Giá, khối lượng mô phỏng, không phải mã thật. Chưa tính phí, thuế
        <br />
        100 triệu ÷ 20.000 đồng = 5.000 cổ phiếu
      </Note>
      <Sfx name="lat-the.wav" at={friends} volume={0.3} />
      <Sfx name="lat-the.wav" at={crowd} volume={0.3} />
      <Sfx name="cop.wav" at={buy} volume={0.45} />
    </Page>
  );
};

/** 40 triệu chia thành tháng thu nhập 9,2 triệu: bốn ô đầy và ô thứ năm đầy 35% (3,2 ÷ 9,2), đúng tỷ lệ. */
const ThangLuong: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const W = 152;
  const part = (40 - 4 * 9.2) / 9.2;
  return (
    <>
      <svg width={860} height={130} style={{ position: "absolute", top: 560, left: 80, overflow: "visible" }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const full = i < 4;
          const mid = full ? W / 2 : W * part + (W * (1 - part)) / 2;
          return (
            <g key={i} transform={`translate(${12 + i * (W + 17)} 0)`} opacity={fade(frame, at + i * 4, 4)}>
              <rect x={0} y={0} width={W} height={118} rx={10} fill="rgba(255,255,255,0.45)" stroke={PAPER.inkSoft} strokeWidth={4} strokeDasharray={full ? undefined : "11 8"} />
              <rect x={0} y={0} width={full ? W : W * part} height={118} rx={10} fill={PAPER.sticky} stroke={PAPER.ink} strokeWidth={5} />
              <text x={mid} y={42} textAnchor="middle" fontFamily={PAPER.hand} fontSize={34} fill={PAPER.ink}>
                {full ? `tháng ${i + 1}` : "thêm"}
              </text>
              <text x={mid} y={96} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={50} fill={PAPER.ink}>
                {full ? "9,2" : "3,2"}
              </text>
            </g>
          );
        })}
      </svg>
      <Hand size={56} color={PAPER.ink} at={at + 14} style={{ position: "absolute", top: 700, left: 50, width: 910, textAlign: "center", whiteSpace: "nowrap" }}>
        40 triệu ≈ <b style={{ color: PAPER.red }}>4,3 tháng</b> thu nhập bình quân
      </Hand>
    </>
  );
};

/* 4. Giá quay đầu, mất 40 triệu (cao trào) -------------------------------------------------------------------------------- */

const CuRoi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const turn = cue("giá quay", 18);
  const p20 = cue("20 nghìn", 49);
  const p16 = cue("16", 74);
  const p12 = cue("12 nghìn", 100);
  const acc = cue("tài khoản", 125);
  const lost = cue("40 triệu", 172);
  const pay = cue("4 tháng", 220);
  const replay = interpolate(frame, [p20 - 8, p16 + 5, p12 + 14], [IX.buy + 1, IX.p16 + 1, IX.end + 1], clamp);
  const money = Math.round((priceAt(replay) * SHARES) / 1000);
  const hush = frame >= lost - 1 ? 1 : 0.72 * fade(frame, lost - 16, 12); // khoảng lặng: biểu đồ mờ đi, tắt đúng lúc mộc đóng
  const shake = useImpact(lost - 4, 22);
  const mark = (s: Scales, i: number, v: number, text: string, o: number, dx: number, dy: number) => (
    <g opacity={o}>
      <circle cx={s.x(i)} cy={s.y(v)} r={10} fill={PAPER.red} stroke={PAPER.ink} strokeWidth={3} />
      <text x={s.x(i) + dx} y={s.y(v) + dy} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={42} fill={PAPER.red} stroke={PAPER.paper} strokeWidth={10} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Head kicker="Minh vừa mua xong" color={PAPER.red}>
          Giá quay đầu
        </Head>
        <AbsoluteFill style={{ opacity: 1 - hush }}>
          <Nen
            replay={replay}
            from={17.5}
            to={61}
            top={270}
            annotate={(s) => (
              <>
                <BuyRing s={s} o={1} right />
                {mark(s, IX.p16, 16, "16.000", fade(frame, p16 + 5, 4), -82, 34)}
                {mark(s, IX.end, 12, "12.000", fade(frame, p12 + 14, 4), -92, 30)}
              </>
            )}
          />
          <DataTag text="Giá mô phỏng" style={{ left: 60, top: 545 }} />
        </AbsoluteFill>
        <Stamp at={lost - 8} size={132} rotate={-3} style={{ left: 105, top: 325, width: 800, boxSizing: "border-box", whiteSpace: "nowrap", opacity: frame >= lost - 1 ? 0.93 : 0, transform: `rotate(-3deg) scale(${interpolate(frame, [lost - 1, lost + 3], [1.12, 1], clamp)})` }}>
          −40 TRIỆU
        </Stamp>
        {frame >= pay - 24 ? <ThangLuong at={pay - 20} /> : null}
        <Minh beats={[{ at: -20, asset: "dat_mua" }, { at: turn, asset: "ngac_nhien" }, { at: p16, asset: "lo_lang" }, { at: p12 + 6, asset: "tai_khoan_giam" }, { at: lost, asset: "hoi_tiec" }, { at: pay, asset: "mat_ngu" }]} enter={-20} x={75} y={818} width={265} />
        <div style={{ position: "absolute", top: 812, left: 400, width: 550, textAlign: "center" }}>
          <Hand size={56} color={PAPER.ink}>
            <Marker progress={useProgress(acc, 12)}>Tài khoản của Minh</Marker>
          </Hand>
          <Big size={176} color={money < 100 ? PAPER.red : PAPER.ink} style={{ marginTop: 6, whiteSpace: "nowrap" }}>
            {money} <span style={{ fontSize: 80 }}>triệu</span>
          </Big>
        </div>
      </AbsoluteFill>
      <Caption />
      <Note>
        Ví dụ minh họa: 5.000 cổ phiếu × giá mô phỏng, chưa tính phí, thuế
        <br />
        Thu nhập bình quân người lao động: Cục Thống kê, quý III/2026
      </Note>
      <Sfx name="cop.wav" at={lost} volume={0.55} />
    </Page>
  );
};

/* 5. Nghịch lý hòa vốn ------------------------------------------------------------------------------------------------------ */

const HoaVon: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const think = cue("giảm 40", 29);
  const wrong = cue("sai rồi", 126);
  const up40 = cue("tăng 40", 167);
  const b84 = cue("84 triệu", 203);
  const full = cue("muốn về", 233);
  const must = cue("phải tăng", 279);
  const need = cue("67", 315);
  const shake = useImpact(need - 4, 16);
  const W = 720;
  const g84 = interpolate(frame, [up40, b84 + 4], [0, 1], clamp);
  const gap = fade(frame, b84 + 8, 6);
  const needGap = useGrow(must, 14);
  const pop = 1 + 0.12 * Math.max(0, 1 - Math.abs(frame - need - 4) / 6);
  const rows = [
    { name: "Vốn ban đầu", v: 100, color: PAPER.blue, o: 1, y: 0, label: "100", lo: 1 },
    { name: "Giảm 40%", v: 60, color: PAPER.red, o: fade(frame, think - 2, 5), y: 112, label: "60", lo: 1 },
    { name: "Tăng lại 40%", v: 60 + 24 * g84, color: PAPER.green, o: fade(frame, up40 - 4, 5), y: 224, label: "84", lo: gap },
  ];
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Head kicker="Con số đau hơn cả 40%" color={PAPER.red}>
          Bao giờ mới hòa?
        </Head>
        <Minh beats={[{ at: -20, asset: "dong_y" }, { at: wrong, asset: "ngac_nhien" }, { at: up40 - 18, asset: "tinh_lo" }, { at: need, asset: "sung_so" }]} enter={-20} x={80} y={310} width={350} />
        <Swap
          at={full - 6}
          a={
            <>
            <Thought at={think - 2} x={475} y={330} width={465} tail="left">
              <Hand size={60} color={PAPER.ink} style={{ lineHeight: 1.18, opacity: 1 - 0.88 * fade(frame, wrong - 3, 4) }}>
                “Giảm 40%,
                <br />
                tăng lại 40%
                <br />
                là <b style={{ color: PAPER.green }}>hòa</b>!”
              </Hand>
            </Thought>
            <Stamp at={wrong - 8} size={92} rotate={-6} style={{ left: 490, top: 395, whiteSpace: "nowrap", opacity: frame >= wrong - 1 ? 0.93 : 0, transform: `rotate(-6deg) scale(${interpolate(frame, [wrong - 1, wrong + 3], [1.15, 1], clamp)})` }}>
              SAI RỒI
            </Stamp>
            </>
          }
          b={
          <div style={{ position: "absolute", top: 305, left: 440, width: 520, textAlign: "center" }}>
            <Hand size={52} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
              Từ 60 về lại 100, phải tăng
            </Hand>
            <div style={{ position: "relative", height: 250 }}>
              <Big size={236} color={PAPER.inkSoft} style={{ position: "absolute", inset: 0, opacity: frame >= need - 1 ? 0 : 1 }}>
                ?
              </Big>
              <Big size={236} color={PAPER.red} style={{ position: "absolute", inset: 0, opacity: frame >= need - 1 ? 1 : 0, transform: `scale(${pop})` }}>
                67%
              </Big>
            </div>
            <Hand size={52} color={PAPER.ink} at={need + 8}>
              40 ÷ 60 ≈ <b style={{ color: PAPER.red }}>66,7%</b>
            </Hand>
          </div>
          }
        />
        <div style={{ position: "absolute", top: 755, left: 80, width: 880, height: 340 }}>
          {rows.map((r) => (
            <svg key={r.name} width={W + 160} height={96} style={{ position: "absolute", top: r.y, left: 0, overflow: "visible", opacity: r.o }}>
              <rect x={0} y={4} width={(r.v / 100) * W} height={88} rx={6} fill={r.color} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
              <text x={22} y={66} fontFamily={PAPER.hand} fontSize={50} fill="#FFFFFF">
                {r.name}
              </text>
              <text x={(r.v / 100) * W - 20} y={65} textAnchor="end" fontFamily={PAPER.serif} fontWeight={900} fontSize={52} fill="#FFFFFF" opacity={r.lo}>
                {r.label}
              </text>
            </svg>
          ))}
          <svg width={W + 160} height={340} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <line x1={W} y1={98} x2={W} y2={322} stroke={PAPER.ink} strokeWidth={4} strokeDasharray="12 10" opacity={fade(frame, think)} />
            <text x={W + 14} y={64} fontFamily={PAPER.hand} fontSize={46} fill={PAPER.ink}>
              triệu
            </text>
            <g opacity={gap}>
              <rect x={W * 0.84 + 4} y={230} width={W * 0.16 - 8} height={84} fill="rgba(195,53,43,0.1)" stroke={PAPER.red} strokeWidth={4} strokeDasharray="12 8" />
              <text x={W + 16} y={290} fontFamily={PAPER.hand} fontWeight={700} fontSize={46} fill={PAPER.red}>
                hụt 16
              </text>
            </g>
            <g opacity={needGap > 0 ? 1 : 0}>
              <rect x={W * 0.6 + 6} y={118} width={Math.max(1, (W * 0.4 - 10) * needGap)} height={84} fill="rgba(195,53,43,0.12)" stroke={PAPER.red} strokeWidth={5} strokeDasharray="12 8" />
              <text x={W * 0.8} y={178} textAnchor="middle" fontFamily={PAPER.hand} fontWeight={700} fontSize={50} fill={PAPER.red} opacity={needGap >= 1 ? 1 : 0}>
                cần thêm 40
              </text>
            </g>
          </svg>
        </div>
      </AbsoluteFill>
      <Caption />
      <Note>
        Ví dụ minh họa, đơn vị triệu đồng, chưa tính phí, thuế
      </Note>
      <Sfx name="cop.wav" at={wrong} volume={0.45} />
      <Sfx name="cop.wav" at={need} volume={0.55} />
    </Page>
  );
};

/* 6. Vì sao chỉ số chỉ giảm 7% ---------------------------------------------------------------------------------------------- */

const ChiSo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const big = cue("công ty", 92);
  const heavy = cue("càng nặng", 125);
  const four = cue("4 mã", 183);
  const lift = cue("kéo chỉ", 231);
  const gain = cue("tăng gần", 187);
  const drop = cue("bỏ 4", 271);
  const then = cue("chỉ số giảm", 308);
  const thirteen = cue("13", 329);
  const last = cue("chỉ số không", 366);
  const mark = useProgress(cue("tài khoản", 391), 14);
  const up = useGrow(lift, 10);
  const glow = Math.max(0.6 * fade(frame, big, 6) * (1 - fade(frame, four - 10, 5)), fade(frame, four, 6));
  const away = interpolate(frame, [drop + 2, drop + 16], [0, 1], { ...clamp, easing: (t) => t * t });
  const g = interpolate(frame, [then + 2, thirteen - 2], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 2) });
  const K = 34;
  return (
    <Page n={6}>
      <Head kicker="Vậy con số 7% ở đâu ra?">Ai đỡ chỉ số?</Head>
      <Swap
        at={then - 8}
        a={
          <>
            <Basket x={115} y={415} w={790} glow={glow} away={away} names={fade(frame, four - 2, 5)} />
            <div style={{ position: "absolute", top: 291, left: 340, width: 340, textAlign: "center", background: PAPER.blue, border: `4px solid ${PAPER.ink}`, borderRadius: 12, boxSizing: "border-box", padding: "2px 0 6px", transform: `translateY(${-8 * up * (1 - away)}px)` }}>
              <Hand size={52} color="#FFFFFF" style={{ whiteSpace: "nowrap" }}>
                <b>VN-Index −7%</b>
              </Hand>
            </div>
            <div style={{ position: "absolute", top: 955, left: 50, width: 900, textAlign: "center" }}>
              {frame < four - 2 ? (
                <Hand size={64} color={PAPER.ink} at={big - 4} style={{ whiteSpace: "nowrap" }}>
                  Công ty càng lớn,{" "}
                  <Marker progress={interpolate(frame, [heavy, heavy + 12], [0, 1], clamp)}>
                    <b>càng nặng trong rổ</b>
                  </Marker>
                </Hand>
              ) : frame < drop ? (
                <Hand size={64} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
                  {frame < gain - 2 ? <b>4 mã nhóm Vingroup</b> : <b>Cả nhóm Vingroup: <span style={{ color: PAPER.green }}>+28,8%</span></b>}
                </Hand>
              ) : (
                <Hand size={68} color={PAPER.red} style={{ whiteSpace: "nowrap" }}>
                  <b>Nếu bỏ 4 mã này ra…</b>
                </Hand>
              )}
            </div>
          </>
        }
        b={
          <Swap
            at={last - 8}
            a={
              <>
                <Hand size={56} color={PAPER.blue} style={{ position: "absolute", top: 308, left: 70, width: 430, textAlign: "center" }}>
                  <b>VN-Index</b>
                </Hand>
                <Hand size={56} color={PAPER.red} style={{ position: "absolute", top: 308, left: 510, width: 440, textAlign: "center", whiteSpace: "nowrap" }}>
                  <b>Bỏ 4 mã này ra</b>
                </Hand>
                <ZeroLine y={395} w={870} />
                <FallBar x={140} y={395} w={290} v={7} k={K} color={PAPER.blue} />
                <Big size={112} color="#FFFFFF" style={{ position: "absolute", top: 460, left: 70, width: 430, textAlign: "center" }}>
                  −7%
                </Big>
                <FallBar x={555} y={395} w={350} v={13.4 * g} k={K} color={PAPER.red} />
                <Big size={88} color="#FFFFFF" style={{ position: "absolute", top: 600, left: 510, width: 440, textAlign: "center", opacity: frame >= thirteen - 2 ? 1 : 0, whiteSpace: "nowrap" }}>
                  −13,4%
                </Big>
                <Minh beats={[{ at: then - 12, asset: "thac_mac" }, { at: thirteen, asset: "ngac_nhien" }]} enter={then - 40} x={130} y={745} width={310} />
                <DataTag kind="nguon" text="Số liệu: MBS" style={{ left: 555, top: 890, width: 350, textAlign: "center", boxSizing: "border-box" }} />
                <DataTag text="Phép tính giả định" style={{ left: 555, top: 960, width: 350, textAlign: "center", boxSizing: "border-box" }} />
              </>
            }
            b={
              <Sheet at={last - 30} rotate={-1.2} color={PAPER.sticky} style={{ position: "absolute", top: 410, left: 75, width: 860, boxSizing: "border-box", padding: "64px 20px 72px", textAlign: "center" }}>
                <Big size={118}>Chỉ số</Big>
                <Big size={88} color={PAPER.red} style={{ margin: "18px 0" }}>
                  không phải
                </Big>
                <Big size={88} style={{ whiteSpace: "nowrap" }}>
                  <Marker progress={mark}>tài khoản của bạn</Marker>
                </Big>
              </Sheet>
            }
          />
        }
      />
      <Caption />
      <Note>
        {frame < then - 8 ? "Ô vẽ minh họa, không theo tỷ trọng thật. Nêu mã để giải thích chỉ số" : "Cùng kỳ: từ cuối năm 2025. −13,4% là mức giả định do MBS tính"}
        <br />
        Nguồn: MBS, dẫn bởi Thời báo Ngân hàng 15/12/2026
      </Note>
      <Sfx name="lat-the.wav" at={four - 2} volume={0.3} />
      <Sfx name="vuot-giay.wav" at={drop + 3} volume={0.4} />
      <Sfx name="vuot-giay.wav" at={last - 8} volume={0.35} />
    </Page>
  );
};

/* 7. Thẻ ba câu hỏi: cuối cảnh cả ba dòng rõ như nhau để chụp màn hình -------------------------------------------------------- */

const BaCau: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const save = cue("lưu lại", 29);
  const rows = [
    { at: cue("giá đang", 90), n: cue("một", 72), q: "Giá đắt hay rẻ?", s: "So với lợi nhuận doanh nghiệp làm ra" },
    { at: cue("tiền này", 179), n: cue("hai", 159), q: "Bao giờ cần dùng tiền?", s: "Sắp cần dùng thì khó chờ giá hồi lại" },
    { at: cue("nếu giảm", 247), n: cue("ba", 229, 1), q: "Giảm 40%, mất bao nhiêu?", s: "Bỏ vào 100 triệu là mất 40 triệu" },
  ];
  const done = cue("bao nhiêu", 297) + 18;
  return (
    <Page n={7}>
      <div style={{ position: "absolute", top: 118, left: 90, width: 640 }}>
        <Hand size={50} color={PAPER.red} style={{ whiteSpace: "nowrap" }}>
          Lưu lại, xem trước khi mua
        </Hand>
        <Big size={112} style={{ marginTop: 4, whiteSpace: "nowrap" }}>
          <Marker progress={useProgress(save, 14)}>3 câu</Marker> tự hỏi
        </Big>
      </div>
      <Minh beats={[{ at: -20, asset: "y_tuong" }, { at: done, asset: "nhe_nhom" }]} x={760} y={95} width={200} rotate={3} name={false} />
      <div style={{ position: "absolute", top: 350, left: 65, width: 885, height: 745, background: PAPER.sheet, border: `6px solid ${PAPER.ink}`, borderRadius: 20, boxSizing: "border-box", boxShadow: "0 20px 30px -18px rgba(40,25,5,0.6)" }}>
        {rows.map((r, i) => {
          const o = fade(frame, r.at - 4, 6);
          const on = frame >= r.n - 2 && (i === 2 || frame < rows[i + 1].n - 2) && frame < done;
          return (
            <React.Fragment key={r.q}>
              {i ? <div style={{ position: "absolute", top: i * 244 + 1, left: 30, right: 30, height: 3, background: "rgba(31,27,22,0.16)" }} /> : null}
              <div style={{ position: "absolute", top: 10 + i * 244, left: 10, right: 10, height: 226, borderRadius: 12, background: on ? "rgba(255,233,138,0.7)" : "transparent", display: "flex", alignItems: "center", gap: 24, paddingLeft: 18, boxSizing: "border-box" }}>
                <div style={{ width: 108, height: 108, flexShrink: 0, borderRadius: 54, background: PAPER.teal, opacity: frame >= r.n - 2 ? 1 : 0.28, color: "#FFFFFF", fontFamily: PAPER.serif, fontWeight: 900, fontSize: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                <div style={{ opacity: o }}>
                  <Big size={51} style={{ whiteSpace: "nowrap" }}>
                    {r.q}
                  </Big>
                  <Hand size={46} color="#4A4339" style={{ marginTop: 10, whiteSpace: "nowrap" }}>
                    {r.s}
                  </Hand>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <Caption />
      <Note>
        Nội dung giáo dục, không phải khuyến nghị mua bán
        <br />
        Con số 40% lấy theo ví dụ của Minh
      </Note>
      {rows.map((r, i) => (
        <Sfx key={r.q} name={`buoc-${i + 1}.wav`} at={r.n - 2} volume={0.35} />
      ))}
    </Page>
  );
};

/* 8. Câu hỏi bình luận, rồi Seri 2 ------------------------------------------------------------------------------------------- */

const Ket: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const tell = cue("kể minh", 82);
  const seri = cue("seri 2", 114);
  const learn = cue("cách chọn", 156);
  const draw = useGrow(seri + 2, 20);
  const mark = useProgress(learn, 14);
  return (
    <Page n={8}>
      <Minh beats={[{ at: -20, asset: "thac_mac" }, { at: tell, asset: "vui" }, { at: seri - 5, asset: "quyet_tam" }]} enter={-20} x={85} y={125} width={460} />
      <Swap
        at={seri - 7}
        a={
          <>
          <Big size={150} color={PAPER.blue} style={{ position: "absolute", top: 220, left: 570, width: 380, textAlign: "center" }}>
            −7%
          </Big>
          <Hand size={66} color={PAPER.ink} style={{ position: "absolute", top: 390, left: 570, width: 380, textAlign: "center" }}>
            hay sâu hơn?
          </Hand>
          <div style={{ position: "absolute", top: 710, left: 75 }}>
            <CommentBubble at={2} width={870}>
              <span style={{ fontSize: 68 }}>Tài khoản của bạn từng giảm mạnh hơn <span style={{ whiteSpace: "nowrap" }}>VN-Index</span> chưa?</span>
            </CommentBubble>
          </div>
          </>
        }
        b={
          <>
          <svg width={345} height={450} viewBox="0 0 330 430" style={{ position: "absolute", top: 150, left: 590, overflow: "visible", transform: "rotate(3deg)" }}>
            <rect x={20} y={10} width={300} height={410} rx={16} fill={PAPER.teal} stroke={PAPER.ink} strokeWidth={7} filter="url(#ink-line)" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M4 ${50 + i * 46} L 40 ${50 + i * 46}`} stroke={PAPER.ink} strokeWidth={8} strokeLinecap="round" />
            ))}
            <rect x={62} y={56} width={232} height={112} rx={8} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} />
            <text x={178} y={133} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={58} fill={PAPER.ink}>
              SERI 2
            </text>
            {draw > 0 ? <InkPath d="M76 360 L 130 300 L 172 326 L 226 250 L 284 218" progress={draw} color="#FFFFFF" width={12} /> : null}
          </svg>
          <div style={{ position: "absolute", top: 705, left: 60, width: 890, textAlign: "center" }}>
            <Hand size={60} color={PAPER.red}>
              Seri mới, Minh học lại từ đầu
            </Hand>
            <Big size={84} style={{ marginTop: 8, whiteSpace: "nowrap" }}>
              <Marker progress={mark}>Chọn doanh nghiệp</Marker>
            </Big>
            <div style={{ display: "inline-block", marginTop: 46, background: PAPER.teal, color: "#FFFFFF", border: `5px solid ${PAPER.teal}`, borderRadius: 999, padding: "16px 56px 20px", fontFamily: PAPER.body, fontWeight: 700, fontSize: 58, boxShadow: `0 10px 0 ${PAPER.tealAccent}` }}>Theo dõi để xem tiếp</div>
          </div>
          </>
        }
      />
      <Caption />
      <Note>Nội dung giáo dục, không phải khuyến nghị đầu tư</Note>
      <Sfx name="lat-the.wav" at={tell} volume={0.25} />
      <Sfx name="vuot-giay.wav" at={seri - 8} volume={0.4} />
    </Page>
  );
};

const ORDER = ["hook", "loigiai", "fomo", "curoi", "hoavon", "chiso", "bacau", "ket"];
const SCENES: Record<string, React.FC> = { hook: Hook, loigiai: LoiGiai, fomo: Fomo, curoi: CuRoi, hoavon: HoaVon, chiso: ChiSo, bacau: BaCau, ket: Ket };

/** Trùng `TAILS` trong `scripts/mxh/s1-06-co-phieu-v3-1/nhac_nen.py`: đổi ở đây thì chạy lại nhạc. Cảnh 5 giữ lâu để nhớ 67%. */
const TAILS = { hook: 12, loigiai: 12, fomo: 12, curoi: 22, hoavon: 54, chiso: 20, bacau: 84, ket: 34 };

const base = makeSeries(DIR, ORDER, SCENES, TAILS);

const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={1} />
  </AbsoluteFill>
);

/** Giọng vi-vn-tutor-8 như Tập 4, 5, V1 tới V3. */
export const S1Tap6V31 = { ...base, Video };

/** Ảnh bìa 1080 × 1920: phần chính nằm trong ô 3:4 ở giữa (y 240..1680) mà trang cá nhân TikTok cắt ra. */
export const S1Tap6V31Bia: React.FC = () => (
  <PaperPage logo={staticFile("brand/logo-paper2pro-mark.png")} page="Seri Tiền đi đâu · Tập 6/6" headerTop={214}>
    <div style={{ position: "absolute", top: 300, left: 0, width: 1080, background: PAPER.teal, borderTop: `14px solid ${PAPER.tealAccent}`, padding: "26px 0 30px", textAlign: "center", color: "#FFFFFF", fontFamily: PAPER.body, fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 22px 40px -20px rgba(10,40,38,0.7)" }}>
      <div style={{ fontSize: 84, lineHeight: 1.1 }}>THỊ TRƯỜNG GIẢM 7%</div>
      <div style={{ fontSize: 120, lineHeight: 1.2, marginTop: 30, color: "#FFE98A" }}>TÔI MẤT 40%?!</div>
    </div>
    <Big size={345} color={PAPER.red} style={{ position: "absolute", top: 672, left: 0, width: 1080, textAlign: "center", whiteSpace: "nowrap" }}>
      −40%
    </Big>
    <Img src={staticFile(minhAssetPath("tai_khoan_giam"))} style={{ position: "absolute", left: 130, top: 1010, width: 820, filter: "drop-shadow(6px 0 0 #FFFDF7) drop-shadow(-6px 0 0 #FFFDF7) drop-shadow(0 -6px 0 #FFFDF7)" }} />
    <div style={{ position: "absolute", left: 0, top: 1800, width: 1080, height: 120, background: PAPER.teal }} />
  </PaperPage>
);
