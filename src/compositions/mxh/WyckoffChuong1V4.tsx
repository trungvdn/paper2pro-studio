import React, { createContext, useContext } from "react";
import { AbsoluteFill, CalculateMetadataFunction, Html5Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { PAPER } from "../../paper/look";
import { Hand, InkPath, Marker, PaperPage, Sheet, Stamp, useImpact, usePop } from "../../paper/kit";
import { Sfx, Splatter } from "../../paper/scene";
import { Camera, Shot, prog } from "./v4/kit";
import type { WordTiming } from "../../lib/captions";
import { CTX_CHG, CTX_LAST, CtxPanel, Rect, TradeCues, TradeStage, fmtPct, fmtVol } from "./v4/TradeStage";

/**
 * "Wyckoff Chương 1" V4 (9:16, Sổ tay giấy, khoảng 69 giây): bản rút gọn tối ưu giữ chân người xem của V3
 * (`WyckoffChuong1.tsx`, 4 phút 14, giữ nguyên). Một trang sổ liên tục, máy quay ảo thay cho lật trang:
 *
 * Biểu đồ nến dùng `FinancialChart` qua `v4/TradeStage.tsx` (OHLCV minh họa, xem `ohlcv.py`).
 *
 * 1. Hook 0–10 s: khung đầu là biểu đồ hai đáy có điểm MUA, lệnh khớp, giá sập xuyên đáy, mộc "SAI Ở ĐÂU?", tua lại.
 * 2. 10–22 s: hai cây nến đỏ giống hệt nhau (zoom cận), người xem chọn A hay B.
 * 3. 22–43 s: lùi máy quay, hé lộ hai bối cảnh (cuối đợt giảm dài / đỉnh đợt tăng dài), mộc "BỐI CẢNH".
 * 4. 43–56 s: tua lại lệnh mua ban đầu, thêm nhân chứng khối lượng còn thiếu, mộc "GIẢ THUYẾT".
 * 5. Kết: "Điều gì sẽ chứng minh mình sai?", điều kiện vô hiệu, câu hỏi bình luận A/B/C/D.
 *
 * Nội dung từ `docs/wyckoff/chapter-01-introduction.md` (mục 2.2, 3.3, 3.4, 5.3), đối chiếu ở
 * `scripts/mxh/wyckoff-chuong-1-v4/kich-ban.md`. Giọng Gemini Aoede (`public/mxh/wyckoff-chuong-1-v4/sceneN.*`), SFX tự
 * tổng hợp (`sfx.py`), nhạc nền tự soạn (`nhac-nen.wav`).
 */

const DIR = "mxh/wyckoff-chuong-1-v4";
const NM = "mxh/nguoi-moi";
export const FPS = 30;
/** Số khung giữ lại sau lời đọc của từng đoạn (đoạn cuối giữ lâu để người xem đọc câu hỏi). */
const TAIL = [2, 2, 2, 2, 48];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------------------------------------------------------------------------------------------------------------- */
/* Dòng thời gian: năm đoạn giọng đặt liền nhau, mốc hình theo từ của từng đoạn                                          */
/* ---------------------------------------------------------------------------------------------------------------- */

export type Part = { audio: string; words: WordTiming[]; from: number; frames: number };
export type V4C1Props = { parts: Part[] | null };

export const PartsCtx = createContext<Part[]>([]);

const norm = (w: string) => w.toLowerCase().replace(/[.,:;!?…"“”()—-]/g, "");

/** `cue(đoạn, cụm từ, dự phòng, lần thứ)`: khung (toàn video) lúc đoạn `i` (0..4) đọc tới cụm từ. */
export const useCue = () => {
  const parts = useContext(PartsCtx);
  return (i: number, phrase: string, fallback: number, nth = 0): number => {
    const p = parts[i];
    if (!p) return fallback;
    const target = phrase.split(/\s+/).map(norm);
    let seen = 0;
    for (let k = 0; k + target.length <= p.words.length; k++) {
      if (target.every((t, j) => norm(p.words[k + j].text) === t)) {
        if (seen === nth) return p.from + Math.round((p.words[k].startMs / 1000) * FPS);
        seen++;
      }
    }
    return fallback;
  };
};

/** Giá trị chạy qua các mốc `{at, v, d}` (mỗi mốc chuyển mềm trong `d` khung). */
export const keys = (frame: number, ks: { at: number; v: number; d?: number }[]) => {
  let v = ks[0].v;
  for (let i = 1; i < ks.length; i++) v += (ks[i].v - v) * prog(frame, ks[i].at, ks[i].d ?? 12);
  return v;
};

/** Hiện từ `a` (mờ dần vào trong `d` khung) đến `b` (mờ dần ra). */
export const win = (frame: number, a: number, b: number, d = 8) => Math.min(interpolate(frame, [a, a + d], [0, 1], clamp), interpolate(frame, [b, b + d], [1, 0], clamp));

/* ---------------------------------------------------------------------------------------------------------------- */
/* Phụ đề karaoke: chữ không chân đậm trên dải giấy, tối đa hai dòng, từ đang đọc tô dạ vàng                          */
/* ---------------------------------------------------------------------------------------------------------------- */

const RED_WORDS = ["sập", "thua", "sai", "thủng", "giả", "thuyết", "bối", "cảnh", "cảnh giác"];

const groupsOf = (words: WordTiming[], max = 6) => {
  const out: WordTiming[][] = [];
  let cur: WordTiming[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const end = /[.,:;!?…]$/.test(w.text);
    const nextEnds = i + 1 < words.length && /[.,:;!?…]$/.test(words[i + 1].text);
    // Ngắt ở dấu câu; vế dài thì ngắt ở `max` từ, nhưng không để lại một từ lẻ trước dấu câu
    if ((end && cur.length >= 2) || (cur.length >= max && !nextEnds) || cur.length >= max + 1 || i === words.length - 1) {
      out.push(cur);
      cur = [];
    }
  });
  return out;
};

export const Captions: React.FC = () => {
  const parts = useContext(PartsCtx);
  const frame = useCurrentFrame();
  const all = parts.flatMap((p) => groupsOf(p.words).map((g) => g.map((w) => ({ ...w, startMs: w.startMs + (p.from / FPS) * 1000, endMs: w.endMs + (p.from / FPS) * 1000 }))));
  const ms = (frame / FPS) * 1000;
  const g = all.find((grp, i) => ms >= grp[0].startMs - 100 && ms < (all[i + 1]?.[0].startMs ?? grp[grp.length - 1].endMs + 500) - 100);
  if (!g) return null;
  const pop = interpolate(ms - (g[0].startMs - 100), [0, 120], [0.92, 1], clamp);
  return (
    <div style={{ position: "absolute", top: 1262, left: 70, width: 880, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          background: PAPER.sheet,
          border: `4px solid ${PAPER.ink}`,
          borderRadius: 14,
          padding: "10px 26px 14px",
          maxWidth: 880,
          textAlign: "center",
          fontFamily: PAPER.body,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.2,
          color: PAPER.ink,
          transform: `rotate(-0.6deg) scale(${pop})`,
          boxShadow: "0 14px 24px -14px rgba(60,40,10,0.55)",
        }}
      >
        {g.map((w, i) => {
          const on = ms >= w.startMs - 40;
          const cur = on && (i === g.length - 1 || ms < g[i + 1].startMs - 40);
          const red = RED_WORDS.includes(norm(w.text));
          const word = <span style={{ color: red && on ? PAPER.red : PAPER.ink, opacity: on ? 1 : 0.4 }}>{w.text}</span>;
          return (
            <React.Fragment key={i}>
              {cur ? <Marker>{word}</Marker> : word}
              {i < g.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Tiêu đề đổi theo lời đọc                                                                                            */
/* ---------------------------------------------------------------------------------------------------------------- */

export type Line = { at: number; node: React.ReactNode; size?: number };

export const Headline: React.FC<{ lines: Line[]; dim?: number }> = ({ lines, dim = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const idx = lines.reduce((acc, l, i) => (frame >= l.at ? i : acc), 0);
  const l = lines[idx];
  const p = spring({ frame: frame - l.at, fps, config: { damping: 13, mass: 0.6 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 186,
        left: 116,
        right: 70,
        fontFamily: PAPER.serif,
        fontWeight: 900,
        fontSize: l.size ?? 76,
        lineHeight: 1.04,
        letterSpacing: "-0.02em",
        color: PAPER.ink,
        opacity: Math.min(1, p * 1.8) * dim,
        transform: `translateY(${(1 - p) * 30}px) scale(${0.94 + 0.06 * p})`,
        transformOrigin: "left center",
      }}
    >
      {l.node}
    </div>
  );
};

export const Hi: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => <Marker progress={prog(useCurrentFrame(), at, 10)}>{children}</Marker>;
export const Red: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: PAPER.red }}>{children}</span>;
export const Grn: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: PAPER.green }}>{children}</span>;

/* ---------------------------------------------------------------------------------------------------------------- */
/* Hiệu ứng tua lại                                                                                                   */
/* ---------------------------------------------------------------------------------------------------------------- */

export const Rewind: React.FC<{ at: number; len?: number }> = ({ at, len = 22 }) => {
  const frame = useCurrentFrame();
  const f = frame - at;
  if (f < 0 || f > len) return null;
  const o = Math.sin((f / len) * Math.PI);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(to bottom, rgba(31,27,22,0.16) 0, rgba(31,27,22,0.16) 3px, transparent 3px, transparent 9px)`,
          backgroundPosition: `0 ${f * 23}px`,
          opacity: o,
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860 + Math.sin(f * 1.7) * 300, height: 38, background: "rgba(251,247,238,0.65)", opacity: o, filter: "blur(2px)" }} />
      <div
        style={{
          position: "absolute",
          top: 1100,
          left: 340,
          padding: "10px 26px",
          background: PAPER.ink,
          color: PAPER.sheet,
          fontFamily: PAPER.body,
          fontWeight: 700,
          fontSize: 48,
          borderRadius: 12,
          opacity: o,
          transform: `rotate(-2deg)`,
        }}
      >
        ◀◀ TUA LẠI
      </div>
    </AbsoluteFill>
  );
};

const RA = { side: { x: 60, y: 400, w: 435, h: 720 }, stack: { x: 60, y: 386, w: 880, h: 420 } };
const RB = { side: { x: 515, y: 400, w: 435, h: 720 }, stack: { x: 60, y: 822, w: 880, h: 420 } };
const mix = (a: Rect, b: Rect, t: number): Rect => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });

/** Giấy note vàng viết tay. */
const Note: React.FC<{ at: number; rotate?: number; size?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, rotate = 1, size = 42, children, style }) => (
  <div style={{ position: "absolute", ...style }}>
    <Sheet at={at - 3} rotate={rotate} color={PAPER.sticky} tape={false} style={{ padding: "12px 20px", textAlign: "center" }}>
      <Hand size={size} color={PAPER.ink} style={{ lineHeight: 1.12 }}>
        {children}
      </Hand>
    </Sheet>
  </div>
);

/* ---------------------------------------------------------------------------------------------------------------- */
/* Toàn bộ video                                                                                                      */
/* ---------------------------------------------------------------------------------------------------------------- */

const CHOICES = [
  { k: "A", t: "Hai đáy thủng đáy" },
  { k: "B", t: "Vai đầu vai không giảm" },
  { k: "C", t: "Vượt kháng cự rồi quay về" },
  { k: "D", t: "Bẫy khác: kể nhé" },
];

const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = useCue();
  const parts = useContext(PartsCtx);
  const start = (i: number, fb: number) => parts[i]?.from ?? fb;

  // Đoạn 1: hook
  const sap = cue(0, "sập", 33);
  const quen = cue(0, "quen", 54);
  const moHinh = cue(0, "mô hình hai", 87);
  const nhuSach = cue(0, "như sách", 132);
  const diemMua = cue(0, "điểm mua", 153);
  const vayMa = cue(0, "vậy mà", 189);
  const thung = cue(0, "thủng", 216);
  const muaDung = cue(0, "mua đúng", 258);
  // Đoạn 2: đoán
  const s2 = start(1, 318);
  const haiCay = cue(1, "hai cây", 363);
  const giongHet = cue(1, "giống hệt", 384);
  const giamManh = cue(1, "cùng giảm", 414);
  const khoiLuong = cue(1, "cùng khối", 444);
  const traiNguoc = cue(1, "nhưng chúng", 480);
  const dangLo = cue(1, "cây nào", 552);
  const aHayB = cue(1, "a hay", 585);
  const chon = cue(1, "chọn trước", 621);
  // Đoạn 3: hé lộ
  const s3 = start(2, 667);
  const nhinRieng = cue(2, "nhìn riêng", 694);
  const lui = cue(2, "lùi ra", 769);
  const caiA = cue(2, "cây a", 811);
  const hoangLoan = cue(2, "người bán", 907);
  const caiB = cue(2, "cây b", 964, 0);
  const tranRa = cue(2, "nguồn cung", 1060);
  const neuDang = cue(2, "nếu đang", 1114);
  const canhGiac = cue(2, "cảnh giác", 1171);
  const cungMot = cue(2, "cùng một", 1207);
  const boiCanh = cue(2, "hai bối", 1234);
  // Đoạn 4: quay lại
  const s4 = start(3, 1286);
  const chiNhin = cue(3, "chỉ nhìn", 1352);
  const quenHoi = cue(3, "quên hỏi", 1388);
  const lanThu = cue(3, "lần thử", 1439);
  const lucGia = cue(3, "lúc giá", 1520);
  const moHinh4 = cue(3, "mô hình", 1607);
  const giaThuyet = cue(3, "giả thuyết", 1634);
  const ketLuan = cue(3, "chưa phải", 1655);
  // Đoạn 5: kết
  const s5 = start(4, 1687);
  const dieuGi = cue(4, "điều gì", 1768);
  const minhSai = cue(4, "mình sai", 1810);
  const viDu = cue(4, "ví dụ", 1843);
  const thungDay = cue(4, "giá thủng", 1861);
  const conBan = cue(4, "còn bạn", 1927);
  const ke = cue(4, "kể mình", 1984);

  /* --- Sân khấu biểu đồ giao dịch (TradeStage) --- */
  const trade: TradeCues = { sap, quen, moHinh, nhuSach, diemMua, vayMa, thung, muaDung, s2, s4, chiNhin, quenHoi, lanThu, lucGia, moHinh4, giaThuyet, ketLuan, s5, minhSai, thungDay, conBan };
  const stamp1 = win(frame, quen - 2, moHinh - 8, 6);
  const dimForStamp1 = interpolate(stamp1, [0, 1], [1, 0.35]);

  /* --- Sân khấu hai cây nến --- */
  const candleOpacity = win(frame, s2 - 8, s4 - 2, 10);
  const z = prog(frame, lui - 2, 32);
  const ringB = prog(frame, canhGiac - 6, 14);
  const warn = win(frame, canhGiac - 6, cungMot + 2, 10);
  const checks: [number, number] = [prog(frame, giamManh, 8), prog(frame, khoiLuong, 8)];
  const pulseA = win(frame, aHayB - 2, aHayB + 6, 4) + win(frame, chon, chon + 10, 4) * 0.6;
  const pulseB = win(frame, aHayB + 6, aHayB + 16, 4) + win(frame, chon + 12, chon + 22, 4) * 0.6;
  const qStamp = win(frame, dangLo, s3 + 2, 6);
  const ctxStamp = win(frame, boiCanh - 2, s4 + 2, 6);
  const dimCandles = Math.min(interpolate(qStamp, [0, 1], [1, 0.35]), interpolate(ctxStamp, [0, 1], [1, 0.25]));
  const candleShots: Shot[] = [
    { at: 0, scale: 1, x: 540, y: 800 },
    { at: s2 - 10, scale: 1.04, x: 540, y: 800, d: 40 },
    { at: lui - 2, scale: 1, x: 540, y: 800, d: 20 },
    { at: caiA - 2, scale: 1.06, x: 500, y: 600, d: 14 },
    { at: caiB - 2, scale: 1.06, x: 500, y: 1030, d: 14 },
    { at: cungMot - 2, scale: 1, x: 540, y: 800, d: 14 },
  ];
  const eq = prog(frame, giongHet, 10);
  const candleShake = useImpact(boiCanh - 2, 12);

  /* --- Kết --- */
  const endOpacity = win(frame, conBan - 4, 99999, 10);
  const bigQ = win(frame, s5 + 2, conBan - 4, 8);

  const headlineDim = Math.min(dimForStamp1 + 0.4, 1);
  const lines: Line[] = [
    { at: -100, node: <>Vừa mua xong thì…</> },
    { at: sap - 2, node: <>Vừa mua xong thì <Red>SẬP!</Red></>, size: 76 },
    { at: moHinh, node: <>Hai đáy, đẹp <Hi at={nhuSach}>như sách</Hi></> },
    { at: diemMua, node: <>Điểm mua <Grn>chuẩn chỉnh</Grn></> },
    { at: thung - 2, node: <>Vậy mà <Red>thủng cả hai đáy</Red></> },
    { at: muaDung, node: <>Đúng mô hình. <Red>Vẫn thua?</Red></>, size: 76 },
    { at: s2, node: <>Thử đoán nhé</>, size: 88 },
    { at: haiCay, node: <>Hai cây nến <Hi at={giongHet}>giống hệt</Hi></> },
    { at: traiNguoc, node: <>Nhưng kể hai chuyện <Red>trái ngược</Red></>, size: 76 },
    { at: dangLo, node: <>Cây nào <Red>đáng lo</Red> hơn?</>, size: 76 },
    { at: chon, node: <>Chọn <Hi at={chon + 4}>A hay B</Hi> rồi xem tiếp</>, size: 76 },
    { at: s3, node: <>Nhìn riêng 1 cây nến: <Red>không ai biết</Red></>, size: 76 },
    { at: lui - 2, node: <>Lùi ra xa…</>, size: 88 },
    { at: caiA, node: <>A: cuối đợt <Hi at={caiA + 20}>giảm dài</Hi></> },
    { at: caiB, node: <>B: đỉnh đợt <Hi at={caiB + 20}>tăng dài</Hi></> },
    { at: neuDang, node: <>Đang cầm cổ phiếu? <Red>Cảnh giác B</Red></>, size: 76 },
    { at: cungMot, node: <>Cùng cây nến, <Hi at={boiCanh}>khác bối cảnh</Hi></>, size: 76 },
    { at: s4, node: <>Quay lại lệnh mua lúc nãy</>, size: 76 },
    { at: chiNhin, node: <>Bạn chỉ nhìn <Hi at={chiNhin + 8}>hình</Hi></>, size: 88 },
    { at: quenHoi, node: <>…mà quên hỏi <Red>2 câu</Red></>, size: 88 },
    { at: lanThu, node: <>① Đáy 2: lực bán <Hi at={lanThu + 30}>yếu đi?</Hi></>, size: 76 },
    { at: lucGia, node: <>② Bật lên: khối lượng <Hi at={lucGia + 30}>tăng theo?</Hi></>, size: 72 },
    { at: moHinh4, node: <>Mô hình là <Red>giả thuyết</Red></>, size: 76 },
    { at: s5, node: <>Trước khi bấm mua, hỏi:</>, size: 76 },
    { at: viDu, node: <>Ví dụ:</>, size: 76 },
    { at: conBan, node: <>Đến lượt bạn</>, size: 88 },
  ];

  return (
    <PaperPage logo={staticFile("brand/logo-paper2pro-mark.png")} page="Wyckoff">
      {/* ================= Biểu đồ giao dịch ================= */}
      <TradeStage t={trade} />

      {/* ================= Hai cây nến ================= */}
      <AbsoluteFill style={{ opacity: candleOpacity }}>
        <Camera shots={candleShots} shake={candleShake}>
          <AbsoluteFill style={{ opacity: dimCandles }}>
            <CtxPanel kind="A" rect={mix(RA.side, RA.stack, z)} z={z} ring={0} warn={0} badgePulse={pulseA} appear={s2 - 10} />
            <CtxPanel kind="B" rect={mix(RB.side, RB.stack, z)} z={z} ring={ringB} warn={warn} badgePulse={pulseB} appear={s2 - 4} />
            {/* cận cảnh: số liệu hai cây nến giống hệt nhau */}
            {[RA.side.x, RB.side.x].map((x) =>
              [`✓ giảm ${fmtPct(CTX_CHG).replace("−", "")}`, `✓ KL ${fmtVol(CTX_LAST.v)}`].map((txt, i) => (
                <div
                  key={`${x}-${i}`}
                  style={{
                    position: "absolute",
                    left: x,
                    width: 435,
                    top: 1136 + i * 60,
                    textAlign: "center",
                    opacity: checks[i] * Math.max(0, 1 - z * 4),
                    transform: `scale(${0.8 + 0.2 * checks[i]})`,
                  }}
                >
                  <span style={{ fontFamily: PAPER.body, fontWeight: 700, fontSize: 36, color: PAPER.ink, background: PAPER.sticky, padding: "4px 16px", borderRadius: 8 }}>{txt}</span>
                </div>
              )),
            )}
            {/* dấu bằng giữa hai cây nến */}
            <div
              style={{
                position: "absolute",
                left: 505 - 50,
                top: 600,
                width: 100,
                height: 100,
                borderRadius: 50,
                background: PAPER.sticky,
                border: `5px solid ${PAPER.ink}`,
                fontFamily: PAPER.serif,
                fontWeight: 900,
                fontSize: 80,
                lineHeight: "84px",
                textAlign: "center",
                color: PAPER.ink,
                opacity: eq * Math.max(0, 1 - z * 4) * (1 - qStamp),
                transform: `scale(${0.6 + 0.4 * eq})`,
              }}
            >
              =
            </div>
            {/* nhãn bối cảnh */}
            <Hand size={46} color={PAPER.blue} at={caiA + 8} style={{ position: "absolute", left: 590, top: 690 }}>
              ↘ đợt giảm dài
            </Hand>
            <Hand size={46} color={PAPER.blue} at={caiB + 8} style={{ position: "absolute", left: 470, top: 1078 }}>
              ↗ đợt tăng dài
            </Hand>
            <Note at={hoangLoan} rotate={-1.5} size={44} style={{ left: 120, top: 640, width: 440 }}>
              có thể: người bán <span style={{ color: PAPER.red }}>hoảng loạn</span> tháo chạy
            </Note>
            <Note at={tranRa} rotate={1.2} size={44} style={{ left: 96, top: 836, width: 450 }}>
              có thể: nguồn cung <span style={{ color: PAPER.red }}>bắt đầu tràn ra</span>
            </Note>
            <div
              style={{
                position: "absolute",
                left: 560,
                top: 1150,
                padding: "6px 18px",
                background: PAPER.red,
                color: PAPER.sheet,
                fontFamily: PAPER.body,
                fontWeight: 700,
                fontSize: 36,
                borderRadius: 10,
                opacity: warn,
                transform: `scale(${0.85 + 0.15 * warn})`,
              }}
            >
              ⚠ cảnh giác hơn
            </div>
          </AbsoluteFill>
          <div style={{ opacity: qStamp }}>
            <Stamp at={dangLo} size={300} rotate={-8} style={{ left: 380, top: 560, width: 320, padding: "10px 0" }}>
              ?
            </Stamp>
          </div>
          <div style={{ opacity: ctxStamp }}>
            <Splatter at={boiCanh} color={PAPER.red} cx={540} cy={800} />
            <Stamp at={boiCanh} size={112} rotate={-6} style={{ left: 130, top: 690, width: 820, whiteSpace: "nowrap" }}>
              BỐI CẢNH
            </Stamp>
            <Hand size={52} color={PAPER.ink} at={boiCanh + 12} style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center" }}>
              quyết định cách đọc bằng chứng
            </Hand>
          </div>
        </Camera>
      </AbsoluteFill>

      {/* ================= Kết: câu hỏi bình luận ================= */}
      <AbsoluteFill style={{ opacity: endOpacity }}>
        <div style={{ position: "absolute", left: 100, top: 380, width: 860 }}>
          <Sheet at={conBan - 2} rotate={-1} style={{ padding: "34px 34px 26px" }}>
            <div style={{ fontFamily: PAPER.serif, fontWeight: 900, fontSize: 70, lineHeight: 1.06, color: PAPER.ink, letterSpacing: "-0.02em", textAlign: "center" }}>
              Bạn từng mắc <Marker progress={prog(frame, cue(4, "bẫy", 1957), 10)}>bẫy mô hình</Marker> nào?
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginTop: 28 }}>
              {CHOICES.map((c, i) => {
                const at = conBan + 12 + i * 8;
                const p = usePop(at, 12);
                return (
                  <div
                    key={c.k}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      padding: "12px 20px",
                      border: `4px solid ${PAPER.ink}`,
                      borderRadius: 14,
                      background: i === 0 ? PAPER.sticky : PAPER.sheet,
                      opacity: Math.min(1, p * 1.5),
                      transform: `translateX(${(1 - p) * -60}px)`,
                    }}
                  >
                    <div style={{ width: 64, height: 64, borderRadius: 32, background: PAPER.ink, color: PAPER.sheet, fontFamily: PAPER.serif, fontWeight: 900, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{c.k}</div>
                    <div style={{ fontFamily: PAPER.body, fontWeight: 700, fontSize: 42, color: PAPER.ink }}>{c.t}</div>
                  </div>
                );
              })}
            </div>
          </Sheet>
        </div>
        <div
          style={{
            position: "absolute",
            left: 230,
            top: 1090,
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: prog(frame, ke - 4, 10),
            transform: `scale(${1 + 0.05 * Math.sin(frame / 5)})`,
          }}
        >
          <svg width={70} height={64} viewBox="0 0 70 64">
            <path d="M8 6 H62 A6 6 0 0 1 68 12 V40 A6 6 0 0 1 62 46 H30 L14 60 V46 H8 A6 6 0 0 1 2 40 V12 A6 6 0 0 1 8 6 Z" fill={PAPER.green} stroke={PAPER.ink} strokeWidth={4} />
          </svg>
          <Hand size={50} color={PAPER.ink}>
            Kể mình nghe dưới bình luận
          </Hand>
        </div>
        <Hand size={34} color={PAPER.inkSoft} at={ke + 10} style={{ position: "absolute", top: 1180, left: 100, right: 100, textAlign: "center" }}>
          Tập sau: ba nhân chứng giá, khối lượng, thời gian
        </Hand>
      </AbsoluteFill>

      <Headline lines={lines} dim={headlineDim} />
      <Rewind at={moHinh - 8} />
      <Rewind at={s4 - 4} len={26} />
      <Captions />
      {frame >= conBan ? (
        <Hand size={27} color={PAPER.inkSoft} style={{ position: "absolute", top: 1448, left: 100, right: 120, textAlign: "center" }}>
          Không phải khuyến nghị đầu tư · Giọng đọc AI
        </Hand>
      ) : null}

      {/* ================= Âm thanh ================= */}
      <Sfx name="vuot-giay.wav" at={s2 - 12} volume={0.45} />
      <Sfx name="lat-the.wav" at={haiCay - 6} volume={0.35} />
      <Sfx name="lat-the.wav" at={haiCay} volume={0.35} />
      <Sfx name="but-chi.wav" at={giongHet} volume={0.3} duration={12} />
      <Sfx name="buoc-1.wav" at={giamManh} volume={0.35} />
      <Sfx name="buoc-2.wav" at={khoiLuong} volume={0.35} />
      <Sfx dir={DIR} name="hoi.wav" at={dangLo} volume={0.5} />
      <Sfx name="buoc-3.wav" at={aHayB} volume={0.3} />
      <Sfx dir={DIR} name="mo-ra.wav" at={lui - 4} volume={0.55} />
      <Sfx name="but-chi.wav" at={caiA + 8} volume={0.3} duration={14} />
      <Sfx name="lat-the.wav" at={hoangLoan - 3} volume={0.35} />
      <Sfx name="but-chi.wav" at={caiB + 8} volume={0.3} duration={14} />
      <Sfx name="lat-the.wav" at={tranRa - 3} volume={0.35} />
      <Sfx name="khoanh.wav" at={canhGiac - 6} volume={0.4} />
      <Sfx name="cop.wav" at={boiCanh + 3} volume={0.6} />
      <Sfx dir={DIR} name="tua.wav" at={s4 - 4} volume={0.5} />
      <Sfx name="ting.wav" at={conBan} volume={0.35} />
      {CHOICES.map((c, i) => (
        <Sfx key={c.k} name={`buoc-${(i % 3) + 1}.wav`} at={conBan + 12 + i * 8} volume={0.25} />
      ))}
      <Sfx name="ting.wav" at={ke} volume={0.3} />
    </PaperPage>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */

const calculate: CalculateMetadataFunction<V4C1Props> = async () => {
  const parts: Part[] = [];
  let from = 0;
  for (let i = 0; i < 5; i++) {
    const audio = staticFile(`${DIR}/scene${i + 1}.mp3`);
    const seconds = await getAudioDurationInSeconds(audio);
    const res = await fetch(staticFile(`${DIR}/scene${i + 1}.json`));
    const words = ((await res.json()) as WordTiming[]).filter((w) => w.text.trim());
    const frames = Math.ceil(seconds * FPS) + TAIL[i];
    parts.push({ audio, words, from, frames });
    from += frames;
  }
  return { durationInFrames: from, props: { parts } };
};

const Video: React.FC<V4C1Props> = ({ parts }) => {
  const { durationInFrames } = useVideoConfig();
  if (!parts) return null;
  const speech: [number, number][] = parts.flatMap((p) => p.words.map((w): [number, number] => [p.from + (w.startMs / 1000) * FPS, p.from + (w.endMs / 1000) * FPS]));
  // Nhạc nền nằm dưới giọng: 0,5 khi có lời, nhích lên ở khoảng nghỉ, tắt dần 1 giây cuối
  const music = (f: number) => {
    let gap = Infinity;
    for (const [a, b] of speech) {
      if (f >= a && f <= b) {
        gap = 0;
        break;
      }
      gap = Math.min(gap, f < a ? a - f : f - b);
    }
    const up = Math.min(1, Math.max(0, (gap - 6) / 10));
    const out = Math.min(1, Math.max(0, (durationInFrames - f) / 30));
    return (0.5 + 0.3 * up) * out;
  };
  return (
    <PartsCtx.Provider value={parts}>
      <AbsoluteFill style={{ background: PAPER.paper }}>
        <Main />
        {parts.map((p) => (
          <Sequence key={p.from} from={p.from} durationInFrames={p.frames} layout="none">
            <Html5Audio src={p.audio} />
          </Sequence>
        ))}
        <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={music} />
      </AbsoluteFill>
    </PartsCtx.Provider>
  );
};

export const WyckoffChuong1V4 = { Video, calculate };
