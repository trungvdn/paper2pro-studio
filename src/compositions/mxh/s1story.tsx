import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, Marker, Tape, useProgress } from "../../paper/kit";
import { Sfx } from "../../paper/scene";
import { minhAssetPath } from "../../characters/minh/profile";
import type { MinhAsset } from "../../characters/minh/profile";
import { FollowButton, SAFE_R, fade, useGrow } from "./s1kit";

/**
 * Bộ kể chuyện dùng chung của Seri 1 (khuôn Viral Financial Storytelling, `templates/seri1-viral-story.md`):
 * Minh dán như ảnh trong sổ, đổi biểu cảm theo lời đọc; bong bóng suy nghĩ; cột thu chi; danh sách kiểm; thẻ "Lưu lại";
 * bong bóng bình luận; trang chuyển tập; nhãn "Ví dụ tự đặt"; hình vẽ tay (nhà, heo đất, phong bì lương, lịch, trái phiếu).
 * Màu chỉ từ `PAPER`; số luôn đều cột.
 */

const DUR = (t: number) => 1 - Math.pow(1 - t, 3);

/* ---------------------------------------------------------------------------------------------------------------- */
/* Minh                                                                                                             */
/* ---------------------------------------------------------------------------------------------------------------- */

export type MinhBeat = { at: number; asset: MinhAsset };

/**
 * Minh trong khung ảnh dán (viền giấy, băng dính, thẻ tên). `beats` theo thứ tự thời gian: tới khung `at` thì đổi
 * biểu cảm, có nhún nhẹ để mắt người xem bắt được thay đổi.
 */
export const MinhCard: React.FC<{
  beats: MinhBeat[];
  x: number;
  y: number;
  width?: number;
  rotate?: number;
  enter?: number;
  name?: boolean;
}> = ({ beats, x, y, width = 300, rotate = -2, enter, name = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = enter ?? beats[0].at;
  const pop = spring({ frame: frame - start, fps, config: { damping: 13, mass: 0.7 } });
  let cur = 0;
  beats.forEach((b, i) => {
    if (frame >= b.at) cur = i;
  });
  const since = frame - beats[cur].at;
  const bounce = cur > 0 && since < 10 ? 1 + 0.06 * Math.sin((since / 10) * Math.PI) : 1;
  const prev = cur > 0 ? beats[cur - 1].asset : null;
  const xf = cur > 0 ? Math.min(1, Math.max(0, since / 5)) : 1;
  const h = width * 1.08;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        opacity: Math.min(1, pop * 2),
        transform: `rotate(${rotate}deg) scale(${(0.8 + 0.2 * pop) * bounce})`,
        transformOrigin: "50% 100%",
      }}
    >
      <div style={{ position: "relative", height: h, background: PAPER.sheet, borderRadius: 14, padding: 12, boxShadow: "0 20px 30px -20px rgba(40,25,5,0.65)", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 12, bottom: 0, background: "#E9F3EF", borderRadius: "8px 8px 0 0" }} />
        {prev ? (
          <Img src={staticFile(minhAssetPath(prev))} style={{ position: "absolute", left: 12, right: 12, bottom: 0, width: width - 24, height: h - 24, objectFit: "contain", objectPosition: "50% 100%", opacity: 1 - xf }} />
        ) : null}
        <Img src={staticFile(minhAssetPath(beats[cur].asset))} style={{ position: "absolute", left: 12, right: 12, bottom: 0, width: width - 24, height: h - 24, objectFit: "contain", objectPosition: "50% 100%", opacity: xf }} />
      </div>
      <Tape x="50%" rotate={-5} width={width * 0.45} />
      {name ? (
        <div style={{ position: "absolute", bottom: -22, right: -14, background: PAPER.teal, color: "#FFFFFF", fontFamily: PAPER.hand, fontSize: width * 0.13, padding: "2px 18px", borderRadius: 8, transform: "rotate(4deg)" }}>
          Minh
        </div>
      ) : null}
    </div>
  );
};

