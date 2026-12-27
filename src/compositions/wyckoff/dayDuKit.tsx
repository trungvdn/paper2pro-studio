import React from "react";
import { BookOpen, CircleCheck, CircleX, ClipboardList, type LucideIcon } from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { BP, BpTitle, clamp, useAppear } from "../../components/ban-phan-tich/BanPhanTich";
import { NoteCard, NoteLine, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ChipGrid, ColumnCards, LessonStrip, QuizBoard } from "../../components/ban-phan-tich/visuals2";
import { Bar, FinancialChart, Scales } from "../../components/chart/FinancialChart";
import type { SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, TwoCol } from "../co-ban/Chuong2";

/**
 * Bộ hình dùng chung của bản giảng đầy đủ khóa Phương pháp Wyckoff (docs/khoa-wyckoff.md): biểu đồ mô phỏng có nhãn, vòng
 * tám bước, chuỗi bước, thẻ kịch bản, và các cảnh lặp lại ở mọi bài (mục tiêu, câu hỏi, hiểu nhầm, tóm tắt, thực hành).
 */

export type Cue = (phrase: string, fallbackSec: number, nth?: number) => number;

/** Mốc theo lời đọc, chặt hơn `cue`: cụm từ không có trong lời đọc thì báo lỗi thay vì âm thầm dùng giây dự phòng. */
export const strict = (cue: Cue) => (phrase: string, nth = 0) => {
  const f = cue(phrase, -999, nth);
  if (f < 0) throw new Error(`Không thấy cụm "${phrase}" trong lời đọc của cảnh`);
  return f;
};

export const PARTS_WYCKOFF = ["Mở bài", "Khái niệm", "Làm mẫu", "Câu hỏi", "Áp dụng", "Tóm tắt"] as const;

const SIM = "Dữ liệu mô phỏng";

export const LESSONS_C1 = [
  { code: "1.1", title: "Mục đích của khóa học" },
  { code: "1.2", title: "Mô hình là chưa đủ" },
  { code: "1.3", title: "Giá, khối lượng, thời gian" },
  { code: "1.4", title: "Cung cầu phía sau giá" },
  { code: "1.5", title: "Bằng chứng và xác suất" },
  { code: "1.6", title: "Khung ra quyết định" },
  { code: "1.7", title: "Phạm vi và lộ trình" },
];

/** Nội suy theo các mốc [frame, giá trị]; mốc không tăng thì đẩy lên 1 frame (giọng đọc có thể làm hai mốc trùng nhau). */
export const ramp = (frame: number, pts: [number, number][]) => {
  const xs: number[] = [];
  for (const [f] of pts) xs.push(xs.length ? Math.max(xs[xs.length - 1] + 1, f) : f);
  return interpolate(frame, xs, pts.map((p) => p[1]), clamp);
};

export const on = (frame: number, at: number, len = 10) => interpolate(frame, [at, at + len], [0, 1], clamp);

export const card: React.CSSProperties = {
  background: BP.card,
  border: `1.5px solid ${BP.border}`,
  borderRadius: 20,
  boxShadow: "0 16px 36px rgba(20,36,58,0.09)",
};

/** Nhãn chữ có nền trên biểu đồ. */
export const Pill: React.FC<{ x: number; y: number; text: string; color: string; o: number; size?: number }> = ({ x, y, text, color, o, size = 24 }) => {
  const w = text.length * size * 0.56 + 28;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - size * 0.95} width={w} height={size * 1.55} rx={9} fill={color} />
      <text x={x} y={y + size * 0.18} textAnchor="middle" fontSize={size} fontWeight={800} fill="#fff" fontFamily={BP.sans}>
        {text}
      </text>
    </g>
  );
};

/** Đường mức giá có nhãn ở mép trái vùng biểu đồ. */
export const Level: React.FC<{ s: Scales; price: number; text: string; color: string; o: number; below?: boolean; tx?: number }> = ({ s, price, text, color, o, below, tx = 70 }) => (
  <g opacity={o}>
    <line x1={0} x2={s.plot.width * o} y1={s.y(price)} y2={s.y(price)} stroke={color} strokeWidth={4} strokeDasharray="14 8" />
    <text x={tx} y={s.y(price) + (below ? 30 : -12)} fontSize={25} fontWeight={800} fill={color} stroke={BP.card} strokeWidth={7} paintOrder="stroke" fontFamily={BP.sans}>
      {text}
    </text>
  </g>
);

