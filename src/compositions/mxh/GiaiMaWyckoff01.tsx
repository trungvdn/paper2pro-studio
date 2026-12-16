import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { PAPER } from "../../paper/look";
import {
  Hand,
  InkPath,
  Marker,
  Sheet,
  Stamp,
  useImpact,
  usePop,
} from "../../paper/kit";
import { Sfx, Splatter, WordCaption, useCue } from "../../paper/scene";
import { makeSeries } from "./dola/kit";
import type { SeriesVideoProps } from "./dola/kit";
import {
  SafeCaption,
  SafeSource,
  TitleBand,
  Top,
  fade,
  makePage,
  useGrow,
} from "./s1kit";
import { ExampleTag, useCounter } from "./s1story";
import {
  Bar,
  DOWN,
  FinancialChart,
  Scales,
  fmtPrice,
} from "../../components/chart/FinancialChart";
import EFFORT from "../../../public/mxh/giai-ma-wyckoff-01/data/no-luc-ket-qua.json";
import QUESTION from "../../../public/mxh/giai-ma-wyckoff-01/data/cau-hoi.json";

/**
 * Giải mã Wyckoff, tập 01: "Có 10.000 tỷ vẫn khó mua cổ phiếu?" (Composite Man), 9:16, khoảng 63 giây, TikTok.
 *
 * Dựng theo skill `/video-so-tay` và khuôn TikTok của `docs/tiktok-series.md`, chép cấu trúc `S1Tap4.tsx`: trang
 * `makePage` (logo, nhãn tập dời xuống dưới thanh trạng thái và hàng "Following | For You", nội dung dời theo), khung 0
 * có hình minh họa phía trên và dải xanh ngọc `TitleBand` ở nửa dưới, đầu trang `Top`, phụ đề viết tay `SafeCaption`,
 * dòng nguồn `SafeSource`, nội dung trong x 100..900 (tránh cột nút bên phải), lật trang (`makeSeries`), nhạc nền tự
 * soạn (`nhac_nen.py`, volume 0,6). Biểu đồ, cột, giá chạy thì không có hiệu ứng âm thanh.
 *
 * Trang: 1 Hook 10 triệu và 10.000 tỷ · 2 Nhập vai quản lý quỹ · 3 Bài toán thanh khoản 40 phiên · 4 Lệnh lớn quét bảng giá ·
 * 5 Vỡ lẽ: người bán và tổ chức cần nhau · 6 Composite Man · 7 Price, Volume, Result · 8 Câu hỏi A/B/C.
 *
 * Nội dung: `docs/wyckoff/chapter-02-composite-man.md` (2.1, 2.2, 2.3, 2.7, 2.21), đối chiếu ở
 * `scripts/mxh/giai-ma-wyckoff-01/kich-ban.md`. Bảng giá và biểu đồ là số minh họa (mã DEMO, `ohlcv.py`).
 *
 * `MXH-GiaiMaWyckoff01`: video. `MXH-GiaiMaWyckoff01-Mau`: từng trang không có giọng.
 */

