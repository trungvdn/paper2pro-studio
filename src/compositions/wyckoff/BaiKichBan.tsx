import React, { useEffect, useRef } from "react";
import {
  Activity, ArrowRight, Ban, Banknote, BookOpen, Brain, Briefcase, Building2, Calculator, CalendarDays, ChartCandlestick, CircleCheck, CircleHelp, CircleX, ClipboardList, Clock, Coins, Compass, Crosshair,
  Database, Droplets, Eye, FileText, Filter, Flag, Gauge, Gavel, Globe, Hammer, Handshake, Heart, History, Landmark, Layers, Lightbulb, ListOrdered, Lock, Map as MapIcon, MessageCircle, Mountain, Newspaper,
  Package, PauseCircle, PenLine, Percent, PieChart, RefreshCw, Repeat, Scale, Search, Shield, ShieldAlert, ShoppingCart, Sprout, Stethoscope, Target, Thermometer, TrendingDown, TrendingUp, TriangleAlert, Truck, User,
  Users, Volume2, Wallet, Wrench, type LucideIcon,
} from "lucide-react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import type { AIHostCue } from "../../components/AIHost";
import { BP, BpTitle, bpLesson, clamp, useAppear } from "../../components/ban-phan-tich/BanPhanTich";
import { NoteCard, NoteLine, PauseAndTry, ReportCard } from "../../components/ban-phan-tich/visuals";
import { AppPath, ColumnCards, HBars, LessonStrip, QuizBoard, SplitBar, StatCard, StepList, UnitGrid } from "../../components/ban-phan-tich/visuals2";
import type { Bar, Scales } from "../../components/chart/FinancialChart";
import type { LessonProps, SceneRenderer } from "../../lib/lesson";
import { Full, REPORT_W, TwoCol } from "../co-ban/Chuong2";
import { ChainRow, ChartCard, Chips, Disclaimer, HALF, Level, MythRow, PARTS_WYCKOFF, Pill, Quote, SketchCard, card, on, ramp } from "./dayDuKit";
import { interpolate } from "remotion";

/**
 * Bài giảng đầy đủ dựng từ file kịch bản (docs/khoa-wyckoff.md, mục "Bài dựng từ kịch bản"): mỗi bài là một file
 * `scripts/wyckoff/day-du/chuong<N>/<bài>.txt`, `soan_bai.py` đổi thành `public/wyckoff/day-du-<bài>/data/bai.json`.
 * Mốc hiện hình là số thứ tự từ trong lời đọc, nên không có cụm từ nào phải khớp bằng tay.
 */

export type Khoi = { k: string; o: Record<string, string>; h: string[]; r: string[][]; c?: Khoi[] };
export type BieuDo = { bars: Bar[]; at: Record<string, number> };
export type Bai = {
  ma: string;
  ten: string;
  dai: { hien: number; bai: { code: string; title: string }[] };
  canh: { phan: number; ten: string; phong?: number; moc: Record<string, [number, string]>; host: [string, string][]; trai: Khoi[]; phai: Khoi[] | null }[];
  bieuDo: Record<string, BieuDo>;
};

const ICON: Record<string, LucideIcon> = {
  nhip: Activity, toi: ArrowRight, cam: Ban, tien: Banknote, sach: BookOpen, nao: Brain, cap: Briefcase, nha: Building2, tinh: Calculator, lich: CalendarDays, nen: ChartCandlestick, dung: CircleCheck, hoi: CircleHelp,
  sai: CircleX, viet: ClipboardList, gio: Clock, xu: Coins, laban: Compass, ngam: Crosshair, dulieu: Database, nuoc: Droplets, mat: Eye, giay: FileText, loc: Filter, co: Flag, do: Gauge, bua: Gavel, vu: Globe, xay: Hammer,
  bat: Handshake, tim: Heart, xua: History, bank: Landmark, lop: Layers, den: Lightbulb, so: ListOrdered, khoa: Lock, bando: MapIcon, noi: MessageCircle, nui: Mountain, tin: Newspaper, kho: Package, cho: PauseCircle,
  but: PenLine, phantram: Percent, banh: PieChart, vong: RefreshCw, lap: Repeat, can: Scale, soi: Search, khien: Shield, rui: ShieldAlert, mua: ShoppingCart, mam: Sprout, bacsi: Stethoscope, dich: Target, nhiet: Thermometer,
  giam: TrendingDown, tang: TrendingUp, canh: TriangleAlert, xe: Truck, nguoi: User, nhom: Users, vol: Volume2, vi: Wallet, sua: Wrench,
};
const icon = (n: string): LucideIcon => {
  if (!ICON[n]) throw new Error(`Không có biểu tượng "${n}"`);
  return ICON[n];
};

