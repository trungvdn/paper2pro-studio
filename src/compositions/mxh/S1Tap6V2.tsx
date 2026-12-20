import React from "react";
import { AbsoluteFill, Html5Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, Sheet, Stamp, useImpact, usePop, useProgress } from "../../paper/kit";
import { Sfx, Splatter, useCue, useSceneTiming } from "../../paper/scene";
import type { WordTiming } from "../../lib/captions";
import { Big, makeSeries } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import { FollowButton, TitleBand, Top, fade, makePage, useGrow } from "./s1kit";
import { CommentBubble, Envelope, MinhCard, Thought, useCounter } from "./s1story";

/**
 * Seri 1 Tập 6 Cổ phiếu, bản V2 (8 cảnh, khoảng 82 giây): một câu chuyện, Minh sợ lỡ chuyến tàu, 100 triệu còn 60 triệu.
 * Khác V1 (`S1Tap6.tsx`, giữ nguyên): lời giải ở giây 5, Minh to, mỗi cảnh một hình chính, không trôi trang, phụ đề tô số,
 * nhãn tách "Số liệu thật" và "Ví dụ minh họa", nhạc ba đoạn. Mọi cột vẽ đúng tỷ lệ từ vạch 0. Không nêu mã cổ phiếu.
 * Kịch bản, phép tính, nguồn: `scripts/mxh/s1-06-co-phieu-v2/`.
 */

const DIR = "mxh/s1-06-co-phieu-v2";
const Page = makePage(6);
const MINH_NOTE = "Minh là nhân vật minh họa; tình huống, giá, số tiền tự đặt, chưa tính phí, thuế";
const MBS = "Từ đầu năm 2026, số liệu MBS qua CafeF 15/12/2026";

/* Phụ đề, nhãn, dòng nguồn -------------------------------------------------------------------------------------------- */

type Token = { text: string; startMs: number; key: boolean };

const PAIRS = new Set(["bao giờ", "bao nhiêu", "bình quân", "thu nhập", "cổ phiếu", "thị trường", "tài khoản", "chỉ số", "doanh nghiệp", "công nghệ", "tiền lãi", "đau nhất", "chuyến tàu", "ba câu", "đi làm", "seri 2", "học lại"]);

/** Gộp "7 phần trăm" thành "7%", "100 triệu" thành một cụm; cụm có số là từ khóa. */
const tokens = (words: WordTiming[]): Token[] => {
  const out: Token[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const a = words[i + 1]?.text.toLowerCase() ?? "";
    const b = words[i + 2]?.text.toLowerCase() ?? "";
    if (/^\d+$/.test(w.text) && a === "phần" && b.startsWith("trăm")) {
      out.push({ text: `${w.text}%${b.slice(4)}`, startMs: w.startMs, key: true });
      i += 2;
    } else if (/^\d+$/.test(w.text) && /^(triệu|nghìn|tháng)/.test(a)) {
      out.push({ text: `${w.text} ${words[i + 1].text}`, startMs: w.startMs, key: true });
      i += 1;
    } else if (PAIRS.has(`${w.text} ${a}`.toLowerCase().replace(/[.,:?!]+$/, ""))) {
      out.push({ text: `${w.text}\u00A0${words[i + 1].text}`, startMs: w.startMs, key: false });
      i += 1;
    } else out.push({ text: w.text, startMs: w.startMs, key: /^\d/.test(w.text) });
  }
  return out;
};

/** Cụm phụ đề: ngắt theo dấu câu, tối đa 7 từ, vế một hai từ đi cùng vế sau. */
const groupsOf = (ts: Token[], max = 7): Token[][] => {
  const clauses: Token[][] = [];
  let cur: Token[] = [];
  ts.forEach((w) => {
    cur.push(w);
    const strong = /[.?!]$/.test(w.text);
    if ((strong && cur.length >= 2) || (/[,:]$/.test(w.text) && cur.length >= 3)) {
      clauses.push(cur);
      cur = [];
    }
  });
  if (cur.length) clauses.push(cur);
  return clauses.flatMap((c) => {
    const chars = c.reduce((s, w) => s + w.text.length + 1, 0);
    const size = Math.ceil(c.length / Math.max(Math.ceil(c.length / max), Math.ceil(chars / 37)));
    const parts: Token[][] = [];
    for (let i = 0; i < c.length; i += size) parts.push(c.slice(i, i + size));
    return parts;
  });
};

/** Phụ đề lớn, tránh cột nút bên phải của TikTok; số tô đỏ, từ đang đọc tô bút dạ. */
const Caption: React.FC<{ top?: number }> = ({ top = 1062 }) => {
  const { words, offset } = useSceneTiming();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = ((frame - offset) / fps) * 1000;
  const groups = React.useMemo(() => groupsOf(tokens(words)), [words]);
  const i = groups.findIndex((g, k) => ms >= (k === 0 ? -1 : g[0].startMs - 100) && ms < (groups[k + 1]?.[0].startMs ?? Infinity) - 100);
  if (i < 0) return null;
  const g = groups[i];
  let active = 0;
  g.forEach((w, k) => {
    if (ms >= w.startMs - 40) active = k;
  });
  return (
    <div style={{ position: "absolute", top, left: 60, width: 860, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#FFFDF7", border: `4px solid ${PAPER.ink}`, borderRadius: 16, padding: "10px 28px 14px", fontFamily: PAPER.hand, fontSize: 58, lineHeight: 1.14, color: PAPER.ink, textAlign: "center", boxShadow: "0 12px 20px -12px rgba(60,40,10,0.5)" }}>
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

const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Hand size={28} color={PAPER.inkSoft} style={{ position: "absolute", top: 1250, left: 80, width: 820, textAlign: "center", lineHeight: 1.22 }}>
    {children}
  </Hand>
);

/** Nhãn loại số: thật (nền xanh ngọc) hoặc minh họa (viền đứt). */
const DataTag: React.FC<{ real?: boolean; at?: number; style: React.CSSProperties }> = ({ real = false, at = 0, style }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        border: real ? `3px solid ${PAPER.teal}` : `3px dashed ${PAPER.blue}`,
        background: real ? PAPER.teal : "rgba(251,247,238,0.9)",
        color: real ? "#FFFFFF" : PAPER.blue,
        fontFamily: PAPER.hand,
        fontSize: 32,
        lineHeight: 1.1,
        padding: "5px 16px 7px",
        borderRadius: 8,
        whiteSpace: "nowrap",
        opacity: fade(frame, at),
        ...style,
      }}
    >
      {real ? "✓ Số liệu thật" : "Ví dụ minh họa"}
    </div>
  );
};

