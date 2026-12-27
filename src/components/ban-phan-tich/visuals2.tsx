import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { BP, clamp, useAppear } from "./BanPhanTich";

/** Hình bổ sung của phong cách "Bàn phân tích" cho bài giảng đầy đủ (thẻ số lớn, thẻ đánh số, dòng thời gian, câu hỏi...). */

const cardBase: React.CSSProperties = {
  background: BP.card,
  border: `1.5px solid ${BP.border}`,
  borderRadius: 20,
  boxShadow: "0 16px 36px rgba(20,36,58,0.09)",
};

const toneOf = (t: "teal" | "loss" | "ink" | "marker" = "teal") => (t === "loss" ? BP.loss : t === "ink" ? BP.ink : t === "marker" ? "#B7791F" : BP.teal);

// ---------- Thẻ số lớn ----------

/** Một con số lớn kèm nhãn, ví dụ "+20%" "Doanh thu năm nay". */
export const StatCard: React.FC<{ at: number; value: string; label: string; caption?: string; icon?: LucideIcon; tone?: "teal" | "loss" | "ink"; width?: number | string; compact?: boolean }> = ({
  at,
  value,
  label,
  caption,
  icon: Icon,
  tone = "teal",
  width = 620,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = useAppear(at, 24);
  const pop = spring({ frame: frame - at - 6, fps, config: { damping: 11, stiffness: 140 } });
  const color = toneOf(tone);
  return (
    <div style={{ ...cardBase, width, padding: compact ? "22px 30px" : "40px 44px", ...a }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: compact ? 19 : 22, fontWeight: 900, letterSpacing: compact ? 2 : 4, textTransform: "uppercase", color: BP.muted }}>
        {Icon ? <Icon size={28} color={color} strokeWidth={2.6} /> : null}
        {label}
      </div>
      <div style={{ fontFamily: BP.serif, fontSize: compact ? 76 : 150, fontWeight: 700, color, lineHeight: 1.05, marginTop: compact ? 6 : 14, transform: `scale(${interpolate(pop, [0, 1], [0.8, 1])})`, transformOrigin: "0 50%" }}>{value}</div>
      {caption ? <div style={{ fontSize: 28, color: BP.muted, marginTop: 10, lineHeight: 1.35 }}>{caption}</div> : null}
    </div>
  );
};

// ---------- Danh sách đánh số ----------

export type StepItem = { title: string; text?: string; at: number; icon?: LucideIcon; tone?: "teal" | "loss" | "ink"; mark?: string };

/** Các hàng đánh số hiện lần lượt; hàng đang nói (`activeFrom` của hàng sau chưa tới) viền xanh ngọc. */
export const StepList: React.FC<{ items: StepItem[]; size?: number; gap?: number; dimPast?: boolean }> = ({ items, size = 30, gap = 16, dimPast = false }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {items.map((x, i) => {
        const current = frame >= x.at && (i === items.length - 1 || frame < items[i + 1].at);
        return <StepRow key={i} item={x} index={i} current={current} dim={dimPast && !current && frame >= x.at} size={size} />;
      })}
    </div>
  );
};

const StepRow: React.FC<{ item: StepItem; index: number; current: boolean; dim: boolean; size: number }> = ({ item, index, current, dim, size }) => {
  const a = useAppear(item.at, 14);
  const color = toneOf(item.tone);
  const Icon = item.icon;
  return (
    <div
      style={{
        ...cardBase,
        borderRadius: 16,
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "16px 24px",
        border: `2px solid ${current ? color : BP.border}`,
        opacity: dim ? 0.62 : 1,
        ...a,
      }}
    >
      <div
        style={{
          width: size * 1.6,
          height: size * 1.6,
          flexShrink: 0,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          background: current ? color : BP.tealSoft,
          color: current ? "#fff" : color,
          fontSize: size * 0.8,
          fontWeight: 900,
        }}
      >
        {Icon ? <Icon size={size * 0.9} strokeWidth={2.4} /> : item.mark ?? index + 1}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: size, fontWeight: 800, color: BP.ink, lineHeight: 1.25 }}>{item.title}</div>
        {item.text ? <div style={{ fontSize: size * 0.8, color: BP.muted, marginTop: 4, lineHeight: 1.35 }}>{item.text}</div> : null}
      </div>
    </div>
  );
};

// ---------- Thẻ cột ----------

export type ColumnCardDef = { title: string; text: string; icon: LucideIcon; at: number; tone?: "teal" | "loss" | "ink"; tag?: string };

