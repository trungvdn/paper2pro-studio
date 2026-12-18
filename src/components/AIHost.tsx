import React from "react";
import { Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { WordTiming } from "../lib/captions";

/**
 * AI Host: người dẫn nữ ở góc dưới bên phải, dùng chung cho mọi series. Ảnh, mảnh khẩu hình và chớp mắt ở
 * `public/characters/ai-host/` (sinh bằng `scripts/characters/cut_ai_host.py`); độ mở miệng theo khung hình ở `mieng.json`
 * của thư mục giọng (sinh bằng `scripts/khau_hinh.py`).
 *
 * Đặt component phủ trên các trang (một lần cho cả video) để người dẫn đứng yên khi trang lật. Trang nào có chữ ở góc dưới
 * bên phải thì đọc `AIHostSpace` để nhường chỗ.
 */
export const AI_HOST_EXPRESSIONS = {
  vui: "Vui vẻ, cười tươi",
  bat_ngo: "Bất ngờ, miệng chữ O",
  hoai_nghi: "Hoài nghi, nhướng mày",
  lo_lang: "Lo lắng, cau mày",
  nghiem_tuc: "Nghiêm túc, giơ ngón tay",
  than_thien: "Thân thiện, chìa tay",
} as const;

export type AIHostExpression = keyof typeof AI_HOST_EXPRESSIONS;
export type AIHostBeat = { at: number; expression: AIHostExpression };
/** `hien`: cỡ thường; `nho`: thu còn 70% về góc; `an`: ẩn (khi góc này có biểu đồ, phép tính). */
export type AIHostMode = "hien" | "nho" | "an";
export type AIHostView = { at: number; mode: AIHostMode };

/** true khi video có AI Host: dòng nguồn, phụ đề ở góc dưới bên phải cần nhường chỗ. */
export const AIHostSpace = React.createContext(false);
/** Mép trái (px) của vùng AI Host trên khung 1080, gồm khoảng thở; chữ cùng hàng nên dừng trước mốc này. */
export const AI_HOST_LEFT = 650;

const ART = { w: 512, h: 500, crop: 484 }; // đủ bàn tay chìa ra của biểu cảm thân thiện
const CROSSFADE_MS = 160;
const MODE: Record<AIHostMode, { scale: number; opacity: number }> = {
  hien: { scale: 1, opacity: 1 },
  nho: { scale: 0.7, opacity: 1 },
  an: { scale: 0.9, opacity: 0 },
};

const src = (name: string) => staticFile(`characters/ai-host/${name}.png`);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Chớp mắt mỗi 2,6–4,4 giây, lịch cố định theo số thứ tự để mọi lần render giống nhau. Trả 0 (mở), 1 (nửa), 2 (nhắm). */
export const blinkLevel = (frame: number, fps: number): number => {
  let t = 1.7 * fps;
  for (let i = 0; t <= frame; i++) {
    const f = frame - Math.round(t);
    if (f >= 0 && f < 4) return [1, 2, 2, 1][f];
    t += (2.6 + 1.8 * Math.abs(Math.sin(i * 12.9898 + 1.3))) * fps;
  }
  return 0;
};

const mouthLevel = (v: number) => (v < 0.2 ? 0 : v < 0.45 ? 1 : v < 0.75 ? 2 : 3);

export const Face: React.FC<{ expression: AIHostExpression; mouth: number; blink: number; opacity: number }> = ({ expression, mouth, blink, opacity }) => {
  const layer: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: "100%", height: "auto" };
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <Img src={src(expression)} style={layer} />
      {mouth ? <Img src={src(`${expression}-mieng-${mouth}`)} style={layer} /> : null}
      {blink ? <Img src={src(`${expression}-mat-${blink}`)} style={layer} /> : null}
    </div>
  );
};

