import React from "react";
import { PAPER } from "../../paper/look";

/**
 * Biểu đồ nến chuyên nghiệp cho video (SVG, tất định theo khung hình, không đọc thời gian thực): nến Nhật, khối lượng
 * đồng bộ từng nến kèm MA20 khối lượng, trục giá bên phải, ngày giao dịch, lưới mờ, nhãn giá hiện tại, crosshair, vùng
 * hỗ trợ/kháng cự bán trong suốt, điểm MUA, đường giá vốn và lãi/lỗ tính từ dữ liệu.
 *
 * Phát lại thị trường: `replay` là số phiên đã hiện (số thực). Phần lẻ là phiên đang hình thành: giá chạy theo đường
 * trong phiên (mở → râu → râu → đóng), thân, râu và khối lượng lớn dần và kết thúc đúng OHLCV. Không phiên nào sau
 * `replay` được vẽ hay dùng để co giãn trục, nên không lộ dữ liệu tương lai.
 *
 * Biên độ (`band`, ví dụ 0,07 của HOSE): phiên đóng cửa đúng giá trần (giá đóng phiên trước × (1 + band), làm tròn
 * xuống theo bước giá) tô tím như bảng giá chứng khoán Việt Nam. Không truyền `band` thì không tô (giữ các video cũ).
 * `note` (ví dụ "Dữ liệu mô phỏng") là chú thích nhỏ ở góc trên phải vùng giá.
 *
 * Phong cách giấy Paper2Pro (giấy ngà, mực), không dùng logo hay giao diện của nền tảng biểu đồ nào.
 */

export type Bar = { t: string; o: number; h: number; l: number; c: number; v: number };

export type Scales = {
  x: (i: number) => number;
  y: (p: number) => number;
  yv: (v: number) => number;
  bw: number;
  plot: { left: number; top: number; width: number; height: number; volTop: number; volHeight: number };
};

export type Zone = { lo: number; hi: number; label?: string; color: string; opacity?: number; /** phiên đặt nhãn (mặc định mép trái) */ labelAt?: number };

export type FinancialChartProps = {
  bars: Bar[];
  width: number;
  height: number;
  /** Số phiên đã hiện (số thực). */
  replay: number;
  /** Cửa sổ phiên đang xem (chỉ số thực, có thể vượt số phiên để chừa lề phải). */
  from: number;
  to: number;
  /** Khoảng giá cố định; bỏ trống thì tự co theo các phiên đã hiện trong cửa sổ. */
  pMin?: number;
  pMax?: number;
  volPane?: number;
  ma20?: boolean;
  zones?: Zone[];
  buy?: { index: number; label?: string; opacity?: number };
  /** Giá vốn: vẽ đường giá vốn từ phiên MUA và hộp lãi/lỗ theo giá hiện tại. */
  cost?: { price: number; from: number; opacity?: number };
  crosshair?: { index: number; opacity: number };
  symbol?: string;
  /** Khoảng phiên giữa hai nhãn ngày; bỏ trống thì tự chọn theo độ zoom (5, 10, 20). */
  dateEvery?: number;
  /** Khoảng trống trên cùng của vùng giá dành cho chú giải và hộp lãi/lỗ (px). */
  headroom?: number;
  /** Lớp chú thích (bút, mũi tên) theo tọa độ biểu đồ. */
  annotate?: (s: Scales) => React.ReactNode;
  /** Hiện chú giải OHLC góc trái (mặc định có). */
  legend?: boolean;
  /** Hiện chữ KL và MA20 ở góc vùng khối lượng (mặc định có); tắt khi các cột đầu cao, chữ đè lên cột. */
  volLegend?: boolean;
  /** Làm nổi các phiên (tô nền cột) theo chỉ số → độ đậm 0..1. */
  highlight?: Record<number, number>;
  /** Biên độ dao động (0,07 của HOSE): tô tím phiên đóng cửa ở giá trần. Bỏ trống thì không tô. */
  band?: number;
  /** Chú thích nhỏ góc trên phải vùng giá, ví dụ "Dữ liệu mô phỏng". */
  note?: string;
};

