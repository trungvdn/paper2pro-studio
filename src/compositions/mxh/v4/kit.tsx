import React, { useContext } from "react";
import { AbsoluteFill, CalculateMetadataFunction, Easing, Html5Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { PAPER } from "../../../paper/look";
import { SceneTimingProvider } from "../../../paper/scene";
import type { WordTiming } from "../../../lib/captions";

/**
 * Bộ dựng "Premium Financial Illustrated Notebook" (V4) cho video dọc 9:16 của Paper2Pro: bảng màu, trang sách tài chính,
 * tiêu đề động, phụ đề sans hai dòng, máy quay ảo, số tiền chạy, khung video lật trang theo giọng, và hình minh họa
 * tài chính vẽ vector cùng nét (viền mực 5px, mảng phẳng, đổ bóng nhẹ). Dùng cho Tập 3 Vàng V4 và các tập sau.
 */

export const V4 = {
  paper: "#F5EFE2",
  paper2: "#EAE2D0",
  ink: "#172B29",
  inkSoft: "#5B6B68",
  teal: "#0F766E",
  emerald: "#10B981",
  gold: "#D97706",
  goldLight: "#FCD34D",
  red: "#DC2626",
  white: "#FFFDF8",
  serif: PAPER.serif,
  sans: PAPER.body,
  hand: PAPER.hand,
} as const;

export const STROKE = { stroke: V4.ink, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Vùng an toàn TikTok/Shorts/Reels: nội dung trong x 80..900, y 300..1240; phụ đề 1250..1400. */
export const SAFE = { left: 80, right: 900, top: 300, bottom: 1240 } as const;

const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const prog = (frame: number, a: number, d = 14) => interpolate(frame, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const useProg = (a: number, d = 14) => prog(useCurrentFrame(), a, d);
export const useSpring = (a: number, damping = 13) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - a, fps, config: { damping, mass: 0.7 } });
};
export const vnd = (v: number) => `${Math.round(v).toLocaleString("vi-VN")}đ`;

/* ---------------------------------------------------------------------------------------------------------------- */
/* Trang sách                                                                                                        */
/* ---------------------------------------------------------------------------------------------------------------- */

export const EpisodeContext = React.createContext({ label: "", tint: 0 });