const DIR = "mxh/giai-ma-wyckoff-01";
const Page = makePage(1, "Giải mã Wyckoff · Tập 1");
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const vi = (n: number, d = 0) =>
  n.toLocaleString("vi-VN", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
const NUM = { fontVariantNumeric: "tabular-nums" } as const;
const INK = {
  stroke: PAPER.ink,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

/** Mờ nội dung xuống 0,08 khi mộc đè lên (quy ước Sổ tay). */
const useDim = (at: number) =>
  interpolate(useCurrentFrame(), [at + 3, at + 12], [1, 0.08], clamp);

/** Tờ giấy trắng có băng dính, rơi xuống ở `at`. */
const Card: React.FC<{
  at: number;
  x: number;
  y: number;
  w: number;
  h?: number;
  rotate?: number;
  children?: React.ReactNode;
  pad?: string;
}> = ({ at, x, y, w, h, rotate = -0.6, children, pad = "26px 30px" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <Sheet at={at} rotate={rotate} style={{ padding: pad, height: h }}>
      {children}
    </Sheet>
  </div>
);

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontFamily: PAPER.body,
      fontWeight: 700,
      fontSize: 26,
      color: PAPER.inkSoft,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

const PenRing: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  p: number;
  color?: string;
}> = ({ cx, cy, rx, ry, p, color = PAPER.red }) => (
  <InkPath
    d={`M${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx * 0.98} ${cy - ry * 0.25}`}
    progress={p}
    color={color}
    width={6}
  />
);

const StickyNote: React.FC<{
  at: number;
  x: number;
  y: number;
  w: number;
  rotate?: number;
  size?: number;
  children: React.ReactNode;
}> = ({ at, x, y, w, rotate = 1, size = 40, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <Sheet
      at={at - 3}
      rotate={rotate}
      color={PAPER.sticky}
      tape={false}
      style={{ padding: "12px 18px", textAlign: "center" }}
    >
      <Hand size={size} color={PAPER.ink} style={{ lineHeight: 1.1 }}>
        {children}
      </Hand>
    </Sheet>
  </div>
);

/* ---------------------------------------------------------------------------------------------------------------- */
/* Hình vẽ tay                                                                                                       */
/* ---------------------------------------------------------------------------------------------------------------- */

const Bundle: React.FC<{ x: number; y: number; w?: number }> = ({
  x,
  y,
  w = 200,
}) => (
  <g transform={`translate(${x} ${y})`} filter="url(#ink-line)">
    <rect
      x={-w / 2}
      y={0}
      width={w}
      height={44}
      rx={6}
      fill="#8CC4A4"
      {...INK}
    />
    <line
      x1={-w / 2 + 8}
      x2={w / 2 - 8}
      y1={15}
      y2={15}
      stroke="#5E9C7C"
      strokeWidth={3}
    />
    <line
      x1={-w / 2 + 8}
      x2={w / 2 - 8}
      y1={29}
      y2={29}
      stroke="#5E9C7C"
      strokeWidth={3}
    />
    <rect
      x={-20}
      y={-2}
      width={40}
      height={48}
      rx={3}
      fill="#F3E3B3"
      {...INK}
      strokeWidth={3}
    />
  </g>
);

const Person: React.FC<{
  x: number;
  y: number;
  color: string;
  s?: number;
  bob?: number;
}> = ({ x, y, color, s = 1, bob = 0 }) => (
  <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
    <g filter="url(#ink-line)">
      <path
        d="M-46 120 C-46 64 -30 44 0 44 C30 44 46 64 46 120 Z"
        fill={color}
        {...INK}
      />
      <circle cx={0} cy={14} r={28} fill="#F4D9B8" {...INK} />
      <rect
        x={-30}
        y={64}
        width={60}
        height={44}
        rx={4}
        fill={PAPER.sticky}
        {...INK}
        strokeWidth={3}
      />
    </g>
    <circle cx={-9} cy={12} r={3} fill={PAPER.ink} />
    <circle cx={9} cy={12} r={3} fill={PAPER.ink} />
    <text
      x={0}
      y={95}
      textAnchor="middle"
      fontFamily={PAPER.body}
      fontWeight={800}
      fontSize={22}
      fill={PAPER.ink}
    >
      CP
    </text>
  </g>
);

const FundBuilding: React.FC<{ w?: number }> = ({ w = 260 }) => (
  <svg
    width={w}
    height={w * 0.95}
    viewBox="0 0 300 285"
    style={{ overflow: "visible" }}
  >
    <g filter="url(#ink-line)">
      <path d="M20 90 L150 20 L280 90 Z" fill="#CFE5DC" {...INK} />
      <rect x={30} y={92} width={240} height={18} fill={PAPER.sheet} {...INK} />
      {[50, 105, 165, 220].map((x) => (
        <rect
          key={x}
          x={x}
          y={112}
          width={30}
          height={130}
          fill={PAPER.sheet}
          {...INK}
        />
      ))}
      <rect
        x={20}
        y={242}
        width={260}
        height={18}
        fill={PAPER.sheet}
        {...INK}
      />
      <rect x={6} y={260} width={288} height={18} fill={PAPER.sheet} {...INK} />
    </g>
    <text
      x={150}
      y={78}
      textAnchor="middle"
      fontFamily={PAPER.body}
      fontWeight={800}
      fontSize={30}
      fill={PAPER.green}
    >
      QUỸ
    </text>
  </svg>
);

const Badge: React.FC<{ w?: number }> = ({ w = 320 }) => (
  <svg
    width={w}
    height={(w * 470) / 380}
    viewBox="0 0 380 470"
    style={{ overflow: "visible" }}
  >
    <path
      d="M150 -60 L180 40 M230 -60 L200 40"
      stroke={PAPER.blue}
      strokeWidth={10}
      strokeLinecap="round"
    />
    <rect
      x={160}
      y={26}
      width={60}
      height={30}
      rx={6}
      fill="#B9B2A3"
      {...INK}
    />
    <rect
      x={20}
      y={50}
      width={340}
      height={410}
      rx={24}
      fill={PAPER.sheet}
      {...INK}
      strokeWidth={5}
    />
    <path
      d="M44 52 H336 A22 22 0 0 1 358 74 V120 H22 V74 A22 22 0 0 1 44 52 Z"
      fill={PAPER.teal}
    />
    <text
      x={190}
      y={98}
      textAnchor="middle"
      fontFamily={PAPER.body}
      fontWeight={800}
      fontSize={28}
      fill="#fff"
      letterSpacing="0.06em"
    >
      NHÀ QUẢN LÝ QUỸ
    </text>
    <circle cx={190} cy={210} r={62} fill="#E7DFCF" {...INK} />
    <circle cx={190} cy={190} r={26} fill="#F4D9B8" {...INK} />
    <path
      d="M146 254 C150 226 168 218 190 218 C212 218 230 226 234 254"
      fill={PAPER.blue}
      {...INK}
    />
    <text
      x={190}
      y={330}
      textAnchor="middle"
      fontFamily={PAPER.serif}
      fontWeight={900}
      fontSize={60}
      fill={PAPER.ink}
    >
      BẠN
    </text>
    <text
      x={190}
      y={380}
      textAnchor="middle"
      fontFamily={PAPER.body}
      fontWeight={700}
      fontSize={26}
      fill={PAPER.inkSoft}
    >
      Vốn quản lý
    </text>
    <text
      x={190}
      y={425}
      textAnchor="middle"
      fontFamily={PAPER.body}
      fontWeight={800}
      fontSize={36}
      fill={PAPER.green}
    >
      10.000 tỷ đồng
    </text>
  </svg>
);

const Bulb: React.FC<{ glow: number; w?: number }> = ({ glow, w = 110 }) => (
  <svg
    width={w}
    height={(w * 170) / 130}
    viewBox="0 0 130 170"
    style={{ overflow: "visible" }}
  >
    {[0, 1, 2, 3, 4].map((k) => {
      const a = (-160 + k * 35) * (Math.PI / 180);
      return (
        <line
          key={k}
          x1={65 + Math.cos(a) * 70}
          y1={62 + Math.sin(a) * 70}
          x2={65 + Math.cos(a) * (88 + 8 * glow)}
          y2={62 + Math.sin(a) * (88 + 8 * glow)}
          stroke={PAPER.ink}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={glow}
        />
      );
    })}
    <path
      d="M65 6 C30 6 12 32 12 60 C12 84 30 96 38 112 L92 112 C100 96 118 84 118 60 C118 32 100 6 65 6 Z"
      fill={`rgba(255,207,51,${0.35 + 0.6 * glow})`}
      {...INK}
      strokeWidth={5}
    />
    <rect
      x={40}
      y={114}
      width={50}
      height={16}
      rx={3}
      fill="#B9B2A3"
      {...INK}
    />
    <rect
      x={44}
      y={132}
      width={42}
      height={14}
      rx={3}
      fill="#B9B2A3"
      {...INK}
    />
  </svg>
);

const COLORS = [
  "#0F766E",
  "#1F4E8C",
  "#D97706",
  "#178F72",
  "#9B4D96",
  "#8A5A3B",
];
const CompositeFigure: React.FC<{ fill: number; w?: number }> = ({
  fill,
  w = 240,
}) => (
  <svg
    width={w}
    height={(w * 470) / 300}
    viewBox="0 0 300 470"
    style={{ overflow: "visible" }}
  >
    <defs>
      <clipPath id="cm-coat">
        <path d="M40 470 C40 300 70 236 150 236 C230 236 260 300 260 470 Z" />
      </clipPath>
    </defs>
    <path
      d="M40 470 C40 300 70 236 150 236 C230 236 260 300 260 470 Z"
      fill="#D8D0BF"
    />
    <g clipPath="url(#cm-coat)">
      {COLORS.map((c, i) => (
        <rect
          key={c}
          x={40 + i * (220 / 6)}
          y={470 - 240 * Math.min(1, Math.max(0, fill * 1.4 - i * 0.08))}
          width={220 / 6 + 1}
          height={240}
          fill={c}
        />
      ))}
    </g>
    <g filter="url(#ink-line)">
      <path
        d="M40 470 C40 300 70 236 150 236 C230 236 260 300 260 470 Z"
        fill="none"
        {...INK}
        strokeWidth={6}
      />
      <path
        d="M150 236 L128 300 L150 330 L172 300 Z"
        fill={PAPER.sheet}
        {...INK}
      />
      <circle
        cx={150}
        cy={170}
        r={58}
        fill="#F4D9B8"
        {...INK}
        strokeWidth={6}
      />
    </g>
    <circle cx={130} cy={168} r={5} fill={PAPER.ink} />
    <circle cx={170} cy={168} r={5} fill={PAPER.ink} />
    <path d="M132 196 Q150 206 168 196" fill="none" {...INK} />
    <rect x={92} y={104} width={116} height={20} rx={6} fill={PAPER.ink} />
    <rect x={108} y={20} width={84} height={90} rx={8} fill={PAPER.ink} />
    <rect x={108} y={80} width={84} height={14} fill={PAPER.red} />
  </svg>
);

/* 1. Hook: 10 triệu và 10.000 tỷ ------------------------------------------------------------------------------- */

/** Lệnh mua nhỏ trong thẻ tài khoản: `ok` = khớp ngay (xanh), ngược lại chờ khớp 0% (đỏ). */
const OrderSlip: React.FC<{ at: number; ok: boolean }> = ({ at, ok }) => {
  const frame = useCurrentFrame();
  const p = usePop(at, 13);
  const grow = useGrow(at + 4, 10);
  const fillP = ok ? grow : 0;
  const dots = ".".repeat(1 + (Math.floor(frame / 6) % 3));
  return (
    <div
      style={{
        marginTop: 18,
        padding: "12px 16px",
        border: `4px solid ${PAPER.ink}`,
        borderRadius: 14,
        background: PAPER.sheet,
        opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * 60}px) rotate(${ok ? -1 : 1}deg)`,
        ...NUM,
      }}
    >
      <span
        style={{
          fontFamily: PAPER.body,
          fontWeight: 800,
          fontSize: 26,
          color: "#fff",
          background: PAPER.green,
          padding: "3px 12px",
          borderRadius: 8,
        }}
      >
        LỆNH MUA
      </span>
      <div
        style={{
          fontFamily: PAPER.body,
          fontWeight: 800,
          fontSize: 34,
          color: ok ? PAPER.green : PAPER.red,
          marginTop: 8,
          whiteSpace: "nowrap",
        }}
      >
        {ok ? "✓ Khớp ngay" : `Chờ khớp${dots}`}
      </div>
      <div
        style={{
          height: 16,
          borderRadius: 8,
          border: `3px solid ${PAPER.ink}`,
          background: PAPER.paper,
          marginTop: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${fillP * 100}%`,
            height: "100%",
            background: PAPER.green,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: PAPER.body,
          fontWeight: 700,
          fontSize: 24,
          color: PAPER.inkSoft,
          marginTop: 4,
        }}
      >
        Đã khớp:{" "}
        <span style={{ color: ok ? PAPER.green : PAPER.red }}>
          {ok ? Math.round(fillP * 100) : 0}%
        </span>
      </div>
    </div>
  );
};

const Hook: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const nho = cue("10 triệu", 44);
  const khongGap = cue("không gặp", 54);
  const lon = cue("10.000", 92);
  const dauDau = cue("đau đầu", 122);
  const shake = useImpact(dauDau - 1, 12);
  const calm = useGrow(khongGap, 10);
  const big = useGrow(lon - 2, 10);
  const dim = interpolate(frame, [dauDau + 3, dauDau + 12], [1, 0.3], clamp);
  const breathe = 1 + 0.015 * Math.sin(frame / 7);
  return (
    <Page n={1}>
      <AbsoluteFill
        style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}
      >
        {/* người có 10 triệu */}
        <Card
          at={-30}
          x={100}
          y={130}
          w={340}
          rotate={-1.2}
          pad="22px 22px 24px"
        >
          <Label>Nhà đầu tư nhỏ</Label>
          <div
            style={{
              fontFamily: PAPER.serif,
              fontWeight: 900,
              fontSize: 70,
              lineHeight: 1.05,
              color: PAPER.ink,
              marginTop: 6,
              whiteSpace: "nowrap",
              ...NUM,
            }}
          >
            10 triệu
          </div>
          <svg
            width={296}
            height={120}
            style={{ overflow: "visible", display: "block", marginTop: 10 }}
          >
            <g transform="translate(148 30) scale(0.75)">
              <Bundle x={0} y={0} />
            </g>
          </svg>
          <OrderSlip at={nho - 2} ok />
        </Card>
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 760,
            width: 300,
            textAlign: "center",
            opacity: calm,
          }}
        >
          <Hand size={44} color={PAPER.green}>
            không gặp ✓
          </Hand>
        </div>
        {/* người có 10.000 tỷ */}
        <AbsoluteFill style={{ opacity: dim }}>
          <Card
            at={-30}
            x={470}
            y={110}
            w={430}
            rotate={1}
            pad="22px 26px 24px"
          >
            <Label>Quỹ đầu tư lớn</Label>
            <div
              style={{
                fontFamily: PAPER.serif,
                fontWeight: 900,
                fontSize: 78,
                lineHeight: 1.05,
                color: PAPER.ink,
                marginTop: 6,
                whiteSpace: "nowrap",
                display: "inline-block",
                transform: `scale(${(1 + 0.06 * big * Math.sin(Math.min(1, big) * Math.PI)) * breathe})`,
                transformOrigin: "0 70%",
                ...NUM,
              }}
            >
              10.000 tỷ
            </div>
            <svg
              width={378}
              height={170}
              style={{ overflow: "visible", display: "block", marginTop: 6 }}
            >
              {[70, 189, 308].map((x, pi) =>
                [0, 1, 2, 3].map((k) => (
                  <g
                    key={`${pi}-${k}`}
                    transform={`translate(${x + (k % 2 ? 4 : -4)} ${126 - k * 36}) scale(0.55)`}
                  >
                    <Bundle x={0} y={0} />
                  </g>
                )),
              )}
            </svg>
            <OrderSlip at={lon + 4} ok={false} />
          </Card>
        </AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: 412,
            top: 300,
            width: 84,
            height: 84,
            borderRadius: 42,
            background: PAPER.ink,
            color: PAPER.sheet,
            fontFamily: PAPER.serif,
            fontWeight: 900,
            fontSize: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(-8deg)",
          }}
        >
          vs
        </div>
        <Splatter at={dauDau} color={PAPER.red} cx={665} cy={640} />
        <Stamp
          at={dauDau - 1}
          size={84}
          rotate={-7}
          style={{ left: 445, top: 570, width: 440, whiteSpace: "nowrap" }}
        >
          ĐAU ĐẦU
        </Stamp>
        <TitleBand top={990} size={64}>
          Có 10.000 tỷ
          <br />
          vẫn khó mua cổ phiếu?
        </TitleBand>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: "translateY(-260px)" }}>
        <WordCaption />
      </AbsoluteFill>
      <Sfx name="lat-the.wav" at={nho - 2} volume={0.3} />
      <Sfx name="ting.wav" at={khongGap + 2} volume={0.3} />
      <Sfx name="lat-the.wav" at={lon + 4} volume={0.3} />
      <Sfx name="cop.wav" at={dauDau + 3} volume={0.45} />
    </Page>
  );
};