/** Hàng thẻ dọc chia đều (ba khoản giảm trừ, ba điều cần nhớ...). */
export const ColumnCards: React.FC<{ cards: ColumnCardDef[]; height?: number }> = ({ cards, height = 440 }) => (
  <div style={{ display: "flex", gap: 28, width: "100%" }}>
    {cards.map((c, i) => (
      <ColumnCard key={i} card={c} height={height} />
    ))}
  </div>
);

const ColumnCard: React.FC<{ card: ColumnCardDef; height: number }> = ({ card, height }) => {
  const a = useAppear(card.at, 26);
  const color = toneOf(card.tone);
  const Icon = card.icon;
  return (
    <div style={{ ...cardBase, flex: 1, minWidth: 0, minHeight: height, boxSizing: "border-box", padding: "34px 32px", borderTop: `8px solid ${color}`, display: "flex", flexDirection: "column", gap: 18, ...a }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ width: 84, height: 84, borderRadius: 22, background: color === BP.loss ? BP.lossSoft : BP.tealSoft, display: "grid", placeItems: "center" }}>
          <Icon size={46} color={color} strokeWidth={2.2} />
        </div>
        {card.tag ? <div style={{ fontFamily: BP.serif, fontSize: 64, fontWeight: 700, color: BP.border }}>{card.tag}</div> : null}
      </div>
      <div style={{ fontFamily: BP.serif, fontSize: 40, fontWeight: 700, lineHeight: 1.2 }}>{card.title}</div>
      <div style={{ fontSize: 28, lineHeight: 1.4, color: BP.muted, fontWeight: 600 }}>{card.text}</div>
    </div>
  );
};

// ---------- Dải bài trong chương ----------

/** Các bài của một chương thành dải ngang, bài đang học sáng. */
/** Dải bài trong chương; `prefix` đổi chữ đứng trước mã (mặc định "BÀI"), ví dụ "PHẦN", "CHƯƠNG". */
export const LessonStrip: React.FC<{ at: number; lessons: { code: string; title: string }[]; current: number; prefix?: string }> = ({ at, lessons, current, prefix = "BÀI" }) => (
  <div style={{ display: "flex", gap: 14, width: "100%" }}>
    {lessons.map((l, i) => (
      <LessonPill key={l.code} at={at + i * 5} code={l.code} title={l.title} now={i === current} prefix={prefix} />
    ))}
  </div>
);

const LessonPill: React.FC<{ at: number; code: string; title: string; now: boolean; prefix: string }> = ({ at, code, title, now, prefix }) => {
  const a = useAppear(at, 12);
  return (
    <div
      style={{
        flex: 1,
        borderRadius: 16,
        padding: "16px 18px",
        background: now ? BP.ink : BP.card,
        color: now ? "#fff" : BP.ink,
        border: `1.5px solid ${now ? BP.ink : BP.border}`,
        boxShadow: now ? "0 14px 30px rgba(20,36,58,0.25)" : "none",
        ...a,
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: 2, color: now ? "#FFD24A" : BP.teal }}>{prefix} {code}</div>
      <div style={{ fontSize: 23, fontWeight: 700, marginTop: 6, lineHeight: 1.3 }}>{title}</div>
    </div>
  );
};

// ---------- Dòng thời gian ----------

export type TimelineMark = { label: string; note: string; at: number; tone?: "teal" | "loss" | "ink" };

/** Hai hay ba mốc trên một trục ngang; đoạn giữa hai mốc có nhãn (ví dụ "60 ngày: tiền nằm ở phải thu"). */
export const Timeline: React.FC<{ marks: TimelineMark[]; gapLabel?: { text: string; at: number }; width?: number }> = ({ marks, gapLabel, width = 1700 }) => {
  const frame = useCurrentFrame();
  const first = marks[0]?.at ?? 0;
  const last = marks[marks.length - 1]?.at ?? first;
  const grow = interpolate(frame, [first, Math.max(first + 1, last)], [0, 1], clamp);
  const pos = (i: number) => (marks.length === 1 ? 0.5 : 0.08 + (0.84 * i) / (marks.length - 1));
  const g = useAppear(gapLabel?.at ?? 0, 10);
  return (
    <div style={{ position: "relative", width, height: 330 }}>
      <div style={{ position: "absolute", left: width * 0.08, top: 150, width: width * 0.84, height: 8, borderRadius: 4, background: BP.border }} />
      <div style={{ position: "absolute", left: width * 0.08, top: 150, width: width * 0.84 * grow, height: 8, borderRadius: 4, background: BP.teal }} />
      {gapLabel ? (
        <div style={{ position: "absolute", left: width * 0.25, width: width * 0.5, top: 186, display: "flex", justifyContent: "center", ...g }}>
          <div style={{ padding: "12px 26px", borderRadius: 14, background: BP.marker, fontSize: 28, fontWeight: 800, color: BP.ink }}>{gapLabel.text}</div>
        </div>
      ) : null}
      {marks.map((m, i) => (
        <TimelineDot key={i} mark={m} left={width * pos(i)} />
      ))}
    </div>
  );
};

