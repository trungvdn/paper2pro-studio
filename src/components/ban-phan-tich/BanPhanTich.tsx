import React, { useMemo } from "react";
import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AIHostCue, AIHostExpression, Face, blinkLevel, hostBeats } from "../AIHost";
import { Paper2ProLogo } from "../Paper2ProLogo";
import { CaptionChunk, WordTiming, chunkWords } from "../../lib/captions";
import { LessonProps, SceneRenderer } from "../../lib/lesson";
import { FONT_FAMILY } from "../../theme";

/**
 * Phong cách "Bàn phân tích" cho video bài giảng dài (khóa Phân tích cơ bản doanh nghiệp, docs/khoa-co-ban.md):
 * nền giấy ngà như bản báo cáo in, mực xanh đậm, bút dạ vàng tô dòng đang nói, xanh ngọc của logo Paper2Pro làm màu nhấn,
 * tiêu đề chữ có chân (Lora). Khổ ngang 1920×1080. Người dẫn (ảnh AI Host) trong khung tròn ở góc dưới bên phải.
 *
 * Bố cục cố định để chữ không đè người dẫn: nội dung trong `CONTENT`, phụ đề canh giữa vùng bên trái khung tròn.
 */

const { fontFamily: SERIF } = loadLora("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext", "vietnamese"] });

export const BP = {
  paper: "#F6F2EA",
  paperDeep: "#EEE8DC",
  line: "rgba(20, 36, 58, 0.055)",
  ink: "#14243A",
  muted: "#5D6878",
  faint: "#9AA2AE",
  teal: "#0E8F72",
  tealSoft: "#DDF1EA",
  marker: "rgba(255, 210, 74, 0.62)",
  loss: "#C2410C",
  lossSoft: "#FBE6DC",
  card: "#FFFFFF",
  border: "#E3DCCF",
  serif: SERIF,
  sans: FONT_FAMILY,
} as const;

/** Vùng nội dung của cảnh (px trên khung 1920×1080). */
export const CONTENT = { left: 96, top: 262, width: 1920 - 96 * 2, height: 520 } as const;

const HOST = { d: 190, right: 56, bottom: 52 } as const;
const SUB = { left: 96, right: 1920 - HOST.right - HOST.d - 48, top: 840 } as const;

/** Sáu phần của một bài (khung chung trong docs/khoa-co-ban.md). */
export const PARTS = ["Mở bài", "Khái niệm", "Làm mẫu", "Câu hỏi", "Số liệu thật", "Tóm tắt"] as const;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Hiện dần từ frame `at`: mờ sang rõ, trượt lên nhẹ. */
export const useAppear = (at: number, dist = 18) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - at, fps, config: { damping: 20, mass: 0.8 } });
  return { opacity: interpolate(p, [0, 0.6], [0, 1], clamp), transform: `translateY(${(1 - p) * dist}px)` } as React.CSSProperties;
};

// ---------- Khung bài ----------

export type BpLessonDef = {
  badge: string;
  /** Phần của bài (chỉ số trong `PARTS`) theo cảnh. */
  parts: Record<string, number>;
  /** Tên các phần khi khác `PARTS` (khóa Wyckoff không có phần "Số liệu thật"). */
  partNames?: readonly string[];
  /** Biểu cảm người dẫn theo lời đọc từng cảnh. */
  host: Record<string, AIHostCue[]>;
  renderers: Record<string, SceneRenderer>;
};

export const bpLesson = (def: BpLessonDef): React.FC<LessonProps> => {
  const C: React.FC<LessonProps> = ({ scenes }) => {
    const { fps } = useVideoConfig();
    const list = scenes ?? [];
    let start = 0;
    const spans = list.map((s) => {
      const frames = Math.max(1, Math.round((s.seconds + (s.padAfter ?? 0)) * fps));
      const span = { s, from: start, frames, speechFrames: Math.round(s.seconds * fps) };
      start += frames;
      return span;
    });
    const beats = spans.flatMap(({ s, from }) => hostBeats(s.id, s.words, def.host[s.id] ?? [], from, fps));
    const allWords = spans.flatMap(({ s, from }) => s.words.map((w) => ({ ...w, startMs: w.startMs + (from / fps) * 1000, endMs: w.endMs + (from / fps) * 1000 })));
    const partAt = spans.map(({ s, from }) => ({ from, part: def.parts[s.id] ?? 0 }));
    return (
      <AbsoluteFill style={{ fontFamily: BP.sans, background: BP.paper, color: BP.ink }}>
        <PaperBackground />
        {spans.map(({ s, from, frames, speechFrames }) => {
          const Render = def.renderers[s.id];
          return (
            <Sequence key={s.id} from={from} durationInFrames={frames} name={s.title}>
              {Render ? <Render words={s.words} frames={frames} speechFrames={speechFrames} cue={makeCue(s.words, fps)} /> : null}
              {s.audioSrc ? <Html5Audio src={s.audioSrc} /> : null}
            </Sequence>
          );
        })}
        <Header badge={def.badge} partAt={partAt} names={def.partNames ?? PARTS} />
        <Subtitle words={allWords} />
        <NarratorCircle beats={beats.length ? beats : [{ at: 0, expression: "than_thien" }]} words={allWords} />
        <Progress />
      </AbsoluteFill>
    );
  };
  return C;
};

