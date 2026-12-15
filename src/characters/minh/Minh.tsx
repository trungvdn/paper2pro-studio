import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
/** Xanh nhận diện Paper2Pro (khớp --color-brand của web). */
const BRAND = { light: "#34D399", pale: "#6EE7B7" } as const;
import { MINH, MinhAsset, minhAssetPath } from "./profile";

/**
 * Minh xuất hiện bật nhẹ từ dưới lên. `asset`: biểu cảm hoặc hoạt cảnh (file trong public/characters/minh/).
 * `available=false` (chưa có ảnh): vẽ khung chờ cùng màu áo để bố cục và render thử không lỗi thiếu file.
 */
export const Minh: React.FC<{ asset: MinhAsset; height: number; delay?: number; available?: boolean }> = ({
  asset,
  height,
  delay = 0,
  available = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.8 } });
  const y = interpolate(enter, [0, 1], [height * 0.12, 0]);
  const style: React.CSSProperties = { height, opacity: enter, transform: `translateY(${y}px)` };
  if (available) return <Img src={staticFile(minhAssetPath(asset))} style={{ ...style, objectFit: "contain" }} />;
  return (
    <div
      style={{
        ...style,
        width: height * 0.55,
        borderRadius: height * 0.08,
        background: `linear-gradient(180deg, ${MINH.outfit.hoodie} 0%, #0E1424 100%)`,
        border: `3px dashed ${BRAND.light}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: BRAND.pale,
        fontSize: height * 0.05,
        fontWeight: 700,
        textAlign: "center",
        gap: height * 0.02,
      }}
    >
      <div style={{ fontSize: height * 0.09 }}>{MINH.name}</div>
      <div style={{ opacity: 0.7 }}>{minhAssetPath(asset)}</div>
    </div>
  );
};
