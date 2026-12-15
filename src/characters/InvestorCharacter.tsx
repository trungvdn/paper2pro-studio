import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { minhAssetPath } from "./minh/profile";
import type { MinhAsset } from "./minh/profile";

/**
 * Nhân vật nhà đầu tư dùng chung cho mọi video (mặc định là Minh, nhân vật chính đã cấu hình trong `minh/profile.ts`).
 *
 * Nhận dòng thời gian trạng thái `{ at, expression, action }`: tới khung `at` thì đổi biểu cảm hoặc hành động, có nhún
 * và hòa ảnh 5 khung. Hành động có ảnh riêng (holdGold, pointChart, calculate, idea, approve) dùng ảnh đó; hành động chưa
 * có ảnh (buy, checkWallet, saveMoney) dùng ảnh biểu cảm kèm đồ vật vẽ ở tay (`prop`), để nhân vật vẫn tương tác với đồ.
 * Ảnh bán thân cắt từ bảng thiết kế có mép dưới thẳng: làm mờ dần mép dưới (`fadeBottom`) cho nhân vật chìm vào cảnh.
 */

export type Expression = "happy" | "curious" | "shocked" | "worried" | "thinking" | "confident";
export type Action = "holdGold" | "buy" | "pointChart" | "checkWallet" | "calculate" | "saveMoney" | "idea" | "approve";
export type CharacterState = { at: number; expression?: Expression; action?: Action };

const EXPRESSION_ASSET: Record<Expression, MinhAsset> = {
  happy: "vui",
  curious: "thac_mac",
  shocked: "ngac_nhien",
  worried: "lo_lang",
  thinking: "thac_mac",
  confident: "quyet_tam",
};

/** Hành động có ảnh riêng trong bảng thiết kế. */
const ACTION_ASSET: Partial<Record<Action, MinhAsset>> = {
  holdGold: "vang",
  pointChart: "phan_tich",
  calculate: "laptop",
  idea: "y_tuong",
  approve: "dong_y",
};

export const assetOf = (s: CharacterState): MinhAsset => (s.action && ACTION_ASSET[s.action]) || EXPRESSION_ASSET[s.expression ?? "happy"];

/** Đồ vật ở tay cho hành động chưa có ảnh riêng. */
const HandProp: React.FC<{ action: Action; size: number; t: number }> = ({ action, size, t }) => {
  const stroke = { stroke: "#172B29", strokeWidth: 5, strokeLinejoin: "round" as const };
  if (action === "buy")
    // xấp tiền chìa ra phía trước
    return (
      <svg width={size} height={size * 0.7} viewBox="0 0 200 140" style={{ overflow: "visible", transform: `translateX(${t * 30}px) rotate(${-8 + t * 4}deg)` }}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 8} ${-i * 10})`}>
            <rect x={10} y={40} width={170} height={84} rx={8} fill="#5FB89A" {...stroke} />
            <circle cx={95} cy={82} r={22} fill="none" stroke="#172B29" strokeWidth={3} />
          </g>
        ))}
      </svg>
    );
  if (action === "checkWallet")
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 200 150" style={{ overflow: "visible" }}>
        <rect x={10} y={30} width={180} height={110} rx={16} fill="#8A5A36" {...stroke} />
        <rect x={20} y={14 - t * 6} width={120} height={50} rx={6} fill="#5FB89A" {...stroke} />
        <rect x={10} y={60} width={180} height={80} rx={16} fill="#A06B42" {...stroke} />
        <circle cx={160} cy={100} r={10} fill="#FCD34D" stroke="#172B29" strokeWidth={4} />
      </svg>
    );
  // saveMoney: đồng xu rơi vào heo đất
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 200 160" style={{ overflow: "visible" }}>
      <circle cx={100} cy={-10 + t * 50} r={16} fill="#FCD34D" stroke="#172B29" strokeWidth={4} opacity={t < 0.95 ? 1 : 0} />
      <ellipse cx={100} cy={100} rx={80} ry={52} fill="#F4B6AE" {...stroke} />
      <rect x={80} y={50} width={40} height={8} rx={4} fill="#172B29" />
      <circle cx={150} cy={90} r={6} fill="#172B29" />
    </svg>
  );
};

export const InvestorCharacter: React.FC<{
  timeline: CharacterState[];
  height: number;
  x: number;
  y: number;
  /** Khung xuất hiện (mặc định khung của trạng thái đầu). */
  enter?: number;
  flip?: boolean;
  fadeBottom?: boolean;
  /** Bật nhịp thở nhẹ khi đứng yên. */
  idle?: boolean;
  style?: React.CSSProperties;
}> = ({ timeline, height, x, y, enter, flip = false, fadeBottom = true, idle = true, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = enter ?? timeline[0].at;
  const inP = spring({ frame: frame - start, fps, config: { damping: 14, mass: 0.8 } });
  let cur = 0;
  timeline.forEach((s, i) => {
    if (frame >= s.at) cur = i;
  });
  const state = timeline[cur];
  const prev = cur > 0 ? timeline[cur - 1] : null;
  const since = frame - state.at;
  const xf = prev ? Math.min(1, Math.max(0, since / 5)) : 1;
  const pop = prev && since < 12 ? 1 + 0.05 * Math.sin((since / 12) * Math.PI) : 1;
  const breathe = idle ? 1 + 0.008 * Math.sin(frame / 14) : 1;
  const mask = fadeBottom ? "linear-gradient(to bottom, black 78%, transparent 99%)" : undefined;
  const img = (a: MinhAsset, o: number) => (
    <Img
      src={staticFile(minhAssetPath(a))}
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        height,
        width: "auto",
        opacity: o,
        WebkitMaskImage: mask,
        maskImage: mask,
        filter: "drop-shadow(0 18px 18px rgba(23,43,41,0.22))",
      }}
    />
  );
  const propAction = state.action && !ACTION_ASSET[state.action] ? state.action : null;
  const propT = interpolate(since, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        height,
        width: height * 1.1,
        opacity: Math.min(1, inP * 1.5),
        transform: `translateY(${(1 - inP) * height * 0.15}px) scale(${pop * breathe}) scaleX(${flip ? -1 : 1})`,
        transformOrigin: "50% 100%",
        ...style,
      }}
    >
      {prev && xf < 1 ? img(assetOf(prev), 1 - xf) : null}
      {img(assetOf(state), xf)}
      {propAction ? (
        <div style={{ position: "absolute", left: height * 0.55, bottom: height * 0.08, transform: `scaleX(${flip ? -1 : 1})` }}>
          <HandProp action={propAction} size={height * 0.42} t={propT} />
        </div>
      ) : null}
    </div>
  );
};
