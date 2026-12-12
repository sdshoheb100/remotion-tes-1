import productData, { aspect } from "./productData";
import charImg, { charAspect } from "./charData";
// Scene C: futuristic GADGET look - hologram frame, scan line, exploded layers with labels, glitch title, neon button.
import React from "react";
import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { FONT } from "./shared";
import { bn, rnd, seg } from "./fx";

const CYAN = "#33e1ff";
const MAXW = 600, MAXH = 840;
const FW = aspect >= MAXW / MAXH ? MAXW : MAXH * aspect;     // box follows the picture shape: nothing is cut off
const FH = aspect >= MAXW / MAXH ? MAXW / aspect : MAXH;
const BOX = { left: 70 + (MAXW - FW) / 2, top: 520 + (MAXH - FH) / 2, w: FW, h: FH };
const WORDS = ["ভবিষ্যতের", "গ্যাজেট"];
const LABELS = ["স্মার্ট ডিজাইন", "শক্তিশালী কাজ", "দীর্ঘস্থায়ী মান"];

const Gadget: React.FC<{ withChar: boolean }> = ({ withChar }) => {
  const frame = useCurrentFrame();

  const appear = seg(frame, 4, 22);                         // frame brackets draw in
  const scanY = seg(frame, 22, 62, 0, BOX.h, "inout");      // scan line top -> bottom
  const scanning = frame >= 22 && frame <= 64;
  const pct = seg(frame, 22, 62, 0, 100, "inout");
  const explode = seg(frame, 66, 84, 0, 1, "inout") - seg(frame, 108, 126, 0, 1, "inout");   // layers apart, then together
  const labelIn = seg(frame, 78, 90) * (1 - seg(frame, 102, 112));
  const chip = seg(frame, 118, 134);
  const glitch = (frame >= 2 && frame < 14) || (frame >= 63 && frame < 66) || (frame >= 126 && frame < 129);
  const gx = glitch ? (rnd(frame) - 0.5) * 26 : 0;
  const gy = glitch ? (rnd(frame + 9) - 0.5) * 8 : 0;
  const gridShift = (frame * 6) % 120;
  const slice = BOX.h / 3;

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 38%, #10284f 0%, #060b1a 62%)", fontFamily: FONT, overflow: "hidden" }}>
      {/* moving perspective grid floor */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 560, overflow: "hidden", opacity: 0.9 }}>
        <div style={{ position: "absolute", left: -600, right: -600, top: 0, height: 900, transform: "perspective(500px) rotateX(62deg)", transformOrigin: "50% 0%",
          backgroundImage: `linear-gradient(${CYAN}88 3px, transparent 3px), linear-gradient(90deg, ${CYAN}88 3px, transparent 3px)`, backgroundSize: "110px 110px", backgroundPosition: `0 ${gridShift}px` }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #060b1a 0%, rgba(6,11,26,0) 55%)" }} />
      </div>

      {/* title with glitch */}
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 30, padding: "0 50px" }}>
        {WORDS.map((w, i) => {
          const s = seg(frame, 8 + i * 8, 26 + i * 8);
          return (
            <span key={i} style={{ position: "relative", fontSize: 118, fontWeight: 800, color: "#eaffff", opacity: s, transform: `translate(${gx}px, ${gy + (1 - s) * 40}px)`,
              textShadow: `0 0 18px ${CYAN}, 0 0 46px ${CYAN}88${glitch ? ", 8px 0 #ff2d75, -8px 0 #33e1ff" : ""}` }}>{w}</span>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontSize: 44, letterSpacing: 6, color: `${CYAN}cc`, opacity: seg(frame, 24, 40) }}>
        স্ক্যান {bn(pct)}%
      </div>

      {/* hologram box */}
      <div style={{ position: "absolute", left: BOX.left, top: BOX.top, width: BOX.w, height: BOX.h, opacity: appear }}>
        {/* dim "wireframe" version of the photo below the scan line */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 18, opacity: explode > 0.02 ? 0 : 1 }}>
          <Img src={productData} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) brightness(0.55) contrast(1.3) sepia(1) hue-rotate(150deg) saturate(3)" }} />
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${Math.max(0, BOX.h - scanY)}px 0)` }}>
            <Img src={productData} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          {scanning && (
            <div style={{ position: "absolute", left: 0, right: 0, top: scanY - 3, height: 6, background: "#eaffff", boxShadow: `0 0 30px 14px ${CYAN}, 0 -60px 80px 20px ${CYAN}55` }} />
          )}
        </div>

        {/* exploded layers */}
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 0, width: BOX.w, top: i * slice + (i - 1) * 62 * explode, height: slice, overflow: "hidden", borderRadius: 14,
            opacity: explode > 0.02 ? 1 : 0, border: `3px solid ${CYAN}`, boxShadow: `0 0 26px ${CYAN}99`, transform: `scale(${1 - 0.04 * (1 - explode) * 0})` }}>
            <Img src={productData} style={{ position: "absolute", left: 0, top: -i * slice, width: BOX.w, height: BOX.h, objectFit: "cover" }} />
          </div>
        ))}

        {/* labels + leader lines (right side) */}
        {LABELS.map((t, i) => {
          const y = i * slice + slice / 2 + (i - 1) * 62 * explode;
          return (
            <div key={i} style={{ position: "absolute", left: BOX.w, top: y - 2, opacity: labelIn }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 60 * labelIn, height: 4, background: CYAN, boxShadow: `0 0 12px ${CYAN}` }} />
              <div style={{ position: "absolute", left: 66, top: -34, width: 300, fontSize: 48, fontWeight: 800, lineHeight: 1.15, color: "#eaffff", textShadow: `0 0 14px ${CYAN}` }}>{t}</div>
            </div>
          );
        })}

        {/* corner brackets */}
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
          <div key={i} style={{ position: "absolute", width: 70, height: 70, left: cx ? BOX.w - 70 + 18 : -18, top: cy ? BOX.h - 70 + 18 : -18,
            borderTop: cy ? "none" : `6px solid ${CYAN}`, borderBottom: cy ? `6px solid ${CYAN}` : "none",
            borderLeft: cx ? "none" : `6px solid ${CYAN}`, borderRight: cx ? `6px solid ${CYAN}` : "none", filter: `drop-shadow(0 0 8px ${CYAN})` }} />
        ))}
      </div>


      {withChar && (() => {
        const enter = seg(frame, 6, 26);
        const talk = frame >= 26 && frame < 112 ? 1 + 0.014 * Math.sin(frame * 1.3) : 1;
        const bob = Math.sin(frame / 14) * 6;
        const ch = 640, cw = ch * charAspect;
        const bub = seg(frame, 34, 46) * (1 - seg(frame, 108, 116));
        return (
          <>
            <div style={{ position: "absolute", left: 24, bottom: -10, width: cw, height: ch, transform: `translateY(${(1 - enter) * 700 + bob}px) scale(${talk})`, transformOrigin: "50% 100%", filter: `drop-shadow(0 0 22px ${CYAN}88)` }}>
              <Img src={charImg} style={{ width: "100%", height: "100%" }} />
            </div>
            <div style={{ position: "absolute", left: cw + 10, bottom: 520, opacity: bub, transform: `scale(${0.85 + 0.15 * bub})`, transformOrigin: "0% 100%" }}>
              <div style={{ fontSize: 50, fontWeight: 800, color: "#eaffff", padding: "18px 34px", borderRadius: 28, border: `3px solid ${CYAN}`, background: "rgba(6,20,40,0.82)", boxShadow: `0 0 24px ${CYAN}99` }}>দেখুন, কী দারুণ!</div>
            </div>
          </>
        );
      })()}

      {/* neon button */}
      <div style={{ position: "absolute", bottom: 210, left: 0, right: withChar ? 40 : 0, display: "flex", justifyContent: withChar ? "flex-end" : "center", opacity: chip, transform: `scale(${0.7 + 0.3 * chip})` }}>
        <span style={{ fontSize: 66, fontWeight: 800, color: "#04101f", background: CYAN, padding: "22px 64px", borderRadius: 18, boxShadow: `0 0 ${30 + 14 * Math.sin(frame / 4)}px ${CYAN}` }}>
          এখনই অর্ডার করুন
        </span>
      </div>

      {/* subtle scan-line texture over everything */}
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 6px)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

export const SceneC: React.FC = () => <Gadget withChar={false} />;
export const SceneE: React.FC = () => <Gadget withChar={true} />;
