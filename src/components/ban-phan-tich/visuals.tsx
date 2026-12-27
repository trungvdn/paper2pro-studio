import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { LucideIcon } from "lucide-react";
import { BP, clamp, useAppear } from "./BanPhanTich";

/** Hình dùng chung của phong cách "Bàn phân tích": báo cáo rút gọn, công thức, thẻ ghi chú, dừng lại tự tính. */

// ---------- Báo cáo tài chính rút gọn ----------

export type ReportRow = {
  label: string;
  /** Giá trị hiện ở cột số (đã định dạng, ví dụ "10.000", "(200)"); bỏ trống thì cột trống. */
  value?: string;
  /** Frame hiện giá trị; không có thì hiện cùng dòng. */
  valueAt?: number;
  /** Dòng tổng: chữ đậm, gạch trên. */
  total?: boolean;
  /** Dòng làm nền, chữ nhạt. */
  dim?: boolean;
  /** Giá trị màu cam đỏ (khoản trừ). */
  minus?: boolean;
};

export type Highlight = { row: number; from: number; to?: number; color?: string };

/** Bảng báo cáo vài dòng như trang báo cáo in: các dòng hiện dần (`at`), bút dạ tô dòng đang nói (`highlights`). */
export const ReportCard: React.FC<{
  title: string;
  subtitle: string;
  column: string;
  rows: ReportRow[];
  at?: number[];
  highlights?: Highlight[];
  width?: number;
  /** Chiều cao mỗi dòng (px); báo cáo nhiều dòng thì giảm. */
  rowHeight?: number;
  /** Dòng nguồn nhỏ ở chân thẻ (số liệu thật). */
  footer?: string;
}> = ({ title, subtitle, column, rows, at = [], highlights = [], width = 1010, rowHeight = 66, footer }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = useAppear(at[0] ?? 0, 22);
  return (
    <div
      style={{
        width,
        background: BP.card,
        border: `1.5px solid ${BP.border}`,
        borderRadius: 20,
        boxShadow: "0 18px 40px rgba(20,36,58,0.10), 0 2px 0 rgba(20,36,58,0.04)",
        overflow: "hidden",
        ...card,
      }}
    >
      <div style={{ padding: "22px 32px 18px", borderBottom: `2px solid ${BP.ink}`, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: BP.serif, fontSize: 32, fontWeight: 700 }}>{title}</div>
          <div style={{ fontSize: 20, color: BP.muted, marginTop: 4 }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 20, fontWeight: 900, color: BP.muted, letterSpacing: 2, textTransform: "uppercase" }}>{column}</div>
      </div>
      {rows.map((r, i) => {
        const rowAt = at[i] ?? at[0] ?? 0;
        const show = interpolate(frame, [rowAt, rowAt + 10], [0, 1], clamp);
        const hl = highlights.filter((h) => h.row === i && frame >= h.from && (h.to === undefined || frame < h.to)).pop();
        const sweep = hl ? interpolate(frame, [hl.from, hl.from + 12], [0, 100], clamp) : 0;
        const fadeOut = hl?.to !== undefined ? interpolate(frame, [hl.to - 6, hl.to], [1, 0], clamp) : 1;
        const vAt = r.valueAt ?? rowAt;
        const vp = spring({ frame: frame - vAt, fps, config: { damping: 14, stiffness: 160 } });
        const color = r.dim ? BP.faint : BP.ink;
        return (
          <div
            key={i}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 32px",
              height: rowHeight,
              borderTop: i === 0 ? "none" : r.total ? `2px solid ${BP.ink}` : `1px dashed ${BP.border}`,
              opacity: show,
            }}
          >
            {hl ? (
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  top: 9,
                  bottom: 9,
                  width: `calc(${sweep}% - 28px)`,
                  background: hl.color ?? BP.marker,
                  borderRadius: 6,
                  opacity: fadeOut,
                }}
              />
            ) : null}
            <div style={{ position: "relative", fontSize: rowHeight < 60 ? 26 : 29, fontWeight: r.total ? 900 : 600, color }}>{r.label}</div>
            <div
              style={{
                position: "relative",
                fontSize: rowHeight < 60 ? 27 : 31,
                fontWeight: r.total ? 900 : 700,
                fontVariantNumeric: "tabular-nums",
                color: r.dim ? BP.faint : r.minus ? BP.loss : BP.ink,
                opacity: r.value ? interpolate(vp, [0, 0.5], [0, 1], clamp) : 0,
                transform: `scale(${interpolate(vp, [0, 1], [0.7, 1])})`,
                transformOrigin: "100% 50%",
              }}
            >
              {r.value ?? ""}
            </div>
          </div>
        );
      })}
      {footer ? (
        <div style={{ padding: "12px 32px 14px", borderTop: `1px solid ${BP.border}`, fontSize: 18, color: BP.muted, background: "#FBF9F4" }}>{footer}</div>
      ) : null}
    </div>
  );
};

// ---------- Thẻ ghi chú ----------