/** Trang sách tài chính: giấy kem có thớ, lưới chấm mờ, gáy sách bên trái, logo và nhãn tập trên cùng. `tint` 0..1 phủ màu cảnh báo (đỏ) hoặc tích cực (âm: emerald). */
export const BookPage: React.FC<{ children: React.ReactNode; tint?: number; label?: string }> = ({ children, tint = 0, label }) => {
  const ctx = useContext(EpisodeContext);
  return (
    <AbsoluteFill style={{ background: V4.paper, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${V4.paper2} 2.2px, transparent 2.4px)`, backgroundSize: "36px 36px", opacity: 0.9 }} />
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.28 }}>
        <filter id="v4grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={3} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 0 0.26  0 0 0 0.32 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#v4grain)" />
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(23,43,41,0.16) 0, rgba(23,43,41,0.04) 40px, transparent 90px)" }} />
      {tint !== 0 ? (
        <AbsoluteFill style={{ background: tint > 0 ? `rgba(220,38,38,${0.1 * tint})` : `rgba(16,185,129,${0.1 * -tint})`, mixBlendMode: "multiply" }} />
      ) : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(60,45,20,0.18) 100%)" }} />
      <div style={{ position: "absolute", top: 228, left: 80, right: 180, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Img src={staticFile("brand/logo-paper2pro-mark.png")} style={{ height: 44 }} />
          <span style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 30, color: V4.ink }}>
            Paper<span style={{ color: V4.teal }}>2</span>Pro
          </span>
        </div>
        <span style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: 26, color: V4.white, background: V4.teal, borderRadius: 999, padding: "6px 20px" }}>{label ?? ctx.label}</span>
      </div>
      <AbsoluteFill>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Chữ                                                                                                               */
/* ---------------------------------------------------------------------------------------------------------------- */

/** Tiêu đề động: từng từ bật lên lần lượt từ khung `at`. Từ trong `hi` tô màu `hiColor`. */
export const Kinetic: React.FC<{ text: string; at: number; size?: number; color?: string; hi?: string[]; hiColor?: string; serif?: boolean; step?: number; style?: React.CSSProperties; align?: "left" | "center" }> = ({
  text,
  at,
  size = 88,
  color = V4.ink,
  hi = [],
  hiColor = V4.gold,
  serif = true,
  step = 3,
  style,
  align = "left",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ fontFamily: serif ? V4.serif : V4.sans, fontWeight: 900, fontSize: size, lineHeight: 1.04, letterSpacing: "-0.02em", color, textAlign: align, ...style }}>
      {words.map((w, i) => {
        const p = spring({ frame: frame - at - i * step, fps, config: { damping: 12, mass: 0.6 } });
        const isHi = hi.some((h) => w.toUpperCase().startsWith(h.toUpperCase()));
        return (
          <span key={i} style={{ display: "inline-block", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * size * 0.5}px) scale(${0.85 + 0.15 * p})`, color: isHi ? hiColor : color, marginRight: size * 0.24 }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Nhãn bẫy: viên thuốc đỏ "BẪY 0n — tên", trượt vào ở `at`. */
export const TrapTag: React.FC<{ n: number; name: string; at: number; color?: string; prefix?: string; style?: React.CSSProperties }> = ({ n, name, at, color = V4.red, prefix = "BẪY", style }) => {
  const p = useSpring(at);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 14, background: color, color: V4.white, fontFamily: V4.sans, fontWeight: 800, fontSize: 34, padding: "10px 26px 10px 12px", borderRadius: 999, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * -80}px)`, boxShadow: "0 10px 20px -12px rgba(23,43,41,0.6)", ...style }}>
      <span style={{ background: V4.white, color, borderRadius: 999, padding: "2px 14px", fontSize: 28 }}>{prefix} 0{n}</span>
      {name}
    </div>
  );
};

/** Nhãn nhỏ góc: "Số liệu minh họa", "Biểu đồ minh họa", "Tin mô phỏng". */
export const IllusTag: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties; at?: number }> = ({ children = "Số liệu minh họa", style, at = 0 }) => (
  <div style={{ position: "absolute", fontFamily: V4.sans, fontWeight: 700, fontSize: 30, color: V4.teal, border: `3px dashed ${V4.teal}`, borderRadius: 10, padding: "4px 14px", background: "rgba(255,253,248,0.88)", opacity: useProg(at, 8), ...style }}>
    {children}
  </div>
);

/** Dòng nguồn nhỏ trên vùng phụ đề TikTok (đáy an toàn). */
export const SourceLine: React.FC<{ children: React.ReactNode; at?: number }> = ({ children, at = 4 }) => (
  <div style={{ position: "absolute", top: 1494, left: 70, width: 860, textAlign: "center", fontFamily: V4.sans, fontWeight: 600, fontSize: 26, lineHeight: 1.3, color: V4.inkSoft, opacity: useProg(at, 10) }}>{children}</div>
);

/* ---------------------------------------------------------------------------------------------------------------- */
/* Phụ đề sans, tối đa hai dòng                                                                                       */
/* ---------------------------------------------------------------------------------------------------------------- */

const TimingCtx = React.createContext<WordTiming[]>([]);
export const CaptionWords = TimingCtx.Provider;

const strip = (w: string) => w.toLowerCase().replace(/[.,:;!?…"“”()]/g, "");

/** Cụm phụ đề: ngắt ở dấu câu, mỗi cụm tối đa `max` từ (khoảng hai dòng ở cỡ 52). */
const groups = (words: WordTiming[], max = 7): WordTiming[][] => {
  const out: WordTiming[][] = [];
  let cur: WordTiming[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const end = /[.,:;!?…]$/.test(w.text);
    if ((end && cur.length >= 2) || cur.length >= max || i === words.length - 1) {
      out.push(cur);
      cur = [];
    }
  });
  return out;
};

/** Phụ đề: dải mực đậm chữ trắng, từ đang đọc tô vàng nhạt, từ khóa `keys` luôn vàng. */
export const SansCaption: React.FC<{ words: WordTiming[]; keys?: string[] }> = ({ words, keys = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const gs = groups(words.filter((w) => w.text.trim()));
  const g = gs.find((grp, i) => ms >= grp[0].startMs - 120 && ms < (gs[i + 1]?.[0].startMs ?? grp[grp.length - 1].endMs + 600) - 120);
  if (!g) return null;
  const keyset = keys.map(strip);
  return (
    <div style={{ position: "absolute", top: 1330, left: 80, width: 820, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(23,43,41,0.9)", borderRadius: 18, padding: "14px 28px 18px", maxWidth: 820, textAlign: "center", fontFamily: V4.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.22, color: V4.white, boxShadow: "0 14px 30px -18px rgba(23,43,41,0.8)" }}>
        {g.map((w, i) => {
          const on = ms >= w.startMs - 40;
          const isKey = keyset.includes(strip(w.text));
          return (
            <React.Fragment key={i}>
              <span style={{ color: isKey ? V4.goldLight : on ? V4.white : "rgba(255,253,248,0.55)", textDecoration: isKey && on ? `underline 5px ${V4.goldLight}` : undefined, textUnderlineOffset: 8 }}>{w.text}</span>
              {i < g.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Máy quay, số tiền                                                                                                  */
/* ---------------------------------------------------------------------------------------------------------------- */

export type Shot = { at: number; scale: number; x?: number; y?: number; px?: number; py?: number; d?: number };

/**
 * Máy quay ảo: phóng `scale` quanh điểm `x`,`y` (px trang) và lia `px`,`py`; chuyển mềm giữa các mốc trong `d` khung.
 * Mốc đầu là trạng thái ban đầu.
 */
export const Camera: React.FC<{ shots: Shot[]; children: React.ReactNode; shake?: { x: number; y: number } }> = ({ shots, children, shake = { x: 0, y: 0 } }) => {
  const frame = useCurrentFrame();
  const v = { s: shots[0].scale, x: shots[0].x ?? 540, y: shots[0].y ?? 960, px: shots[0].px ?? 0, py: shots[0].py ?? 0 };
  for (let i = 1; i < shots.length; i++) {
    const p = prog(frame, shots[i].at, shots[i].d ?? 12);
    v.s += (shots[i].scale - v.s) * p;
    v.x += ((shots[i].x ?? 540) - v.x) * p;
    v.y += ((shots[i].y ?? 960) - v.y) * p;
    v.px += ((shots[i].px ?? 0) - v.px) * p;
    v.py += ((shots[i].py ?? 0) - v.py) * p;
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${v.px + shake.x}px, ${v.py + shake.y}px) scale(${v.s})`, transformOrigin: `${v.x}px ${v.y}px` }}>
      {children}
    </AbsoluteFill>
  );
};