/** Cột rơi xuống từ vạch 0, `k` px cho mỗi 1%: mọi cột trong một cảnh dùng chung `k` nên đúng tỷ lệ. */
const FallBar: React.FC<{ x: number; y: number; w: number; v: number; k: number; color: string; label: string; size?: number; inside?: boolean; show?: number }> = ({ x, y, w, v, k, color, label, size = 84, inside = false, show = 1 }) => {
  const h = v * k;
  return (
    <>
      <svg width={w + 20} height={Math.max(20, h + 20)} style={{ position: "absolute", left: x - 10, top: y, overflow: "visible", opacity: show }}>
        <rect x={10} y={0} width={w} height={h} rx={5} fill={color} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
      </svg>
      <Big size={size} color={inside ? "#FFFFFF" : color} style={{ position: "absolute", left: x - 60, width: w + 120, top: inside ? y + h - size * 1.25 : y + h + 8, textAlign: "center", whiteSpace: "nowrap", opacity: show }}>
        {label}
      </Big>
    </>
  );
};

const ZeroLine: React.FC<{ y: number; opacity?: number }> = ({ y, opacity = 1 }) => (
  <svg width={830} height={20} style={{ position: "absolute", left: 85, top: y - 10, overflow: "visible", opacity }}>
    <line x1={0} y1={10} x2={825} y2={10} stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" filter="url(#ink-line)" />
  </svg>
);

const pct = (v: number) => `−${v.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;

/* 1. Hook: hai cột rơi từ cùng một vạch ------------------------------------------------------------------------------- */

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const why = cue("tại sao", 60);
  const forty = cue("40", 90);
  const v = interpolate(frame, [0, why, forty + 4], [16, 22, 40], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => t });
  const shake = useImpact(forty, 16);
  return (
    <Page n={1}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Hand size={48} color={PAPER.blue} style={{ position: "absolute", top: 92, left: 90, width: 400, textAlign: "center" }}>
          <b>VN-Index</b>
        </Hand>
        <Hand size={48} color={PAPER.red} style={{ position: "absolute", top: 92, left: 490, width: 420, textAlign: "center" }}>
          <b>Tài khoản của Minh</b>
        </Hand>
        <ZeroLine y={160} />
        <FallBar x={170} y={160} w={240} v={7} k={15.5} color={PAPER.blue} label={pct(7)} size={96} />
        <FallBar x={545} y={160} w={345} v={v} k={15.5} color={PAPER.red} label={pct(Math.round(v))} size={116} inside />
        <MinhCard beats={[{ at: -30, asset: "ngac_nhien" }, { at: why, asset: "thac_mac" }, { at: forty, asset: "cang_thang" }]} enter={-30} x={92} y={395} width={400} rotate={-2} name={false} />
        <Splatter at={forty} color={PAPER.red} cx={700} cy={700} />
        <TitleBand top={845} size={60}>
          VN-Index giảm 7%,
          <br />
          sao Minh mất tới 40%?
        </TitleBand>
      </AbsoluteFill>
      <Caption top={1075} />
      <Note>
        VN-Index: {MBS.toLowerCase().replace("mbs", "MBS").replace("cafef", "CafeF")}
        <br />
        Minh là nhân vật minh họa, số tiền tự đặt
      </Note>
      <Sfx name="cop.wav" at={forty} volume={0.5} />
    </Page>
  );
};

/* 2. Lời giải sơ bộ: cả thị trường so với một mã, rồi gài câu hỏi thứ hai --------------------------------------------- */

const LoiGiai: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const market = cue("điểm chung", 30);
  const minh = cue("còn minh", 80);
  const one = cue("đúng một", 115);
  const tease = cue("nhưng 40", 155);
  const worst = cue("đau nhất", 205);
  const out = fade(frame, tease - 6, 10);
  const q = usePop(worst, 9);
  const on = fade(frame, one, 6);
  return (
    <Page n={2}>
      <Top kicker="Cùng một thị trường" size={84}>
        Sao lệch xa vậy?
      </Top>
      <AbsoluteFill style={{ opacity: 1 - out }}>
        <Sheet at={2} rotate={-1} tape={false} style={{ position: "absolute", top: 330, left: 95, width: 385, height: 430, boxSizing: "border-box", padding: "20px 22px" }}>
          <Hand size={46} color={PAPER.blue} style={{ textAlign: "center" }}>
            <b>VN-Index</b>
          </Hand>
          <svg width={340} height={260} style={{ marginTop: 10 }}>
            {Array.from({ length: 35 }, (_, i) => {
              const c = i % 7;
              const r = Math.floor(i / 7);
              const up = [3, 8, 12, 19, 24, 30].includes(i);
              return <rect key={i} x={6 + c * 48} y={6 + r * 50} width={38} height={40} rx={5} fill={up ? PAPER.green : PAPER.red} opacity={0.85 * fade(frame, market - 10 + i * 0.7, 5)} stroke={PAPER.ink} strokeWidth={3} />;
            })}
          </svg>
          <Hand size={40} color={PAPER.ink} at={market + 8} style={{ textAlign: "center" }}>
            điểm của cả lớp
          </Hand>
        </Sheet>
        <Sheet at={minh - 4} rotate={1} tape={false} color={PAPER.sticky} style={{ position: "absolute", top: 330, left: 515, width: 385, height: 430, boxSizing: "border-box", padding: "20px 22px" }}>
          <Hand size={46} color={PAPER.red} style={{ textAlign: "center" }}>
            <b>Minh</b>
          </Hand>
          <svg width={340} height={260} style={{ marginTop: 10, overflow: "visible" }}>
            <g transform={`translate(170 128) scale(${0.3 + 0.7 * on})`} opacity={on}>
              <rect x={-112} y={-112} width={224} height={224} rx={14} fill={PAPER.red} stroke={PAPER.ink} strokeWidth={6} filter="url(#ink-line)" />
              <text y={8} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={84} fill="#FFFFFF">
                1 mã
              </text>
              <text y={66} textAnchor="middle" fontFamily={PAPER.hand} fontSize={42} fill="#FFFFFF">
                100% tiền
              </text>
            </g>
          </svg>
          <Hand size={40} color={PAPER.ink} at={one + 6} style={{ textAlign: "center" }}>
            dồn hết một chỗ
          </Hand>
        </Sheet>
        <Hand size={56} color={PAPER.ink} at={one + 12} style={{ position: "absolute", top: 820, left: 90, width: 820, textAlign: "center" }}>
          <Marker progress={useProgress(one + 16, 14)}>
            <b>Hai bài kiểm tra khác nhau</b>
          </Marker>
        </Hand>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: out }}>
        <MinhCard beats={[{ at: tease - 4, asset: "nghi_ngo" }, { at: worst, asset: "lo_lang" }]} x={95} y={345} width={420} rotate={-2} />
        <Big size={160} color={PAPER.inkSoft} style={{ position: "absolute", top: 365, left: 540, width: 370, textAlign: "center" }}>
          40%
        </Big>
        <svg width={400} height={40} style={{ position: "absolute", top: 438, left: 525, overflow: "visible" }}>
          <InkPath d="M20 24 L 385 6" progress={useGrow(tease + 14, 10)} color={PAPER.red} width={16} />
        </svg>
        <div style={{ position: "absolute", top: 580, left: 600, width: 240, height: 250, borderRadius: 18, background: PAPER.sticky, border: `6px dashed ${PAPER.red}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", opacity: Math.min(1, q * 2), transform: `rotate(3deg) scale(${q * (1 + 0.03 * Math.sin(frame / 5))})` }}>
          <Big size={210} color={PAPER.red}>
            ?
          </Big>
        </div>
        <Hand size={54} color={PAPER.red} at={worst} style={{ position: "absolute", top: 880, left: 90, width: 820, textAlign: "center" }}>
          <b>Còn một con số đau hơn</b>
        </Hand>
      </AbsoluteFill>
      <Caption />
      <Note>{MINH_NOTE}. Ô màu vẽ minh họa, không theo số mã thật</Note>
      <Sfx name="lat-the.wav" at={minh - 4} volume={0.35} />
      <Sfx name="cop.wav" at={worst} volume={0.45} />
    </Page>
  );
};

