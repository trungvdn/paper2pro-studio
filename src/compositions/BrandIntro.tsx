import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Paper2ProLogo } from "../components/Paper2ProLogo";
import { Minh } from "../characters/minh/Minh";
import { MINH } from "../characters/minh/profile";
import { FONT_FAMILY } from "../theme";

/** Intro thương hiệu 3 giây: logo Paper2Pro, Minh và câu giới thiệu. Không cần âm thanh, dùng để kiểm tra render. */
export const BRAND_INTRO = { width: 1080, height: 1920, fps: 30, seconds: 3 } as const;

export type BrandIntroProps = { minhReady: boolean };
export const brandIntroDefaultProps: BrandIntroProps = { minhReady: false };

export const BrandIntro: React.FC<BrandIntroProps> = ({ minhReady }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoIn = spring({ frame, fps, config: { damping: 16 } });
  const textIn = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background: `radial-gradient(circle at 50% 35%, #12233D 0%, #0B1424 70%)`,
        alignItems: "center",
        justifyContent: "center",
        gap: 60,
      }}
    >
      <div style={{ transform: `scale(${interpolate(logoIn, [0, 1], [0.8, 1])})`, opacity: logoIn }}>
        <Paper2ProLogo height={120} />
      </div>
      <Minh asset="hero" height={900} delay={10} available={minhReady} />
      <div style={{ opacity: textIn, color: "#E6F4EE", fontSize: 58, fontWeight: 700, textAlign: "center", maxWidth: 900 }}>
        {MINH.tagline}
      </div>
    </AbsoluteFill>
  );
};