/* 2. Nhập vai ----------------------------------------------------------------------------------------------------- */

const NhapVai: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const quanLy = cue("nhà quản", 25);
  const nhiemVu = cue("nhiệm vụ", 59);
  const tam = cue("80", 85);
  const badge = usePop(4, 11);
  const swing = Math.sin(frame / 9) * 2.4 * Math.exp(-frame / 45);
  const n = useCounter(0, 80, tam - 2, 16);
  return (
    <Page n={2}>
      <Top kicker="Nhập vai" size={84}>
        Bạn là <Marker progress={useGrow(quanLy, 12)}>nhà quản lý quỹ</Marker>
      </Top>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 420,
          transformOrigin: "160px -50px",
          transform: `translateY(${(1 - badge) * -400}px) rotate(${-3 + swing}deg)`,
        }}
      >
        <Badge w={310} />
      </div>
      <StickyNote at={quanLy + 4} x={480} y={440} w={400} rotate={2} size={42}>
        Từ hôm nay, bạn quyết định cho{" "}
        <span style={{ color: PAPER.green }}>10.000 tỷ</span>
      </StickyNote>
      <Card
        at={nhiemVu - 4}
        x={100}
        y={820}
        w={800}
        rotate={0.6}
        pad="16px 30px 20px"
      >
        <Hand size={38} color={PAPER.red}>
          Nhiệm vụ
        </Hand>
        <div
          style={{
            fontFamily: PAPER.serif,
            fontWeight: 900,
            fontSize: 68,
            lineHeight: 1.05,
            color: PAPER.ink,
            letterSpacing: "-0.02em",
            ...NUM,
          }}
        >
          MUA{" "}
          <Marker progress={useGrow(tam, 12)}>{vi(Math.round(n) * 1e6)}</Marker>{" "}
          CP
        </div>
      </Card>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={2} volume={0.3} />
      <Sfx name="lat-the.wav" at={nhiemVu - 4} volume={0.3} />
      <Sfx name="da-quang.wav" at={tam} volume={0.3} />
    </Page>
  );
};

/* 3. Bài toán thanh khoản ----------------------------------------------------------------------------------------- */