/* Đường giá dùng chung cho cảnh 3 và 4 (cùng trục, cảnh 4 vẽ tiếp từ đỉnh) --------------------------------------------- */

const CHART = { top: 305, left: 95, w: 800, h: 270 };
/** [phần trăm chiều ngang, giá nghìn đồng] */
const UP: [number, number][] = [[0, 10], [5, 10.6], [9, 10.3], [15, 12.1], [20, 11.5], [27, 14.2], [32, 13.5], [39, 16.4], [43, 15.6], [50, 18.6], [53, 18], [58, 20]];
const DOWN: [number, number][] = [[58, 20], [62, 18.6], [65, 19.1], [71, 16], [75, 16.9], [81, 14.1], [85, 14.8], [93, 12]];
const X = (p: number) => 10 + (p / 100) * (CHART.w - 20);
const Y = (v: number) => CHART.h - 14 - ((v - 8) / 14) * (CHART.h - 30);
const path = (pts: [number, number][]) => pts.map(([p, v], i) => `${i ? "L" : "M"} ${X(p).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ");

const PriceTag: React.FC<{ p: number; v: number; text: string; color: string; o: number; dy?: number; dx?: number }> = ({ p, v, text, color, o, dy = -22, dx = 0 }) => (
  <g opacity={o}>
    <circle cx={X(p)} cy={Y(v)} r={12} fill={color} stroke={PAPER.ink} strokeWidth={4} />
    <text x={X(p) + dx} y={Y(v) + dy} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={46} fill={color} stroke={PAPER.paper} strokeWidth={10} paintOrder="stroke">
      {text}
    </text>
  </g>
);

const Axes: React.FC = () => <path d={`M4 -6 L 4 ${CHART.h} L ${CHART.w} ${CHART.h}`} fill="none" stroke={PAPER.inkSoft} strokeWidth={5} filter="url(#ink-line)" />;

/* 3. FOMO ------------------------------------------------------------------------------------------------------------- */

const Fomo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const ten = cue("10 nghìn", 40);
  const twenty = cue("20 nghìn", 65);
  const friends = cue("bạn bè", 110);
  const crowd = cue("hội nhóm", 140);
  const fear = cue("sợ lỡ", 190);
  const all = cue("dồn cả", 225);
  const buy = cue("mua ngay", 258);
  const g = interpolate(frame, [ten - 6, twenty + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shake = useImpact(buy, 16);
  const paid = fade(frame, all - 4);
  const money = useCounter(0, 100, all, 22);
  return (
    <Page n={3}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Top kicker="Đầu năm, giá cứ thế mà lên" color={PAPER.red} size={84}>
          Sợ lỡ chuyến tàu
        </Top>
        <svg width={CHART.w} height={CHART.h} style={{ position: "absolute", top: CHART.top, left: CHART.left, overflow: "visible" }}>
          <Axes />
          <InkPath d={path(UP)} progress={g} color={PAPER.green} width={11} />
          <PriceTag p={0} v={10} text="10.000 đ" color={PAPER.ink} o={fade(frame, ten - 8)} dx={125} dy={40} />
          <PriceTag p={58} v={20} text="20.000 đ" color={PAPER.green} o={fade(frame, twenty + 8)} dx={152} dy={16} />
          <g opacity={fade(frame, buy)}>
            <circle cx={X(58)} cy={Y(20)} r={34} fill="none" stroke={PAPER.red} strokeWidth={8} filter="url(#ink-line)" />
            <text x={X(58) + 60} y={Y(20) + 84} fontFamily={PAPER.hand} fontSize={44} fill={PAPER.red}>
              Minh mua ở đây
            </text>
          </g>
        </svg>
        <DataTag style={{ left: 655, top: 535 }} />
        <MinhCard beats={[{ at: -20, asset: "laptop" }, { at: twenty + 8, asset: "ngac_nhien" }, { at: friends, asset: "hao_hung" }, { at: fear, asset: "lo_lang" }, { at: all, asset: "quyet_tam" }]} enter={4} x={95} y={615} width={380} rotate={-2} />
        <AbsoluteFill style={{ opacity: 1 - paid }}>
          <Thought at={friends} x={510} y={620} width={390} tail="left" color="#DDEFE6">
            <Hand size={40} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
              “Tôi lãi gấp đôi rồi!”
            </Hand>
          </Thought>
          <Thought at={crowd} x={510} y={800} width={390} tail="left" color={PAPER.sticky}>
            <Hand size={54} color={PAPER.red}>
              <b>“Còn lên nữa!”</b>
            </Hand>
          </Thought>
        </AbsoluteFill>
        <div style={{ position: "absolute", top: 640, left: 505, width: 400, textAlign: "center", opacity: paid }}>
          <Hand size={46} color={PAPER.ink}>
            Dồn vào đúng một mã
          </Hand>
          <Big size={124} color={PAPER.ink}>
            {Math.round(money)}
          </Big>
          <Hand size={50} color={PAPER.ink}>
            triệu đồng
          </Hand>
        </div>
        <Stamp at={buy} size={84} rotate={-7} style={{ left: 560, top: 905, whiteSpace: "nowrap" }}>
          MUA!
        </Stamp>
      </AbsoluteFill>
      <Caption />
      <Note>{MINH_NOTE}. Đường giá vẽ minh họa</Note>
      <Sfx name="lat-the.wav" at={friends} volume={0.35} />
      <Sfx name="lat-the.wav" at={crowd} volume={0.35} />
      <Sfx name="cop.wav" at={buy} volume={0.5} />
    </Page>
  );
};

/* 4. Cú rơi (cao trào) ------------------------------------------------------------------------------------------------- */

const CuRoi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const p20 = cue("20 nghìn", 20);
  const p16 = cue("16", 55);
  const p12 = cue("12 nghìn", 90);
  const left = cue("100 triệu", 110);
  const sixty = cue("60 triệu", 160);
  const lost = cue("40 triệu", 190);
  const pay = cue("4 tháng", 255);
  const g = interpolate(frame, [p20, p16, p12], [0.03, 0.48, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const acc = interpolate(frame, [left + 18, sixty + 10], [100, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => t * t });
  const shake = useImpact(lost, 20);
  const red = frame > left + 18;
  return (
    <Page n={4}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Top kicker="Minh vừa mua xong" color={PAPER.red} size={84}>
          Giá quay đầu
        </Top>
        <svg width={CHART.w} height={CHART.h} style={{ position: "absolute", top: CHART.top, left: CHART.left, overflow: "visible" }}>
          <Axes />
          <g opacity={0.45}>
            <InkPath d={path(UP)} progress={1} color={PAPER.green} width={9} />
          </g>
          <InkPath d={path(DOWN)} progress={g} color={PAPER.red} width={13} />
          <PriceTag p={58} v={20} text="20.000" color={PAPER.ink} o={1} dx={-104} dy={10} />
          <PriceTag p={71} v={16} text="16.000" color={PAPER.red} o={fade(frame, p16)} dx={98} dy={-40} />
          <PriceTag p={93} v={12} text="12.000" color={PAPER.red} o={fade(frame, p12)} dx={-106} dy={30} />
        </svg>
        <DataTag style={{ left: 120, top: 318 }} />
        <MinhCard beats={[{ at: -20, asset: "ngac_nhien" }, { at: p16, asset: "lo_lang" }, { at: left, asset: "cang_thang" }, { at: lost, asset: "hoi_tiec" }, { at: pay, asset: "kiet_suc" }]} enter={-20} x={95} y={615} width={380} rotate={-2} />
        <div style={{ position: "absolute", top: 600, left: 500, width: 410, textAlign: "center", opacity: fade(frame, left - 4) }}>
          <Hand size={42} color={PAPER.inkSoft}>
            Tài khoản của Minh
          </Hand>
          <Big size={124} color={red ? PAPER.red : PAPER.ink} style={{ marginTop: 2, whiteSpace: "nowrap" }}>
            {Math.round(acc)} <span style={{ fontSize: 58 }}>triệu</span>
          </Big>
        </div>
        <Stamp at={lost} size={56} rotate={-4} style={{ left: 530, top: 800, whiteSpace: "nowrap" }}>
          −40 TRIỆU
        </Stamp>
        <div style={{ position: "absolute", top: 905, left: 500, width: 410 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ position: "relative", opacity: fade(frame, pay - 14 + i * 7, 5) }}>
                <Envelope width={92} text="9,2" color={PAPER.sticky} />
                <svg width={92} height={58} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                  <InkPath d="M8 50 L 84 6" progress={useGrow(pay + 18 + i * 6, 5)} color={PAPER.red} width={8} />
                </svg>
              </div>
            ))}
          </div>
          <Hand size={40} color={PAPER.ink} at={pay} style={{ textAlign: "center", marginTop: 4, whiteSpace: "nowrap" }}>
            hơn <b>4 tháng</b> thu nhập
          </Hand>
        </div>
      </AbsoluteFill>
      <Caption />
      <Note>
        {MINH_NOTE}
        <br />
        Thu nhập bình quân quý III/2026: 9,2 triệu/tháng (Cục Thống kê). 40 ÷ 9,2 = 4,3
      </Note>
      <Sfx name="cop.wav" at={lost} volume={0.55} />
    </Page>
  );
};

/* 5. Nghịch lý hòa vốn -------------------------------------------------------------------------------------------------- */

const HoaVon: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const think = cue("giảm 40", 28);
  const wrong = cue("sai rồi", 115);
  const b60 = cue("60 triệu", 148);
  const b84 = cue("84 triệu", 200);
  const full = cue("muốn về", 226);
  const need = cue("67", 285);
  const shake = useImpact(need, 18);
  const swap = fade(frame, full - 4, 8);
  const W = 690;
  const g60 = interpolate(frame, [think, think + 18], [100 / 60, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const g84 = useGrow(b84 - 12, 18);
  const gap = fade(frame, b84 + 10);
  const g100 = useGrow(full + 6, 20);
  const n = useCounter(0, 67, need - 16, 24);
  const rows = [
    { name: "Ban đầu", y: 0, v: 100, color: PAPER.blue, o: fade(frame, 4), label: "100" },
    { name: "Giảm 40%", y: 100, v: 60 * g60, color: PAPER.red, o: fade(frame, think - 6), label: "60" },
    { name: "Tăng lại 40%", y: 200, v: 60 + 24 * g84, color: PAPER.green, o: fade(frame, b84 - 14), label: "84" },
  ];
  return (
    <Page n={5}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
        <Top kicker="Con số đau hơn cả 40%" color={PAPER.red} size={84}>
          Bao giờ mới hòa?
        </Top>
        <MinhCard beats={[{ at: -20, asset: "dong_y" }, { at: wrong, asset: "ngac_nhien" }, { at: b84, asset: "lo_lang" }, { at: need, asset: "cang_thang" }]} enter={4} x={95} y={310} width={350} rotate={-2} />
        <AbsoluteFill style={{ opacity: 1 - swap }}>
          <Thought at={think} x={480} y={345} width={420} tail="left">
            <Hand size={50} color={PAPER.ink} style={{ lineHeight: 1.2, opacity: 1 - 0.82 * fade(frame, wrong, 5) }}>
              “Giảm 40%,
              <br />
              tăng lại 40%
              <br />
              là <b style={{ color: PAPER.green }}>hòa</b>!”
            </Hand>
          </Thought>
          <Stamp at={wrong} size={82} rotate={-7} style={{ left: 490, top: 405, whiteSpace: "nowrap" }}>
            SAI RỒI
          </Stamp>
        </AbsoluteFill>
        <div style={{ position: "absolute", top: 325, left: 470, width: 440, textAlign: "center", opacity: swap }}>
          <Hand size={40} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
            Từ 60 lên lại 100, phải tăng
          </Hand>
          <Big size={196} color={PAPER.red} style={{ opacity: fade(frame, need - 16), marginTop: -2, transform: `scale(${1 + 0.1 * Math.max(0, 1 - Math.abs(frame - need - 8) / 6)})` }}>
            {Math.round(n)}%
          </Big>
          <Hand size={42} color={PAPER.inkSoft} at={need}>
            (100 − 60) ÷ 60 = 66,7%
          </Hand>
        </div>
        <div style={{ position: "absolute", top: 735, left: 95, width: 810, height: 300 }}>
          {rows.map((r) => (
            <div key={r.name} style={{ position: "absolute", top: r.y, left: 0, opacity: r.o }}>
              <svg width={W + 120} height={84} style={{ overflow: "visible" }}>
                <rect x={4} y={4} width={(r.v / 100) * W} height={72} rx={6} fill={r.color} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
                <text x={24} y={54} fontFamily={PAPER.hand} fontSize={44} fill="#FFFFFF">
                  {r.name}
                </text>
                <text x={W * (r.v / 100) + 22} y={58} fontFamily={PAPER.serif} fontWeight={900} fontSize={52} fill={r.color} opacity={r.label === "84" ? 0 : 1}>
                  {r.label}
                </text>
              </svg>
            </div>
          ))}
          <svg width={W + 120} height={310} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <line x1={W + 4} y1={84} x2={W + 4} y2={286} stroke={PAPER.ink} strokeWidth={4} strokeDasharray="12 10" opacity={fade(frame, think)} />
            <g opacity={gap}>
              <rect x={W * 0.84 + 8} y={206} width={W * 0.16 - 8} height={68} fill="none" stroke={PAPER.red} strokeWidth={5} strokeDasharray="12 8" />
              <text x={W * 0.92 + 6} y={254} textAnchor="middle" fontFamily={PAPER.hand} fontSize={34} fill={PAPER.red}>
                hụt 16
              </text>
              <text x={W * 0.84 - 14} y={258} textAnchor="end" fontFamily={PAPER.serif} fontWeight={900} fontSize={52} fill="#FFFFFF">
                84
              </text>
            </g>
            <g opacity={g100}>
              <path d={`M ${W * 0.6 + 130} 140 L ${W * 0.6 + 130 + (W * 0.4 - 150) * g100} 140`} stroke={PAPER.red} strokeWidth={9} strokeLinecap="round" filter="url(#ink-line)" />
              <path d={`M ${W - 46} 118 L ${W - 18} 140 L ${W - 46} 162`} fill="none" stroke={PAPER.red} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={g100 > 0.9 ? 1 : 0} />
            </g>
          </svg>
        </div>
      </AbsoluteFill>
      <Caption />
      <Note>
        Triệu đồng, ví dụ minh họa, chưa tính phí, thuế
        <br />
        60 × 1,4 = 84 · 100 ÷ 60 − 1 = 66,7%
      </Note>
      <Sfx name="cop.wav" at={wrong} volume={0.5} />
      <Sfx name="cop.wav" at={need + 4} volume={0.55} />
    </Page>
  );
};

/* 6. Ai đỡ chỉ số -------------------------------------------------------------------------------------------------------- */

const ChiSo: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const four = cue("4 cổ phiếu", 80);
  const who = cue("chắc ai", 130);
  const lift = cue("tăng mạnh", 178);
  const drop = cue("bỏ 4", 232);
  const thirteen = cue("13", 290);
  const tech = cue("riêng nhóm", 320);
  const fortythree = cue("43", 350);
  const last = cue("chỉ số không", 392);
  const a = 1 - fade(frame, drop + 14, 8);
  const b = fade(frame, drop + 16, 8);
  const up = useGrow(lift, 16);
  const fall = interpolate(frame, [drop, drop + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => t * t });
  const g13 = useGrow(thirteen - 12, 18);
  const g43 = useGrow(fortythree - 12, 22);
  const K = 10.5;
  const dim = 1 - 0.82 * fade(frame, last - 4, 10);
  const mark = useProgress(last + 24, 16);
  const beam = 545 - up * 70 + fall * 130;
  return (
    <Page n={6}>
      <Top kicker="Vậy con số 7% ở đâu ra?" size={84}>
        Ai đỡ chỉ số?
      </Top>
      {/* Pha A: bốn mã giấu tên đội thanh chỉ số */}
      <AbsoluteFill style={{ opacity: a }}>
        <div style={{ position: "absolute", top: beam - 110, left: 110, width: 780, transform: `rotate(${fall * 5}deg)` }}>
          <div style={{ background: PAPER.blue, border: `5px solid ${PAPER.ink}`, borderRadius: 12, height: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
            <Hand size={54} color="#FFFFFF">
              VN-Index
            </Hand>
            <Big size={76} color="#FFFFFF">
              −7%
            </Big>
          </div>
        </div>
        {[0, 1, 2, 3].map((i) => {
          const wob = frame > who && frame < lift + 10 ? Math.sin((frame + i * 9) / 3.2) * 5 : 0;
          const o = fade(frame, four - 4 + i * 5, 6);
          const h = 130 + up * 70;
          return (
            <div key={i} style={{ position: "absolute", left: 120 + i * 198, top: 675 - h, width: 166, height: h, background: PAPER.sticky, border: `5px solid ${PAPER.ink}`, borderRadius: 14, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", opacity: o * (1 - fall), transform: `translateY(${fall * 240 + (1 - o) * 40}px) rotate(${wob + fall * (i % 2 ? 26 : -26)}deg)` }}>
              <Big size={108} color={PAPER.red}>
                ?
              </Big>
            </div>
          );
        })}
        <MinhCard beats={[{ at: -20, asset: "thac_mac" }, { at: who, asset: "nguong_ngung" }, { at: lift, asset: "ngac_nhien" }]} enter={4} x={95} y={705} width={290} rotate={-2} />
        <Thought at={who} x={430} y={740} width={460} tail="left" color={PAPER.sheet}>
          <Hand size={46} color={PAPER.ink} style={{ whiteSpace: "nowrap" }}>
            <b>Ai cũng đoán ra… 🤫</b>
          </Hand>
        </Thought>
        <Hand size={46} color={PAPER.green} at={lift} style={{ position: "absolute", top: 930, left: 440, width: 460, textAlign: "center" }}>
          <b>▲ tăng mạnh, đỡ chỉ số</b>
        </Hand>
      </AbsoluteFill>
      {/* Pha B: ba cột cùng tỷ lệ */}
      <AbsoluteFill style={{ opacity: b * dim }}>
        {[
          { x: 95, t: "VN-Index", c: PAPER.blue, at: drop + 14 },
          { x: 365, t: "Bỏ 4 mã đó", c: PAPER.ink, at: thirteen - 24 },
          { x: 635, t: "Nhóm công nghệ", c: PAPER.red, at: tech - 4 },
        ].map((h) => (
          <Hand key={h.t} size={42} color={h.c} style={{ position: "absolute", top: 305, left: h.x - 10, width: 280, textAlign: "center", whiteSpace: "nowrap", opacity: fade(frame, h.at) }}>
            <b>{h.t}</b>
          </Hand>
        ))}
        <ZeroLine y={370} />
        <FallBar x={135} y={370} w={180} v={7} k={K} color={PAPER.blue} label={pct(7)} size={76} />
        <FallBar x={405} y={370} w={180} v={Math.max(0.5, 13.4 * g13)} k={K} color={PAPER.inkSoft} label={pct(13.4)} size={76} show={fade(frame, thirteen - 12)} />
        <FallBar x={675} y={370} w={200} v={Math.max(0.5, 42.8 * g43)} k={K} color={PAPER.red} label={pct(42.8)} size={50} show={fade(frame, fortythree - 12)} inside={g43 > 0.5} />
        <MinhCard beats={[{ at: drop + 16, asset: "ngac_nhien" }, { at: fortythree, asset: "lo_lang" }]} x={110} y={640} width={330} rotate={-2} />
      </AbsoluteFill>
      <DataTag real at={drop + 20} style={{ left: 690, top: 245 }} />
      {frame >= last - 8 ? (
        <Sheet at={last - 4} rotate={-1.5} color={PAPER.sticky} style={{ position: "absolute", top: 480, left: 110, width: 780, boxSizing: "border-box", padding: "46px 30px 50px", textAlign: "center" }}>
          <Big size={84}>Chỉ số</Big>
          <Big size={66} color={PAPER.red} style={{ margin: "12px 0" }}>
            không phải là
          </Big>
          <Big size={84}>
            <Marker progress={mark}>tài khoản của bạn</Marker>
          </Big>
        </Sheet>
      ) : null}
      <Caption />
      <Note>{MBS}. Mức −13,4% là chỉ số giả định khi bỏ 4 mã, do MBS tính</Note>
      <Sfx name="lat-the.wav" at={four - 4} volume={0.35} />
      <Sfx name="vuot-giay.wav" at={drop + 2} volume={0.45} />
      <Sfx name="lat-the.wav" at={last - 4} volume={0.35} />
      <Sfx name="da-quang.wav" at={last + 24} volume={0.4} />
    </Page>
  );
};

/* 7. Thẻ đáng lưu ------------------------------------------------------------------------------------------------------- */

const BaCau: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const save = cue("lưu lại", 32);
  const rows = [
    { at: cue("giá này", 85), q: "Giá này đắt hay rẻ?", s: "So với tiền lãi doanh nghiệp làm ra" },
    { at: cue("tiền này", 190), q: "Bao giờ cần dùng tiền?", s: "Sang năm cần thì đừng mang đi mua" },
    { at: cue("nếu giảm", 246), q: "Giảm 40%, mất bao nhiêu?", s: "Đặt 100 triệu: mất 40. Đặt 10 triệu: mất 4" },
  ];
  const done = rows[2].at + 70;
  return (
    <Page n={7}>
      <div style={{ position: "absolute", top: 120, left: 95, width: 500 }}>
        <Hand size={46} color={PAPER.red}>
          Lưu lại, trước khi mua
        </Hand>
        <Big size={108} style={{ marginTop: 8 }}>
          <Marker progress={useProgress(save + 4, 16)}>3 câu</Marker>
          <br />
          tự hỏi
        </Big>
      </div>
      <MinhCard beats={[{ at: -20, asset: "y_tuong" }, { at: done, asset: "nhe_nhom" }]} enter={4} x={585} y={100} width={315} rotate={3} />
      <div style={{ position: "absolute", top: 480, left: 90, width: 815, height: 545, background: PAPER.sheet, border: `5px solid ${PAPER.ink}`, borderRadius: 18, boxSizing: "border-box", boxShadow: "0 20px 30px -18px rgba(40,25,5,0.6)" }}>
        {rows.map((r, i) => {
          const o = fade(frame, r.at - 6, 8);
          const on = frame >= r.at - 6 && (i === 2 || frame < rows[i + 1].at - 6) && frame < done;
          return (
            <div key={r.q} style={{ position: "absolute", top: 12 + i * 174, left: 12, right: 12, height: 162, borderRadius: 12, background: on ? "rgba(255,233,138,0.7)" : "transparent", display: "flex", alignItems: "center", gap: 24, paddingLeft: 18 }}>
              <div style={{ width: 92, height: 92, flexShrink: 0, borderRadius: 46, background: PAPER.teal, opacity: 0.25 + 0.75 * o, color: "#FFFFFF", fontFamily: PAPER.serif, fontWeight: 900, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
              <div style={{ opacity: o, transform: `translateX(${(1 - o) * 40}px)` }}>
                <Big size={47} style={{ whiteSpace: "nowrap" }}>
                  {r.q}
                </Big>
                <Hand size={38} color={PAPER.inkSoft} style={{ marginTop: 6, whiteSpace: "nowrap" }}>
                  {r.s}
                </Hand>
              </div>
            </div>
          );
        })}
      </div>
      <Caption />
      <Note>Ví dụ minh họa, nội dung giáo dục, không phải khuyến nghị đầu tư</Note>
      <Sfx name="da-quang.wav" at={save + 4} volume={0.35} />
      {rows.map((r, i) => (
        <Sfx key={r.q} name={`buoc-${i + 1}.wav`} at={r.at - 4} volume={0.4} />
      ))}
    </Page>
  );
};

/* 8. Câu hỏi bình luận, hẹn Seri 2 ---------------------------------------------------------------------------------------- */

const Ket: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const tell = cue("kể minh", 85);
  const next = cue("còn chọn", 126);
  const seri = cue("seri 2", 168);
  const follow = cue("học lại", 195);
  const swap = fade(frame, next - 5, 8);
  const pop = usePop(next, 11);
  return (
    <Page n={8}>
      <MinhCard beats={[{ at: -20, asset: "buc_xuc" }, { at: tell, asset: "vui" }, { at: next, asset: "thac_mac" }, { at: seri, asset: "quyet_tam" }]} enter={-20} x={95} y={110} width={430} rotate={-2} />
      <AbsoluteFill style={{ opacity: 1 - swap }}>
        <Big size={120} color={PAPER.blue} style={{ position: "absolute", top: 180, left: 570, width: 340, textAlign: "center" }}>
          −7%
        </Big>
        <Hand size={54} color={PAPER.ink} style={{ position: "absolute", top: 318, left: 570, width: 340, textAlign: "center" }}>
          hay sâu hơn?
        </Hand>
        <div style={{ position: "absolute", top: 660, left: 95 }}>
          <CommentBubble at={2} width={800}>
            <span style={{ fontSize: 58 }}>Tài khoản của bạn đã bao giờ giảm mạnh hơn VN-Index chưa?</span>
          </CommentBubble>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: swap }}>
        <div style={{ position: "absolute", top: 130, left: 570, transform: `scale(${0.7 + 0.3 * pop}) rotate(3deg)` }}>
          <svg width={330} height={430} viewBox="0 0 330 430" style={{ overflow: "visible" }}>
            <rect x={20} y={10} width={300} height={410} rx={16} fill={PAPER.teal} stroke={PAPER.ink} strokeWidth={7} filter="url(#ink-line)" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M4 ${50 + i * 46} L 40 ${50 + i * 46}`} stroke={PAPER.ink} strokeWidth={8} strokeLinecap="round" />
            ))}
            <rect x={66} y={56} width={224} height={106} rx={8} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} />
            <text x={178} y={130} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={54} fill={PAPER.ink}>
              SERI 2
            </text>
            <InkPath d="M76 360 L 130 300 L 172 326 L 226 250 L 284 218" progress={useGrow(seri, 24)} color="#FFFFFF" width={12} />
          </svg>
        </div>
        <div style={{ position: "absolute", top: 650, left: 90, width: 820, textAlign: "center" }}>
          <Hand size={52} color={PAPER.red}>
            Chọn doanh nghiệp thế nào?
          </Hand>
          <Big size={82} style={{ marginTop: 8, opacity: fade(frame, seri) }}>
            <Marker progress={useProgress(seri + 6, 16)}>Nhập môn cổ phiếu</Marker>
          </Big>
          <div style={{ marginTop: 44 }}>
            <FollowButton at={follow + 6} />
          </div>
        </div>
      </AbsoluteFill>
      <Caption />
      <Note>Hẹn bạn ở Seri 2. Nội dung giáo dục, không phải khuyến nghị đầu tư</Note>
      <Sfx name="lat-the.wav" at={tell} volume={0.3} />
      <Sfx name="vuot-giay.wav" at={next - 4} volume={0.45} />
      <Sfx name="ting.wav" at={follow + 12} volume={0.55} />
    </Page>
  );
};