const TimelineDot: React.FC<{ mark: TimelineMark; left: number }> = ({ mark, left }) => {
  const a = useAppear(mark.at, 14);
  const color = toneOf(mark.tone);
  return (
    <div style={{ position: "absolute", left: left - 210, width: 420, top: 0, display: "flex", flexDirection: "column", alignItems: "center", ...a }}>
      <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, textAlign: "center", height: 100, display: "flex", alignItems: "flex-end" }}>{mark.label}</div>
      <div style={{ width: 44, height: 44, borderRadius: 22, background: color, border: `6px solid ${BP.card}`, boxShadow: `0 0 0 3px ${color}`, marginTop: 20 }} />
      <div style={{ fontSize: 26, color: BP.muted, fontWeight: 700, marginTop: 70, textAlign: "center", lineHeight: 1.35 }}>{mark.note}</div>
    </div>
  );
};

// ---------- Thanh tỷ lệ ----------

/** Thanh 100% chia phần, mỗi phần lớn dần từ trái sang. */
export const SplitBar: React.FC<{ at: number; parts: { pct: number; label: string; tone?: "teal" | "loss" | "ink" }[]; width?: number }> = ({ at, parts, width = 1000 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 24], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return (
    <div style={{ width }}>
      <div style={{ display: "flex", height: 110, borderRadius: 18, overflow: "hidden", background: BP.paperDeep, boxShadow: "inset 0 2px 6px rgba(20,36,58,0.08)" }}>
        {parts.map((x, i) => (
          <div
            key={i}
            style={{
              width: `${x.pct * p}%`,
              background: toneOf(x.tone),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 40,
              fontWeight: 900,
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            {x.pct >= 10 ? `${x.pct}%` : ""}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, opacity: p }}>
        {parts.map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 700, color: BP.ink }}>
            <div style={{ width: 22, height: 22, borderRadius: 6, background: toneOf(x.tone) }} />
            {x.pct < 10 ? `${x.pct}% ` : ""}
            {x.label}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- Câu hỏi A/B/C ----------

export type QuizOpt = { key: string; text: string; at: number; why?: string };

/** Câu hỏi nhiều lựa chọn: phương án hiện theo lời đọc, đếm ngược từ `countFrom`, lộ đáp án ở `revealAt` (kèm lý do từng phương án). */
export const QuizBoard: React.FC<{
  question: string;
  options: QuizOpt[];
  answer: string;
  countFrom?: number;
  seconds?: number;
  revealAt?: number;
  whyAt?: Record<string, number>;
  /** Hàng phương án thấp hơn (bốn phương án kèm lý do). */
  dense?: boolean;
}> = ({ question, options, answer, countFrom, seconds = 5, revealAt, whyAt = {}, dense = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qa = useAppear(0, 16);
  const revealed = revealAt !== undefined && frame >= revealAt;
  const left = countFrom === undefined ? null : Math.max(0, Math.ceil(seconds - Math.max(0, frame - countFrom) / fps));
  return (
    <div style={{ display: "flex", gap: 40, width: "100%", alignItems: "flex-start" }}>
      <div style={{ ...cardBase, flex: "0 0 640px", padding: "34px 38px", background: BP.ink, color: "#fff", border: "none", ...qa }}>
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 4, textTransform: "uppercase", color: "#FFD24A" }}>Câu hỏi nhanh</div>
        <div style={{ fontFamily: BP.serif, fontSize: 38, fontWeight: 700, lineHeight: 1.3, marginTop: 14 }}>{question}</div>
        {left !== null && !revealed && frame >= (countFrom ?? 0) - 30 ? (
          <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 76, height: 76, borderRadius: 38, border: "6px solid #FFD24A", display: "grid", placeItems: "center", fontSize: 38, fontWeight: 900 }}>{frame < (countFrom ?? 0) ? seconds : left}</div>
            <div style={{ fontSize: 26, color: "rgba(255,255,255,0.75)" }}>Chọn đáp án của bạn</div>
          </div>
        ) : null}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: dense ? 12 : 18 }}>
        {options.map((o) => (
          <QuizRow key={o.key} opt={o} right={o.key === answer} revealed={revealed} whyShown={whyAt[o.key] !== undefined && frame >= whyAt[o.key]} dense={dense} />
        ))}
      </div>
    </div>
  );
};