export const UP = "#0F9F74";
export const DOWN = "#D2362B";
/** Màu giá trần trên bảng giá Việt Nam. */
export const CEIL = "#A21CAF";
const CEIL_EDGE = "#7E1587";

/** Bước giá HOSE theo nghìn đồng: 0,01 dưới 10; 0,05 từ 10 tới dưới 50; 0,1 từ 50. */
export const priceStep = (p: number) => (p < 10 ? 0.01 : p < 50 ? 0.05 : 0.1);
/** Giá trần: giá tham chiếu × (1 + band), làm tròn xuống theo bước giá. */
export const ceilingPrice = (ref: number, band = 0.07) => {
  const st = priceStep(ref);
  return Math.round(Math.floor((ref * (1 + band)) / st + 1e-9) * st * 100) / 100;
};
const GRID = "rgba(31,27,22,0.075)";
const AXIS_W = 118;
const DATE_H = 46;
const LEGEND_H = 0;

export const fmtPrice = (p: number) => p.toLocaleString("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmtVol = (v: number) => (v >= 1e6 ? `${(v / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 2 })} tr` : `${Math.round(v / 1000).toLocaleString("vi-VN")} N`);
/** Nhãn ngày trên trục; `t` có dạng "khóa|nhãn" thì dùng thẳng nhãn (nến tuần, nến giờ). */
export const fmtDate = (t: string) => (t.includes("|") ? t.split("|")[1] : `${t.slice(8, 10)}/${t.slice(5, 7)}`);
export const fmtPct = (x: number) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;

/** Phiên `bar` đã chạy được phần `f` (0..1): đường giá trong phiên đi qua hai râu theo thứ tự hợp lý rồi về giá đóng. */
export const partialBar = (bar: Bar, f: number, tickSize = 0.05): Bar => {
  if (f >= 1) return bar;
  const bull = bar.c >= bar.o;
  const pts = bull ? [bar.o, bar.l, bar.h, bar.c] : [bar.o, bar.h, bar.l, bar.c];
  const ts = [0, 0.28, 0.72, 1];
  const at = (u: number) => {
    for (let k = 1; k < ts.length; k++) {
      if (u <= ts[k]) {
        const w = (u - ts[k - 1]) / (ts[k] - ts[k - 1]);
        // gợn nhỏ tất định cho giống giá khớp liên tục, triệt tiêu ở các điểm mốc
        return pts[k - 1] + (pts[k] - pts[k - 1]) * w + Math.sin(w * Math.PI * 3) * Math.sin(w * Math.PI) * (bar.h - bar.l) * 0.06;
      }
    }
    return bar.c;
  };
  const u = Math.max(0, f);
  let h = bar.o;
  let l = bar.o;
  for (let k = 1; k < ts.length && ts[k] <= u; k++) {
    h = Math.max(h, pts[k]);
    l = Math.min(l, pts[k]);
  }
  // giá khớp trong phiên luôn theo bước giá
  const c = Math.round(at(u) / tickSize) * tickSize;
  h = Math.min(bar.h, Math.max(h, c));
  l = Math.max(bar.l, Math.min(l, c));
  const r = (p: number) => Math.round(p * 100) / 100;
  return { t: bar.t, o: bar.o, h: r(h), l: r(l), c: r(c), v: Math.round((bar.v * Math.min(1, u * 1.08)) / 100) * 100 };
};

/** Các phiên đã hiện tới `replay` (phiên cuối có thể đang hình thành). */
export const revealed = (bars: Bar[], replay: number): Bar[] => {
  const n = Math.min(bars.length, Math.floor(replay));
  const out = bars.slice(0, n);
  const f = replay - n;
  if (n < bars.length && f > 0.001) out.push(partialBar(bars[n], f));
  return out;
};

const niceStep = (range: number, target = 6) => {
  const raw = range / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * mag >= raw) return m * mag;
  return 10 * mag;
};