const norm = (w: string) => w.toLowerCase().replace(/[.,:;!?…"“”()]/g, "");
const makeCue = (words: WordTiming[], fps: number) => (phrase: string, fallbackSec: number, nth = 0): number => {
  const target = phrase.split(/\s+/).map(norm);
  let seen = 0;
  for (let i = 0; i + target.length <= words.length; i++) {
    if (target.every((t, k) => norm(words[i + k].text) === t)) {
      if (seen === nth) return Math.round((words[i].startMs / 1000) * fps);
      seen++;
    }
  }
  return Math.round(fallbackSec * fps);
};

/** Giấy ngà có dòng kẻ ngang mảnh như sổ kế toán, mép tối dần rất nhẹ. */
const PaperBackground: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent 47px, ${BP.line} 47px, ${BP.line} 48px), radial-gradient(ellipse at 50% 40%, ${BP.paper} 55%, ${BP.paperDeep} 100%)`,
    }}
  />
);

const Header: React.FC<{ badge: string; partAt: { from: number; part: number }[]; names: readonly string[] }> = ({ badge, partAt, names }) => {
  const frame = useCurrentFrame();
  const current = partAt.filter((p) => p.from <= frame).pop()?.part ?? 0;
  return (
    <>
      <div style={{ position: "absolute", top: 40, left: 64, display: "flex", alignItems: "center", gap: 22 }}>
        <Paper2ProLogo height={36} onLight />
        <div style={{ width: 2, height: 30, background: BP.border }} />
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: BP.muted }}>{badge}</div>
      </div>
      <div style={{ position: "absolute", top: 38, right: 64, display: "flex", alignItems: "center", gap: 10 }}>
        {names.map((name, i) => {
          const done = i < current;
          const now = i === current;
          return (
            <React.Fragment key={name}>
              {i > 0 ? <div style={{ width: 22, height: 2, background: done || now ? BP.teal : BP.border }} /> : null}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: now ? "7px 16px 7px 8px" : "7px 8px",
                  borderRadius: 999,
                  background: now ? BP.ink : "transparent",
                  color: now ? "#fff" : done ? BP.teal : BP.faint,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 15,
                    fontWeight: 900,
                    background: now ? BP.teal : done ? BP.tealSoft : "transparent",
                    border: now || done ? "none" : `2px solid ${BP.border}`,
                    color: now ? "#fff" : done ? BP.teal : BP.faint,
                  }}
                >
                  {done ? "✓" : i + 1}
                </div>
                {now ? name : null}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

/** Tiêu đề cảnh: nhãn phần nhỏ màu xanh ngọc, tiêu đề chữ có chân, gạch nhấn ngắn. */
export const BpTitle: React.FC<{ kicker: string; title: string }> = ({ kicker, title }) => {
  const a = useAppear(0, 14);
  return (
    <div style={{ position: "absolute", left: CONTENT.left, top: 128, right: 96, ...a }}>
      <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 5, textTransform: "uppercase", color: BP.teal }}>{kicker}</div>
      <div style={{ fontFamily: BP.serif, fontSize: 58, fontWeight: 700, lineHeight: 1.15, marginTop: 8, color: BP.ink }}>{title}</div>
      <div style={{ width: 84, height: 5, borderRadius: 3, background: BP.teal, marginTop: 14 }} />
    </div>
  );
};

// ---------- Phụ đề ----------

const findChunk = (chunks: CaptionChunk[], nowMs: number): number => {
  for (let i = chunks.length - 1; i >= 0; i--) {
    if (nowMs >= chunks[i].startMs) {
      const next = chunks[i + 1];
      const until = next ? Math.min(next.startMs, chunks[i].endMs + 600) : chunks[i].endMs + 600;
      return nowMs < until ? i : -1;
    }
  }
  return -1;
};

/** Phụ đề trên thẻ trắng, từ đang đọc tô bút dạ vàng; canh giữa vùng bên trái người dẫn. */
const Subtitle: React.FC<{ words: WordTiming[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chunks = useMemo(() => chunkWords(words, 8), [words]);
  const nowMs = (frame / fps) * 1000;
  const i = findChunk(chunks, nowMs);
  if (i === -1) return null;
  const chunk = chunks[i];
  const p = spring({ frame: frame - Math.round((chunk.startMs / 1000) * fps), fps, config: { damping: 16, stiffness: 220 } });
  return (
    <div style={{ position: "absolute", left: SUB.left, width: SUB.right - SUB.left, top: SUB.top, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "6px 0px",
          maxWidth: "100%",
          padding: "16px 26px",
          borderRadius: 18,
          background: "rgba(255,255,255,0.94)",
          border: `1.5px solid ${BP.border}`,
          boxShadow: "0 10px 28px rgba(20,36,58,0.12)",
          fontSize: 38,
          fontWeight: 700,
          lineHeight: 1.25,
          opacity: interpolate(p, [0, 0.5], [0, 1], clamp),
          transform: `translateY(${(1 - p) * 8}px)`,
        }}
      >
        {chunk.words.map((w, k) => {
          const active = nowMs >= w.startMs && (nowMs < w.endMs || k === chunk.words.length - 1);
          const spoken = nowMs >= w.endMs;
          return (
            <span
              key={`${w.startMs}-${k}`}
              style={{
                padding: "0 7px",
                borderRadius: 8,
                background: active ? BP.marker : "transparent",
                color: active || spoken ? BP.ink : "rgba(20,36,58,0.5)",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Người dẫn trong khung tròn ----------

/** Nhịp nói 0..1 theo thời gian từng từ (không cần file âm thanh): vòng sáng quanh khung tròn và cái gật nhẹ theo giọng. */
const useSpeaking = (words: WordTiming[]) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let on = 0;
  for (let d = -4; d <= 4; d++) {
    const t = ((frame + d) / fps) * 1000;
    if (words.some((w) => t >= w.startMs - 40 && t <= w.endMs + 40)) on++;
  }
  return on / 9;
};

const NarratorCircle: React.FC<{ beats: { at: number; expression: AIHostExpression }[]; words: WordTiming[] }> = ({ beats, words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const energy = useSpeaking(words);
  const idx = Math.max(0, beats.filter((b) => b.at <= frame).length - 1);
  const now = beats[idx];
  const prev = idx > 0 && beats[idx - 1].expression !== now.expression ? beats[idx - 1] : null;
  const mix = prev ? interpolate(frame, [now.at, now.at + 5], [0, 1], clamp) : 1;
  const blink = blinkLevel(frame, fps);
  const t = frame / fps;
  const tilt = 0.8 * Math.sin((2 * Math.PI * t) / 6.2) + 0.5 * Math.sin((2 * Math.PI * t) / 2.3 + 1) * energy;
  const breathe = 1 + 0.008 * Math.sin((2 * Math.PI * t) / 3.6);
  const come = spring({ frame: frame - 6, fps, config: { damping: 16 } });

  // Ảnh 512 px: khung tròn lấy vùng đầu vai (x 88–424, y 22–358), không lấy huy hiệu trên ve áo
  const d = HOST.d;
  const scale = d / 336;
  return (
    <div style={{ position: "absolute", right: HOST.right, bottom: HOST.bottom, width: d, height: d, transform: `scale(${come})`, transformOrigin: "50% 100%" }}>
      {/* Vòng sáng khi đang nói */}
      <div
        style={{
          position: "absolute",
          inset: -10 - 8 * energy,
          borderRadius: "50%",
          border: `3px solid ${BP.teal}`,
          opacity: 0.15 + 0.45 * energy,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          overflow: "hidden",
          border: `6px solid ${BP.card}`,
          boxShadow: `0 0 0 3px ${BP.teal}, 0 14px 34px rgba(20,36,58,0.28)`,
          background: `radial-gradient(circle at 50% 35%, #FFFFFF 0%, ${BP.tealSoft} 75%)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -88 * scale,
            top: -22 * scale,
            width: 512 * scale,
            height: 500 * scale,
            transform: `rotate(${tilt}deg) scaleY(${breathe})`,
            transformOrigin: "50% 90%",
          }}
        >
          {prev && mix < 1 ? <Face expression={prev.expression} mouth={0} blink={blink} opacity={1} /> : null}
          <Face expression={now.expression} mouth={0} blink={blink} opacity={mix} />
        </div>
      </div>
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, background: "rgba(20,36,58,0.08)" }}>
      <div style={{ width: `${(frame / Math.max(1, durationInFrames - 1)) * 100}%`, height: "100%", background: BP.teal }} />
    </div>
  );
};
