import React from "react";
import { useCurrentFrame } from "remotion";
import { STROKE, V4 } from "./kit";

/** Hình minh họa nhà đất của bộ V4 (Tập 4 trở đi): tòa chung cư có biển, heo đất, giấy tờ (hợp đồng, trái phiếu). */

/** Tòa chung cư; `sign` là biển treo trước tòa nhà (CHO THUÊ, CẦN BÁN), đung đưa nhẹ. */
export const Apartment: React.FC<{ width?: number; sign?: string; signColor?: string }> = ({ width = 260, sign, signColor = V4.teal }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={width} height={width * 1.4} viewBox="0 0 260 364" style={{ overflow: "visible" }}>
      <rect x={30} y={40} width={200} height={316} rx={6} fill={V4.white} {...STROKE} />
      <rect x={16} y={18} width={228} height={30} rx={6} fill={V4.teal} {...STROKE} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={52 + (i % 3) * 58} y={68 + Math.floor(i / 3) * 54} width={40} height={34} rx={4} fill={(i * 7) % 5 < 3 ? V4.goldLight : "#BFDBFE"} stroke={V4.ink} strokeWidth={4} />
      ))}
      <rect x={104} y={296} width={52} height={60} rx={4} fill="#B45309" {...STROKE} />
      {sign ? (
        <g transform={`rotate(${Math.sin(frame / 10) * 2.5} 130 200)`}>
          <rect x={-6} y={196} width={272} height={74} rx={12} fill={signColor} {...STROKE} />
          <text x={130} y={248} textAnchor="middle" fontFamily={V4.sans} fontWeight={800} fontSize={44} fill={V4.white}>
            {sign}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/** Heo đất có nhãn số tiền. */
export const PiggyBank: React.FC<{ width?: number; text: string }> = ({ width = 220, text }) => (
  <svg width={width} height={width * 0.8} viewBox="0 0 220 176" style={{ overflow: "visible" }}>
    <rect x={56} y={136} width={24} height={36} rx={6} fill="#E58F84" {...STROKE} />
    <rect x={136} y={136} width={24} height={36} rx={6} fill="#E58F84" {...STROKE} />
    <path d="M52 50 L 60 18 L 88 40 Z" fill="#E58F84" {...STROKE} />
    <ellipse cx={106} cy={94} rx={92} ry={62} fill="#F4B6AE" {...STROKE} />
    <rect x={186} y={76} width={26} height={38} rx={12} fill="#E58F84" {...STROKE} />
    <rect x={84} y={36} width={48} height={9} rx={4} fill={V4.ink} />
    <text x={102} y={112} textAnchor="middle" fontFamily={V4.serif} fontWeight={900} fontSize={36} fill={V4.ink}>
      {text}
    </text>
  </svg>
);

/** Tờ giấy có tiêu đề và vài dòng kẻ: hợp đồng vay, trái phiếu (không phải mẫu thật). */
export const PaperDoc: React.FC<{ width?: number; title: string; children?: React.ReactNode; color?: string }> = ({ width = 360, title, children, color = V4.teal }) => (
  <div style={{ width, background: V4.white, border: `5px solid ${V4.ink}`, borderRadius: 14, padding: "16px 22px 20px", boxShadow: "0 16px 26px -16px rgba(23,43,41,0.6)" }}>
    <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: width * 0.1, color, textAlign: "center", whiteSpace: "nowrap" }}>{title}</div>
    {[0.94, 0.8, 0.88].map((w, i) => (
      <div key={i} style={{ height: 8, width: `${w * 100}%`, background: V4.paper2, borderRadius: 4, marginTop: 14 }} />
    ))}
    {children}
  </div>
);

/** Ngôi nhà nhỏ để đếm số lượng; `on` 1 còn, 0 đã mất. */
export const MiniHome: React.FC<{ on: number; size?: number }> = ({ on, size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" style={{ transform: `scale(${0.8 + 0.2 * on})` }}>
    <path d="M6 28 L 30 8 L 54 28 L 54 54 L 6 54 Z" fill={on > 0.5 ? V4.teal : V4.paper2} stroke={on > 0.5 ? V4.ink : V4.inkSoft} strokeWidth={4} strokeLinejoin="round" opacity={0.35 + 0.65 * on} />
  </svg>
);
