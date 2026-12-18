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
    <div style={{ ...cardBase, flex: 1, minWidth: 0, height, padding: "34px 32px", borderTop: `8px solid ${color}`, display: "flex", flexDirection: "column", gap: 18, ...a }}>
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
export const LessonStrip: React.FC<{ at: number; lessons: { code: string; title: string }[]; current: number }> = ({ at, lessons, current }) => (
  <div style={{ display: "flex", gap: 14, width: "100%" }}>
    {lessons.map((l, i) => (
      <LessonPill key={l.code} at={at + i * 5} code={l.code} title={l.title} now={i === current} />
    ))}
  </div>
);

const LessonPill: React.FC<{ at: number; code: string; title: string; now: boolean }> = ({ at, code, title, now }) => {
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
      <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: 2, color: now ? "#FFD24A" : BP.teal }}>BÀI {code}</div>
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
export const QuizBoard: React.FC<{ question: string; options: QuizOpt[]; answer: string; countFrom?: number; seconds?: number; revealAt?: number; whyAt?: Record<string, number> }> = ({
  question,
  options,
  answer,
  countFrom,
  seconds = 5,
  revealAt,
  whyAt = {},
}) => {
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
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
        {options.map((o) => (
          <QuizRow key={o.key} opt={o} right={o.key === answer} revealed={revealed} whyShown={whyAt[o.key] !== undefined && frame >= whyAt[o.key]} />
        ))}
      </div>
    </div>
  );
};

const QuizRow: React.FC<{ opt: QuizOpt; right: boolean; revealed: boolean; whyShown: boolean }> = ({ opt, right, revealed, whyShown }) => {
  const a = useAppear(opt.at, 12);
  const color = revealed ? (right ? BP.teal : BP.loss) : BP.ink;
  return (
    <div
      style={{
        ...cardBase,
        borderRadius: 16,
        padding: "18px 24px",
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
      {whyShown && opt.why ? <div style={{ fontSize: 24, color: right ? BP.teal : BP.loss, fontWeight: 700, marginTop: 10, marginLeft: 72, lineHeight: 1.35 }}>{opt.why}</div> : null}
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