const ORDER = ["hook", "loigiai", "fomo", "curoi", "hoavon", "chiso", "bacau", "ket"];
const SCENES: Record<string, React.FC> = { hook: Hook, loigiai: LoiGiai, fomo: Fomo, curoi: CuRoi, hoavon: HoaVon, chiso: ChiSo, bacau: BaCau, ket: Ket };

/** Trùng `TAILS` trong `scripts/mxh/s1-06-co-phieu-v2/nhac_nen.py`: đổi ở đây thì chạy lại nhạc. */
const TAILS = { hook: 12, loigiai: 16, fomo: 14, curoi: 20, hoavon: 24, chiso: 22, bacau: 45, ket: 50 };

const base = makeSeries(DIR, ORDER, SCENES, TAILS);

const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={1} />
  </AbsoluteFill>
);

/** Giọng vi-vn-tutor-8 như Tập 4, 5 và V1. */
export const S1Tap6V2 = { ...base, Video };

/* Ảnh bìa A/B/C ------------------------------------------------------------------------------------------------------------ */

const Bia: React.FC<{ band: React.ReactNode; children: React.ReactNode }> = ({ band, children }) => (
  <Page n={1}>
    {children}
    <TitleBand top={905} size={84}>
      {band}
    </TitleBand>
  </Page>
);