const SESS = 40;
const VOL = Array.from({ length: SESS }, (_, k) =>
  Math.min(
    2.9,
    Math.max(
      1.25,
      2 + 0.5 * Math.sin(k * 1.7 + 0.4) + 0.28 * Math.sin(k * 4.3),
    ),
  ),
);
const ThanhKhoan: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const haiTr = cue("2", 65);
  const keCa = cue("kể cả", 102);
  const giuNguyen = cue("giữ nguyên", 172);
  const banVan = cue("bạn vẫn", 192);
  const bonMuoi = cue("40", 213);
  const ganHai = cue("gần hai", 243);
  const reveal = interpolate(frame, [6, haiTr + 8], [0, SESS], clamp);
  const flat = useGrow(giuNguyen, 14);
  const bought = interpolate(frame, [keCa + 2, bonMuoi], [0, SESS], clamp);
  const avgLine = useGrow(haiTr - 2, 12);
  const eq = usePop(banVan - 2, 13);
  const shake = useImpact(ganHai - 1, 12);
  const dim = useDim(ganHai);
  const G = { x: 150, y: 430, w: 700, h: 230 };
  const slot = G.w / SESS;
  const yOf = (v: number) => G.y + G.h - (v / 3.2) * G.h;
  return (
    <Page n={3}>
      <AbsoluteFill
        style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}
      >
        <Top kicker="Bài toán thanh khoản" size={80}>
          Mỗi phiên chỉ{" "}
          <Marker progress={useGrow(haiTr, 12)}>~2 triệu cp</Marker>
        </Top>
        <AbsoluteFill style={{ opacity: dim, transform: "translateY(40px)" }}>
          <Card
            at={2}
            x={100}
            y={350}
            w={800}
            h={480}
            rotate={-0.4}
            pad="20px 30px"
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Label>Khối lượng khớp mỗi phiên</Label>
              <span
                style={{
                  fontFamily: PAPER.body,
                  fontWeight: 800,
                  fontSize: 28,
                  color: PAPER.blue,
                  opacity: avgLine,
                }}
              >
                ≈ 2 triệu
              </span>
            </div>
          </Card>
          <svg
            width={1080}
            height={1920}
            style={{ position: "absolute", inset: 0 }}
          >
            <line
              x1={G.x - 8}
              x2={G.x + G.w + 8}
              y1={G.y + G.h}
              y2={G.y + G.h}
              stroke={PAPER.inkSoft}
              strokeWidth={3}
              opacity={Math.min(1, reveal)}
            />
            {VOL.map((v0, k) => {
              const p = Math.min(1, Math.max(0, reveal - k));
              if (p <= 0) return null;
              const v = lerp(v0, 2, flat) * p;
              const f = Math.min(1, Math.max(0, bought - k));
              const x = G.x + k * slot + slot * 0.18;
              const w = slot * 0.64;
              return (
                <g key={k}>
                  <rect
                    x={x}
                    y={yOf(v)}
                    width={w}
                    height={G.y + G.h - yOf(v)}
                    fill={PAPER.sheet}
                    stroke={PAPER.inkSoft}
                    strokeWidth={2}
                  />
                  {f > 0 ? (
                    <rect
                      x={x}
                      y={yOf(v * f)}
                      width={w}
                      height={G.y + G.h - yOf(v * f)}
                      fill={PAPER.green}
                      opacity={0.85}
                    />
                  ) : null}
                </g>
              );
            })}
            <line
              x1={G.x - 8}
              x2={G.x + G.w + 8}
              y1={yOf(2)}
              y2={yOf(2)}
              stroke={PAPER.blue}
              strokeWidth={3}
              strokeDasharray="10 8"
              opacity={avgLine}
            />
            <text
              x={G.x}
              y={G.y + G.h + 34}
              fontFamily={PAPER.body}
              fontWeight={600}
              fontSize={24}
              fill={PAPER.inkSoft}
              opacity={Math.min(1, reveal)}
            >
              phiên 1
            </text>
            <text
              x={G.x + G.w}
              y={G.y + G.h + 34}
              textAnchor="end"
              fontFamily={PAPER.body}
              fontWeight={600}
              fontSize={24}
              fill={PAPER.inkSoft}
              opacity={reveal / SESS}
            >
              phiên 40
            </text>
          </svg>
          <div
            style={{
              position: "absolute",
              left: 140,
              top: 725,
              width: 720,
              opacity: fade(frame, keCa - 2),
              ...NUM,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: PAPER.body,
                fontWeight: 700,
                fontSize: 30,
                color: PAPER.ink,
              }}
            >
              <span>Phiên {Math.max(1, Math.ceil(bought))}/40</span>
              <span>
                Đã mua{" "}
                <span style={{ color: PAPER.green }}>
                  {Math.round(bought * 2)}
                </span>{" "}
                / 80 triệu
              </span>
            </div>
            <div
              style={{
                height: 20,
                borderRadius: 10,
                border: `3px solid ${PAPER.ink}`,
                background: PAPER.paper,
                marginTop: 8,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(bought / SESS) * 100}%`,
                  height: "100%",
                  background: PAPER.green,
                }}
              />
            </div>
          </div>
          <div
            style={{ position: "absolute", left: 100, width: 800, top: 855 }}
          >
            <Sheet
              at={banVan - 3}
              rotate={-1}
              color={PAPER.sticky}
              tape={false}
              style={{ padding: "10px 20px", textAlign: "center" }}
            >
              <div
                style={{
                  fontFamily: PAPER.serif,
                  fontWeight: 900,
                  fontSize: 52,
                  color: PAPER.ink,
                  ...NUM,
                  transform: `scale(${0.9 + 0.1 * eq})`,
                }}
              >
                80 tr ÷ 2 tr ={" "}
                <span style={{ color: PAPER.red }}>40 phiên</span>
              </div>
            </Sheet>
          </div>
        </AbsoluteFill>
        <Splatter at={ganHai} color={PAPER.red} cx={500} cy={700} seed={2} />
        <Stamp
          at={ganHai - 1}
          size={110}
          rotate={-6}
          style={{ left: 190, top: 590, whiteSpace: "nowrap" }}
        >
          ≈ 2 THÁNG
        </Stamp>
      </AbsoluteFill>
      <SafeSource>
        Tự tính: 80 triệu ÷ 2 triệu cp mỗi phiên, giả định mua trọn khối lượng
        và khối lượng không đổi; 40 phiên ≈ 8 tuần
      </SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={banVan - 3} volume={0.3} />
      <Sfx name="cop.wav" at={ganHai + 3} volume={0.4} />
    </Page>
  );
};

/* 4. Lệnh lớn quét bảng giá --------------------------------------------------------------------------------------- */

/** Dư bán minh họa: giá nghìn đồng (bước 0,1 của HOSE cho giá từ 50 nghìn), khối lượng cổ phiếu. */
const ASKS = [
  { p: 100.0, v: 300_000 },
  { p: 100.3, v: 350_000 },
  { p: 100.7, v: 400_000 },
  { p: 101.2, v: 450_000 },
  { p: 101.8, v: 500_000 },
];
const ORDER = ASKS.reduce((s, a) => s + a.v, 0);
const REF = ASKS[0].p;
const fill = (q: number) => {
  let left = q;
  let cost = 0;
  let last = REF;
  for (const a of ASKS) {
    const take = Math.min(a.v, Math.max(0, left));
    if (take > 0) {
      cost += take * a.p;
      last = a.p;
      left -= take;
    }
  }
  return { last, avg: q > 0 ? cost / q : REF };
};
const fmt1 = (p: number) =>
  p.toLocaleString("vi-VN", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
const pct = (x: number) =>
  `+${x.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
const lot = (x: number) => Math.round(x / 100) * 100;

const AskRow: React.FC<{
  a: (typeof ASKS)[number];
  idx: number;
  ri: number;
  q: number;
}> = ({ a, idx, ri, q }) => {
  const before = ASKS.slice(0, idx).reduce((s, x) => s + x.v, 0);
  const used = Math.min(a.v, Math.max(0, q - before));
  const left = lot(a.v - used);
  const active = used > 0 && left > 0;
  const gone = left <= 0;
  const appear = useGrow(4 + ri * 2, 10);
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        width: 760,
        top: 410 + ri * 58,
        height: 52,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "0 16px",
        borderRadius: 8,
        background: active ? "rgba(255,207,51,0.5)" : "transparent",
        borderBottom: "2px dashed rgba(31,27,22,0.15)",
        opacity: appear * (gone ? 0.45 : 1),
        transform: `translateX(${(1 - appear) * 40}px)`,
        ...NUM,
      }}
    >
      <span
        style={{
          width: 120,
          fontFamily: PAPER.body,
          fontWeight: 800,
          fontSize: 36,
          color: idx === 0 ? PAPER.ink : DOWN,
          textDecoration: gone ? "line-through" : "none",
        }}
      >
        {fmt1(a.p)}
      </span>
      <span
        style={{
          width: 170,
          fontFamily: PAPER.body,
          fontWeight: 700,
          fontSize: 34,
          color: PAPER.ink,
          textAlign: "right",
        }}
      >
        {vi(left)}
      </span>
      <div style={{ flex: 1, height: 24, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            width: `${(a.v / 500_000) * 100}%`,
            background: "rgba(210,54,43,0.12)",
            borderRadius: 6,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            width: `${(left / 500_000) * 100}%`,
            background: "rgba(210,54,43,0.55)",
            borderRadius: 6,
          }}
        />
      </div>
      <span
        style={{
          width: 110,
          fontFamily: PAPER.hand,
          fontSize: 34,
          color: PAPER.green,
          opacity: gone ? 1 : 0,
        }}
      >
        ✓ khớp
      </span>
    </div>
  );
};