const QuizRow: React.FC<{ opt: QuizOpt; right: boolean; revealed: boolean; whyShown: boolean; dense?: boolean }> = ({ opt, right, revealed, whyShown, dense }) => {
  const a = useAppear(opt.at, 12);
  const color = revealed ? (right ? BP.teal : BP.loss) : BP.ink;
  return (
    <div
      style={{
        ...cardBase,
        borderRadius: 16,
        padding: dense ? "12px 22px" : "18px 24px",
        border: `2.5px solid ${revealed ? color : BP.border}`,
        background: revealed && right ? BP.tealSoft : BP.card,
        opacity: revealed && !right ? 0.72 : 1,
        ...a,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 54, flexShrink: 0, borderRadius: 27, background: revealed ? color : BP.paperDeep, color: revealed ? "#fff" : BP.ink, display: "grid", placeItems: "center", fontSize: 28, fontWeight: 900 }}>
          {revealed ? (right ? "✓" : "✕") : opt.key}
        </div>
        <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.3 }}>{opt.text}</div>
      </div>
      {whyShown && opt.why ? <div style={{ fontSize: 24, color: right ? BP.teal : BP.loss, fontWeight: 700, marginTop: dense ? 4 : 10, marginLeft: 72, lineHeight: 1.35 }}>{opt.why}</div> : null}
    </div>
  );
};

// ---------- Cột theo kỳ ----------