export const ChartCard: React.FC<{
  bars: Bar[];
  replay: number;
  width: number;
  height: number;
  from: number;
  to: number;
  pMin: number;
  pMax: number;
  title?: string;
  titleColor?: string;
  range?: number;
  /** Vùng giá tô nền [đáy, đỉnh]; `range` là độ đậm 0..1. */
  zone?: [number, number];
  annotate?: (s: Scales) => React.ReactNode;
  highlight?: Record<number, number>;
}> = ({ bars, replay, width, height, from, to, pMin, pMax, title = "Mã minh họa · nến ngày", titleColor = BP.ink, range = 1, zone, annotate, highlight }) => (
  <div style={{ ...card, width, height, padding: "16px 20px 12px", boxSizing: "border-box" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", height: 34 }}>
      <div style={{ fontSize: 25, fontWeight: 900, color: titleColor }}>{title}</div>
      <div style={{ fontSize: 20, fontWeight: 600, fontStyle: "italic", color: BP.muted }}>{SIM}</div>
    </div>
    <FinancialChart
      bars={bars}
      width={width - 40}
      height={height - 66}
      replay={replay}
      from={from}
      to={to}
      pMin={pMin}
      pMax={pMax}
      headroom={14}
      legend={false}
      volLegend={false}
      ma20={false}
      volPane={0.22}
      highlight={highlight}
      zones={zone ? [{ lo: zone[0], hi: zone[1], color: BP.teal, opacity: range }] : []}
      annotate={annotate}
    />
  </div>
);

// ---------- Vòng lặp tám bước ----------

export const LoopRing: React.FC<{ labels: string[]; at: number[]; backAt?: number; kicker: string; title: string; actFrom?: number }> = ({ labels, at, backAt, kicker, title, actFrom = 5 }) => {
  const frame = useCurrentFrame();
  const W = REPORT_W;
  const H = 510;
  const [cx, cy, rx, ry] = [W / 2, H / 2, 375, 196];
  const pos = (i: number) => {
    const a = ((-90 + 45 * i) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  };
  const now = at.reduce((k, f, i) => (frame >= f ? i : k), -1);
  const back = backAt === undefined ? 0 : on(frame, backAt, 14);
  return (
    <div style={{ ...card, position: "relative", width: W, height: H }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {labels.map((_, i) => {
          const [x1, y1] = pos(i);
          const [x2, y2] = pos(i + 1);
          const lit = i === 7 ? back : on(frame, at[i + 1] ?? 1e6, 12);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={BP.border} strokeWidth={6} />
              <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * lit} y2={y1 + (y2 - y1) * lit} stroke={i === 7 ? "#B7791F" : BP.teal} strokeWidth={7} strokeLinecap="round" opacity={lit > 0 ? 1 : 0} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: cx - 190, width: 380, top: cy - 58, textAlign: "center" }}>
        <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 3, color: BP.teal, textTransform: "uppercase" }}>{kicker}</div>
        <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, lineHeight: 1.2, marginTop: 8 }}>{title}</div>
      </div>
      {labels.map((label, i) => {
        const [x, y] = pos(i);
        const lit = on(frame, at[i], 8);
        const cur = i === now;
        const act = i >= actFrom;
        const color = act ? BP.ink : BP.teal;
        return (
          <div
            key={label}
            style={{
              position: "absolute",
              left: x - 108,
              top: y - 40,
              width: 216,
              height: 80,
              boxSizing: "border-box",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "0 12px",
              background: cur ? color : BP.card,
              border: `3px solid ${lit > 0.5 ? color : BP.border}`,
              color: cur ? "#fff" : lit > 0.5 ? BP.ink : BP.faint,
              transform: `scale(${cur ? 1.06 : 1})`,
              boxShadow: cur ? "0 14px 28px rgba(20,36,58,0.24)" : "none",
            }}
          >
            <div style={{ fontFamily: BP.serif, fontSize: 36, fontWeight: 700, color: cur ? "#FFD24A" : lit > 0.5 ? color : BP.faint }}>{i + 1}</div>
            <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15 }}>{label}</div>
          </div>
        );
      })}
    </div>
  );
};

// ----- Chuỗi bước ngang (cảnh 6) -----