/** Thẻ trắng có nhãn nhỏ ở đầu, dùng cho cột giải thích bên phải. */
export const NoteCard: React.FC<{ label: string; icon?: LucideIcon; tone?: "teal" | "loss" | "ink"; at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  label,
  icon: Icon,
  tone = "teal",
  at,
  children,
  style,
}) => {
  const a = useAppear(at);
  const color = tone === "loss" ? BP.loss : tone === "ink" ? BP.ink : BP.teal;
  return (
    <div
      style={{
        background: BP.card,
        border: `1.5px solid ${BP.border}`,
        borderLeft: `7px solid ${color}`,
        borderRadius: 16,
        padding: "20px 26px",
        boxShadow: "0 12px 30px rgba(20,36,58,0.08)",
        ...a,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", color }}>
        {Icon ? <Icon size={24} color={color} strokeWidth={2.6} /> : null}
        {label}
      </div>
      <div style={{ marginTop: 12 }}>{children}</div>
    </div>
  );
};

/** Dòng ý trong thẻ ghi chú, hiện ở frame `at`. */
export const NoteLine: React.FC<{ at: number; children: React.ReactNode; bullet?: string }> = ({ at, children, bullet = "•" }) => {
  const a = useAppear(at, 10);
  return (
    <div style={{ display: "flex", gap: 12, fontSize: 28, lineHeight: 1.35, fontWeight: 600, color: BP.ink, marginTop: 8, ...a }}>
      <span style={{ color: BP.teal, fontWeight: 900 }}>{bullet}</span>
      <span>{children}</span>
    </div>
  );
};

// ---------- Công thức ----------

export type Term = { text: string; kind?: "op" | "value" | "result" | "label" };

/** Một dòng công thức hiện từng ô theo `at`; `strike` gạch chéo cả dòng (cách tính sai); `ok` đánh dấu đúng. */
export const FormulaLine: React.FC<{ terms: Term[]; at: number[]; strikeAt?: number; okAt?: number; size?: number }> = ({ terms, at, strikeAt, okAt, size = 40 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const strike = strikeAt === undefined ? 0 : interpolate(frame, [strikeAt, strikeAt + 10], [0, 1], clamp);
  const ok = okAt === undefined ? 0 : spring({ frame: frame - okAt, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
      {terms.map((t, i) => {
        const p = spring({ frame: frame - (at[i] ?? at[at.length - 1] ?? 0), fps, config: { damping: 16 } });
        const op = t.kind === "op";
        const res = t.kind === "result";
        return (
          <div
            key={i}
            style={{
              opacity: interpolate(p, [0, 0.5], [0, 1], clamp),
              transform: `translateY(${(1 - p) * 10}px)`,
              fontSize: op ? size : t.kind === "label" ? size * 0.72 : size,
              fontWeight: op ? 700 : 900,
              fontVariantNumeric: "tabular-nums",
              color: op ? BP.muted : res ? (strikeAt !== undefined ? BP.loss : BP.teal) : BP.ink,
              padding: op ? "0 2px" : "6px 16px",
              borderRadius: 12,
              background: op ? "transparent" : res ? (strikeAt !== undefined ? BP.lossSoft : BP.tealSoft) : "#F3EFE6",
              border: op ? "none" : `1.5px solid ${res ? "transparent" : BP.border}`,
            }}
          >
            {t.text}
          </div>
        );
      })}
      {strike > 0 ? (
        <div style={{ position: "absolute", left: -8, top: "50%", height: 5, width: `calc(${strike * 100}% + 16px)`, background: BP.loss, borderRadius: 3, transform: "rotate(-2deg)" }} />
      ) : null}
      {ok > 0 ? (
        <div style={{ width: 52, height: 52, borderRadius: 26, background: BP.teal, color: "#fff", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 900, transform: `scale(${ok})` }}>✓</div>
      ) : null}
      {strike > 0.95 ? <div style={{ width: 52, height: 52, borderRadius: 26, background: BP.loss, color: "#fff", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 900 }}>✕</div> : null}
    </div>
  );
};

// ---------- Dừng lại tự tính ----------

/** Thẻ mời người học tạm dừng: vòng đếm ngược `seconds` giây bắt đầu ở frame `countFrom`. */
export const PauseAndTry: React.FC<{ at: number; countFrom: number; seconds?: number; prompt: string; label?: string }> = ({ at, countFrom, seconds = 5, prompt, label = "Dừng lại tự tính" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = useAppear(at);
  const elapsed = Math.max(0, frame - countFrom) / fps;
  const left = Math.max(0, Math.ceil(seconds - elapsed));
  const p = Math.min(1, elapsed / seconds);
  const R = 62;
  const C = 2 * Math.PI * R;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 30,
        background: BP.ink,
        color: "#fff",
        borderRadius: 22,
        padding: "28px 34px",
        boxShadow: "0 20px 44px rgba(20,36,58,0.25)",
        ...a,
      }}
    >
      <svg width={150} height={150} viewBox="0 0 150 150" style={{ flexShrink: 0 }}>
        <circle cx={75} cy={75} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={10} />
        <circle cx={75} cy={75} r={R} fill="none" stroke={BP.marker.replace("0.62", "1")} strokeWidth={10} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * p} transform="rotate(-90 75 75)" />
        <text x={75} y={92} textAnchor="middle" fontSize={50} fontWeight={900} fill="#fff" fontFamily={BP.sans}>
          {frame < countFrom ? seconds : left}
        </text>
      </svg>
      <div>
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 4, textTransform: "uppercase", color: "#FFD24A" }}>{label}</div>
        <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, lineHeight: 1.25, marginTop: 10 }}>{prompt}</div>
      </div>
    </div>
  );
};

/** Hai lớp nội dung đổi nhau ở frame `at` (lớp cũ mờ đi, lớp mới hiện lên). */
export const Swap: React.FC<{ at: number; before: React.ReactNode; after: React.ReactNode }> = ({ at, before, after }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at - 8, at], [1, 0], clamp);
  return (
    <div style={{ position: "relative" }}>
      {o > 0 ? <div style={{ opacity: o }}>{before}</div> : null}
      {frame >= at - 2 ? <div style={{ position: o > 0 ? "absolute" : "relative", inset: 0 }}>{after}</div> : null}
    </div>
  );
};