export const FinancialChart: React.FC<FinancialChartProps> = ({
  bars,
  width,
  height,
  replay,
  from,
  to,
  pMin,
  pMax,
  volPane = 0.24,
  ma20 = true,
  zones = [],
  buy,
  cost,
  crosshair,
  symbol = "Mã minh họa · 1D",
  dateEvery: dateEveryProp,
  headroom = 150,
  annotate,
  highlight = {},
  legend = true,
  volLegend = true,
  band,
  note,
}) => {
  const shown = revealed(bars, replay);
  const last = shown[shown.length - 1];
  const plot = { left: 0, top: LEGEND_H, width: width - AXIS_W, height: 0, volTop: 0, volHeight: 0 };
  const body = height - DATE_H - LEGEND_H;
  plot.height = body * (1 - volPane) - 10;
  plot.volTop = plot.top + plot.height + 10;
  plot.volHeight = body * volPane;

  const span = to - from;
  const slot = plot.width / span;
  const bw = Math.max(3, slot * 0.68);
  const x = (i: number) => plot.left + (i - from + 0.5) * slot;
  const vis = shown.map((b, i) => ({ b, i })).filter(({ i }) => i >= Math.floor(from) - 1 && i <= Math.ceil(to));

  // trục giá: tự co theo các phiên đã hiện trong cửa sổ (không nhìn dữ liệu tương lai)
  let lo = pMin ?? Math.min(...vis.map(({ b }) => b.l));
  let hi = pMax ?? Math.max(...vis.map(({ b }) => b.h));
  if (!isFinite(lo) || !isFinite(hi)) {
    lo = 0;
    hi = 1;
  }
  if (pMin === undefined || pMax === undefined) {
    const pad = (hi - lo) * 0.1 + 0.05;
    lo -= pad;
    hi += pad;
  }
  const y = (p: number) => plot.top + headroom + ((hi - p) / (hi - lo)) * (plot.height - headroom);
  const dateEvery = dateEveryProp ?? [5, 10, 20].find((k) => k * slot >= 100) ?? 20;
  const vMax = Math.max(1, ...vis.map(({ b }) => b.v)) * 1.12;
  const yv = (v: number) => plot.volTop + plot.volHeight - (v / vMax) * plot.volHeight;
  const s: Scales = { x, y, yv, bw, plot };

  // số vạch theo chiều cao vùng giá: cách nhau tối thiểu khoảng 44 px để chữ trục không dính nhau
  const step = niceStep(hi - lo, Math.max(2, Math.min(6, Math.floor((plot.height - headroom) / 44))));
  const ticks: number[] = [];
  for (let p = Math.ceil(lo / step) * step; p <= hi; p += step) ticks.push(Math.round(p * 100) / 100);

  const ma = (i: number) => {
    const a = Math.max(0, i - 19);
    const seg = shown.slice(a, i + 1);
    return seg.length >= 10 ? seg.reduce((t, b) => t + b.v, 0) / seg.length : null;
  };
  const maPts = vis.map(({ i }) => ({ i, m: ma(i) })).filter((p) => p.m !== null) as { i: number; m: number }[];

  /** Màu phiên thứ i: tím nếu đóng cửa ở giá trần (khi có `band`), xanh tăng, đỏ giảm. */
  const isCeil = (i: number) => band !== undefined && i > 0 && i < shown.length && shown[i].c >= ceilingPrice(shown[i - 1].c, band) - 1e-6;
  const colorOf = (b: Bar, i: number) => (isCeil(i) ? CEIL : b.c >= b.o ? UP : DOWN);
  const prevClose = shown.length > 1 ? shown[shown.length - 2].c : last?.o;
  const lastUp = last ? last.c >= (prevClose ?? last.o) : true;
  const font = PAPER.body;
  const cross = crosshair && crosshair.opacity > 0 && crosshair.index < shown.length ? { b: shown[crosshair.index], i: crosshair.index, o: crosshair.opacity } : null;
  const legendBar = cross?.b ?? last;
  const legendPrev = cross ? shown[cross.i - 1] : shown[shown.length - 2];
  const legendChg = legendBar && legendPrev ? (legendBar.c / legendPrev.c - 1) * 100 : 0;
  const pnl = cost && last && shown.length - 1 >= cost.from ? (last.c / cost.price - 1) * 100 : null;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible", fontFamily: font }}>
      <defs>
        <clipPath id="fc-plot">
          <rect x={plot.left} y={plot.top} width={plot.width} height={plot.height} />
        </clipPath>
        <clipPath id="fc-vol">
          <rect x={plot.left} y={plot.volTop} width={plot.width} height={plot.volHeight} />
        </clipPath>
      </defs>
      {/* lưới */}
      {ticks.map((p) => (
        <line key={p} x1={plot.left} x2={plot.width} y1={y(p)} y2={y(p)} stroke={GRID} strokeWidth={2} />
      ))}
      {bars.map((b, i) =>
        i % dateEvery === 0 && i >= from && i <= to ? <line key={b.t} x1={x(i)} x2={x(i)} y1={plot.top} y2={plot.volTop + plot.volHeight} stroke={GRID} strokeWidth={2} /> : null,
      )}
      <line x1={plot.left} x2={plot.width} y1={plot.volTop - 5} y2={plot.volTop - 5} stroke="rgba(31,27,22,0.18)" strokeWidth={2} />
      {/* vùng hỗ trợ / kháng cự */}
      <g clipPath="url(#fc-plot)">
        {zones.map((z, k) => (
          <g key={k} opacity={z.opacity ?? 1}>
            <rect x={plot.left} y={y(z.hi)} width={plot.width} height={Math.max(3, y(z.lo) - y(z.hi))} fill={z.color} opacity={0.16} />
            <line x1={plot.left} x2={plot.width} y1={y(z.hi)} y2={y(z.hi)} stroke={z.color} strokeWidth={2} strokeDasharray="10 8" opacity={0.7} />
            <line x1={plot.left} x2={plot.width} y1={y(z.lo)} y2={y(z.lo)} stroke={z.color} strokeWidth={2} strokeDasharray="10 8" opacity={0.7} />
            {z.label ? (
              <text x={z.labelAt !== undefined ? x(z.labelAt) : plot.left + 14} y={y(z.hi) - 12} textAnchor={z.labelAt !== undefined ? "middle" : "start"} fontSize={26} fontWeight={700} fill={z.color}>
                {z.label}
              </text>
            ) : null}
          </g>
        ))}
        {/* nền nổi bật các phiên */}
        {Object.entries(highlight).map(([k, o]) => (o > 0 && +k < shown.length ? <rect key={k} x={x(+k) - slot / 2} y={plot.top} width={slot} height={plot.height} fill={PAPER.marker} opacity={0.35 * o} /> : null))}
        {/* nến */}
        {vis.map(({ b, i }) => {
          const up = b.c >= b.o;
          const col = colorOf(b, i);
          const edge = col === CEIL ? CEIL_EDGE : up ? "#0B7A59" : "#A82A21";
          const top = y(Math.max(b.o, b.c));
          const h = Math.max(2, y(Math.min(b.o, b.c)) - top);
          return (
            <g key={i}>
              <line x1={x(i)} x2={x(i)} y1={y(b.h)} y2={y(b.l)} stroke={col} strokeWidth={Math.max(2, bw * 0.14)} strokeLinecap="round" />
              <rect x={x(i) - bw / 2} y={top} width={bw} height={h} fill={col} stroke={edge} strokeWidth={1.5} rx={1.5} />
            </g>
          );
        })}
        {/* đường giá vốn */}
        {cost && last && shown.length - 1 >= cost.from ? (
          <g opacity={cost.opacity ?? 1}>
            <line x1={x(cost.from) - slot / 2} x2={plot.width} y1={y(cost.price)} y2={y(cost.price)} stroke={UP} strokeWidth={3} strokeDasharray="4 7" strokeLinecap="round" />
          </g>
        ) : null}
        {/* giá hiện tại */}
        {last ? <line x1={plot.left} x2={plot.width} y1={y(last.c)} y2={y(last.c)} stroke={lastUp ? UP : DOWN} strokeWidth={1.8} strokeDasharray="3 6" opacity={0.8} /> : null}
      </g>
      {/* khối lượng */}
      <g clipPath="url(#fc-vol)">
        {vis.map(({ b, i }) => (
          <rect key={i} x={x(i) - bw / 2} y={yv(b.v)} width={bw} height={plot.volTop + plot.volHeight - yv(b.v)} fill={colorOf(b, i)} opacity={0.5} />
        ))}
        {ma20 && maPts.length > 1 ? <polyline points={maPts.map((p) => `${x(p.i)},${yv(p.m)}`).join(" ")} fill="none" stroke={PAPER.blue} strokeWidth={3} opacity={0.85} /> : null}
      </g>
      {volLegend ? (
        <text x={plot.left + 12} y={plot.volTop + 28} fontSize={24} fontWeight={700} fill={PAPER.inkSoft}>
          KL {last ? fmtVol(last.v) : ""}
          {ma20 && maPts.length ? <tspan fill={PAPER.blue}>{`   MA20 ${fmtVol(maPts[maPts.length - 1].m)}`}</tspan> : null}
        </text>
      ) : null}
      {/* trục giá bên phải */}
      <line x1={plot.width} x2={plot.width} y1={plot.top} y2={plot.volTop + plot.volHeight} stroke="rgba(31,27,22,0.25)" strokeWidth={2} />
      {ticks.map((p) => (
        <text key={p} x={plot.width + 12} y={y(p) + 9} fontSize={26} fontWeight={600} fill={PAPER.inkSoft} style={{ fontVariantNumeric: "tabular-nums" }}>
          {fmtPrice(p)}
        </text>
      ))}
      {/* ngày giao dịch; bỏ nhãn đầu khi đẩy vào mép trái làm nó dính nhãn kế tiếp */}
      {bars.map((b, i) =>
        i % dateEvery === 0 && i >= from && i <= to && i < shown.length && !(x(i) < 34 && x(i + dateEvery) < 122) ? (
          <text key={b.t} x={Math.max(34, x(i))} y={height - 12} textAnchor="middle" fontSize={24} fontWeight={600} fill={PAPER.inkSoft}>
            {fmtDate(b.t)}
          </text>
        ) : null,
      )}
      {/* điểm MUA */}
      {buy && buy.index < shown.length ? (
        <g opacity={buy.opacity ?? 1} transform={`translate(${x(buy.index)} ${y(shown[buy.index].l) + 16})`}>
          <path d="M0 0 L16 26 L-16 26 Z" fill={UP} />
          <rect x={-42} y={30} width={84} height={40} rx={8} fill={UP} stroke={PAPER.sheet} strokeWidth={3} />
          <text y={60} textAnchor="middle" fontSize={26} fontWeight={800} fill="#fff">
            {buy.label ?? "MUA"}
          </text>
        </g>
      ) : null}
      {/* nhãn giá vốn trên trục */}
      {cost && last && shown.length - 1 >= cost.from ? (
        <g opacity={cost.opacity ?? 1}>
          <rect x={plot.width + 2} y={y(cost.price) - 19} width={AXIS_W - 4} height={38} rx={6} fill={PAPER.sheet} stroke={UP} strokeWidth={3} />
          <text x={plot.width + AXIS_W / 2} y={y(cost.price) + 9} textAnchor="middle" fontSize={25} fontWeight={800} fill={UP}>
            {fmtPrice(cost.price)}
          </text>
        </g>
      ) : null}
      {/* nhãn giá hiện tại */}
      {last ? (
        <g>
          <rect x={plot.width + 2} y={y(last.c) - 21} width={AXIS_W - 4} height={42} rx={6} fill={isCeil(shown.length - 1) ? CEIL : lastUp ? UP : DOWN} />
          <text x={plot.width + AXIS_W / 2} y={y(last.c) + 10} textAnchor="middle" fontSize={27} fontWeight={800} fill="#fff" style={{ fontVariantNumeric: "tabular-nums" }}>
            {fmtPrice(last.c)}
          </text>
        </g>
      ) : null}
      {/* crosshair */}
      {cross ? (
        <g opacity={cross.o}>
          <line x1={x(cross.i)} x2={x(cross.i)} y1={plot.top} y2={plot.volTop + plot.volHeight} stroke={PAPER.ink} strokeWidth={2} strokeDasharray="6 6" />
          <line x1={plot.left} x2={plot.width} y1={y(cross.b.c)} y2={y(cross.b.c)} stroke={PAPER.ink} strokeWidth={2} strokeDasharray="6 6" />
          <rect x={x(cross.i) - 54} y={height - DATE_H + 2} width={108} height={40} rx={6} fill={PAPER.ink} />
          <text x={x(cross.i)} y={height - 13} textAnchor="middle" fontSize={24} fontWeight={700} fill={PAPER.sheet}>
            {fmtDate(cross.b.t)}
          </text>
        </g>
      ) : null}
      {/* chú giải góc trái: mã, OHLC, khối lượng */}
      {legend && legendBar ? (
        <g>
          <text x={plot.left + 12} y={plot.top + 34} fontSize={26} fontWeight={700} fill={PAPER.ink}>
            {symbol}
            <tspan dx={14} fill={PAPER.inkSoft} fontWeight={600}>
              O
            </tspan>
            <tspan fill={legendChg >= 0 ? UP : DOWN}>{` ${fmtPrice(legendBar.o)} `}</tspan>
            <tspan fill={PAPER.inkSoft} fontWeight={600}>
              H
            </tspan>
            <tspan fill={legendChg >= 0 ? UP : DOWN}>{` ${fmtPrice(legendBar.h)}`}</tspan>
          </text>
          <text x={plot.left + 12} y={plot.top + 68} fontSize={26} fontWeight={700} fill={PAPER.inkSoft}>
            L<tspan fill={legendChg >= 0 ? UP : DOWN}>{` ${fmtPrice(legendBar.l)} `}</tspan>C<tspan fill={legendChg >= 0 ? UP : DOWN}>{` ${fmtPrice(legendBar.c)} (${fmtPct(legendChg)})`}</tspan>
            <tspan dx={14}>{fmtDate(legendBar.t)}</tspan>
          </text>
        </g>
      ) : null}
      {note ? (
        <text x={plot.width - 12} y={plot.top + 32} textAnchor="end" fontSize={22} fontWeight={600} fontStyle="italic" fill={PAPER.inkSoft} stroke={PAPER.sheet} strokeWidth={6} paintOrder="stroke">
          {note}
        </text>
      ) : null}
      {/* lãi / lỗ theo giá vốn */}
      {pnl !== null && cost ? (
        <g opacity={cost.opacity ?? 1} transform={`translate(${plot.left + 12} ${plot.top + 88})`}>
          <rect width={330} height={58} rx={10} fill={pnl >= 0 ? UP : DOWN} />
          <text x={16} y={40} fontSize={30} fontWeight={800} fill="#fff" style={{ fontVariantNumeric: "tabular-nums" }}>
            {`Lãi/lỗ ${fmtPct(pnl)}`}
          </text>
        </g>
      ) : null}
      <defs>
        <clipPath id="fc-annot">
          <rect x={plot.left} y={-200} width={plot.width} height={height + 400} />
        </clipPath>
      </defs>
      {annotate ? <g clipPath="url(#fc-annot)">{annotate(s)}</g> : null}
    </svg>
  );
};

/** Khoảng giá tự co của `FinancialChart` (cùng cách tính) để bên gọi nội suy khi zoom. */
export const autoRange = (bars: Bar[], replay: number, from: number, to: number): [number, number] => {
  const vis = revealed(bars, replay).filter((_, i) => i >= Math.floor(from) - 1 && i <= Math.ceil(to));
  const lo = Math.min(...vis.map((b) => b.l));
  const hi = Math.max(...vis.map((b) => b.h));
  const pad = (hi - lo) * 0.1 + 0.05;
  return [lo - pad, hi + pad];
};