export const ChainRow: React.FC<{ steps: string[]; at: number[]; tone: string; stopAt?: number; hot?: { index: number; at: number } }> = ({ steps, at, tone, stopAt, hot }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {steps.map((label, i) => {
        const o = on(frame, at[i]);
        const h = hot && hot.index === i ? on(frame, hot.at) : 0;
        return (
          <React.Fragment key={label}>
            {i > 0 ? <div style={{ fontSize: 30, fontWeight: 900, color: tone, opacity: o }}>›</div> : null}
            <div
              style={{
                flex: stopAt === undefined ? 1 : "0 0 330px",
                height: 92,
                boxSizing: "border-box",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
                padding: "0 10px",
                borderRadius: 14,
                background: h > 0.5 ? BP.marker : BP.card,
                border: `2.5px solid ${tone}`,
                fontSize: stopAt === undefined ? 23 : 26,
                lineHeight: 1.18,
                fontWeight: 800,
                opacity: o,
                transform: `translateY(${(1 - o) * 12}px)`,
              }}
            >
              {label}
            </div>
          </React.Fragment>
        );
      })}
      {stopAt !== undefined ? (
        <div style={{ marginLeft: 18, display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 900, color: BP.loss, opacity: on(frame, stopAt) }}>
          <CircleX size={36} color={BP.loss} strokeWidth={2.6} /> Dừng ở đây
        </div>
      ) : null}
    </div>
  );
};

/** Thẻ kịch bản có đường giá phác. */
export const ScenarioCard: React.FC<{ at: number; tag: string; title: string; text: string; color: string; path: string }> = ({ at, tag, title, text, color, path }) => {
  const a = useAppear(at);
  const frame = useCurrentFrame();
  return (
    <div style={{ ...card, borderLeft: `8px solid ${color}`, display: "flex", alignItems: "center", gap: 22, padding: "20px 24px", height: 236, boxSizing: "border-box", ...a }}>
      <svg width={230} height={170} viewBox="0 0 230 170">
        <rect x={0} y={52} width={230} height={62} fill={BP.teal} opacity={0.12} />
        <path d={path} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(frame, at + 6, 28)} />
      </svg>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", color }}>{tag}</div>
        <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, marginTop: 6, lineHeight: 1.2 }}>{title}</div>
        <div style={{ fontSize: 26, fontWeight: 600, color: BP.muted, marginTop: 8, lineHeight: 1.3 }}>{text}</div>
      </div>
    </div>
  );
};

export const Disclaimer: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  return <div style={{ fontSize: 22, color: BP.muted, fontStyle: "italic", opacity: on(frame, at, 14), padding: "0 6px" }}>Bài học phương pháp, không phải khuyến nghị đầu tư.</div>;
};

export const MythRow: React.FC<{ at: number; truthAt: number; myth: string; truth: string }> = ({ at, truthAt, myth, truth }) => {
  const a = useAppear(at);
  const b = useAppear(truthAt);
  const box: React.CSSProperties = { ...card, height: 152, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 22, padding: "0 28px" };
  const kicker: React.CSSProperties = { fontSize: 19, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase" };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "700px 1fr", gap: 26 }}>
      <div style={{ ...box, background: BP.lossSoft, borderColor: "transparent", ...a }}>
        <CircleX size={48} color={BP.loss} strokeWidth={2.4} style={{ flex: "none" }} />
        <div>
          <div style={{ ...kicker, color: BP.loss }}>Hiểu nhầm</div>
          <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.25, marginTop: 6 }}>{myth}</div>
        </div>
      </div>
      <div style={{ ...box, ...b }}>
        <CircleCheck size={48} color={BP.teal} strokeWidth={2.4} style={{ flex: "none" }} />
        <div>
          <div style={{ ...kicker, color: BP.teal }}>Thực ra</div>
          <div style={{ fontSize: 31, fontWeight: 700, lineHeight: 1.28, marginTop: 6 }}>{truth}</div>
        </div>
      </div>
    </div>
  );
};


// ---------- Hình thêm cho chương 1 ----------

/** Khoảng chữ trên biểu đồ mặc định: nửa bề ngang để đặt hai biểu đồ cạnh nhau. */
export const HALF = (1728 - 28) / 2;

/** Đường giá phác có nền vùng, dùng trong thẻ tình huống (không phải giá thật). */
export const SketchCard: React.FC<{ at: number; tag: string; title: string; text: string; color: string; path: string; band?: [number, number]; height?: number }> = ({ at, tag, title, text, color, path, band, height = 500 }) => {
  const a = useAppear(at);
  const frame = useCurrentFrame();
  return (
    <div style={{ ...card, flex: 1, minWidth: 0, height, boxSizing: "border-box", borderTop: `8px solid ${color}`, padding: "22px 26px", ...a }}>
      <div style={{ fontFamily: BP.serif, fontSize: 40, fontWeight: 700, color: BP.faint, lineHeight: 1 }}>{tag}</div>
      <svg width="100%" height={190} viewBox="0 0 340 190" style={{ marginTop: 10 }}>
        {band ? <rect x={0} y={band[0]} width={340} height={band[1] - band[0]} fill={BP.teal} opacity={0.12} /> : null}
        <path d={path} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on(frame, at + 6, 34)} />
      </svg>
      <div style={{ fontFamily: BP.serif, fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginTop: 12 }}>{title}</div>
      <div style={{ fontSize: 25, fontWeight: 600, color: BP.muted, lineHeight: 1.35, marginTop: 8 }}>{text}</div>
    </div>
  );
};