export type S1Tap6V2ThumbProps = { kind: "a" | "b" | "c" };

export const S1Tap6V2Thumb: React.FC<S1Tap6V2ThumbProps> = ({ kind }) => {
  if (kind === "a")
    return (
      <Bia band={<>Cùng thị trường,<div style={{ marginTop: 18 }}>sao Minh mất 40%?</div></>}>
        <ZeroLine y={130} />
        <FallBar x={150} y={130} w={260} v={7} k={17} color={PAPER.blue} label="−7%" size={120} />
        <FallBar x={520} y={130} w={380} v={40} k={17} color={PAPER.red} label="−40%" size={128} inside />
        <MinhCard beats={[{ at: -30, asset: "cang_thang" }]} x={75} y={425} width={420} rotate={-2} name={false} />
      </Bia>
    );
  if (kind === "b")
    return (
      <Bia band={<>Lỗ 40%, lãi 40%<div style={{ marginTop: 18 }}>vẫn chưa hòa vốn</div></>}>
        <Big size={165} color={PAPER.red} style={{ position: "absolute", top: 100, left: 90 }}>
          −40%
        </Big>
        <Big size={165} color={PAPER.green} style={{ position: "absolute", top: 290, left: 90 }}>
          +40%
        </Big>
        <Big size={150} style={{ position: "absolute", top: 560, left: 90 }}>
          = −16%
        </Big>
        <MinhCard beats={[{ at: -30, asset: "ngac_nhien" }]} x={590} y={330} width={400} rotate={3} name={false} />
      </Bia>
    );
  return (
    <Bia band={<>Mất 40 triệu<div style={{ marginTop: 18 }}>vì sợ lỡ chuyến tàu</div></>}>
      <Big size={180} color={PAPER.inkSoft} style={{ position: "absolute", top: 100, left: 95 }}>
        100 <span style={{ fontSize: 80 }}>triệu</span>
      </Big>
      <svg width={600} height={60} style={{ position: "absolute", top: 165, left: 85, overflow: "visible" }}>
        <InkPath d="M0 40 L 560 10" progress={1} color={PAPER.red} width={20} />
      </svg>
      <Big size={300} color={PAPER.red} style={{ position: "absolute", top: 340, left: 95 }}>
        60
      </Big>
      <Big size={110} color={PAPER.red} style={{ position: "absolute", top: 650, left: 105 }}>
        triệu
      </Big>
      <MinhCard beats={[{ at: -30, asset: "hoi_tiec" }]} x={530} y={370} width={460} rotate={3} name={false} />
    </Bia>
  );
};