const QuetBangGia: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const motLenh = cue("một lệnh", 44);
  const quet = cue("quét", 64);
  const giaVon = cue("giá vốn", 165);
  const order = usePop(motLenh - 3, 13);
  const q = interpolate(frame, [quet, giaVon - 4], [0, ORDER], clamp);
  const { last, avg } = fill(q);
  const done = useGrow(giaVon - 2, 10);
  return (
    <Page n={4}>
      <Top kicker="Mua thật nhanh thì sao?" size={80}>
        Lệnh lớn <Marker progress={useGrow(quet, 12)}>quét bảng giá</Marker>
      </Top>
      <AbsoluteFill style={{ transform: "translateY(40px)" }}>
        <Card
          at={2}
          x={100}
          y={350}
          w={800}
          h={370}
          rotate={-0.4}
          pad="20px 28px"
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Label>Bảng giá · bên bán</Label>
            <span
              style={{
                fontFamily: PAPER.body,
                fontWeight: 600,
                fontSize: 22,
                color: PAPER.inkSoft,
              }}
            >
              nghìn đồng · cổ phiếu
            </span>
          </div>
        </Card>
        {[...ASKS].reverse().map((a, ri) => (
          <AskRow key={a.p} a={a} idx={ASKS.length - 1 - ri} ri={ri} q={q} />
        ))}
        <div
          style={{
            position: "absolute",
            left: 100,
            width: 800,
            top: 740,
            padding: "14px 24px",
            borderRadius: 14,
            background: PAPER.green,
            color: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: PAPER.body,
            fontWeight: 800,
            fontSize: 34,
            opacity: Math.min(1, order * 1.5),
            transform: `translateY(${(1 - order) * 100}px) rotate(-1deg)`,
            boxShadow: "0 14px 24px -12px rgba(10,80,60,0.8)",
            ...NUM,
          }}
        >
          <span>▲ LỆNH MUA {vi(ORDER)} cp</span>
          <span style={{ fontSize: 28, opacity: 0.9 }}>
            còn {vi(lot(ORDER - q))}
          </span>
        </div>
        {[
          { k: "Giá khớp", v: fmt1(last), d: (last / REF - 1) * 100 },
          {
            k: "Giá vốn bình quân",
            v: fmtPrice(avg),
            d: (avg / REF - 1) * 100,
          },
        ].map((c, i) => (
          <div
            key={c.k}
            style={{
              position: "absolute",
              left: 100 + i * 410,
              width: 390,
              top: 845,
              padding: "8px 18px",
              border: `4px solid ${done > 0.5 ? PAPER.red : PAPER.ink}`,
              borderRadius: 14,
              background: PAPER.sheet,
              opacity: fade(frame, quet - 4),
              transform: `rotate(${i ? 1 : -1}deg) scale(${1 + 0.04 * done})`,
              ...NUM,
            }}
          >
            <div
              style={{
                fontFamily: PAPER.body,
                fontWeight: 700,
                fontSize: 24,
                color: PAPER.inkSoft,
              }}
            >
              {c.k}
            </div>
            <div
              style={{
                fontFamily: PAPER.serif,
                fontWeight: 900,
                fontSize: 50,
                color: c.d > 0.05 ? PAPER.red : PAPER.ink,
                lineHeight: 1.05,
              }}
            >
              {c.v}{" "}
              <span style={{ fontSize: 30 }}>
                {c.d > 0.05 ? `▲ ${pct(c.d)}` : ""}
              </span>
            </div>
          </div>
        ))}
        <ExampleTag at={4} style={{ top: 316, left: 700 }}>
          Số minh họa
        </ExampleTag>
      </AbsoluteFill>
      <SafeSource>
        Bảng giá minh họa · tự tính giá vốn bình quân = Σ(giá × khối lượng) ÷
        2.000.000 = 100,91
      </SafeSource>
      <SafeCaption />
      <Sfx name="lat-the.wav" at={motLenh - 3} volume={0.3} />
      <Sfx name="khoanh.wav" at={giaVon} volume={0.35} />
    </Page>
  );
};

/* 5. Vỡ lẽ: hai bên cần nhau --------------------------------------------------------------------------------------- */

const SELLERS = [
  { x: 160, y: 480, c: "#E3A86B" },
  { x: 310, y: 470, c: "#8FB3D9" },
  { x: 235, y: 610, c: "#C98BB9" },
  { x: 140, y: 640, c: "#9CC58F" },
  { x: 350, y: 630, c: "#E8C15A" },
];
const SellerFig: React.FC<{ i: number; flow: number }> = ({ i, flow }) => {
  const frame = useCurrentFrame();
  const s = SELLERS[i];
  const p = useGrow(6 + i * 3, 10);
  return (
    <g opacity={p}>
      <Person
        x={s.x}
        y={s.y + (1 - p) * 40}
        color={s.c}
        s={0.85}
        bob={Math.sin((frame + i * 7) / 6) * 3 * flow}
      />
    </g>
  );
};

const VoLe: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const muonMua = cue("muốn mua", 55);
  const phaiCo = cue("phải có", 102);
  const nguoiBan = cue("người bán cần", 172);
  const toChuc = cue("tổ chức", 213);
  const bulb = usePop(4, 9);
  const flow = useGrow(phaiCo - 4, 10);
  const strip = usePop(muonMua - 4, 13);
  const right = useGrow(phaiCo - 2, 10);
  return (
    <Page n={5}>
      <Top kicker="Và đây là điều vỡ lẽ" size={78}>
        Muốn mua, phải có{" "}
        <Marker progress={useGrow(phaiCo + 6, 12)}>người bán</Marker>
      </Top>
      <AbsoluteFill style={{ transform: "translateY(40px)" }}>
        <div
          style={{
            position: "absolute",
            left: 100,
            width: 800,
            top: 350,
            padding: "12px 24px",
            background: PAPER.sheet,
            borderRadius: 8,
            boxShadow: "0 16px 26px -14px rgba(60,40,10,0.4)",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            fontFamily: PAPER.serif,
            fontWeight: 900,
            fontSize: 46,
            color: PAPER.ink,
            opacity: Math.min(1, strip * 1.5),
            transform: `translateY(${(1 - strip) * 40}px) rotate(-0.6deg)`,
          }}
        >
          <span style={{ color: PAPER.green }}>Mua 80 triệu</span>
          <span style={{ opacity: right }}>=</span>
          <span style={{ color: PAPER.red, opacity: right }}>Bán 80 triệu</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 445,
            top: 450,
            transform: `scale(${bulb})`,
            transformOrigin: "55px 140px",
          }}
        >
          <Bulb glow={(0.6 + 0.4 * Math.sin(frame / 4)) * bulb} w={110} />
        </div>
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          {SELLERS.map((_, i) => (
            <SellerFig key={i} i={i} flow={flow} />
          ))}
          {flow > 0
            ? Array.from({ length: 5 }, (_, k) => {
                const u = ((((frame - phaiCo) / 36 + k / 5) % 1) + 1) % 1;
                const o = Math.sin(u * Math.PI);
                return (
                  <g key={k} opacity={flow * o}>
                    <g
                      transform={`translate(${lerp(440, 600, u)} ${645 - Math.sin(u * Math.PI) * 22})`}
                    >
                      <rect
                        x={-24}
                        y={-17}
                        width={48}
                        height={34}
                        rx={4}
                        fill={PAPER.sticky}
                        {...INK}
                        strokeWidth={3}
                      />
                      <text
                        y={7}
                        textAnchor="middle"
                        fontFamily={PAPER.body}
                        fontWeight={800}
                        fontSize={17}
                        fill={PAPER.ink}
                      >
                        CP
                      </text>
                    </g>
                    <g
                      transform={`translate(${lerp(600, 440, u)} ${735 + Math.sin(u * Math.PI) * 18})`}
                    >
                      <rect
                        x={-28}
                        y={-13}
                        width={56}
                        height={26}
                        rx={4}
                        fill="#8CC4A4"
                        {...INK}
                        strokeWidth={3}
                      />
                      <circle
                        r={6}
                        fill="#F3E3B3"
                        stroke={PAPER.ink}
                        strokeWidth={2}
                      />
                    </g>
                  </g>
                );
              })
            : null}
          <g opacity={flow}>
            <text
              x={520}
              y={610}
              textAnchor="middle"
              fontFamily={PAPER.hand}
              fontSize={32}
              fill={PAPER.inkSoft}
            >
              cổ phiếu →
            </text>
            <text
              x={520}
              y={796}
              textAnchor="middle"
              fontFamily={PAPER.hand}
              fontSize={32}
              fill={PAPER.inkSoft}
            >
              ← tiền
            </text>
          </g>
        </svg>
        <div
          style={{
            position: "absolute",
            left: 630,
            top: 510,
            opacity: fade(frame, 10, 12),
            transform: `translateY(${(1 - fade(frame, 10, 12)) * 40}px)`,
          }}
        >
          <FundBuilding w={260} />
        </div>
        <StickyNote at={nguoiBan} x={100} y={830} w={390} rotate={-1.5}>
          Người bán: cần <span style={{ color: PAPER.red }}>thoát hàng</span>
        </StickyNote>
        <StickyNote at={toChuc} x={510} y={830} w={390} rotate={1.5}>
          Tổ chức: cần <span style={{ color: PAPER.green }}>thanh khoản</span>
        </StickyNote>
      </AbsoluteFill>
      <SafeCaption />
      <Sfx name="ting.wav" at={2} volume={0.3} />
      <Sfx name="lat-the.wav" at={muonMua - 4} volume={0.3} />
      <Sfx name="lat-the.wav" at={nguoiBan - 3} volume={0.3} />
      <Sfx name="lat-the.wav" at={toChuc - 3} volume={0.3} />
    </Page>
  );
};