/** Cột doanh thu theo kỳ (số minh họa), mọc lần lượt. */
export const PeriodBars: React.FC<{ at: number; bars: { label: string; value: number }[]; unit?: string; height?: number; width?: number; caption?: string }> = ({
  at,
  bars,
  unit = "",
  height = 330,
  width = 1000,
  caption,
}) => {
  const frame = useCurrentFrame();
  const max = Math.max(...bars.map((b) => b.value), 1);
  return (
    <div style={{ ...cardBase, width, padding: "28px 36px 22px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 22, height }}>
        {bars.map((b, i) => {
          const g = interpolate(frame, [at + i * 5, at + i * 5 + 16], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
          const h = (b.value / max) * (height - 50) * g;
          return (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: BP.ink, opacity: g, marginBottom: 8 }}>{`${b.value}${unit}`}</div>
              <div style={{ width: "100%", height: Math.max(4, h), borderRadius: "10px 10px 4px 4px", background: b.value / max > 0.6 ? BP.teal : "#7FC7B4" }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 22, marginTop: 12, borderTop: `2px solid ${BP.ink}`, paddingTop: 10 }}>
        {bars.map((b, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 22, fontWeight: 700, color: BP.muted }}>
            {b.label}
          </div>
        ))}
      </div>
      {caption ? <div style={{ fontSize: 20, color: BP.muted, marginTop: 10 }}>{caption}</div> : null}
    </div>
  );
};

// ---------- Đường đi trên app ----------

/** Các bước bấm trên app thành chuỗi nút, nút đang nói sáng lên. */
export const AppPath: React.FC<{ steps: { label: string; at: number }[] }> = ({ steps }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      {steps.map((s, i) => {
        const on = frame >= s.at;
        const op = interpolate(frame, [s.at - 2, s.at + 8], [0.35, 1], clamp);
        return (
          <React.Fragment key={i}>
            {i > 0 ? <ChevronRight size={34} color={on ? BP.teal : BP.faint} strokeWidth={3} /> : null}
            <div
              style={{
                padding: "14px 22px",
                borderRadius: 14,
                fontSize: 26,
                fontWeight: 800,
                background: on ? BP.ink : BP.card,
                color: on ? "#fff" : BP.faint,
                border: `1.5px solid ${on ? BP.ink : BP.border}`,
                opacity: op,
              }}
            >
              {s.label}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- Lưới đơn vị ----------

export type UnitGroup = { count: number; label: string; at: number; tone?: "teal" | "loss" | "ink" | "marker" };

/**
 * Lưới ô vuông đếm đơn vị (ví dụ 100 chiếc tivi): mọi ô hiện viền ở `at`, rồi từng nhóm tô màu theo thứ tự khi tới
 * `group.at`; chú giải từng nhóm hiện bên dưới.
 */
export const UnitGrid: React.FC<{ at: number; total: number; cols: number; groups: UnitGroup[]; cell?: number; title?: string }> = ({ at, total, cols, groups, cell = 40, title }) => {
  const frame = useCurrentFrame();
  const a = useAppear(at);
  const gap = 8;
  let start = 0;
  const ranges = groups.map((g) => {
    const r = { from: start, to: start + g.count, g };
    start += g.count;
    return r;
  });
  return (
    <div style={{ ...cardBase, padding: "26px 28px", ...a }}>
      {title ? <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: BP.muted, marginBottom: 18 }}>{title}</div> : null}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap }}>
        {Array.from({ length: total }, (_, i) => {
          const r = ranges.find((x) => i >= x.from && i < x.to);
          const k = r ? i - r.from : 0;
          const p = r ? interpolate(frame, [r.g.at + k * 0.4, r.g.at + k * 0.4 + 8], [0, 1], clamp) : 0;
          const color = r ? toneOf(r.g.tone) : BP.border;
          return (
            <div
              key={i}
              style={{
                width: cell,
                height: cell,
                borderRadius: 8,
                border: `2px solid ${p > 0.5 ? color : BP.border}`,
                background: p > 0 ? color : "transparent",
                opacity: p > 0 ? 0.35 + 0.65 * p : 1,
              }}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22 }}>
        {groups.map((g, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 27, fontWeight: 700, color: BP.ink, opacity: interpolate(frame, [g.at, g.at + 12], [0, 1], clamp) }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, background: toneOf(g.tone), flex: "none" }} />
            {g.label}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- Thanh ngang so sánh ----------

export type HBar = { label: string; value: number; text: string; at: number; tone?: "teal" | "loss" | "ink" | "marker" };

/** Các thanh ngang dài theo giá trị (tăng trưởng, biên gộp...); mỗi thanh mọc ra ở `at`, số ở cuối thanh. */
export const HBars: React.FC<{ title: string; bars: HBar[]; max: number; at: number; labelWidth?: number; barHeight?: number; footer?: string }> = ({
  title,
  bars,
  max,
  at,
  labelWidth = 280,
  barHeight = 50,
  footer,
}) => {
  const frame = useCurrentFrame();
  const a = useAppear(at);
  return (
    <div style={{ ...cardBase, padding: "26px 30px", ...a }}>
      <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: BP.muted, marginBottom: 20 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {bars.map((b, i) => {
          const p = interpolate(frame, [b.at, b.at + 20], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: labelWidth, flex: "none", fontSize: 27, fontWeight: 800, color: BP.ink, lineHeight: 1.2 }}>{b.label}</div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
                <div style={{ width: `${(b.value / max) * 100 * p * 0.8}%`, height: barHeight, borderRadius: 10, background: toneOf(b.tone) }} />
                <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, color: toneOf(b.tone), opacity: p, whiteSpace: "nowrap" }}>{b.text}</div>
              </div>
            </div>
          );
        })}
      </div>
      {footer ? <div style={{ fontSize: 19, color: BP.muted, marginTop: 18, lineHeight: 1.35 }}>{footer}</div> : null}
    </div>
  );
};

// ---------- Lưới thẻ nhỏ ----------

export type Chip = { title: string; text: string; icon: LucideIcon; at: number; tone?: "teal" | "loss" | "ink" };

/** Lưới thẻ nhỏ có biểu tượng (các nguyên nhân, các bước...); thẻ đang nói viền xanh ngọc. */
export const ChipGrid: React.FC<{ chips: Chip[]; cols: number; height?: number }> = ({ chips, cols, height = 150 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 20 }}>
      {chips.map((c, i) => {
        const current = frame >= c.at && (i === chips.length - 1 || frame < chips[i + 1].at);
        return <ChipCard key={i} chip={c} current={current} height={height} />;
      })}
    </div>
  );
};

const ChipCard: React.FC<{ chip: Chip; current: boolean; height: number }> = ({ chip, current, height }) => {
  const a = useAppear(chip.at);
  const color = toneOf(chip.tone);
  const Icon = chip.icon;
  return (
    <div style={{ ...cardBase, minHeight: height, padding: "20px 22px", display: "flex", gap: 16, border: `2px solid ${current ? color : BP.border}`, ...a }}>
      <div style={{ width: 58, height: 58, flex: "none", borderRadius: 16, background: color === BP.loss ? BP.lossSoft : BP.tealSoft, display: "grid", placeItems: "center" }}>
        <Icon size={32} color={color} strokeWidth={2.3} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: BP.ink, lineHeight: 1.2 }}>{chip.title}</div>
        <div style={{ fontSize: 22, color: BP.muted, marginTop: 6, lineHeight: 1.35, fontWeight: 600 }}>{chip.text}</div>
      </div>
    </div>
  );
};

