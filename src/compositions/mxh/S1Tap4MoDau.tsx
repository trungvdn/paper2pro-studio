import React from "react";
import { AbsoluteFill, Easing, Freeze, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import type { WordTiming } from "../../lib/captions";
import { PAPER } from "../../paper/look";
import { PaperLogo } from "../../paper/kit";
import { SceneTimingProvider, Sfx, WordCaption, useCue } from "../../paper/scene";
import { AIHost, AIHostSpace, hostBeats } from "../../components/AIHost";
import type { AIHostCue } from "../../components/AIHost";
import { TitleBand } from "./s1kit";
import { S1Tap4Dir as DIR, S1Tap4HostCues as HOST, S1Tap4NoiLo as NoiLo } from "./S1Tap4SoTay";

/**
 * Seri 1 Tập 4, bản thử cảnh mở đầu (2 cảnh): người dẫn ngồi trong phòng làm việc nói nghịch lý và mời xem câu chuyện; cuốn sổ
 * trên bàn phóng lên thành trang giấy, người dẫn thu về góc dưới phải, vào thẳng trang "Nỗi lo lạm phát".
 * Nền phòng, mặt bàn: `scripts/characters/nen_van_phong.py`. Giọng mở đầu: `mo-dau/`; trang sau: `giong-2/`.
 */
const DESK = 1440; // mép sau mặt bàn
const MORPH = 30; // số khung chuyển từ phòng sang trang sổ
const GAP = 4; // nghỉ sau lời mời rồi mới chuyển

const OPENING: AIHostCue[] = [
  ["Mua nhà", "than_thien"],
  ["Vậy mà", "nghiem_tuc"],
  ["lại mất", "bat_ngo"],
  ["Nghe nghịch", "hoai_nghi"],
  ["Mọi người", "vui"],
];

type Voice = { audio: string; words: WordTiming[]; frames: number; mouth: number[] };
export type MoDauProps = { intro: Voice | null; story: Voice | null };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Tiêu đề phòng làm việc: dải xanh ngọc của seri, con số lỗ nảy lên, đổi vàng lúc đọc tới. */
const Heading: React.FC = () => {
  const cue = useCue();
  const frame = useCurrentFrame();
  const lost = cue("lại mất", 140);
  const hit = interpolate(frame, [lost - 2, lost + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <>
      <div style={{ position: "absolute", top: 214, left: 70, right: 70, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: PAPER.hand, fontSize: 34, color: PAPER.ink }}>
        <PaperLogo height={44} star={staticFile("brand/logo-paper2pro-mark.png")} />
        <span>Seri Tiền đi đâu · Tập 4/6</span>
      </div>
      <TitleBand top={284} size={70}>
        Mua nhà 2 tỷ,
        <br />
        <span style={{ display: "inline-block", marginTop: 22, transform: `scale(${1 + 0.06 * hit})`, transformOrigin: "left center", color: hit > 0.3 ? "#FFD95A" : "#FFFFFF" }}>mất 200 triệu</span>
      </TitleBand>
    </>
  );
};

const Video: React.FC<MoDauProps> = ({ intro, story }) => {
  const frame = useCurrentFrame();
  const turn = (intro?.frames ?? 0) + GAP; // bắt đầu chuyển
  const enter = turn + MORPH - 8; // trang sổ bắt đầu chạy, lời kể vào khi trang gần phủ kín
  const beats = React.useMemo(
    () => (intro && story ? [...hostBeats("mở đầu", intro.words, OPENING, 0, PAPER.fps), ...hostBeats("noilo", story.words, HOST.noilo, enter, PAPER.fps)] : []),
    [intro, story, enter],
  );
  const mouth = React.useMemo(() => [...(intro?.mouth ?? []), ...Array(Math.max(0, enter - (intro?.mouth.length ?? 0))).fill(0), ...(story?.mouth ?? [])], [intro, story, enter]);
  if (!intro || !story) return null;

  const t = interpolate(frame, [turn, turn + MORPH], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const push = interpolate(frame, [0, turn + MORPH], [1, 1.05], clamp); // máy quay tiến rất chậm
  const room = { transform: `scale(${push * (1 + 0.12 * t)})`, transformOrigin: "50% 60%", filter: t > 0 ? `blur(${t * 14}px)` : undefined };

  // Người dẫn: lớn sau bàn -> cỡ và chỗ quen thuộc ở góc dưới phải
  const width = Math.exp(mix(Math.log(0.9 * push), Math.log(0.23), t));
  const right = mix((1 - 0.9 * push) / 2 - 0.005, 0.14, t);
  const bottom = mix((PAPER.height - DESK - 96) / PAPER.height, 0.15, t);
  const clipY = t < 1 ? mix(DESK + 4, PAPER.height + 400, Math.min(1, t * 1.6)) : undefined;

  // Cuốn sổ: nằm nghiêng trên bàn -> đứng lên, phủ kín khung
  const page = `translate(${mix(-130, 0, t)}px, ${mix(850, 0, t)}px) rotateX(${mix(62, 0, t)}deg) rotateZ(${mix(-9, 0, t)}deg) scale(${mix(0.42, 1, t)})`;
  // Lời chưa đọc tới thì trang chưa có phụ đề
  const paper = (
    <SceneTimingProvider value={{ words: frame < enter ? [] : story.words, offset: 0 }}>
      <NoiLo />
    </SceneTimingProvider>
  );
  const ui = 1 - interpolate(frame, [turn - 2, turn + 8], [0, 1], clamp);

  return (
    <AIHostSpace.Provider value>
      <AbsoluteFill style={{ background: PAPER.paper, overflow: "hidden" }}>
        {t < 1 ? (
          <>
            <AbsoluteFill style={room}>
              <Img src={staticFile("characters/ai-host/van-phong.jpg")} style={{ width: "100%", height: "100%" }} />
            </AbsoluteFill>
            <AbsoluteFill style={{ ...room, transform: `translateY(${t * 260}px) scale(${1 + 0.1 * t})` }}>
              <div style={{ position: "absolute", top: DESK, left: -120, right: -120, height: 620, boxShadow: "0 -10px 26px -8px rgba(40,25,10,0.45)", borderTop: "5px solid #E2B685" }}>
                <Img src={staticFile("characters/ai-host/ban-go.jpg")} style={{ width: "100%", height: "100%" }} />
                {/* Bóng người dẫn đổ lên mép bàn */}
                <div style={{ position: "absolute", left: 140, right: 140, top: 0, height: 90, background: "radial-gradient(ellipse at 50% 0%, rgba(30,18,8,0.5), transparent 70%)" }} />
              </div>
            </AbsoluteFill>
          </>
        ) : null}
        <AbsoluteFill style={t < 1 ? { perspective: 2400, perspectiveOrigin: "50% 50%" } : undefined}>
          <AbsoluteFill style={t < 1 ? { transform: page, borderRadius: mix(26, 0, t), overflow: "hidden", boxShadow: `0 ${mix(26, 0, t)}px 0 #D9CDB2, 0 50px 70px rgba(30,18,8,${0.5 * (1 - t)})` } : undefined}>
            {frame < enter ? <Freeze frame={0}>{paper}</Freeze> : <Sequence from={enter}>{paper}</Sequence>}
          </AbsoluteFill>
        </AbsoluteFill>
        <AIHost beats={beats} mouth={mouth} width={width} right={right} bottom={bottom} clipY={clipY} />
        {ui > 0 ? (
          <AbsoluteFill style={{ opacity: ui, transform: `translateY(${(1 - ui) * -40}px)` }}>
            <SceneTimingProvider value={{ words: intro.words, offset: 0 }}>
              <Heading />
              <AbsoluteFill style={{ transform: "translateY(-170px)" }}>
                <WordCaption />
              </AbsoluteFill>
            </SceneTimingProvider>
          </AbsoluteFill>
        ) : null}
        <Html5Audio src={intro.audio} />
        <Sequence from={enter}>
          <Html5Audio src={story.audio} />
        </Sequence>
        <Sfx name="lat-trang.wav" at={turn + 4} volume={0.5} />
        <Html5Audio src={staticFile(`${DIR}/nhac-nen.wav`)} volume={0.6} />
      </AbsoluteFill>
    </AIHostSpace.Provider>
  );
};

const load = async (dir: string, n: number): Promise<Voice> => {
  const audio = staticFile(`${dir}/scene${n}.mp3`);
  const words = ((await (await fetch(staticFile(`${dir}/scene${n}.json`))).json()) as WordTiming[]).filter((w) => w.text.trim());
  const mouth = ((await (await fetch(staticFile(`${dir}/mieng.json`))).json()) as Record<string, number[]>)[`scene${n}`];
  return { audio, words, mouth, frames: Math.ceil((await getAudioDurationInSeconds(audio)) * PAPER.fps) };
};

const calculate: CalculateMetadataFunction<MoDauProps> = async () => {
  const [intro, story] = [await load(`${DIR}/mo-dau`, 1), await load(`${DIR}/giong-2`, 2)];
  return { durationInFrames: intro.frames + GAP + MORPH - 8 + story.frames + 14, props: { intro, story } };
};

export const S1Tap4MoDau = { Video, calculate };