/* 6. Composite Man ------------------------------------------------------------------------------------------------ */

const INST = [
  "Quỹ ETF",
  "Quỹ hưu trí",
  "Bảo hiểm",
  "Quỹ đầu tư",
  "Ngân hàng đầu tư",
  "Quỹ ngoại",
];
const InstCard: React.FC<{ i: number; merge: number }> = ({ i, merge }) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const pIn = useGrow(4 + i * 3, 10);
  return (
    <div
      style={{
        position: "absolute",
        left: lerp(col ? 510 : 100, 335, merge),
        top: lerp(380 + row * 130, 620, merge),
        width: 330,
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: PAPER.sheet,
        border: `4px solid ${PAPER.ink}`,
        borderRadius: 14,
        boxShadow: "0 12px 20px -12px rgba(60,40,10,0.5)",
        opacity: pIn * (1 - merge),
        transform: `scale(${lerp(1, 0.35, merge)}) rotate(${(i % 3) - 1}deg)`,
      }}
    >
      <div
        style={{
          width: 22,
          height: 50,
          borderRadius: 6,
          background: COLORS[i],
          flexShrink: 0,
        }}
      />
      <div
        style={{
          fontFamily: PAPER.body,
          fontWeight: 800,
          fontSize: 34,
          color: PAPER.ink,
          lineHeight: 1.1,
        }}
      >
        {INST[i]}
      </div>
    </div>
  );
};

const CompositeMan: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const thanhMot = cue("thành một", 52);
  const composite = cue("composite", 100);
  const khongPhai = cue("không phải", 129);
  const maLa = cue("mà là", 172);
  const neuMinh = cue("nếu mình", 204);
  const merge = useGrow(thanhMot, 26);
  const fig = usePop(thanhMot + 8, 12);
  const fillP = useGrow(thanhMot + 6, 30);
  const named = fade(frame, composite - 4, 10);
  const bubble = usePop(neuMinh - 3, 13);
  const x1 = useGrow(khongPhai + 10, 10);
  const x2 = useGrow(khongPhai + 16, 10);
  const tay = useGrow(20, 12);
  return (
    <Page n={6}>
      <div style={{ opacity: 1 - named }}>
        <Top kicker="Wyckoff gộp lại" size={80}>
          Những <Marker progress={tay}>tay chơi lớn</Marker>
        </Top>
      </div>
      <div style={{ opacity: named }}>
        <Top kicker="Nhân vật tưởng tượng" size={84}>
          <span style={{ color: PAPER.teal }}>Composite Man</span>
        </Top>
      </div>
      {INST.map((_, i) => (
        <InstCard key={i} i={i} merge={merge} />
      ))}
      <div
        style={{
          position: "absolute",
          left: 500 - 115,
          top: 390,
          opacity: Math.min(1, fig * 1.5),
          transform: `scale(${0.5 + 0.5 * fig})`,
          transformOrigin: "115px 360px",
        }}
      >
        <CompositeFigure fill={fillP} w={230} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 220,
          top: 775,
          width: 560,
          height: 100,
        }}
      >
        <Stamp
          at={composite - 2}
          size={62}
          rotate={-3}
          color={PAPER.teal}
          style={{ left: 20, top: 0, width: 520, whiteSpace: "nowrap" }}
        >
          COMPOSITE MAN
        </Stamp>
      </div>
      <Hand
        size={34}
        color={PAPER.inkSoft}
        at={composite + 8}
        style={{
          position: "absolute",
          left: 100,
          width: 800,
          top: 885,
          textAlign: "center",
        }}
      >
        gộp từ nhiều tổ chức lớn, không phải một người thật
      </Hand>
      <div style={{ position: "absolute", left: 100, top: 400, width: 250 }}>
        <Sheet
          at={khongPhai - 2}
          rotate={-3}
          style={{ padding: "16px 16px", textAlign: "center" }}
        >
          <svg width={110} height={80} viewBox="0 0 120 90">
            <path
              d="M10 14 H110 M30 14 V46 M60 14 V60 M90 14 V46"
              {...INK}
              fill="none"
            />
            <circle
              cx={30}
              cy={54}
              r={9}
              fill={PAPER.sheet}
              {...INK}
              strokeWidth={3}
            />
            <circle
              cx={60}
              cy={68}
              r={9}
              fill={PAPER.sheet}
              {...INK}
              strokeWidth={3}
            />
            <circle
              cx={90}
              cy={54}
              r={9}
              fill={PAPER.sheet}
              {...INK}
              strokeWidth={3}
            />
          </svg>
          <div
            style={{
              fontFamily: PAPER.body,
              fontWeight: 800,
              fontSize: 30,
              color: PAPER.ink,
            }}
          >
            kẻ thao túng
          </div>
          <svg
            width={250}
            height={170}
            style={{
              position: "absolute",
              left: 0,
              top: 6,
              overflow: "visible",
            }}
          >
            <InkPath
              d="M24 18 L226 150"
              progress={x1}
              color={PAPER.red}
              width={10}
            />
            <InkPath
              d="M226 18 L24 150"
              progress={x2}
              color={PAPER.red}
              width={10}
            />
          </svg>
        </Sheet>
      </div>
      <StickyNote at={maLa} x={110} y={640} w={240} rotate={2} size={42}>
        mà là <span style={{ color: PAPER.green }}>cách nghĩ</span>
      </StickyNote>
      <div
        style={{
          position: "absolute",
          left: 640,
          top: 400,
          width: 260,
          opacity: Math.min(1, bubble * 1.6),
          transform: `scale(${0.7 + 0.3 * bubble})`,
          transformOrigin: "0 100%",
        }}
      >
        <div
          style={{
            background: PAPER.sheet,
            border: `4px solid ${PAPER.ink}`,
            borderRadius: 36,
            padding: "18px 18px",
            fontFamily: PAPER.hand,
            fontSize: 38,
            lineHeight: 1.1,
            color: PAPER.ink,
            textAlign: "center",
            boxShadow: "0 14px 22px -12px rgba(60,40,10,0.5)",
          }}
        >
          Nếu mình cầm <span style={{ color: PAPER.green }}>vốn lớn</span>, mình
          sẽ làm gì?
        </div>
        <div
          style={{
            position: "absolute",
            left: -20,
            bottom: -36,
            width: 30,
            height: 30,
            borderRadius: 15,
            background: PAPER.sheet,
            border: `4px solid ${PAPER.ink}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -46,
            bottom: -64,
            width: 18,
            height: 18,
            borderRadius: 9,
            background: PAPER.sheet,
            border: `4px solid ${PAPER.ink}`,
          }}
        />
      </div>
      <SafeSource>
        Theo R. D. Wyckoff: Composite Man là mô hình tư duy, gộp hành vi của các
        nhà đầu tư vốn lớn
      </SafeSource>
      <SafeCaption />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <Sfx
          key={k}
          name={`buoc-${(k % 3) + 1}.wav`}
          at={4 + k * 3}
          volume={0.2}
        />
      ))}
      <Sfx name="cop-xanh.wav" at={composite + 3} volume={0.4} />
      <Sfx name="danh-x.wav" at={khongPhai + 10} volume={0.35} />
      <Sfx name="lat-the.wav" at={maLa - 3} volume={0.3} />
      <Sfx name="lat-the.wav" at={neuMinh - 3} volume={0.3} />
    </Page>
  );
};

/* 7. Price · Volume · Result -------------------------------------------------------------------------------------- */

const EBARS = EFFORT.bars as Bar[];
const EIX = EFFORT.index.effort;
const CH7 = { x: 110, y: 450, w: 780, h: 390 } as const;

const EvidenceChip: React.FC<{
  k: string;
  e: string;
  at: number;
  i: number;
}> = ({ k, e, at, i }) => {
  const p = usePop(at - 2, 12);
  return (
    <div
      style={{
        width: 255,
        padding: "6px 0 8px",
        textAlign: "center",
        background: i === 2 ? PAPER.sticky : PAPER.sheet,
        border: `4px solid ${PAPER.ink}`,
        borderRadius: 14,
        opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * -24}px) rotate(${i - 1}deg)`,
      }}
    >
      <div
        style={{
          fontFamily: PAPER.body,
          fontWeight: 800,
          fontSize: 30,
          color: PAPER.ink,
        }}
      >
        {k}
      </div>
      <div
        style={{
          fontFamily: PAPER.hand,
          fontSize: 28,
          color: PAPER.inkSoft,
          lineHeight: 1,
        }}
      >
        {e}
      </div>
    </div>
  );
};