// ---------- Thác nước lợi nhuận ----------

export type WaterStep = { label: string; value: number; kind: "total" | "plus" | "minus"; at: number; text?: string };

/**
 * Biểu đồ thác nước: cột "total" đứng từ 0, cột "plus" nối lên từ mức trước, "minus" rơi xuống từ mức trước. Cột mọc ở
 * `step.at`; số ghi trên cột, nhãn dưới cột.
 */
export const Waterfall: React.FC<{ steps: WaterStep[]; max: number; width: number; height?: number; at: number; title?: string; footer?: string }> = ({
  steps,
  max,
  width,
  height = 300,
  at,
  title,
  footer,
}) => {
  const frame = useCurrentFrame();
  const a = useAppear(at);
  let level = 0;
  const bars = steps.map((s) => {
    let from = 0;
    let to = 0;
    if (s.kind === "total") {
      from = 0;
      to = s.value;
      level = s.value;
    } else if (s.kind === "plus") {
      from = level;
      to = level + s.value;
      level = to;
    } else {
      from = level - s.value;
      to = level;
      level = from;
    }
    return { s, lo: Math.min(from, to), hi: Math.max(from, to) };
  });
  const colW = (width - 60) / steps.length;
  const y = (v: number) => height - (v / max) * height;
  return (
    <div style={{ ...cardBase, width, padding: "24px 30px 18px", ...a }}>
      {title ? <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: BP.muted, marginBottom: 14 }}>{title}</div> : null}
      <div style={{ position: "relative", height: height + 72, marginTop: 34 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: height, borderTop: `2px solid ${BP.border}` }} />
        {bars.map(({ s, lo, hi }, i) => {
          const p = interpolate(frame, [s.at, s.at + 16], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
          const color = s.kind === "total" ? BP.ink : s.kind === "plus" ? BP.teal : BP.loss;
          const top = y(hi);
          const h = Math.max(4, y(lo) - y(hi));
          return (
            <div key={i} style={{ position: "absolute", left: i * colW + 8, width: colW - 16, top: 0, height: height + 72 }}>
              <div style={{ position: "absolute", left: 0, right: 0, top, height: h, background: color, borderRadius: 6, opacity: p, transform: `scaleY(${p})`, transformOrigin: s.kind === "minus" ? "50% 0" : "50% 100%" }} />
              <div style={{ position: "absolute", left: -10, right: -10, top: top - 34, textAlign: "center", fontSize: 24, fontWeight: 800, color, opacity: p }}>
                {s.text ?? (s.kind === "minus" ? `−${s.value.toLocaleString("vi-VN")}` : s.value.toLocaleString("vi-VN"))}
              </div>
              <div style={{ position: "absolute", left: -6, right: -6, top: height + 8, textAlign: "center", fontSize: 19, fontWeight: 700, color: BP.muted, lineHeight: 1.15, opacity: interpolate(frame, [at, at + 10], [0, 1], clamp) }}>{s.label}</div>
            </div>
          );
        })}
      </div>
      {footer ? <div style={{ fontSize: 19, color: BP.muted, marginTop: 14 }}>{footer}</div> : null}
    </div>
  );
};

// ---------- Cột theo quý có mũi tên so sánh ----------

type QBar = { label: string; value: number; text?: string; tone?: "teal" | "loss" | "ink" | "muted" };
type QArrow = { from: number; to: number; text: string; at: number; tone?: "teal" | "loss" | "ink" };

/**
 * Cột theo quý (số thật hoặc minh họa), mọc lần lượt. Mũi tên cong nối hai cột để so YoY, QoQ; khung trượt tô một dải
 * cột liền nhau (lũy kế 12 tháng). Giá trị âm vẽ cột nhỏ màu lỗ dưới trục.
 */