const AMBER = "#B7791F";
type Tone = "teal" | "loss" | "ink";
const tone = (t?: string): Tone => (t === "do" ? "loss" : t === "den" ? "ink" : "teal");
const hue = (t?: string) => (t === "do" ? BP.loss : t === "den" ? BP.ink : t === "vang" ? AMBER : BP.teal);

/** Đường giá phác cho thẻ tình huống (khung 340 × 190). */
const PATH: Record<string, string> = {
  tang: "M8 160 L60 128 L95 142 L150 96 L190 112 L250 58 L285 74 L332 22",
  giam: "M8 26 L60 60 L95 44 L150 94 L190 78 L250 132 L285 116 L332 168",
  ngang: "M8 100 L50 140 L95 82 L140 138 L185 84 L230 136 L275 86 L332 118",
  vuot: "M8 112 L45 146 L85 98 L125 148 L165 96 L200 142 L240 90 L275 60 L332 22",
  thung: "M8 112 L45 146 L85 98 L125 148 L165 96 L205 140 L245 124 L280 158 L332 184",
  spring: "M8 104 L45 144 L85 96 L125 146 L165 98 L200 172 L228 120 L262 134 L332 66",
  bay: "M8 112 L45 146 L85 98 L125 148 L165 94 L205 54 L245 110 L285 140 L332 180",
  chuky: "M8 150 L40 164 L70 148 L100 160 L170 46 L200 32 L228 50 L256 34 L332 158",
};

type W = (m: string) => number;
type Ctx = { w: W; speech: number; bieuDo: Bai["bieuDo"]; dai: Bai["dai"]; cot: boolean; z: number };

const num = (v: string | undefined, d: number) => (v === undefined ? d : Number(v));

// ---------- Khối hình mới ----------

const Bang: React.FC<{ b: Khoi; w: W }> = ({ b, w }) => {
  const frame = useCurrentFrame();
  const cols = (b.o.cot ?? b.h.map(() => "1fr").join(",")).split(",").map((x) => (/^\d+$/.test(x) ? `${x}px` : x)).join(" ");
  const size = num(b.o.co, 28);
  const cell = (t: string, i: number, head: boolean, o: number) => {
    const m = /^([+\-~*])\s*(.*)$/.exec(t);
    const color = m ? { "+": BP.teal, "-": BP.loss, "~": BP.muted, "*": BP.ink }[m[1]] : BP.ink;
    return (
      <div key={i} style={{ padding: `${num(b.o.dem, 13)}px 20px`, fontSize: head ? 21 : size, fontWeight: head ? 900 : i === 0 || m ? 800 : 600, letterSpacing: head ? 2 : 0, textTransform: head ? "uppercase" : "none", color: head ? BP.muted : color, lineHeight: 1.28, opacity: o }}>
        {m ? m[2] : t}
      </div>
    );
  };
  return (
    <div style={{ ...card, padding: "8px 10px" }}>
      <div style={{ display: "grid", gridTemplateColumns: cols, borderBottom: `2.5px solid ${BP.ink}` }}>{b.h.map((t, i) => cell(t, i, true, 1))}</div>
      {b.r.map((r, k) => {
        const [m1, m2] = r[0].split(",");
        const a = on(frame, w(m1));
        const c = m2 ? on(frame, w(m2)) : a;
        return (
          <div key={k} style={{ display: "grid", gridTemplateColumns: cols, alignItems: "center", borderBottom: k < b.r.length - 1 ? `1.5px solid ${BP.border}` : "none", opacity: Math.max(a, 0.0) }}>
            {r.slice(1).map((t, i) => cell(t, i, false, i === 0 ? a : i === r.length - 2 ? c : a))}
          </div>
        );
      })}
    </div>
  );
};