const BangChung: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const hayNhin = cue("hãy nhìn", 52);
  const gia = cue("giá", 82);
  const khoiLuong = cue("khối lượng", 101);
  const ketQua = cue("kết quả", 126);
  const klLon = cue("khối lượng lớn", 145);
  const manhMoi = cue("manh mối", 214);
  const bangChung = cue("bằng chứng quan", 237);
  const guess = 1 - useGrow(hayNhin - 2, 10);
  const guessIn = usePop(2, 12);
  const g1 = useGrow(12, 10);
  const g2 = useGrow(20, 10);
  const replay = interpolate(
    frame,
    // nến hình thành từng phiên, khoảng 3–4 khung mỗi phiên
    [hayNhin - 4, klLon - 2, manhMoi + 6, manhMoi + 30],
    [3, EIX + 1, EIX + 1, EBARS.length],
    clamp,
  );
  const ring = useGrow(klLon + 6, 12);
  const ring2 = useGrow(klLon + 16, 12);
  const dim = useDim(bangChung);
  const shake = useImpact(bangChung - 1, 12);
  const mark = useGrow(hayNhin + 8, 12);
  const annotate = (s: Scales) => {
    const b = EBARS[EIX];
    if (ring <= 0) return null;
    const vb = s.plot.volTop + s.plot.volHeight;
    return (
      <g>
        <PenRing
          cx={s.x(EIX)}
          cy={(s.yv(b.v) + vb) / 2}
          rx={s.bw * 1.8}
          ry={(vb - s.yv(b.v)) / 2 + 12}
          p={ring}
          color={PAPER.blue}
        />
        <text
          x={s.x(EIX) - s.bw * 2 - 10}
          y={s.yv(b.v) + 30}
          textAnchor="end"
          fontFamily={PAPER.hand}
          fontSize={36}
          fill={PAPER.blue}
          opacity={ring}
          stroke={PAPER.sheet}
          strokeWidth={10}
          paintOrder="stroke"
        >
          KL ≈ 3× MA20
        </text>
        <PenRing
          cx={s.x(EIX)}
          cy={(s.y(b.h) + s.y(b.l)) / 2}
          rx={s.bw * 1.8}
          ry={(s.y(b.l) - s.y(b.h)) / 2 + 20}
          p={ring2}
          color={PAPER.red}
        />
        <text
          x={s.x(EIX) + s.bw * 2}
          y={s.y(b.h) - 40}
          textAnchor="end"
          fontFamily={PAPER.hand}
          fontSize={36}
          fill={PAPER.red}
          opacity={ring2}
          stroke={PAPER.sheet}
          strokeWidth={10}
          paintOrder="stroke"
        >
          giá gần như đứng yên
        </text>
      </g>
    );
  };
  return (
    <Page n={7}>
      <AbsoluteFill
        style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}
      >
        <Top kicker="Đừng đoán họ nghĩ gì" size={80}>
          Hãy nhìn <Marker progress={mark}>bằng chứng</Marker>
        </Top>
        {guess > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 270,
              top: 420,
              width: 460,
              opacity: guess * Math.min(1, guessIn * 1.5),
              transform: `scale(${0.8 + 0.2 * guessIn})`,
            }}
          >
            <div
              style={{
                background: PAPER.sheet,
                border: `4px solid ${PAPER.ink}`,
                borderRadius: 60,
                height: 260,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: PAPER.hand,
                fontSize: 60,
                color: PAPER.inkSoft,
                textAlign: "center",
                lineHeight: 1.1,
              }}
            >
              “Chắc họ
              <br />
              đang gom…”
            </div>
            <svg
              width={460}
              height={260}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                overflow: "visible",
              }}
            >
              <InkPath
                d="M40 36 L420 224"
                progress={g1}
                color={PAPER.red}
                width={12}
              />
              <InkPath
                d="M420 36 L40 224"
                progress={g2}
                color={PAPER.red}
                width={12}
              />
            </svg>
          </div>
        ) : null}
        <AbsoluteFill style={{ opacity: dim, transform: "translateY(40px)" }}>
          <div
            style={{
              position: "absolute",
              left: 100,
              width: 800,
              top: 345,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <EvidenceChip k="GIÁ" e="Price" at={gia} i={0} />
            <EvidenceChip k="KHỐI LƯỢNG" e="Volume" at={khoiLuong} i={1} />
            <EvidenceChip k="KẾT QUẢ" e="Result" at={ketQua} i={2} />
          </div>
          <AbsoluteFill style={{ opacity: fade(frame, hayNhin - 4, 10) }}>
            <div
              style={{
                position: "absolute",
                left: CH7.x - 14,
                top: CH7.y - 18,
                width: CH7.w + 28,
                height: CH7.h + 30,
                background: PAPER.sheet,
                borderRadius: 6,
                boxShadow: "0 18px 30px -12px rgba(60,40,10,0.35)",
              }}
            />
            <div style={{ position: "absolute", left: CH7.x, top: CH7.y }}>
              <FinancialChart
                bars={EBARS}
                width={CH7.w}
                height={CH7.h}
                replay={replay}
                from={-1}
                to={EBARS.length + 1}
                headroom={90}
                symbol="DEMO · 1D"
                band={0.07}
                note="Dữ liệu mô phỏng"
                highlight={{ [EIX]: ring }}
                annotate={annotate}
              />
            </div>
          </AbsoluteFill>
          <StickyNote
            at={manhMoi}
            x={120}
            y={880}
            w={760}
            rotate={-1.2}
            size={38}
          >
            Nỗ lực lớn, kết quả nhỏ →{" "}
            <span style={{ color: PAPER.red }}>manh mối</span>, chưa phải kết
            luận
          </StickyNote>
        </AbsoluteFill>
        <Splatter at={bangChung} color={PAPER.red} cx={500} cy={640} seed={3} />
        <Stamp
          at={bangChung - 1}
          size={92}
          rotate={-6}
          style={{ left: 170, top: 520, width: 660 }}
        >
          BẰNG CHỨNG
          <br />
          &gt; SUY ĐOÁN
        </Stamp>
      </AbsoluteFill>
      <SafeSource>
        Dữ liệu mô phỏng (mã DEMO), không phải giá thật · Wyckoff: nỗ lực và kết
        quả (Effort vs Result)
      </SafeSource>
      <SafeCaption />
      <Sfx name="danh-x.wav" at={12} volume={0.3} />
      <Sfx name="buoc-1.wav" at={gia} volume={0.3} />
      <Sfx name="buoc-2.wav" at={khoiLuong} volume={0.3} />
      <Sfx name="buoc-3.wav" at={ketQua} volume={0.3} />
      <Sfx name="khoanh.wav" at={klLon + 6} volume={0.35} />
      <Sfx name="khoanh.wav" at={klLon + 16} volume={0.3} />
      <Sfx name="lat-the.wav" at={manhMoi - 3} volume={0.3} />
      <Sfx name="cop.wav" at={bangChung + 3} volume={0.45} />
    </Page>
  );
};

