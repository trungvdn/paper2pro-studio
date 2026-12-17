import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { PAPER } from "../../paper/look";
import { Hand, PaperPage, useProgress } from "../../paper/kit";
import { WordCaption } from "../../paper/scene";
import { AIHostSpace, AI_HOST_LEFT } from "../../components/AIHost";

/**
 * Phần dùng chung của Seri 1 "Tiền của bạn nên đi đâu?" (TikTok, `docs/tiktok-series.md`): trang có nhãn tập, phụ đề và
 * dòng nguồn trong vùng an toàn, tiêu đề, dải xanh ngọc khung 0, bát phở vẽ tay, nút Theo dõi.
 */

export const SAFE_R = 900;
export const TOTAL = 6; // số tập của seri
/**
 * Trên điện thoại, thanh trạng thái và hàng "Following | For You" của TikTok che khoảng 250px trên cùng, còn chú thích
 * kênh chỉ bắt đầu khoảng 1650px: dời dòng logo xuống dưới hàng đó và dời cả nội dung xuống cho cân.
 */
const HEADER_TOP = 214;
const SHIFT = 190;

/** Trang sổ tay có logo và nhãn "Seri Tiền đi đâu · Tập N/6" (seri khác truyền `label`, ví dụ "Giải mã Wyckoff · Tập 1"). */
export const makePage = (ep: number, label?: string): React.FC<{ n: number; children: React.ReactNode }> => {
  const Page: React.FC<{ n: number; children: React.ReactNode }> = ({ children }) => (
    <PaperPage logo={staticFile("brand/logo-paper2pro-mark.png")} page={label ?? `Seri Tiền đi đâu · Tập ${ep}/${TOTAL}`} headerTop={HEADER_TOP}>
      <AbsoluteFill style={{ transform: `translateY(${SHIFT}px)` }}>{children}</AbsoluteFill>
    </PaperPage>
  );
  return Page;
};

export const SafeCaption: React.FC = () => (
  <AbsoluteFill style={{ transform: "translateY(-420px)" }}>
    <WordCaption />
  </AbsoluteFill>
);

export const SafeSource: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Hand size={26} color={PAPER.inkSoft} style={{ position: "absolute", top: 1300, left: 100, width: (React.useContext(AIHostSpace) ? AI_HOST_LEFT : SAFE_R) - 100, textAlign: "center", lineHeight: 1.25 }}>
    {children}
  </Hand>
);

export const Top: React.FC<{ kicker: string; color?: string; children: React.ReactNode; size?: number }> = ({ kicker, color = PAPER.teal, children, size = 88 }) => (
  <div style={{ position: "absolute", top: 140, left: 100, width: SAFE_R - 100 }}>
    <Hand size={40} color={color}>
      {kicker}
    </Hand>
    <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: size, lineHeight: 1.02, color: PAPER.ink, letterSpacing: "-0.03em", marginTop: 6 }}>{children}</div>
  </div>
);

export const useDrift = (from = 1, to = 1.04, frames = 240) => interpolate(useCurrentFrame(), [0, frames], [from, to], { extrapolateRight: "clamp" });

/** Tiến độ 0..1 có làm mềm từ khung `a`, dài `d` khung. */
export const useGrow = (a: number, d = 16) =>
  interpolate(useCurrentFrame(), [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });

/** Dải tiêu đề xanh ngọc của seri: chữ trắng in hoa, vạch nhấn mép trên. */
export const TitleBand: React.FC<{ children: React.ReactNode; top: number; size?: number }> = ({ children, top, size = 66 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      width: 1080,
      background: PAPER.teal,
      borderTop: `12px solid ${PAPER.tealAccent}`,
      padding: "30px 60px 34px 70px",
      boxShadow: "0 22px 40px -20px rgba(10,40,38,0.7)",
    }}
  >
    <div style={{ fontFamily: PAPER.body, fontWeight: 700, fontSize: size, lineHeight: 1.12, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "-0.01em" }}>
      {children}
    </div>
  </div>
);

export const fade = (frame: number, at: number, d = 8) => interpolate(frame, [at, at + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Bát phở vẽ tay (gốc ở mép miệng bát), khói bay lên. */
export const Bowl: React.FC<{ x: number; y: number; bob?: number }> = ({ x, y, bob = 0 }) => (
  <g transform={`translate(${x} ${y + bob})`}>
    <path d="M-30 -40 C -50 -90, 0 -110, -20 -170" fill="none" stroke={PAPER.inkSoft} strokeWidth={5} strokeLinecap="round" filter="url(#ink-line)" />
    <path d="M60 -40 C 40 -100, 90 -120, 70 -180" fill="none" stroke={PAPER.inkSoft} strokeWidth={5} strokeLinecap="round" filter="url(#ink-line)" />
    <path d="M150 -40 C 130 -90, 180 -110, 160 -165" fill="none" stroke={PAPER.inkSoft} strokeWidth={5} strokeLinecap="round" filter="url(#ink-line)" />
    <path d="M-80 0 C -70 150, 230 150, 240 0 Z" fill={PAPER.sheet} stroke={PAPER.ink} strokeWidth={6} strokeLinejoin="round" filter="url(#ink-line)" />
    <path d="M-60 60 C 0 80, 160 80, 220 60" fill="none" stroke={PAPER.blue} strokeWidth={6} filter="url(#ink-line)" />
    <ellipse cx={80} cy={0} rx={160} ry={34} fill="#F3E2B8" stroke={PAPER.ink} strokeWidth={6} filter="url(#ink-line)" />
    <path d="M-20 -6 C 30 14, 90 -16, 150 6 M10 8 C 60 -12, 120 18, 180 -4" fill="none" stroke="#FFF7E2" strokeWidth={6} strokeLinecap="round" />
    <path d="M120 -120 L 260 40 M150 -130 L 280 30" stroke={PAPER.ink} strokeWidth={7} strokeLinecap="round" filter="url(#ink-line)" />
  </g>
);

export const FollowButton: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const p = useProgress(at - 6, 8);
  const press = frame >= at + 6 && frame < at + 12 ? 0.92 : 1;
  const done = frame >= at + 10;
  return (
    <div
      style={{
        display: "inline-block",
        background: done ? PAPER.sheet : PAPER.teal,
        color: done ? PAPER.teal : "#FFFFFF",
        border: `5px solid ${PAPER.teal}`,
        borderRadius: 999,
        padding: "18px 52px",
        fontFamily: PAPER.body,
        fontWeight: 700,
        fontSize: 54,
        opacity: p,
        transform: `scale(${(0.9 + 0.1 * p) * press})`,
        boxShadow: `0 10px 0 ${PAPER.tealAccent}`,
      }}
    >
      {done ? "✓ Đã theo dõi" : "+ Theo dõi"}
    </div>
  );
};