export const AIHost: React.FC<{
  /** Biểu cảm theo khung hình, tăng dần. */
  beats: AIHostBeat[];
  /** Nhịp nói 0..1 từng khung hình (`mieng.json`): đầu gật nhẹ theo giọng. */
  mouth?: number[];
  /** Nhép miệng theo nhịp nói. Mặc định tắt: chỉ theo độ to, không theo âm, nên lệch với tiếng Việt (người dùng phản hồi 16/12/2026). */
  lipSync?: boolean;
  views?: AIHostView[];
  /** Khung hình xuất hiện. */
  enter?: number;
  /** Bề rộng theo tỷ lệ khung hình (0,22–0,26); cách phải, cách đáy cũng theo tỷ lệ. */
  width?: number;
  right?: number;
  bottom?: number;
  /** Đường cắt ngang (px của khung hình): phần dưới mốc này khuất sau mặt bàn. */
  clipY?: number;
}> = ({ beats, mouth = [], lipSync = false, views = [], enter = 0, width = 0.23, right = 0.14, bottom = 0.15, clipY }) => {
  const frame = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  if (!beats.length || frame < enter) return null;

  const w = W * width;
  const h = (w * ART.crop) / ART.w;
  const idx = Math.max(0, beats.filter((b) => b.at <= frame).length - 1);
  const now = beats[idx];
  const prev = idx > 0 && beats[idx - 1].expression !== now.expression ? beats[idx - 1] : null;
  const d = (CROSSFADE_MS / 1000) * fps;
  const mix = prev ? interpolate(frame, [now.at, now.at + d], [0, 1], clamp) : 1;

  const level = lipSync ? mouthLevel(mouth[frame] ?? 0) : 0;
  const blink = blinkLevel(frame, fps);
  const near = mouth.slice(Math.max(0, frame - 6), frame + 7);
  const energy = near.length ? near.reduce((a, b) => a + b, 0) / near.length : 0;

  // Thở, đung đưa rất nhẹ, hơi gật theo nhịp nói; đổi biểu cảm thì nhích lên một chút
  const t = frame / fps;
  const breathe = 1 + 0.006 * Math.sin((2 * Math.PI * t) / 3.6);
  const tilt = 0.7 * Math.sin((2 * Math.PI * t) / 6.2) + 0.35 * Math.sin((2 * Math.PI * t) / 2.7 + 1) - 0.8 * energy;
  const shift = 1.6 * Math.sin((2 * Math.PI * t) / 7.9 + 0.6);
  const lift = prev ? Math.sin(Math.PI * interpolate(frame, [now.at, now.at + 10], [0, 1], clamp)) * 3 : 0;

  const vi = views.filter((v) => v.at <= frame).length - 1;
  const to = MODE[vi >= 0 ? views[vi].mode : "hien"];
  const from = MODE[vi > 0 ? views[vi - 1].mode : "hien"];
  const vp = vi >= 0 ? interpolate(frame, [views[vi].at, views[vi].at + 9], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) }) : 1;
  const scale = from.scale + (to.scale - from.scale) * vp;
  const shown = from.opacity + (to.opacity - from.opacity) * vp;
  if (shown <= 0) return null;
  const come = enter > 0 ? spring({ frame: frame - enter, fps, config: { damping: 18, mass: 0.7 } }) : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: W * (1 - right) - w,
        top: H * (1 - bottom) - h,
        width: w,
        height: h,
        opacity: shown * Math.min(1, come * 1.4),
        transform: `translateY(${(1 - come) * 40}px) scale(${scale})`,
        transformOrigin: "100% 100%",
        clipPath: clipY === undefined ? undefined : `inset(-80px -80px ${H * bottom * -1 + (H - clipY)}px -80px)`,
        // Bóng đổ nhẹ cùng tông nâu với bóng các tờ giấy
        filter: "drop-shadow(0 6px 9px rgba(60,40,10,0.28))",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "-12px -10px 0",
          overflow: "hidden",
          // Mép dưới tan dần vào giấy thay cho vết cắt ngang
          maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 10,
            right: 10,
            top: 12,
            bottom: 0,
            transform: `translate(${shift}px, ${-lift}px) rotate(${tilt}deg) scaleY(${breathe})`,
            transformOrigin: "50% 115%",
            filter: "sepia(0.1) saturate(0.92) contrast(0.98)",
          }}
        >
          {/* Ảnh cũ giữ nguyên dưới ảnh mới gần hết đoạn chuyển, nên lúc chuyển không bị nhìn xuyên */}
          {prev && mix < 1 ? <Face expression={prev.expression} mouth={level} blink={blink} opacity={Math.min(1, (1 - mix) * 3.3)} /> : null}
          <Face expression={now.expression} mouth={level} blink={blink} opacity={mix} />
        </div>
      </div>
    </div>
  );
};

/** Biểu cảm của một cảnh: [cụm từ trong lời đọc, biểu cảm]. Biểu cảm đổi ngay trước khi đọc tới cụm từ. */
export type AIHostCue = [phrase: string, expression: AIHostExpression];

const norm = (w: string) => w.toLowerCase().replace(/[.,:;!?…"“”()—-]/g, "");

/** Đổi kế hoạch biểu cảm theo lời đọc thành mốc khung hình. Cụm từ không có trong lời thì báo lỗi ngay khi dựng. */
export const hostBeats = (scene: string, words: WordTiming[], cues: AIHostCue[], start: number, fps: number): AIHostBeat[] => {
  let from = 0;
  return cues.map(([phrase, expression], k) => {
    const target = phrase.split(/\s+/).map(norm);
    for (let i = from; i + target.length <= words.length; i++) {
      if (target.every((t, j) => norm(words[i + j].text) === t)) {
        from = i + 1;
        return { at: k === 0 ? start : start + Math.max(0, Math.round((words[i].startMs / 1000) * fps) - 3), expression };
      }
    }
    throw new Error(`AI Host: không thấy "${phrase}" trong lời đọc cảnh ${scene}`);
  });
};

/**
 * AI Host bằng video nhép miệng (HeyGen) đã tách nền: WebM nền trong suốt, khung vuông, 30 fps, khớp từ khung 0 của lời đọc
 * (`scripts/characters/tach_nen_host.py`). Cùng chỗ, cùng cỡ, cùng bóng với `AIHost`; âm thanh dùng giọng gốc của video.
 */
export const AIHostVideo: React.FC<{ src: string; width?: number; right?: number; bottom?: number }> = ({ src: file, width = 0.23, right = 0.14, bottom = 0.15 }) => {
  const { width: W, height: H } = useVideoConfig();
  const w = W * width;
  return (
    <div style={{ position: "absolute", left: W * (1 - right) - w, top: H * (1 - bottom) - w, width: w, height: w, filter: "drop-shadow(0 6px 9px rgba(60,40,10,0.28))" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
          filter: "sepia(0.1) saturate(0.92) contrast(0.98)",
        }}
      >
        <OffthreadVideo src={file} transparent muted style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
};