/* 8. Câu hỏi --------------------------------------------------------------------------------------------------------- */

const QBARS = QUESTION.bars as Bar[];
const QIX = QUESTION.index;
const CH8 = { x: 110, y: 360, w: 780, h: 340 } as const;
const CHOICES = [
  { k: "A", t: "Đang gom", c: PAPER.green },
  { k: "B", t: "Đang xả", c: PAPER.red },
  { k: "C", t: "Chưa đủ dữ liệu", c: PAPER.blue },
];

const Choice: React.FC<{
  i: number;
  at: number;
  invite: number;
  since: number;
}> = ({ i, at, invite, since }) => {
  const p = usePop(at - 3, 12);
  const ch = CHOICES[i];
  const pulse = invite * (0.5 + 0.5 * Math.sin(since / 5 - i * 1.6));
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "8px 18px",
        border: `4px solid ${PAPER.ink}`,
        borderRadius: 14,
        background: PAPER.sheet,
        boxShadow: `0 0 0 ${pulse * 6}px rgba(255,207,51,0.7)`,
        opacity: Math.min(1, p * 1.5),
        transform: `translateX(${(1 - p) * -70}px)`,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          background: ch.c,
          color: "#fff",
          fontFamily: PAPER.serif,
          fontWeight: 900,
          fontSize: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {ch.k}
      </div>
      <div
        style={{
          fontFamily: PAPER.body,
          fontWeight: 700,
          fontSize: 40,
          color: PAPER.ink,
        }}
      >
        {ch.t}
      </div>
    </div>
  );
};

const CauHoi: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const a = cue("a", 30);
  const b = cue("b", 64);
  const c = cue("c", 100);
  const binhLuan = cue("bình luận", 140);
  // nến hình thành từng phiên (khoảng 3–4 khung mỗi phiên); khoanh phiên xuyên đáy khi nó vừa đóng cửa
  const R0 = 30;
  const replayEnd = c + 10;
  const replay = interpolate(frame, [0, replayEnd], [R0, QBARS.length], clamp);
  const springDone = ((QIX.spring + 1 - R0) / (QBARS.length - R0)) * replayEnd;
  const zone = useGrow(18, 12);
  const ring = useGrow(springDone + 2, 12);
  const invite = useGrow(binhLuan, 10);
  const mark = useGrow(10, 12);
  const annotate = (s: Scales) => {
    const bar = QBARS[QIX.spring];
    return ring > 0 && replay > QIX.spring + 1 ? (
      <g>
        <PenRing
          cx={s.x(QIX.spring)}
          cy={s.y(bar.l) + 4}
          rx={s.bw * 2}
          ry={30}
          p={ring}
          color={PAPER.red}
        />
        <text
          x={s.x(QIX.spring) + s.bw * 2 + 10}
          y={s.y(bar.l) + 30}
          fontFamily={PAPER.hand}
          fontSize={50}
          fill={PAPER.red}
          opacity={ring}
        >
          ?
        </text>
      </g>
    ) : null;
  };
  return (
    <Page n={8}>
      <Top kicker="Đến lượt bạn" size={80}>
        Biểu đồ này <Marker progress={mark}>đang làm gì?</Marker>
      </Top>
      <AbsoluteFill style={{ transform: "translateY(40px)" }}>
        <div
          style={{
            position: "absolute",
            left: CH8.x - 14,
            top: CH8.y - 18,
            width: CH8.w + 28,
            height: CH8.h + 30,
            background: PAPER.sheet,
            borderRadius: 6,
            boxShadow: "0 18px 30px -12px rgba(60,40,10,0.35)",
          }}
        />
        <div style={{ position: "absolute", left: CH8.x, top: CH8.y }}>
          <FinancialChart
            bars={QBARS}
            width={CH8.w}
            height={CH8.h}
            replay={replay}
            from={-1}
            to={QBARS.length + 1}
            headroom={84}
            symbol="DEMO · 1D"
            band={0.07}
            note="Dữ liệu mô phỏng"
            zones={[
              {
                lo: QIX.lo,
                hi: QIX.hi,
                label: "vùng đi ngang",
                labelAt: 36,
                color: PAPER.blue,
                opacity: zone * 0.9,
              },
            ]}
            annotate={annotate}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 100,
            width: 800,
            top: 730,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {[a, b, c].map((at, i) => (
            <Choice
              key={i}
              i={i}
              at={at}
              invite={invite}
              since={frame - binhLuan}
            />
          ))}
        </div>
      </AbsoluteFill>
      <SafeSource>
        Dữ liệu mô phỏng (mã DEMO) · Giọng đọc AI · Nội dung giáo dục, không
        phải khuyến nghị đầu tư
      </SafeSource>
      <SafeCaption />
      <Sfx name="khoanh.wav" at={springDone + 2} volume={0.3} />
      {[a, b, c].map((f, i) => (
        <Sfx key={i} name={`buoc-${i + 1}.wav`} at={f - 3} volume={0.3} />
      ))}
      <Sfx name="ting.wav" at={binhLuan} volume={0.4} />
    </Page>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */

const ORDER_KEYS = [
  "hook",
  "nhapvai",
  "thanhkhoan",
  "quet",
  "vole",
  "composite",
  "bangchung",
  "cauhoi",
];
const SCENES: Record<string, React.FC> = {
  hook: Hook,
  nhapvai: NhapVai,
  thanhkhoan: ThanhKhoan,
  quet: QuetBangGia,
  vole: VoLe,
  composite: CompositeMan,
  bangchung: BangChung,
  cauhoi: CauHoi,
};

const base = makeSeries(DIR, ORDER_KEYS, SCENES, {
  hook: 10,
  nhapvai: 14,
  thanhkhoan: 14,
  quet: 14,
  vole: 14,
  composite: 14,
  bangchung: 14,
  cauhoi: 45,
});

/** Video kèm nhạc nền tự soạn (`nhac_nen.py --length 63`), nằm dưới giọng đọc. */
const Video: React.FC<SeriesVideoProps> = (props) => (
  <AbsoluteFill>
    <base.Video {...props} />
    <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
  </AbsoluteFill>
);

export const GiaiMaWyckoff01 = { ...base, Video };