/** Dòng ý cho `Lines`: chữ, cụm lời đọc, dấu đầu dòng. */
export type LineDef = { t: string; at: number; b?: string };

/** Thẻ ghi chú có sẵn các dòng ý. */
export const Note: React.FC<{ label: string; icon?: LucideIcon; tone?: "teal" | "loss" | "ink"; at: number; lines: LineDef[]; style?: React.CSSProperties }> = ({ label, icon, tone, at, lines, style }) => (
  <NoteCard label={label} icon={icon} tone={tone} at={at} style={{ padding: "16px 24px", ...style }}>
    {lines.map((l) => (
      <NoteLine key={l.t} at={l.at} bullet={l.b}>
        {l.t}
      </NoteLine>
    ))}
  </NoteCard>
);

/** Các câu cần phân loại, đánh số, có dấu hỏi; `verdictAt` lộ đúng (✓) hay sai (✕). */
export const StatementList: React.FC<{ items: { t: string; at: number; ok?: boolean; verdictAt?: number; why?: string }[]; height?: number }> = ({ items, height = 62 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {items.map((x, i) => {
        const v = x.verdictAt === undefined ? 0 : on(frame, x.verdictAt);
        const color = x.ok ? BP.teal : BP.loss;
        return (
          <div key={x.t} style={{ ...card, borderRadius: 14, minHeight: height, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 18, padding: "10px 22px", border: `2.5px solid ${v > 0.5 ? color : BP.border}`, opacity: on(frame, x.at), transform: `translateY(${(1 - on(frame, x.at)) * 12}px)` }}>
            <div style={{ width: 42, height: 42, flex: "none", borderRadius: 21, background: v > 0.5 ? color : BP.paperDeep, color: v > 0.5 ? "#fff" : BP.ink, display: "grid", placeItems: "center", fontSize: 23, fontWeight: 900 }}>{v > 0.5 ? (x.ok ? "✓" : "✕") : i + 1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>{x.t}</div>
              {x.why && v > 0 ? <div style={{ fontSize: 24, fontWeight: 700, color, marginTop: 4, opacity: v }}>{x.why}</div> : null}
            </div>
            {v > 0.5 ? null : <div style={{ fontSize: 30, fontWeight: 900, color: BP.faint }}>?</div>}
          </div>
        );
      })}
    </>
  );
};

/** Khung câu nói (trích lời người chơi, câu hỏi). */
export const Quote: React.FC<{ at: number; who?: string; text: string; tone?: string; size?: number; style?: React.CSSProperties }> = ({ at, who, text, tone = BP.ink, size = 32, style }) => {
  const a = useAppear(at);
  return (
    <div style={{ ...card, borderLeft: `8px solid ${tone}`, padding: "18px 26px", ...a, ...style }}>
      {who ? <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", color: tone, marginBottom: 6 }}>{who}</div> : null}
      <div style={{ fontFamily: BP.serif, fontSize: size, fontWeight: 700, lineHeight: 1.3 }}>{text}</div>
    </div>
  );
};

/** Hàng thẻ trong cảnh cả bề ngang: phóng chữ to hơn thẻ ghi chú ở cột phải. */
export const Row: React.FC<{ children: React.ReactNode; zoom?: number }> = ({ children, zoom = 1.18 }) => <div style={{ display: "flex", gap: 24, zoom }}>{children}</div>;

/** `ChipGrid` phóng chữ mà giữ nguyên chiều cao thẻ (px thật). */
export const Chips: React.FC<{ chips: React.ComponentProps<typeof ChipGrid>["chips"]; cols: number; height: number; zoom?: number }> = ({ chips, cols, height, zoom = 1.22 }) => (
  <div style={{ zoom }}>
    <ChipGrid chips={chips} cols={cols} height={height / zoom} />
  </div>
);

// ---------- Các cảnh lặp lại ở mọi bài ----------

type CardDef = [title: string, text: string, icon: LucideIcon, phrase: string];

/** Cảnh "Bài này học gì": ba thẻ và dải bảy bài của chương 1. */
export const goalsScene = (current: number, cards: CardDef[], stripPhrase: string): SceneRenderer => ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Mở bài" title="Bài này học gì" />
      <Full gap={30}>
        <ColumnCards height={318} cards={cards.map(([title, text, icon, p], i) => ({ title, text, icon, at: w(p), tag: String(i + 1) }))} />
        <LessonStrip at={w(stripPhrase)} current={current} lessons={LESSONS_C1} />
      </Full>
    </>
  );
};