/** Bong bóng suy nghĩ (mây) của Minh; `tail` là phía có chấm tròn nhỏ. */
export const Thought: React.FC<{ at: number; x: number; y: number; width: number; tail?: "left" | "right"; children: React.ReactNode; color?: string }> = ({
  at,
  x,
  y,
  width,
  tail = "left",
  children,
  color = PAPER.sheet,
}) => {
  const p = useGrow(at - 2, 12);
  return (
    <div style={{ position: "absolute", left: x, top: y, width, opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: tail === "left" ? "0% 100%" : "100% 100%" }}>
      <div style={{ background: color, border: `4px solid ${PAPER.ink}`, borderRadius: 60, padding: "20px 30px", textAlign: "center", boxShadow: "0 14px 22px -16px rgba(40,25,5,0.6)" }}>{children}</div>
      {[18, 12].map((r, i) => (
        <div
          key={r}
          style={{
            position: "absolute",
            [tail === "left" ? "left" : "right"]: 20 - i * 26,
            bottom: -26 - i * 30,
            width: r * 2,
            height: r * 2,
            borderRadius: r,
            background: color,
            border: `4px solid ${PAPER.ink}`,
          }}
        />
      ))}
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Số và dòng tiền                                                                                                   */
/* ---------------------------------------------------------------------------------------------------------------- */

export type Seg = { v: number; color: string; at: number; label?: string };
export type Col = { name: string; segs: Seg[]; total?: string; totalAt?: number };

/**
 * Cột đứng so sánh thu chi (triệu đồng): mỗi cột gồm các khúc chồng lên nhau, khúc mọc lên ở khung `at`; nhãn khúc
 * nằm trong khúc, tổng ở đỉnh cột. `max` ứng với `height` px. Cột chạy thì để im, không gắn âm thanh.
 */
export const MoneyCols: React.FC<{ cols: Col[]; max: number; height: number; colW?: number; gap?: number; font?: number }> = ({ cols, max, height, colW = 190, gap = 70, font = 36 }) => {
  const frame = useCurrentFrame();
  const W = cols.length * colW + (cols.length - 1) * gap;
  return (
    <svg width={W} height={height + 120} viewBox={`0 -60 ${W} ${height + 120}`} style={{ overflow: "visible" }}>
      <line x1={-20} y1={height} x2={W + 20} y2={height} stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
      {cols.map((c, i) => {
        const x = i * (colW + gap);
        let base = height;
        const parts = c.segs.map((s, k) => {
          const g = interpolate(frame, [s.at, s.at + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: DUR });
          const hgt = (s.v / max) * height * g;
          base -= hgt;
          return (
            <g key={k} opacity={g > 0 ? 1 : 0}>
              <rect x={x} y={base} width={colW} height={Math.max(0, hgt)} fill={s.color} opacity={0.88} rx={6} stroke={PAPER.ink} strokeWidth={3} filter="url(#ink-line)" />
              {s.label && hgt > font * 1.2 ? (
                <text x={x + colW / 2} y={base + hgt / 2 + font * 0.35} textAnchor="middle" fontFamily={PAPER.hand} fontSize={font} fill="#FFFFFF" opacity={Math.min(1, g * 2)}>
                  {s.label}
                </text>
              ) : null}
            </g>
          );
        });
        const top = base;
        return (
          <g key={c.name}>
            {parts}
            <text x={x + colW / 2} y={height + 48} textAnchor="middle" fontFamily={PAPER.hand} fontSize={font} fill={PAPER.ink}>
              {c.name}
            </text>
            {c.total ? (
              <text x={x + colW / 2} y={top - 16} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={font * 1.25} fill={PAPER.ink} opacity={fade(frame, c.totalAt ?? c.segs[c.segs.length - 1].at + 10)} style={{ fontVariantNumeric: "tabular-nums" }}>
                {c.total}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

/** Thanh tỷ lệ ngang hai phần (ví dụ vốn tự có / vốn vay), phần sau mọc ở khung `at2`. */
export const SplitBar: React.FC<{ width: number; a: { pct: number; label: string; color: string; at: number }; b: { label: string; color: string; at: number }; height?: number }> = ({
  width,
  a,
  b,
  height = 86,
}) => {
  const ga = useGrow(a.at, 14);
  const gb = useGrow(b.at, 18);
  const wa = width * a.pct;
  return (
    <div style={{ position: "relative", width, height }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: wa * ga, height, background: a.color, borderRadius: "12px 0 0 12px", border: `4px solid ${PAPER.ink}`, overflow: "hidden" }}>
        <Hand size={34} color="#FFFFFF" style={{ padding: "18px 14px", whiteSpace: "nowrap", opacity: ga }}>
          {a.label}
        </Hand>
      </div>
      <div style={{ position: "absolute", left: wa, top: 0, width: (width - wa) * gb, height, background: b.color, borderRadius: "0 12px 12px 0", border: `4px solid ${PAPER.ink}`, borderLeft: "none", overflow: "hidden" }}>
        <Hand size={34} color="#FFFFFF" style={{ padding: "18px 18px", whiteSpace: "nowrap", opacity: gb }}>
          {b.label}
        </Hand>
      </div>
    </div>
  );
};

/** Dải khoảng giá trị (ví dụ lãi suất 10–15%) có kim chỉ chạy tới `pick` ở khung `pickAt`. */
export const RangeStrip: React.FC<{ from: number; to: number; at: number; pick: number; pickAt: number; width: number; unit?: string; label?: string }> = ({
  from,
  to,
  at,
  pick,
  pickAt,
  width,
  unit = "%",
  label,
}) => {
  const frame = useCurrentFrame();
  const g = useGrow(at - 2, 14);
  const k = useGrow(pickAt - 2, 14);
  const lo = from - 2;
  const hi = to + 2;
  const X = (v: number) => ((v - lo) / (hi - lo)) * width;
  const needle = X(from + (pick - from) * k);
  return (
    <svg width={width} height={210} viewBox={`0 0 ${width} 210`} style={{ overflow: "visible", opacity: Math.min(1, g * 2) }}>
      <line x1={0} y1={90} x2={width} y2={90} stroke={PAPER.inkSoft} strokeWidth={4} />
      <rect x={X(from)} y={70} width={(X(to) - X(from)) * g} height={40} rx={8} fill={PAPER.red} opacity={0.75} filter="url(#ink-line)" />
      {[from, to].map((v) => (
        <text key={v} x={X(v)} y={150} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={44} fill={PAPER.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
          {v}
          {unit}
        </text>
      ))}
      {label ? (
        <text x={width / 2} y={200} textAnchor="middle" fontFamily={PAPER.hand} fontSize={34} fill={PAPER.inkSoft}>
          {label}
        </text>
      ) : null}
      <g opacity={fade(frame, pickAt - 2, 6)}>
        <path d={`M ${needle} 60 L ${needle - 18} 22 L ${needle + 18} 22 Z`} fill={PAPER.ink} />
        <text x={needle} y={14} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={50} fill={PAPER.red} style={{ fontVariantNumeric: "tabular-nums" }}>
          {pick}
          {unit}
        </text>
      </g>
    </svg>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Engagement: bài học đáng lưu, danh sách kiểm, bình luận, chuyển tập                                                */
/* ---------------------------------------------------------------------------------------------------------------- */

/** Thẻ bài học đáng lưu: ruy băng "LƯU LẠI", câu tô bút dạ ở khung `at + 8`. */
export const SaveCard: React.FC<{ at: number; children: React.ReactNode; width?: number; size?: number }> = ({ at, children, width = SAFE_R - 100, size = 54 }) => {
  const p = useGrow(at - 4, 12);
  const m = useProgress(at + 8, 16);
  return (
    <div style={{ position: "relative", width, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 30}px) rotate(-1deg)` }}>
      <div style={{ background: PAPER.sheet, borderRadius: 14, padding: "26px 30px 26px 110px", boxShadow: "0 18px 28px -18px rgba(40,25,5,0.6)", border: `3px solid ${PAPER.ink}` }}>
        <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: size, lineHeight: 1.12, color: PAPER.ink }}>
          <Marker progress={m}>{children}</Marker>
        </div>
      </div>
      <div style={{ position: "absolute", left: 24, top: -10, width: 62, height: 120, background: PAPER.red, clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)" }} />
      <Hand size={24} color="#FFFFFF" style={{ position: "absolute", left: 24, top: 6, width: 62, textAlign: "center", lineHeight: 1 }}>
        LƯU
        <br />
        LẠI
      </Hand>
    </div>
  );
};

/** Danh sách kiểm: ô vuông, dấu tích vẽ ở khung `at` của từng dòng, kèm tiếng `buoc-1/2/3`. */
export const Checklist: React.FC<{ items: { text: React.ReactNode; at: number }[]; size?: number; width?: number }> = ({ items, size = 42, width = SAFE_R - 100 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 16 }}>
      {items.map((it, i) => {
        const o = fade(frame, it.at - 6, 8);
        const t = interpolate(frame, [it.at, it.at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, opacity: o, transform: `translateX(${(1 - o) * 30}px)` }}>
            <svg width={size * 1.3} height={size * 1.3} viewBox="0 0 60 60" style={{ flexShrink: 0, overflow: "visible" }}>
              <rect x={6} y={6} width={48} height={48} rx={6} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
              <path d="M14 30 L 26 44 L 52 8" fill="none" stroke={PAPER.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} />
            </svg>
            <Hand size={size} color={PAPER.ink} style={{ lineHeight: 1.1 }}>
              {it.text}
            </Hand>
            <Sfx name={`buoc-${(i % 3) + 1}.wav`} at={it.at} volume={0.35} />
          </div>
        );
      })}
    </div>
  );
};

/** Bong bóng bình luận gợi người xem trả lời (câu hỏi mở, không trắc nghiệm). */
export const CommentBubble: React.FC<{ at: number; children: React.ReactNode; width?: number }> = ({ at, children, width = SAFE_R - 140 }) => {
  const frame = useCurrentFrame();
  const p = useGrow(at - 3, 12);
  const dots = Math.floor(((frame - at) / 6) % 4);
  return (
    <div style={{ width, opacity: Math.min(1, p * 2), transform: `scale(${0.85 + 0.15 * p}) rotate(1deg)`, transformOrigin: "10% 100%" }}>
      <div style={{ position: "relative", background: PAPER.teal, borderRadius: 30, padding: "24px 32px", boxShadow: `0 10px 0 ${PAPER.tealAccent}` }}>
        <Hand size={30} color="rgba(255,255,255,0.75)">
          💬 Bình luận cho Minh biết{".".repeat(Math.max(0, dots))}
        </Hand>
        <div style={{ fontFamily: PAPER.body, fontWeight: 700, fontSize: 48, lineHeight: 1.15, color: "#FFFFFF", marginTop: 6 }}>{children}</div>
        <div style={{ position: "absolute", left: 50, bottom: -30, width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderTop: `34px solid ${PAPER.teal}` }} />
      </div>
    </div>
  );
};

/**
 * Khối chuyển tập (3 giây cuối): hình tập này trượt ra, hình tập sau trượt vào ở `meet`, "Hẹn bạn ở Tập n: <tên>",
 * nút Theo dõi bấm ở `follow`. Âm `vuot-giay` khi đổi hình, `ting` khi bấm.
 */
export const NextEpisode: React.FC<{ meet: number; follow: number; ep: number; title: string; from: React.ReactNode; to: React.ReactNode; top?: number }> = ({
  meet,
  follow,
  ep,
  title,
  from,
  to,
  top = 430,
}) => {
  const frame = useCurrentFrame();
  const swap = fade(frame, meet - 6, 14);
  return (
    <>
      <div style={{ position: "absolute", top, left: 100, width: SAFE_R - 100, height: 300 }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", opacity: 1 - swap, transform: `translateX(${-swap * 300}px)` }}>{from}</div>
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", opacity: swap, transform: `translateX(${(1 - swap) * 300}px)` }}>{to}</div>
      </div>
      <div style={{ position: "absolute", top: top + 330, left: 100, width: SAFE_R - 100, textAlign: "center" }}>
        <Hand size={50} color={PAPER.ink} at={meet}>
          Hẹn bạn ở <b style={{ color: PAPER.teal }}>Tập {ep}: {title}</b>
        </Hand>
        <div style={{ marginTop: 20 }}>
          <FollowButton at={follow} />
        </div>
      </div>
      <Sfx name="vuot-giay.wav" at={meet - 6} volume={0.45} />
      <Sfx name="ting.wav" at={follow + 6} volume={0.6} />
    </>
  );
};

/** Nhãn nhỏ phân biệt số minh họa với số thật ("Ví dụ tự đặt"). */
export const ExampleTag: React.FC<{ at?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ at = 0, children = "Ví dụ tự đặt", style }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        display: "inline-block",
        border: `3px dashed ${PAPER.blue}`,
        color: PAPER.blue,
        fontFamily: PAPER.hand,
        fontSize: 30,
        padding: "4px 16px",
        borderRadius: 8,
        background: "rgba(251,247,238,0.85)",
        opacity: fade(frame, at),
        transform: "rotate(-3deg)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Số lớn đếm chạy từ `from` tới `to` trong `d` khung kể từ `at`. */
export const useCounter = (from: number, to: number, at: number, d = 30) =>
  interpolate(useCurrentFrame(), [at, at + d], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: DUR });

/* ---------------------------------------------------------------------------------------------------------------- */
/* Hình vẽ tay                                                                                                       */
/* ---------------------------------------------------------------------------------------------------------------- */

const ink = { stroke: PAPER.ink, strokeWidth: 6, strokeLinejoin: "round" as const, filter: "url(#ink-line)" };

/** Ngôi nhà; `sign` treo biển (CHO THUÊ, CẦN BÁN GẤP) đung đưa theo khung. */
export const HouseIcon: React.FC<{ width?: number; sign?: string; signColor?: string; label?: string }> = ({ width = 260, sign, signColor = PAPER.red, label }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 9) * 4;
  return (
    <svg width={width} height={width * 0.95} viewBox="0 0 260 248" style={{ overflow: "visible" }}>
      <g {...ink}>
        <path d="M20 110 L 130 22 L 240 110" fill="none" />
        <rect x={180} y={40} width={26} height={46} fill={PAPER.inkSoft} />
        <rect x={48} y={104} width={164} height={120} fill={PAPER.sheet} />
        <rect x={108} y={150} width={44} height={74} fill={PAPER.tealAccent} />
        <rect x={64} y={124} width={32} height={32} fill={PAPER.sticky} />
        <rect x={164} y={124} width={32} height={32} fill={PAPER.sticky} />
      </g>
      {label ? (
        <text x={130} y={96} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={34} fill={PAPER.ink}>
          {label}
        </text>
      ) : null}
      {sign ? (
        <g transform={`translate(212 150) rotate(${sway})`}>
          <line x1={0} y1={0} x2={0} y2={30} stroke={PAPER.ink} strokeWidth={4} />
          <rect x={-10} y={30} width={sign.length * 17 + 34} height={54} rx={6} fill={PAPER.sheet} stroke={signColor} strokeWidth={5} />
          <text x={5} y={67} fontFamily={PAPER.body} fontWeight={700} fontSize={26} fill={signColor}>
            {sign}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/** Tòa chung cư cao, cửa sổ sáng dần theo `lit` 0..1. */
export const TowerIcon: React.FC<{ width?: number; lit?: number }> = ({ width = 260, lit = 1 }) => {
  const rows = 8;
  const cols = 4;
  return (
    <svg width={width} height={width * 1.8} viewBox="0 0 200 360" style={{ overflow: "visible" }}>
      <rect x={20} y={20} width={160} height={330} fill={PAPER.sheet} {...ink} />
      {Array.from({ length: rows * cols }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const on = (rows - r) / rows <= lit;
        return <rect key={i} x={36 + c * 36} y={40 + r * 36} width={22} height={22} fill={on ? PAPER.sticky : "#E4DCC8"} stroke={PAPER.ink} strokeWidth={2.5} />;
      })}
      <rect x={82} y={318} width={36} height={32} fill={PAPER.tealAccent} stroke={PAPER.ink} strokeWidth={4} />
    </svg>
  );
};

/** Heo đất có nhãn số tiền trên thân. */
export const Piggy: React.FC<{ width?: number; text?: string }> = ({ width = 260, text }) => (
  <svg width={width} height={width * 0.75} viewBox="0 0 260 195" style={{ overflow: "visible" }}>
    <g {...ink}>
      <ellipse cx={130} cy={110} rx={100} ry={70} fill="#F2B8B0" />
      <ellipse cx={228} cy={106} rx={20} ry={24} fill="#F2B8B0" />
      <path d="M70 52 L 84 18 L 104 46" fill="#F2B8B0" />
      <rect x={70} y={160} width={26} height={30} fill="#F2B8B0" />
      <rect x={160} y={160} width={26} height={30} fill="#F2B8B0" />
      <line x1={108} y1={44} x2={152} y2={44} strokeWidth={8} />
    </g>
    <circle cx={180} cy={88} r={6} fill={PAPER.ink} />
    {text ? (
      <text x={122} y={126} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={42} fill={PAPER.ink}>
        {text}
      </text>
    ) : null}
  </svg>
);

/** Phong bì lương có số tiền. */
export const Envelope: React.FC<{ width?: number; text?: string; color?: string }> = ({ width = 160, text, color = PAPER.sheet }) => (
  <svg width={width} height={width * 0.62} viewBox="0 0 160 100" style={{ overflow: "visible" }}>
    <rect x={4} y={4} width={152} height={92} rx={6} fill={color} stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
    <path d="M4 8 L 80 56 L 156 8" fill="none" stroke={PAPER.ink} strokeWidth={4} filter="url(#ink-line)" />
    {text ? (
      <text x={80} y={88} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={26} fill={PAPER.ink}>
        {text}
      </text>
    ) : null}
  </svg>
);

/** Tờ lịch: tờ `from` lật bay đi ở khung `at`, lộ tờ `to`. */
export const CalendarFlip: React.FC<{ from: string; to: string; at: number; width?: number }> = ({ from, to, at, width = 220 }) => {
  const g = useGrow(at, 14);
  const Page: React.FC<{ text: string; style?: React.CSSProperties }> = ({ text, style }) => (
    <div style={{ position: "absolute", inset: 0, background: PAPER.sheet, border: `4px solid ${PAPER.ink}`, borderRadius: 10, overflow: "hidden", ...style }}>
      <div style={{ height: "28%", background: PAPER.red }} />
      <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: width * 0.26, textAlign: "center", color: PAPER.ink, marginTop: width * 0.06 }}>{text}</div>
    </div>
  );
  return (
    <div style={{ position: "relative", width, height: width * 0.85 }}>
      <Page text={to} />
      <Page text={from} style={{ transformOrigin: "50% 0%", transform: `rotate(${g * -24}deg) translateY(${g * 260}px)`, opacity: 1 - g }} />
    </div>
  );
};

/** Trái phiếu cổ: tờ giấy có cuống phiếu lãi cắt rời. */
export const BondIcon: React.FC<{ width?: number }> = ({ width = 300 }) => (
  <svg width={width} height={width * 0.7} viewBox="0 0 300 210" style={{ overflow: "visible" }}>
    <rect x={6} y={6} width={200} height={198} rx={8} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
    <text x={106} y={60} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={24} fill={PAPER.ink}>
      TRÁI PHIẾU
    </text>
    <path d="M30 90 L 180 90 M30 120 L 180 120 M30 150 L 140 150" stroke={PAPER.inkSoft} strokeWidth={4} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={214} y={6 + i * 68} width={80} height={60} rx={6} fill="#E7F1EC" stroke={PAPER.ink} strokeWidth={4} strokeDasharray="8 6" />
        <text x={254} y={44 + i * 68} textAnchor="middle" fontFamily={PAPER.hand} fontSize={26} fill={PAPER.green}>
          lãi
        </text>
      </g>
    ))}
  </svg>
);

/** Đồng hồ cát (chờ lâu). */
export const Hourglass: React.FC<{ size?: number }> = ({ size = 120 }) => {
  const frame = useCurrentFrame();
  const t = (frame % 90) / 90;
  return (
    <svg width={size * 0.7} height={size} viewBox="0 0 70 100" style={{ overflow: "visible" }}>
      <path d="M8 4 L 62 4 M8 96 L 62 96" stroke={PAPER.ink} strokeWidth={6} strokeLinecap="round" />
      <path d="M14 8 C 14 40, 56 40, 56 8 Z" fill={PAPER.sticky} opacity={1 - t * 0.8} />
      <path d="M14 92 C 14 64, 56 64, 56 92 Z" fill={PAPER.sticky} opacity={0.2 + t * 0.8} />
      <path d="M14 8 C 14 44, 35 46, 35 50 C 35 54, 14 56, 14 92 M56 8 C 56 44, 35 46, 35 50 C 35 54, 56 56, 56 92" fill="none" stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
    </svg>
  );
};

/** Cổ phiếu: tờ giấy chứng nhận một phần doanh nghiệp, có hình tòa nhà và đường giá. */
export const ShareIcon: React.FC<{ width?: number }> = ({ width = 300 }) => (
  <svg width={width} height={width * 0.7} viewBox="0 0 300 210" style={{ overflow: "visible" }}>
    <rect x={6} y={6} width={288} height={198} rx={8} fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={5} filter="url(#ink-line)" />
    <text x={150} y={54} textAnchor="middle" fontFamily={PAPER.serif} fontWeight={900} fontSize={32} fill={PAPER.ink}>
      CỔ PHIẾU
    </text>
    <path d="M36 182 L 36 100 L 82 76 L 82 182 M82 110 L 116 110 L 116 182 M26 182 L 126 182 M52 112 L 66 108 M52 136 L 66 134 M52 160 L 66 160" fill="none" stroke={PAPER.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" filter="url(#ink-line)" />
    <path d="M148 168 L 180 138 L 206 152 L 238 104 L 270 84" fill="none" stroke={PAPER.blue} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" filter="url(#ink-line)" />
  </svg>
);