export const QuarterBars: React.FC<{
  at: number;
  bars: QBar[];
  width: number;
  height?: number;
  title?: string;
  footer?: string;
  arrows?: QArrow[];
  windowAt?: { start: number; len: number; at: number; text?: string };
}> = ({ at, bars, width, height = 260, title, footer, arrows = [], windowAt }) => {
  const frame = useCurrentFrame();
  const max = Math.max(...bars.map((b) => b.value), 1);
  const padX = 30;
  const inner = width - padX * 2;
  const colW = inner / bars.length;
  const top = arrows.length ? 120 : 40;
  const extra = windowAt?.text ? 36 : 0;
  const barTop = (v: number) => top + (height - top) * (1 - Math.max(v, 0) / max);
  const toneColor = (t?: string) => (t === "loss" ? BP.loss : t === "ink" ? BP.ink : t === "muted" ? "#9FB8AF" : BP.teal);
  return (
    <div style={{ ...cardBase, width, padding: "22px 0 18px" }}>
      {title ? (
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: BP.muted, textTransform: "uppercase", padding: `0 ${padX}px` }}>{title}</div>
      ) : null}
      <div style={{ position: "relative", height: height + 74 + extra }}>
        {windowAt ? (
          <div
            style={{
              position: "absolute",
              left: padX + colW * windowAt.start + 4,
              width: colW * windowAt.len - 8,
              top: top - 26,
              height: height - top + 74 + extra + 20,
              borderRadius: 14,
              border: `3px dashed ${BP.ink}`,
              background: "rgba(15,118,110,0.06)",
              opacity: interpolate(frame, [windowAt.at, windowAt.at + 12], [0, 1], clamp),
            }}
          >
            {windowAt.text ? (
              <div style={{ position: "absolute", bottom: 6, left: 0, right: 0, textAlign: "center", fontSize: 21, fontWeight: 800, color: BP.ink }}>{windowAt.text}</div>
            ) : null}
          </div>
        ) : null}
        {bars.map((b, i) => {
          const g = interpolate(frame, [at + i * 5, at + i * 5 + 16], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
          const neg = b.value < 0;
          const y = barTop(b.value);
          const h = neg ? 14 : (height - y) * g;
          return (
            <div key={i}>
              <div
                style={{
                  position: "absolute",
                  left: padX + colW * i + colW * 0.18,
                  width: colW * 0.64,
                  top: neg ? height : height - h,
                  height: Math.max(4, h),
                  borderRadius: neg ? "4px 4px 10px 10px" : "10px 10px 4px 4px",
                  background: neg ? BP.loss : toneColor(b.tone),
                  opacity: neg ? g : 1,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: padX + colW * i,
                  width: colW,
                  top: neg ? height - 34 : height - h - 34,
                  textAlign: "center",
                  fontSize: 22,
                  fontWeight: 800,
                  color: neg ? BP.loss : BP.ink,
                  opacity: g,
                }}
              >
                {b.text ?? b.value.toLocaleString("vi-VN")}
              </div>
              <div style={{ position: "absolute", left: padX + colW * i, width: colW, top: height + 22, textAlign: "center", fontSize: 21, fontWeight: 700, color: BP.muted, lineHeight: 1.15 }}>
                {b.label}
              </div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: padX, width: inner, top: height, height: 2, background: BP.ink }} />
        <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {arrows.map((a, k) => {
            const p = interpolate(frame, [a.at, a.at + 18], [0, 1], clamp);
            const x1 = padX + colW * (a.from + 0.5);
            const x2 = padX + colW * (a.to + 0.5);
            const y1 = barTop(bars[a.from].value) - 42;
            const y2 = barTop(bars[a.to].value) - 42;
            const peak = Math.min(y1, y2) - 40 - k * 4;
            const c = toneColor(a.tone);
            const d = `M ${x1} ${y1} C ${x1} ${peak}, ${x2} ${peak}, ${x2} ${y2}`;
            return (
              <g key={k} opacity={p > 0 ? 1 : 0}>
                <path d={d} fill="none" stroke={c} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                <circle cx={x2} cy={y2} r={7} fill={c} opacity={p >= 1 ? 1 : 0} />
                <text x={(x1 + x2) / 2} y={peak - 2} textAnchor="middle" fontSize={24} fontWeight={800} fill={c} fontFamily="Inter, sans-serif" opacity={p} stroke="#fff" strokeWidth={6} paintOrder="stroke">
                  {a.text}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {footer ? <div style={{ fontSize: 18, color: BP.muted, fontStyle: "italic", padding: `0 ${padX}px` }}>{footer}</div> : null}
    </div>
  );
};

// ---------- Cột cân đối ----------

export type BalSeg = {
  label: string;
  value: number;
  text?: string;
  tone?: "teal" | "loss" | "ink" | "muted" | "marker";
  at: number;
  /** Từ frame này mảnh được viền đậm, kèm nhãn `tag` (ví dụ "Bài 3.2"). */
  litAt?: number;
  tag?: string;
};
export type BalCol = { title: string; total?: string; segs: BalSeg[]; at: number };

const segColor = (t: BalSeg["tone"] = "teal") =>
  t === "loss" ? { bg: BP.loss, fg: "#fff" } : t === "ink" ? { bg: BP.ink, fg: "#fff" } : t === "muted" ? { bg: "#C9D6D1", fg: BP.ink } : t === "marker" ? { bg: "#F3C64B", fg: BP.ink } : { bg: BP.teal, fg: "#fff" };

/**
 * Cột chồng của bảng cân đối: mỗi cột là một vế (tài sản, nguồn vốn), chiều cao theo giá trị, mảnh đầu tiên nằm trên cùng.
 * Dấu giữa hai cột (`signs`, ví dụ "=") hiện sau khi cột bên phải mọc xong.
 */
export const BalanceColumns: React.FC<{
  cols: BalCol[];
  max: number;
  height: number;
  colWidth?: number;
  gap?: number;
  signs?: { text: string; at: number }[];
  title?: string;
  footer?: string;
  width?: number | string;
}> = ({ cols, max, height, colWidth = 300, gap = 90, signs = [], title, footer, width = "100%" }) => {
  const frame = useCurrentFrame();
  const a = useAppear(cols[0]?.at ?? 0, 18);
  return (
    <div style={{ ...cardBase, width, padding: "22px 30px 20px", ...a }}>
      {title ? <div style={{ fontSize: 19, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: BP.muted, marginBottom: 14 }}>{title}</div> : null}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 0 }}>
        {cols.map((c, ci) => {
          const colAppear = interpolate(frame, [c.at, c.at + 14], [0, 1], clamp);
          return (
            <React.Fragment key={ci}>
              {ci > 0 ? (
                <div style={{ width: gap, height, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontWeight: 800, color: BP.ink, opacity: signs[ci - 1] ? interpolate(frame, [signs[ci - 1].at, signs[ci - 1].at + 10], [0, 1], clamp) : 0 }}>
                  {signs[ci - 1]?.text ?? ""}
                </div>
              ) : null}
              <div style={{ width: colWidth, opacity: colAppear }}>
                <div style={{ textAlign: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: BP.ink }}>{c.title}</div>
                  {c.total ? <div style={{ fontFamily: BP.serif, fontSize: 30, fontWeight: 700, color: BP.ink }}>{c.total}</div> : null}
                </div>
                <div style={{ height, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  {c.segs.map((s, si) => {
                    const grow = interpolate(frame, [s.at, s.at + 18], [0, 1], clamp);
                    const h = (s.value / max) * height * grow;
                    const { bg, fg } = segColor(s.tone);
                    const lit = s.litAt !== undefined && frame >= s.litAt;
                    const litP = s.litAt !== undefined ? interpolate(frame, [s.litAt, s.litAt + 8], [0, 1], clamp) : 0;
                    const small = h < 58;
                    return (
                      <div
                        key={si}
                        style={{
                          height: h,
                          background: bg,
                          color: fg,
                          borderTop: si > 0 ? "3px solid #fff" : undefined,
                          borderRadius: si === 0 ? "12px 12px 0 0" : si === c.segs.length - 1 ? "0 0 12px 12px" : 0,
                          outline: lit ? `${4 * litP}px solid ${BP.ink}` : undefined,
                          outlineOffset: -2,
                          position: "relative",
                          overflow: "hidden",
                          display: "flex",
                          flexDirection: small ? "row" : "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: small ? 10 : 2,
                          textAlign: "center",
                          padding: "0 10px",
                          opacity: grow > 0 ? 1 : 0,
                        }}
                      >
                        <div style={{ fontSize: small ? 18 : 21, fontWeight: 700, lineHeight: 1.15, opacity: interpolate(frame, [s.at + 10, s.at + 20], [0, 1], clamp) }}>{s.label}</div>
                        {s.text ? <div style={{ fontSize: small ? 20 : 28, fontWeight: 900, lineHeight: 1.1, opacity: interpolate(frame, [s.at + 12, s.at + 22], [0, 1], clamp) }}>{s.text}</div> : null}
                        {lit && s.tag ? (
                          <div style={{ position: "absolute", top: 6, right: 6, background: "#fff", color: BP.ink, fontSize: 16, fontWeight: 900, borderRadius: 8, padding: "2px 8px", opacity: litP }}>{s.tag}</div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {footer ? <div style={{ marginTop: 12, fontSize: 16, color: BP.muted, fontStyle: "italic" }}>{footer}</div> : null}
    </div>
  );
};