export type QuizDef = { question: string; answer: string; options: { key: string; text: string; ask: string; why: string; whyPhrase: string }[]; revealPhrase: string };

/** Hai cảnh câu hỏi nhanh: hỏi (đếm ngược 5 giây sau lời đọc) và đáp án. */
export const quizPair = (q: QuizDef): [SceneRenderer, SceneRenderer] => [
  ({ cue, speechFrames }) => {
    const w = strict(cue);
    return (
      <>
        <BpTitle kicker="Câu hỏi" title="Câu hỏi nhanh" />
        <Full>
          <QuizBoard question={q.question} options={q.options.map((o) => ({ key: o.key, text: o.text, at: w(o.ask) }))} answer={q.answer} countFrom={speechFrames + 10} seconds={5} />
        </Full>
      </>
    );
  },
  ({ cue }) => {
    const w = strict(cue);
    return (
      <>
        <BpTitle kicker="Câu hỏi" title="Đáp án câu hỏi nhanh" />
        <Full>
          <QuizBoard question={q.question} options={q.options.map((o) => ({ key: o.key, text: o.text, at: -60, why: o.why }))} answer={q.answer} revealAt={w(q.revealPhrase)} whyAt={Object.fromEntries(q.options.map((o) => [o.key, w(o.whyPhrase)]))} />
        </Full>
      </>
    );
  },
];

/** Cảnh "Ba hiểu nhầm": [câu hiểu nhầm, thực ra, cụm mở đầu, cụm giải thích]. */
export const mythScene = (rows: [myth: string, truth: string, phrase: string, truthPhrase: string][]): SceneRenderer => ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Áp dụng" title="Ba hiểu nhầm thường gặp" />
      <Full gap={24}>
        {rows.map(([myth, truth, p, t]) => (
          <MythRow key={myth} at={w(p)} truthAt={w(t)} myth={myth} truth={truth} />
        ))}
      </Full>
    </>
  );
};

export const summaryScene = (cards: CardDef[]): SceneRenderer => ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title="Ba điều cần nhớ" />
      <Full>
        <ColumnCards height={410} cards={cards.map(([title, text, icon, p], i) => ({ title, text, icon, at: w(p), tag: String(i + 1) }))} />
      </Full>
    </>
  );
};

export const practiceScene = (d: {
  title?: string;
  subtitle: string;
  column?: string;
  rows: [label: string, value: string, phrase: string][];
  path: [label: string, phrase: string][];
  next: { label: string; text: string; phrase: string; textPhrase: string };
}): SceneRenderer => ({ cue }) => {
  const w = strict(cue);
  return (
    <>
      <BpTitle kicker="Tóm tắt" title={d.title ?? "Thực hành và bài sau"} />
      <TwoCol
        left={<ReportCard title="Bài thực hành" subtitle={d.subtitle} column={d.column ?? ""} rowHeight={64} at={d.rows.map((r, i) => (i ? w(r[2]) : Math.min(w(r[2]), 40)))} rows={d.rows.map(([label, value, p]) => ({ label, value, valueAt: w(p) }))} />}
        right={
          <>
            <NoteCard label="Trên app Paper2Pro" icon={ClipboardList} tone="ink" at={w("Trên app Paper2Pro")}>
              <AppPath steps={d.path.map(([label, p]) => ({ label, at: w(p) }))} />
            </NoteCard>
            <NoteCard label={d.next.label} icon={BookOpen} at={w(d.next.phrase)}>
              <NoteLine at={w(d.next.textPhrase)} bullet="?">
                {d.next.text}
              </NoteLine>
            </NoteCard>
            <Disclaimer at={w(d.next.phrase) + 20} />
          </>
        }
      />
    </>
  );
};

/** Hai biểu đồ đặt cạnh nhau, cùng chiều cao. */
export const TwoCharts: React.FC<{ left: Partial<React.ComponentProps<typeof ChartCard>> & Pick<React.ComponentProps<typeof ChartCard>, "bars" | "replay" | "from" | "to" | "pMin" | "pMax">; right: Partial<React.ComponentProps<typeof ChartCard>> & Pick<React.ComponentProps<typeof ChartCard>, "bars" | "replay" | "from" | "to" | "pMin" | "pMax">; height?: number }> = ({ left, right, height = 510 }) => (
  <div style={{ display: "flex", gap: 28 }}>
    <ChartCard width={HALF} height={height} {...left} />
    <ChartCard width={HALF} height={height} {...right} />
  </div>
);