/** Chuỗi dọc có mũi tên xuống. */
const Dong: React.FC<{ b: Khoi; w: W }> = ({ b, w }) => {
  const frame = useCurrentFrame();
  const color = hue(b.h[1]);
  const size = num(b.o.co, 28);
  return (
    <div style={{ ...card, borderTop: `8px solid ${color}`, padding: "18px 26px 22px" }}>
      <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", color, marginBottom: 10 }}>{b.h[0]}</div>
      {b.r.map(([m, t], i) => {
        const o = on(frame, w(m));
        return (
          <React.Fragment key={i}>
            {i > 0 ? <div style={{ textAlign: "center", fontSize: 22, lineHeight: "26px", fontWeight: 900, color, opacity: o }}>↓</div> : null}
            <div style={{ borderRadius: 12, border: `2px solid ${color}`, padding: `${num(b.o.dem, 11)}px 18px`, textAlign: "center", fontSize: size, fontWeight: 800, lineHeight: 1.25, opacity: o, background: BP.card }}>{t}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Mức tin cậy theo thời gian: mỗi mốc một điểm, số phần trăm ở trên, sự kiện ở dưới. */
const MucTin: React.FC<{ b: Khoi; w: W; width: number }> = ({ b, w, width }) => {
  const frame = useCurrentFrame();
  const H = num(b.o.cao, 500);
  const [L, T, B] = [84, 74, 92];
  const x = (i: number) => L + 90 + ((width - L - 210) * i) / Math.max(1, b.r.length - 1);
  const y = (v: number) => T + ((100 - v) / 100) * (H - T - B);
  return (
    <div style={{ ...card, width, height: H, position: "relative", boxSizing: "border-box" }}>
      <div style={{ position: "absolute", left: 24, top: 16, fontSize: 25, fontWeight: 900 }}>
        {b.h[0]}
        <span style={{ marginLeft: 16, fontSize: 20, fontStyle: "italic", fontWeight: 600, color: BP.muted }}>Số minh họa</span>
      </div>
      <svg width={width} height={H} style={{ position: "absolute", inset: 0 }}>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={L} x2={width - 30} y1={y(v)} y2={y(v)} stroke={BP.border} strokeWidth={2} />
            <text x={L - 12} y={y(v) + 8} textAnchor="end" fontSize={22} fontWeight={700} fill={BP.muted} fontFamily={BP.sans}>{v}%</text>
          </g>
        ))}
        {b.r.map(([m, v, t, c], i) => {
          const o = on(frame, w(m), 12);
          const p = i ? Number(b.r[i - 1][1]) : 0;
          const color = hue(c);
          return (
            <g key={i}>
              {i ? <line x1={x(i - 1)} y1={y(p)} x2={x(i - 1) + (x(i) - x(i - 1)) * o} y2={y(p) + (y(Number(v)) - y(p)) * o} stroke={BP.ink} strokeWidth={5} opacity={o > 0 ? 1 : 0} strokeLinecap="round" /> : null}
              <g opacity={o}>
                <circle cx={x(i)} cy={y(Number(v))} r={13} fill={color} stroke="#fff" strokeWidth={4} />
                <text x={x(i)} y={y(Number(v)) - 24} textAnchor="middle" fontSize={42} fontWeight={700} fill={color} fontFamily={BP.serif} stroke="#fff" strokeWidth={8} paintOrder="stroke">{v}%</text>
              </g>
            </g>
          );
        })}
      </svg>
      {b.r.map(([m, , t], i) => (
        <div key={i} style={{ position: "absolute", left: x(i) - 120, width: 240, top: H - B + 16, textAlign: "center", fontSize: 23, fontWeight: 700, lineHeight: 1.22, opacity: on(frame, w(m), 12) }}>{t}</div>
      ))}
    </div>
  );
};

/** Bình chứa: mức đã có so với mục tiêu. */
const Binh: React.FC<{ b: Khoi; w: W }> = ({ b, w }) => {
  const frame = useCurrentFrame();
  const h = num(b.o.cao, 210);
  return (
    <div style={{ display: "flex", gap: 24 }}>
      {b.r.map(([m, pct, title, text, c], i) => {
        const at = w(m);
        const p = interpolate(frame, [at + 4, at + 34], [0, Number(pct)], clamp);
        const color = hue(c);
        return (
          <div key={i} style={{ ...card, flex: 1, minWidth: 0, padding: "22px 24px", display: "flex", gap: 22, alignItems: "center", opacity: on(frame, at) }}>
            <div style={{ width: 104, height: h, flex: "none", borderRadius: 18, border: `4px solid ${BP.ink}`, position: "relative", overflow: "hidden", background: BP.paperDeep }}>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${p}%`, background: color }} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: BP.serif, fontSize: 56, fontWeight: 700, color, lineHeight: 1 }}>{Math.round(p)}%</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 10, lineHeight: 1.2 }}>{title}</div>
              <div style={{ fontSize: 23, fontWeight: 600, color: BP.muted, marginTop: 6, lineHeight: 1.32 }}>{text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Vòng lặp n bước. */
const Vong: React.FC<{ b: Khoi; w: W }> = ({ b, w }) => {
  const frame = useCurrentFrame();
  const n = b.r.length;
  const [W_, H] = [REPORT_W, 516];
  const [cx, cy, rx, ry] = [W_ / 2, H / 2, 372, 200];
  const pos = (i: number) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  };
  const at = b.r.map((r) => w(r[0]));
  const back = b.o.ve ? w(b.o.ve) : undefined;
  const now = at.reduce((k, f, i) => (frame >= f ? i : k), -1);
  return (
    <div style={{ ...card, position: "relative", width: W_, height: H, boxSizing: "border-box" }}>
      <svg width={W_} height={H} style={{ position: "absolute", inset: 0 }}>
        {b.r.map((_, i) => {
          const [x1, y1] = pos(i);
          const [x2, y2] = pos(i + 1);
          const last = i === n - 1;
          const lit = last ? (back === undefined ? 0 : on(frame, back, 14)) : on(frame, at[i + 1], 12);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={BP.border} strokeWidth={6} />
              <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * lit} y2={y1 + (y2 - y1) * lit} stroke={last ? AMBER : BP.teal} strokeWidth={7} opacity={lit > 0 ? 1 : 0} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: cx - 170, width: 340, top: cy - 50, textAlign: "center" }}>
        <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: 3, color: BP.teal, textTransform: "uppercase" }}>{b.h[0]}</div>
        <div style={{ fontFamily: BP.serif, fontSize: 33, fontWeight: 700, lineHeight: 1.2, marginTop: 6 }}>{b.h[1]}</div>
      </div>
      {b.r.map(([, t], i) => {
        const [x, y] = pos(i);
        const lit = on(frame, at[i], 8);
        const cur = i === now && !(back !== undefined && frame > back);
        return (
          <div key={i} style={{ position: "absolute", left: x - 116, top: y - 40, width: 232, height: 80, boxSizing: "border-box", borderRadius: 16, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", background: cur ? BP.teal : BP.card, border: `3px solid ${lit > 0.5 ? BP.teal : BP.border}`, color: cur ? "#fff" : lit > 0.5 ? BP.ink : BP.faint }}>
            <div style={{ fontFamily: BP.serif, fontSize: 34, fontWeight: 700, color: cur ? "#FFD24A" : lit > 0.5 ? BP.teal : BP.faint }}>{i + 1}</div>
            <div style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.15 }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Tảng băng: phần nổi là giá, phần chìm hiện lần lượt. */
const Bang2: React.FC<{ b: Khoi; w: W }> = ({ b, w }) => {
  const frame = useCurrentFrame();
  const [W_, H, sea] = [REPORT_W, 510, 158];
  const top = b.r[0];
  const rest = b.r.slice(1);
  return (
    <div style={{ ...card, position: "relative", width: W_, height: H, overflow: "hidden", boxSizing: "border-box" }}>
      <svg width={W_} height={H} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={sea} width={W_} height={H - sea} fill="#D6E9F2" />
        <path d={`M${W_ / 2} 22 L${W_ / 2 + 74} 92 L${W_ / 2 + 128} ${sea} L${W_ / 2 - 134} ${sea} L${W_ / 2 - 70} 84 Z`} fill="#fff" stroke={BP.ink} strokeWidth={4} opacity={on(frame, w(top[0]))} />
        <path d={`M${W_ / 2 - 134} ${sea} L${W_ / 2 + 128} ${sea} L${W_ / 2 + 400} ${sea + 130} L${W_ / 2 + 240} ${H - 20} L${W_ / 2 - 250} ${H - 20} L${W_ / 2 - 410} ${sea + 120} Z`} fill="#EAF4F8" stroke={BP.ink} strokeWidth={4} opacity={0.25 + 0.75 * on(frame, w(rest[0][0]))} />
      </svg>
      <div style={{ position: "absolute", left: W_ / 2 - 120, width: 240, top: 92, textAlign: "center", fontFamily: BP.serif, fontSize: 40, fontWeight: 700, color: BP.loss, opacity: on(frame, w(top[0])) }}>{top[1]}</div>
      <div style={{ position: "absolute", left: W_ / 2 - 330, width: 660, top: sea + 34, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
        {rest.map(([m, t], i) => (
          <div key={i} style={{ background: BP.ink, color: "#fff", borderRadius: 14, padding: "12px 22px", fontSize: 28, fontWeight: 800, opacity: on(frame, w(m)) }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

// ---------- Biểu đồ ----------

/** Giữ nhãn trong vùng nến, không để đè cột giá hay tràn mép trái. */
const giua = (x: number, text: string, size: number, width: number) => {
  const half = (text.length * size * 0.56 + 28) / 2;
  return Math.max(half, Math.min(width - half - 4, x));
};

/** Nhãn khung thời gian của biểu đồ: `t` dạng "khóa|nhãn" là nến tuần ("06/22") hoặc nến giờ ("9h 24/11"), còn lại là nến ngày. */
const tenKhung = (t: string) => `Mã minh họa · nến ${!t.includes("|") ? "ngày" : / /.test(t.split("|")[1]) ? "giờ" : "tuần"}`;

const Nen: React.FC<{ b: Khoi; ctx: Ctx; width: number }> = ({ b, ctx, width }) => {
  const frame = useCurrentFrame();
  const d = ctx.bieuDo[b.h[0]];
  if (!d) throw new Error(`Không có biểu đồ "${b.h[0]}"`);
  const idx = (t: string) => {
    const m = /^([a-z]\w*)?([+-]?\d+)?$/i.exec(t.trim());
    if (!m || (m[1] && d.at[m[1]] === undefined)) throw new Error(`Không hiểu vị trí "${t}" trên biểu đồ ${b.h[0]}`);
    return (m[1] ? d.at[m[1]] : 0) + Number(m[2] ?? 0);
  };
  const from = b.o.tu ? idx(b.o.tu) : 0;
  const to = b.o.den ? idx(b.o.den) + 1 : d.bars.length;
  const seen = d.bars.slice(from, to);
  const [lo, hi] = [Math.min(...seen.map((x) => x.l)), Math.max(...seen.map((x) => x.h))];
  const pad = (hi - lo) * 0.09;
  let cur = (b.o.hien ? idx(b.o.hien) : to - 1) + 1;
  const keys: [number, number][] = [[0, cur]];
  const hl: Record<number, number> = {};
  let zone: [number, number] | undefined;
  let zo = 1;
  const marks: ((s: Scales) => React.ReactNode)[] = [];
  b.r.forEach((r, i) => {
    const at = r[0] === "-" ? -60 : ctx.w(r[0]);
    const [, kind, p, q, text, c, dx, dy] = r;
    if (kind === "chay") {
      const next = idx(p) + 1;
      keys.push([at, cur], [at + Math.round(num(q, 1.4) * 30), next]);
      cur = next;
    } else if (kind === "sang") hl[idx(p)] = on(frame, at);
    else if (kind === "vung") {
      zone = [Number(p), Number(q)];
      zo = on(frame, at, 16);
    } else if (kind === "muc") marks.push((s) => <Level key={i} s={s} price={Number(p)} text={q} color={hue(text)} o={on(frame, at, 14)} below={c === "duoi"} tx={dx ? Number(dx) : undefined} />);
    else if (kind === "nhan") marks.push((s) => <Pill key={i} x={giua(s.x(idx(p)) + Number(dx ?? 0), text, num(b.o.nhan, 23), s.plot.width)} y={(q === "vol" ? s.plot.volTop + 24 : s.y(Number(q))) + Number(dy ?? 0)} text={text} color={hue(c)} size={num(b.o.nhan, 23)} o={on(frame, at)} />);
    else throw new Error(`Không có chú thích biểu đồ "${kind}"`);
  });
  return (
    <ChartCard bars={d.bars} replay={ramp(frame, keys)} width={width} height={num(b.o.cao, 510)} from={from} to={to + num(b.o.du, 1)} pMin={lo - pad} pMax={hi + pad} zone={zone} range={zo} highlight={hl} title={b.h[1] || tenKhung(d.bars[0].t)} annotate={(s) => <g>{marks.map((m) => m(s))}</g>} />
  );
};

// ---------- Ghép khối ----------

const VeKhoi: React.FC<{ b: Khoi; ctx: Ctx; flex?: boolean }> = ({ b, ctx, flex }) => {
  const { w } = ctx;
  const width = (ctx.cot ? REPORT_W : 1728) / ctx.z;
  switch (b.k) {
    case "hang":
      return (
        <div style={{ display: "flex", gap: num(b.o.cach, 24), alignItems: "stretch" }}>
          {b.c!.map((x, i) => (
            <div key={i} style={{ flex: num(x.o.rong, 1), minWidth: 0, display: "flex", flexDirection: "column" }}>
              <VeKhoi b={x} ctx={{ ...ctx, cot: true }} flex />
            </div>
          ))}
        </div>
      );
    case "the":
      return <Chips cols={num(b.o.cot, 2)} height={num(b.o.cao, 150)} zoom={num(b.o.phong, 1.18)} chips={b.r.map(([m, ic, title, text, t]) => ({ at: w(m), icon: icon(ic), title, text: text ?? "", tone: tone(t) }))} />;
    case "buoc":
      return <StepList size={num(b.o.co, 30)} gap={num(b.o.cach, 14)} items={b.r.map(([m, ic, title, text, t]) => ({ at: w(m), icon: ic === "-" ? undefined : icon(ic), title, text: text || undefined, tone: tone(t) }))} />;
    case "cot":
      return <ColumnCards height={num(b.o.cao, 410)} cards={b.r.map(([m, ic, title, text, t], i) => ({ at: w(m), icon: icon(ic), title, text: text ?? "", tone: tone(t), tag: b.o.so === "khong" ? undefined : String(i + 1) }))} />;
    case "dai":
      return <LessonStrip at={w(b.h[0])} current={ctx.dai.hien} lessons={ctx.dai.bai} />;
    case "ghi":
      return (
        <NoteCard at={w(b.h[0])} label={b.h[1]} icon={b.h[2] ? icon(b.h[2]) : undefined} tone={tone(b.h[3])} style={{ padding: "16px 24px", ...(flex ? { flex: 1 } : {}) }}>
          {b.r.map(([m, bullet, t], i) => (
            <NoteLine key={i} at={w(m)} bullet={bullet || undefined}>
              {t}
            </NoteLine>
          ))}
        </NoteCard>
      );
    case "cau":
      return <Quote at={w(b.h[0])} who={b.h[1] || undefined} text={b.h[2]} tone={hue(b.h[3])} size={num(b.o.co, 30)} style={flex ? { flex: 1 } : undefined} />;
    case "chuoi":
      return <ChainRow tone={hue(b.h[0])} steps={b.r.map((r) => r[1])} at={b.r.map((r) => w(r[0]))} />;
    case "dong":
      return <Dong b={b} w={w} />;
    case "bang":
      return <Bang b={b} w={w} />;
    case "chia":
      return <SplitBar at={w(b.h[0])} width={width} parts={b.r.map(([pct, label, t]) => ({ pct: Number(pct), label, tone: tone(t) }))} />;
    case "thanh":
      return <HBars title={b.h[0]} max={Number(b.h[1])} at={w(b.h[2])} footer={b.h[3]} labelWidth={num(b.o.nhan, 280)} barHeight={num(b.o.cao, 50)} bars={b.r.map(([m, label, v, text, t]) => ({ at: w(m), label, value: Number(v), text, tone: tone(t) }))} />;
    case "tin":
      return <MucTin b={b} w={w} width={width} />;
    case "so":
      return (
        <div style={{ display: "flex", gap: 24 }}>
          {b.r.map(([m, value, label, caption, t], i) => (
            <div key={i} style={{ flex: 1, minWidth: 0 }}>
              <StatCard at={w(m)} value={value} label={label} caption={caption || undefined} tone={tone(t)} width="auto" compact />
            </div>
          ))}
        </div>
      );
    case "binh":
      return <Binh b={b} w={w} />;
    case "luoi":
      return <UnitGrid at={w(b.h[0])} total={Number(b.h[1])} cols={Number(b.h[2])} title={b.h[3]} cell={num(b.o.o, 40)} groups={b.r.map(([m, n, label, t]) => ({ at: w(m), count: Number(n), label, tone: tone(t) }))} />;
    case "app":
      return <AppPath steps={b.r.map(([m, label]) => ({ at: w(m), label }))} />;
    case "vong":
      return <Vong b={b} w={w} />;
    case "tangbang":
      return <Bang2 b={b} w={w} />;
    case "nen":
      return <Nen b={b} ctx={ctx} width={b.o.nua ? HALF : width} />;
    case "phac":
      return (
        <div style={{ display: "flex", gap: 24 }}>
          {b.r.map(([m, tag, title, text, t, path], i) => (
            <SketchCard key={i} at={w(m)} tag={tag} title={title} text={text} color={hue(t)} path={PATH[path]} band={path === "tang" || path === "giam" || path === "chuky" ? undefined : [90, 150]} height={num(b.o.cao, 440)} />
          ))}
        </div>
      );
    case "nghi":
      return <PauseAndTry at={w(b.h[0])} countFrom={ctx.speech + 12} seconds={5} label={b.h[2] ?? "Dừng lại tự trả lời"} prompt={b.h[1]} />;
    case "nham":
      return (
        <>
          {b.r.map(([m, t, myth, truth], i) => (
            <MythRow key={i} at={w(m)} truthAt={w(t)} myth={myth} truth={truth} />
          ))}
        </>
      );
    case "hoi":
      return <QuizBoard question={b.h[0]} answer={b.h[1]} countFrom={ctx.speech + 10} seconds={5} options={b.r.map(([m, key, text]) => ({ key, text, at: w(m) }))} />;
    case "dap":
      return <QuizBoard question={b.h[0]} answer={b.h[1]} revealAt={w(b.h[2])} whyAt={Object.fromEntries(b.r.map(([m, key]) => [key, w(m)]))} options={b.r.map(([, key, text, why]) => ({ key, text, at: -60, why }))} />;
    case "viec":
      return <ReportCard title="Bài thực hành" subtitle={b.h[0]} column="" rowHeight={64} at={b.r.map((r, i) => (i ? w(r[0]) : Math.min(w(r[0]), 40)))} rows={b.r.map(([m, label, value]) => ({ label, value, valueAt: w(m) }))} />;
    case "luuy":
      return <Disclaimer at={w(b.h[0])} />;
    default:
      throw new Error(`Không có khối "${b.k}"`);
  }
};

/** Một cột nội dung, phóng to cả chữ lẫn thẻ khi cảnh ít nội dung (`phong` trong bai.json, do bước chụp thử đo). */
const Cot: React.FC<{ z: number; gap?: number; children: React.ReactNode }> = ({ z, gap = 18, children }) => (
  <div data-cot style={{ zoom: z, display: "flex", flexDirection: "column", gap: gap / z }}>
    {children}
  </div>
);

/** Đo khung khi chụp thử: nội dung vượt đáy vùng hình (`CONTENT`) hoặc chữ tràn khỏi thẻ thì in ra console. */
const DoTran: React.FC<{ nhan: string; children: React.ReactNode }> = ({ nhan, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useCurrentFrame();
  useEffect(() => {
    if (!process.env.REMOTION_DO_TRAN) return;
    const h = delayRender("đo khung");
    document.fonts.ready.then(() => {
      const el = ref.current;
      if (el) {
        const zoom = (el.closest("[data-khung]")?.getBoundingClientRect().height ?? 1080) / 1080;
        const base = el.getBoundingClientRect().top;
        let day = 0;
        el.querySelectorAll<HTMLElement>("[data-cot]").forEach((cot) => {
          const c = cot.getBoundingClientRect();
          day = Math.max(day, (c.bottom - base) / zoom);
          cot.querySelectorAll<HTMLElement>("div").forEach((d) => {
            const q = d.getBoundingClientRect();
            if (d.textContent && q.right > c.right + 8 * zoom) console.log(`TRAN ${nhan} ngang ${Math.round((q.right - c.right) / zoom)}: ${d.textContent.slice(0, 40)}`);
            if (d.textContent && d.scrollHeight > d.clientHeight + 8 && d.clientHeight > 40 && d.style.background) console.log(`CHAT ${nhan} ${d.scrollHeight}>${d.clientHeight}: ${d.textContent.slice(0, 40)}`);
          });
        });
        console.log(`DAY ${nhan} ${Math.round(day)}`);
      }
      continueRender(h);
    });
  }, [frame, nhan]);
  return (
    <div data-khung ref={ref} style={{ position: "absolute", inset: 0 }}>
      {children}
    </div>
  );
};

const canh = (bai: Bai, i: number): SceneRenderer => ({ words, speechFrames }) => {
  const c = bai.canh[i];
  const w: W = (m) => {
    if (m === "0") return 0;
    const p = c.moc[m];
    if (!p) throw new Error(`Bài ${bai.ma} cảnh ${i + 1}: không có mốc {${m}}`);
    const x = words[p[0]];
    if (!x || x.text !== p[1]) throw new Error(`Bài ${bai.ma} cảnh ${i + 1}: mốc {${m}} chờ từ "${p[1]}", giọng có "${x?.text}"; chạy lại soan_bai.py và đọc lại giọng`);
    return Math.round((x.startMs / 1000) * 30);
  };
  const ctx: Ctx = { w, speech: speechFrames, bieuDo: bai.bieuDo, dai: bai.dai, cot: !!c.phai, z: c.phong ?? 1 };
  const ve = (ks: Khoi[]) => ks.map((b, k) => <VeKhoi key={k} b={b} ctx={ctx} />);
  return (
    <DoTran nhan={`${bai.ma} c${i + 1}`}>
      <BpTitle kicker={PARTS_WYCKOFF[c.phan]} title={c.ten} />
      {c.phai ? <TwoCol left={<Cot z={ctx.z}>{ve(c.trai)}</Cot>} right={<Cot z={ctx.z}>{ve(c.phai)}</Cot>} /> : <Full gap={22}><Cot z={ctx.z} gap={22}>{ve(c.trai)}</Cot></Full>}
    </DoTran>
  );
};

export const baiKichBan = (bai: Bai): React.FC<LessonProps> =>
  bpLesson({
    badge: `Phương pháp Wyckoff · Bài ${bai.ma}`,
    partNames: PARTS_WYCKOFF,
    parts: Object.fromEntries(bai.canh.map((c, i) => [`scene${i + 1}`, c.phan])),
    host: Object.fromEntries(bai.canh.map((c, i) => [`scene${i + 1}`, c.host as unknown as AIHostCue[]])),
    renderers: Object.fromEntries(bai.canh.map((_, i) => [`scene${i + 1}`, canh(bai, i)])),
  });