/** Rung khi va chạm ở khung `at` (tắt dần 12 khung). Dùng tiết chế. */
export const useHit = (at: number, strength = 10) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 12) return { x: 0, y: 0 };
  const k = Math.exp(-f / 3) * strength;
  return { x: Math.sin(f * 2.9) * k * 0.6, y: Math.cos(f * 3.3) * k };
};

/** Số tiền chạy qua các mốc `{at, v}`; đổi màu đỏ khi giảm. */
export const MoneyCounter: React.FC<{ keys: { at: number; v: number }[]; size?: number; label?: string; style?: React.CSSProperties; d?: number }> = ({ keys, size = 72, label, style, d = 18 }) => {
  const frame = useCurrentFrame();
  let v = keys[0].v;
  let falling = false;
  for (let i = 1; i < keys.length; i++) {
    const p = prog(frame, keys[i].at, d);
    if (p > 0 && keys[i].v < keys[i - 1].v) falling = true;
    v = v + (keys[i].v - v) * p;
  }
  return (
    <div style={{ background: V4.white, border: `5px solid ${V4.ink}`, borderRadius: 22, padding: "14px 26px", boxShadow: "0 16px 26px -16px rgba(23,43,41,0.6)", ...style }}>
      {label ? <div style={{ fontFamily: V4.sans, fontWeight: 700, fontSize: size * 0.36, color: V4.inkSoft }}>{label}</div> : null}
      <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: size, color: falling ? V4.red : V4.ink, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", lineHeight: 1 }}>{vnd(v)}</div>
    </div>
  );
};

