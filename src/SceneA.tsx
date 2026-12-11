import productData from "./productData";
// Scene A: only Remotion tools (spring + interpolate). Same design as Scene B so you can compare.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CHIP, FONT, TITLE } from "./shared";

export const SceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card = spring({ frame, fps, config: { damping: 12, stiffness: 110 } });
  const float = Math.sin(frame / 18) * 14;
  const chip = spring({ frame: frame - 70, fps, config: { damping: 9, stiffness: 160 } });
  const bg = interpolate(frame, [0, 150], [0, 40]);

  return (
    <AbsoluteFill style={{ background: `linear-gradient(${160 + bg}deg, #ffd9e2, #f7a6bd)`, fontFamily: FONT }}>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22, flexWrap: "wrap", padding: "0 60px" }}>
        {TITLE.map((w, i) => {
          const s = spring({ frame: frame - 25 - i * 6, fps, config: { damping: 14, stiffness: 140 } });
          return (
            <span key={i} style={{ fontSize: 110, fontWeight: 800, color: "#2b1b22", opacity: s, transform: `translateY(${(1 - s) * 60}px)` }}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 640, left: 140, width: 800, height: 800, borderRadius: 60, overflow: "hidden", background: "#fff",
        boxShadow: "0 40px 80px rgba(0,0,0,.25)", transform: `translateY(${float}px) scale(${0.6 + 0.4 * card})`, opacity: card }}>
        <Img src={productData} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${Math.max(0, chip)})` }}>
        <span style={{ fontSize: 72, fontWeight: 800, color: "#fff", background: "#e0446a", padding: "22px 60px", borderRadius: 80 }}>{CHIP}</span>
      </div>
    </AbsoluteFill>
  );
};