/** Số lớn đập xuống (con số chính của cảnh). */
export const BigSlam: React.FC<{ at: number; children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties; rotate?: number }> = ({ at, children, size = 150, color = V4.red, style, rotate = -4 }) => {
  const p = useSpring(at, 10);
  const frame = useCurrentFrame();
  if (frame < at - 1) return null;
  return (
    <div style={{ position: "absolute", fontFamily: V4.serif, fontWeight: 900, fontSize: size, color, lineHeight: 1, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", transform: `scale(${2 - p}) rotate(${rotate}deg)`, opacity: Math.min(1, p * 1.6), textShadow: `0 6px 0 ${V4.white}, 0 18px 30px rgba(220,38,38,0.25)`, whiteSpace: "nowrap", ...style }}>
      {children}
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Khung video: thời lượng theo mp3, lật trang                                                                         */
/* ---------------------------------------------------------------------------------------------------------------- */

const TURN = 12;

type Loaded = { key: string; audio: string; words: WordTiming[]; frames: number };
export type V4VideoProps = { scenes: Loaded[] | null };
export type V4Spec = { key: string; file: string; Comp: React.FC; tail?: number };

const PageFlip: React.FC<{ children: React.ReactNode; first: boolean }> = ({ children, first }) => {
  const frame = useCurrentFrame();
  const t = first ? 1 : interpolate(frame, [0, TURN], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  if (t >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ perspective: 2600 }}>
      <AbsoluteFill style={{ transformOrigin: "left center", transform: `rotateY(${(1 - t) * -88}deg)`, boxShadow: `${-30 * (1 - t)}px 0 60px rgba(23,43,41,${0.45 * (1 - t)})` }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Dựng một video từ danh sách cảnh (`file`: tên mp3/json trong `dir`). Phụ đề lấy thời gian từ json. */
export const makeV4 = (dir: string, specs: V4Spec[], label: string, keys: string[] = [], music?: { file: string; volume: number; pause?: number }) => {
  const calculate: CalculateMetadataFunction<V4VideoProps> = async () => {
    const loaded: Loaded[] = [];
    for (const s of specs) {
      const audio = staticFile(`${dir}/${s.file}.mp3`);
      const seconds = await getAudioDurationInSeconds(audio);
      const res = await fetch(staticFile(`${dir}/${s.file}.json`));
      const words = ((await res.json()) as WordTiming[]).filter((w) => w.text.trim());
      loaded.push({ key: s.key, audio, words, frames: Math.ceil(seconds * 30) + (s.tail ?? 18) });
    }
    const frames = loaded.reduce((sum, s) => sum + s.frames, 0) - TURN * (loaded.length - 1);
    return { durationInFrames: frames, props: { scenes: loaded } };
  };
  const Video: React.FC<V4VideoProps> = ({ scenes }) => {
    if (!scenes) return null;
    // khoảng có giọng (khung toàn video) để hạ nhạc nền
    const speech: [number, number][] = [];
    let at = 0;
    for (const s of scenes) {
      for (const w of s.words) speech.push([at + (w.startMs / 1000) * 30, at + (w.endMs / 1000) * 30]);
      at += s.frames - TURN;
    }
    const musicVolume = (f: number) => {
      if (!music) return 0;
      let gap = Infinity;
      for (const [a, b] of speech) {
        if (f >= a && f <= b) return music.volume;
        gap = Math.min(gap, f < a ? a - f : f - b);
      }
      const up = Math.min(1, Math.max(0, (gap - 6) / 10));
      return music.volume + ((music.pause ?? music.volume) - music.volume) * up;
    };
    let from = 0;
    return (
      <EpisodeContext.Provider value={{ label, tint: 0 }}>
        <AbsoluteFill style={{ background: V4.paper }}>
          {scenes.map((s, i) => {
            const Comp = specs.find((x) => x.key === s.key)!.Comp;
            const start = from;
            from += s.frames - TURN;
            return (
              <Sequence key={s.key + i} from={start} durationInFrames={s.frames}>
                <PageFlip first={i === 0}>
                  <SceneTimingProvider value={{ words: s.words, offset: 0 }}>
                    <Comp />
                  </SceneTimingProvider>
                  <SansCaption words={s.words} keys={keys} />
                </PageFlip>
                <Html5Audio src={s.audio} />
                {i > 0 ? (
                  <Sequence from={0} durationInFrames={20} layout="none">
                    <Html5Audio src={staticFile("mxh/nguoi-moi/sfx/lat-trang.wav")} volume={0.45} />
                  </Sequence>
                ) : null}
              </Sequence>
            );
          })}
          {music ? <Html5Audio src={staticFile(`${dir}/${music.file}`)} volume={musicVolume} /> : null}
        </AbsoluteFill>
      </EpisodeContext.Provider>
    );
  };
  return { Video, calculate };
};

/** Hiệu ứng âm thanh của V4 (`public/<dir>/sfx/`). */
export const Snd: React.FC<{ dir: string; name: string; at: number; volume?: number }> = ({ dir, name, at, volume = 0.6 }) => (
  <Sequence from={Math.max(0, at)} layout="none">
    <Html5Audio src={staticFile(`${dir}/sfx/${name}`)} volume={volume} />
  </Sequence>
);

/* ---------------------------------------------------------------------------------------------------------------- */
/* Minh họa tài chính (vector, cùng nét)                                                                              */
/* ---------------------------------------------------------------------------------------------------------------- */

let gid = 0;
/** Thỏi vàng có chuyển sắc, vệt sáng chạy qua theo `shine` 0..1, khắc chữ `text`. */
export const GoldBar: React.FC<{ width?: number; text?: string; shine?: number }> = ({ width = 260, text = "999.9", shine = -1 }) => {
  const id = React.useMemo(() => `gb${gid++}`, []);
  return (
    <svg width={width} height={width * 0.52} viewBox="0 0 260 136" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d="M40 20 L 220 20 L 252 128 L 8 128 Z" />
        </clipPath>
      </defs>
      <path d="M8 128 L 252 128 L 220 60 L 40 60 Z" fill={`url(#${id}f)`} {...STROKE} />
      <path d="M40 20 L 220 20 L 220 60 L 40 60 Z" fill={`url(#${id}t)`} {...STROKE} />
      <path d="M40 20 L 8 128 M220 20 L 252 128" fill="none" {...STROKE} />
      <text x={130} y={106} textAnchor="middle" fontFamily={V4.serif} fontWeight={900} fontSize={30} fill="#7C2D12" opacity={0.75}>
        {text}
      </text>
      {shine >= 0 && shine <= 1 ? (
        <g clipPath={`url(#${id}c)`}>
          <rect x={-60 + shine * 360} y={0} width={40} height={140} fill="rgba(255,255,255,0.6)" transform="skewX(-20)" />
        </g>
      ) : null}
    </svg>
  );
};

/** Tờ tiền chung (không phải mẫu tiền thật). */
export const Banknote: React.FC<{ width?: number; text?: string; color?: string }> = ({ width = 220, text = "100K", color = "#5FB89A" }) => (
  <svg width={width} height={width * 0.5} viewBox="0 0 220 110" style={{ overflow: "visible" }}>
    <rect x={4} y={4} width={212} height={102} rx={10} fill={color} {...STROKE} />
    <rect x={18} y={18} width={184} height={74} rx={6} fill="none" stroke={V4.ink} strokeWidth={2.5} strokeDasharray="4 6" />
    <circle cx={110} cy={55} r={26} fill="none" stroke={V4.ink} strokeWidth={3} />
    <text x={44} y={44} textAnchor="middle" fontFamily={V4.serif} fontWeight={900} fontSize={22} fill={V4.ink}>
      {text}
    </text>
  </svg>
);

/** Ví da; `open` 0..1 mở nắp, tờ tiền nhô ra. */
export const Wallet: React.FC<{ width?: number; open?: number; note?: string }> = ({ width = 260, open = 0, note }) => (
  <svg width={width} height={width * 0.8} viewBox="0 0 260 208" style={{ overflow: "visible" }}>
    <rect x={10} y={60} width={240} height={140} rx={22} fill="#8A5A36" {...STROKE} />
    <g transform={`translate(0 ${-open * 50})`}>
      <rect x={40} y={40} width={160} height={70} rx={8} fill="#5FB89A" {...STROKE} />
      {note ? (
        <text x={120} y={86} textAnchor="middle" fontFamily={V4.sans} fontWeight={800} fontSize={26} fill={V4.ink}>
          {note}
        </text>
      ) : null}
    </g>
    <rect x={10} y={100} width={240} height={100} rx={22} fill="#A06B42" {...STROKE} />
    <rect x={180} y={130} width={70} height={40} rx={12} fill="#8A5A36" {...STROKE} />
    <circle cx={208} cy={150} r={8} fill={V4.goldLight} stroke={V4.ink} strokeWidth={3} />
  </svg>
);

/** Két sắt; `door` 0 đóng .. 1 mở, `children` là đồ bên trong. */
export const Safe: React.FC<{ size?: number; door: number; children?: React.ReactNode }> = ({ size = 420, door, children }) => (
  <div style={{ position: "relative", width: size, height: size * 0.95 }}>
    <svg width={size} height={size * 0.95} viewBox="0 0 400 380" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <rect x={10} y={10} width={380} height={340} rx={26} fill="#4B5B59" {...STROKE} />
      <rect x={40} y={40} width={320} height={280} rx={14} fill="#2A3836" {...STROKE} />
      <rect x={60} y={350} width={50} height={24} rx={6} fill="#2A3836" {...STROKE} />
      <rect x={290} y={350} width={50} height={24} rx={6} fill="#2A3836" {...STROKE} />
    </svg>
    <div style={{ position: "absolute", left: size * 0.1, top: size * 0.1, width: size * 0.8, height: size * 0.7, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
    <div style={{ position: "absolute", left: size * 0.1, top: size * 0.1, width: size * 0.8, height: size * 0.7, transformOrigin: "0% 50%", transform: `perspective(1200px) rotateY(${-door * 105}deg)` }}>
      <svg width="100%" height="100%" viewBox="0 0 320 280" style={{ overflow: "visible" }}>
        <rect x={0} y={0} width={320} height={280} rx={14} fill="#64748B" {...STROKE} />
        <rect x={18} y={18} width={284} height={244} rx={10} fill="none" stroke={V4.ink} strokeWidth={3} />
        <circle cx={160} cy={140} r={58} fill="#94A3B8" {...STROKE} />
        <circle cx={160} cy={140} r={14} fill={V4.ink} />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1={160} y1={140} x2={160 + 46 * Math.cos((a * Math.PI) / 180)} y2={140 + 46 * Math.sin((a * Math.PI) / 180)} stroke={V4.ink} strokeWidth={5} />
        ))}
        <rect x={276} y={110} width={22} height={60} rx={6} fill={V4.goldLight} {...STROKE} />
      </svg>
    </div>
  </div>
);

/** Máy in tiền: tờ tiền trượt ra liên tục. */
export const Printer: React.FC<{ width?: number; speed?: number }> = ({ width = 360, speed = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={width} height={width * 1.05} viewBox="0 0 360 378" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="prOut">
          <rect x={40} y={190} width={280} height={190} />
        </clipPath>
      </defs>
      <g clipPath="url(#prOut)">
        {[0, 1, 2, 3].map((i) => {
          const y = 150 + (((frame * 4 * speed + i * 50) % 200));
          return (
            <g key={i} transform={`translate(70 ${y})`}>
              <rect x={0} y={0} width={220} height={60} rx={6} fill="#5FB89A" {...STROKE} />
              <circle cx={110} cy={30} r={16} fill="none" stroke={V4.ink} strokeWidth={3} />
            </g>
          );
        })}
      </g>
      <rect x={20} y={40} width={320} height={160} rx={20} fill="#CBD5E1" {...STROKE} />
      <rect x={50} y={70} width={160} height={50} rx={8} fill={V4.ink} />
      <circle cx={270} cy={95} r={16} fill={V4.red} {...STROKE} />
      <rect x={40} y={180} width={280} height={20} rx={6} fill={V4.ink} />
    </svg>
  );
};

/** Xe goòng mỏ vàng, cuốc chim, vài cục vàng; `fill` 0..1 lượng vàng. */
export const MineCart: React.FC<{ width?: number; fill?: number }> = ({ width = 360, fill = 1 }) => (
  <svg width={width} height={width * 1.05} viewBox="0 0 360 378" style={{ overflow: "visible" }}>
    <path d="M10 40 L 180 10 L 350 40 L 350 360 L 10 360 Z" fill="#7C5A3C" {...STROKE} opacity={0.9} />
    <path d="M40 360 L 40 260 C 40 120, 320 120, 320 260 L 320 360" fill="#3B2A1E" {...STROKE} />
    <line x1={0} y1={350} x2={360} y2={350} {...STROKE} />
    <g transform="translate(90 220)">
      {Array.from({ length: 4 }).map((_, i) => (
        <circle key={i} cx={30 + i * 45} cy={18 - (i % 2) * 14} r={20} fill="#F59E0B" stroke={V4.ink} strokeWidth={4} opacity={i < Math.round(fill * 4) ? 1 : 0} />
      ))}
      <path d="M0 30 L 200 30 L 180 110 L 20 110 Z" fill="#64748B" {...STROKE} />
      <circle cx={50} cy={118} r={16} fill={V4.ink} />
      <circle cx={150} cy={118} r={16} fill={V4.ink} />
    </g>
    <g transform="translate(250 150) rotate(30)">
      <line x1={0} y1={0} x2={0} y2={90} stroke="#8A5A36" strokeWidth={10} strokeLinecap="round" />
      <path d="M-40 4 C -10 -16, 10 -16, 40 4" fill="none" stroke="#94A3B8" strokeWidth={10} strokeLinecap="round" />
    </g>
  </svg>
);

/** Chiếc khiên ghép từ thỏi vàng, viền emerald; `build` 0..1 ghép dần. */
export const Shield: React.FC<{ size?: number; build?: number; glow?: number }> = ({ size = 320, build = 1, glow = 0 }) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 300 345" style={{ overflow: "visible" }}>
    <defs>
      <clipPath id="shClip">
        <path d="M150 10 L 285 60 C 285 200, 230 290, 150 335 C 70 290, 15 200, 15 60 Z" />
      </clipPath>
    </defs>
    {glow > 0 ? <path d="M150 10 L 285 60 C 285 200, 230 290, 150 335 C 70 290, 15 200, 15 60 Z" fill="none" stroke={V4.emerald} strokeWidth={30} opacity={0.25 * glow} /> : null}
    <path d="M150 10 L 285 60 C 285 200, 230 290, 150 335 C 70 290, 15 200, 15 60 Z" fill={V4.white} />
    <g clipPath="url(#shClip)">
      {Array.from({ length: 12 }).map((_, i) => {
        const r = Math.floor(i / 3);
        const c = i % 3;
        const on = i / 12 < build;
        return <rect key={i} x={20 + c * 90 + (r % 2) * 20} y={30 + r * 78} width={86} height={72} rx={8} fill={on ? "#F59E0B" : "transparent"} stroke={on ? "#B45309" : "transparent"} strokeWidth={4} transform={on ? undefined : "translate(0 -40)"} />;
      })}
    </g>
    <path d="M150 10 L 285 60 C 285 200, 230 290, 150 335 C 70 290, 15 200, 15 60 Z" fill="none" stroke={V4.emerald} strokeWidth={12} strokeLinejoin="round" />
    <path d="M150 10 L 285 60 C 285 200, 230 290, 150 335 C 70 290, 15 200, 15 60 Z" fill="none" stroke={V4.ink} strokeWidth={5} />
  </svg>
);

/** Giỏ hàng có rau, sữa, gạo. */
export const Basket: React.FC<{ width?: number }> = ({ width = 220 }) => (
  <svg width={width} height={width * 0.85} viewBox="0 0 220 187" style={{ overflow: "visible" }}>
    <rect x={40} y={20} width={44} height={70} rx={8} fill={V4.white} {...STROKE} />
    <rect x={90} y={40} width={50} height={50} rx={8} fill="#FDE68A" {...STROKE} />
    <path d="M150 90 C 140 40, 190 30, 180 90" fill={V4.emerald} {...STROKE} />
    <path d="M14 80 L 206 80 L 186 180 L 34 180 Z" fill="#D9A066" {...STROKE} />
    <path d="M40 110 L 180 110 M48 145 L 172 145" stroke={V4.ink} strokeWidth={4} />
  </svg>
);

/** Sóng lạm phát đỏ, `x` dịch theo thời gian. */
export const InflationWave: React.FC<{ width?: number; level?: number }> = ({ width = 900, level = 1 }) => {
  const frame = useCurrentFrame();
  const ph = frame / 8;
  const pts = Array.from({ length: 31 }, (_, i) => {
    const x = (i / 30) * width;
    const y = 60 - level * 40 + Math.sin(i / 3 + ph) * 16;
    return `${x},${y}`;
  });
  return (
    <svg width={width} height={160} viewBox={`0 0 ${width} 160`} style={{ overflow: "visible" }}>
      <path d={`M0,160 L ${pts.join(" L ")} L ${width},160 Z`} fill="rgba(220,38,38,0.78)" stroke={V4.ink} strokeWidth={5} strokeLinejoin="round" />
      <text x={width / 2} y={130} textAnchor="middle" fontFamily={V4.sans} fontWeight={800} fontSize={40} fill={V4.white}>
        LẠM PHÁT
      </text>
    </svg>
  );
};

/** Tờ lịch có số năm. */
export const CalendarCard: React.FC<{ width?: number; text: string }> = ({ width = 200, text }) => (
  <div style={{ width, height: width * 0.9, background: V4.white, border: `5px solid ${V4.ink}`, borderRadius: 16, overflow: "hidden", boxShadow: "0 14px 24px -14px rgba(23,43,41,0.6)" }}>
    <div style={{ height: "28%", background: V4.teal }} />
    <div style={{ fontFamily: V4.serif, fontWeight: 900, fontSize: width * 0.24, textAlign: "center", color: V4.ink, marginTop: width * 0.08 }}>{text}</div>
  </div>
);

/** Ngôi nhà mái xanh ngọc. */
export const HouseArt: React.FC<{ width?: number }> = ({ width = 380 }) => (
  <svg width={width} height={width * 0.9} viewBox="0 0 380 342" style={{ overflow: "visible" }}>
    <rect x={260} y={40} width={36} height={80} fill="#94A3B8" {...STROKE} />
    <rect x={60} y={150} width={260} height={180} fill={V4.white} {...STROKE} />
    <path d="M20 160 L 190 30 L 360 160 Z" fill={V4.teal} {...STROKE} />
    <rect x={160} y={220} width={60} height={110} rx={6} fill="#B45309" {...STROKE} />
    <rect x={88} y={190} width={50} height={50} rx={6} fill="#BFDBFE" {...STROKE} />
    <rect x={242} y={190} width={50} height={50} rx={6} fill="#BFDBFE" {...STROKE} />
  </svg>
);

/** Thông báo tin tức mô phỏng (không tên báo thật). */
export const NewsPop: React.FC<{ at: number; title: string; style?: React.CSSProperties }> = ({ at, title, style }) => {
  const p = useSpring(at, 12);
  return (
    <div style={{ position: "absolute", width: 520, display: "flex", gap: 16, alignItems: "center", background: V4.white, border: `4px solid ${V4.ink}`, borderRadius: 20, padding: "14px 20px", boxShadow: "0 16px 26px -16px rgba(23,43,41,0.7)", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -40}px) scale(${0.9 + 0.1 * p})`, ...style }}>
      <div style={{ width: 54, height: 54, flexShrink: 0, borderRadius: 14, background: V4.red, color: V4.white, fontFamily: V4.sans, fontWeight: 900, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>!</div>
      <div>
        <div style={{ fontFamily: V4.sans, fontWeight: 600, fontSize: 20, color: V4.inkSoft }}>Tin mô phỏng · vừa xong</div>
        <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 32, color: V4.ink, lineHeight: 1.1 }}>{title}</div>
      </div>
    </div>
  );
};

/** Người trong đám đông: bóng đầu vai đổ màu (không phải người que). */
export const CrowdPerson: React.FC<{ color: string; size?: number }> = ({ color, size = 90 }) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 90 99" style={{ overflow: "visible" }}>
    <path d="M8 99 C 8 64, 82 64, 82 99 Z" fill={color} {...STROKE} />
    <circle cx={45} cy={38} r={24} fill="#F2C9A0" {...STROKE} />
    <path d="M21 36 C 22 10, 68 8, 69 34 C 58 26, 36 24, 21 36 Z" fill={V4.ink} />
  </svg>
);

/** Sổ kế hoạch mở. */
export const Planner: React.FC<{ width?: number; children?: React.ReactNode }> = ({ width = 600, children }) => (
  <div style={{ position: "relative", width, background: V4.white, border: `5px solid ${V4.ink}`, borderRadius: 18, padding: "26px 30px 26px 60px", boxShadow: "0 20px 30px -18px rgba(23,43,41,0.6)" }}>
    <div style={{ position: "absolute", left: 18, top: 20, bottom: 20, width: 14, backgroundImage: `radial-gradient(${V4.ink} 5px, transparent 6px)`, backgroundSize: "14px 40px" }} />
    {children}
  </div>
);

/** Biểu tượng bị gạch chéo đỏ ở khung `at`. */
export const CrossedIcon: React.FC<{ at: number; label: string; children: React.ReactNode }> = ({ at, label, children }) => {
  const p = useProg(at, 10);
  return (
    <div style={{ position: "relative", width: 220, textAlign: "center" }}>
      <div style={{ opacity: 1 - 0.45 * p }}>{children}</div>
      <svg width={200} height={200} viewBox="0 0 200 200" style={{ position: "absolute", left: 10, top: -10, overflow: "visible" }}>
        <circle cx={100} cy={100} r={86} fill="none" stroke={V4.red} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        <line x1={40} y1={160} x2={160} y2={40} stroke={V4.red} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, p * 2 - 1)} />
      </svg>
      <div style={{ fontFamily: V4.sans, fontWeight: 800, fontSize: 32, color: V4.ink, marginTop: 6 }}>{label}</div>
    </div>
  );
};

/** Quầy tiệm vàng (tên chung, không thương hiệu). */
export const ShopCounter: React.FC<{ width?: number }> = ({ width = 900 }) => (
  <svg width={width} height={width * 0.62} viewBox="0 0 900 560" style={{ overflow: "visible" }}>
    <rect x={60} y={20} width={780} height={110} rx={16} fill="#7F1D1D" {...STROKE} />
    <text x={450} y={98} textAnchor="middle" fontFamily={V4.serif} fontWeight={900} fontSize={66} fill={V4.goldLight} letterSpacing={6}>
      TIỆM VÀNG
    </text>
    <rect x={20} y={380} width={860} height={40} rx={10} fill="#B45309" {...STROKE} />
    <rect x={40} y={420} width={820} height={130} fill="#92400E" {...STROKE} />
    <rect x={80} y={440} width={740} height={90} rx={8} fill="rgba(191,219,254,0.55)" {...STROKE} />
  </svg>
);
