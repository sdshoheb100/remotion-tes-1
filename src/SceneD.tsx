import productData, { aspect } from "./productData";
// Scene D: futuristic FASHION look - soft light, slow 3D turn, holographic sheen, fabric close-up lens, outline glow.
import React from "react";
import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { FONT } from "./shared";
import { rnd, seg } from "./fx";

const MAXW = 700, MAXH = 980;
const FW = aspect >= MAXW / MAXH ? MAXW : MAXH * aspect;     // box follows the picture shape: nothing is cut off
const FH = aspect >= MAXW / MAXH ? MAXW / aspect : MAXH;
const BOX = { left: 170 + (MAXW - FW) / 2, top: 360 + (MAXH - FH) / 2, w: FW, h: FH };
const FOCUS = { x: 0.5, y: 0.55 };     // the point (0..1) the lens zooms into; later given by Gemini
const LENS = 360, ZOOM = 3;
const WORDS = ["নতুন", "কালেকশন"];

export const SceneD: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = seg(frame, 0, 150, -13, 13, "inout");
  const rise = seg(frame, 0, 24);
  const sheenX = seg(frame, 20, 130, 140, -40, "lin");
  const glow = 26 + 14 * Math.sin(frame / 9);
  const lens = seg(frame, 56, 80);
  const lensRing = seg(frame, 56, 90, 0, 1, "lin");
  const label = seg(frame, 82, 98);
  const chip = seg(frame, 112, 130);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(165deg, #f7ebe2 0%, #ecd0c8 55%, #d9b7c4 100%)", fontFamily: FONT, overflow: "hidden" }}>
      {/* floating soft light orbs */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: 60 + rnd(i) * 900, top: 200 + ((rnd(i + 5) * 1500 + frame * (1.2 + i * 0.4)) % 1500), width: 90 + rnd(i + 2) * 120, height: 90 + rnd(i + 2) * 120,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.75), rgba(255,255,255,0))", opacity: 0.7 }} />
      ))}

      {/* title */}
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        {WORDS.map((w, i) => {
          const s = seg(frame, 6 + i * 8, 28 + i * 8);
          return (
            <span key={i} style={{ fontSize: 124, fontWeight: 800, color: "#3a2230", opacity: s, transform: `translateY(${(1 - s) * 50}px)`, letterSpacing: i ? 0 : 2 }}>{w}</span>
          );
        })}
      </div>

      {/* 3D turning photo */}
      <div style={{ position: "absolute", left: BOX.left, top: BOX.top, width: BOX.w, height: BOX.h, opacity: rise, transform: `perspective(1500px) rotateY(${turn}deg) translateY(${(1 - rise) * 80}px)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 48, overflow: "hidden", background: "#fff", boxShadow: `0 0 ${glow}px rgba(255,120,200,0.65), 0 40px 90px rgba(60,20,40,0.35)`, border: "5px solid rgba(255,255,255,0.9)" }}>
          <Img src={productData} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          {/* holographic sheen sweeping across */}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(112deg, transparent 34%, rgba(255,110,200,0.28) 42%, rgba(110,225,255,0.34) 50%, rgba(255,240,140,0.28) 58%, transparent 66%)",
            backgroundSize: "260% 100%", backgroundPosition: `${sheenX}% 0`, mixBlendMode: "screen" }} />
        </div>
      </div>

      {/* fabric close-up lens */}
      <div style={{ position: "absolute", left: BOX.left + BOX.w - 260, top: BOX.top + BOX.h - 300, width: LENS, height: LENS, transform: `scale(${lens})`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", border: "9px solid #fff", boxShadow: "0 0 30px rgba(110,225,255,0.9), 0 20px 50px rgba(60,20,40,0.4)", background: "#fff" }}>
          <Img src={productData} style={{ position: "absolute", width: LENS * ZOOM, height: LENS * ZOOM * (BOX.h / BOX.w), objectFit: "cover", left: LENS / 2 - FOCUS.x * LENS * ZOOM, top: LENS / 2 - FOCUS.y * LENS * ZOOM * (BOX.h / BOX.w) }} />
        </div>
        <div style={{ position: "absolute", inset: -16, borderRadius: "50%", border: "3px dashed rgba(110,225,255,0.95)", transform: `rotate(${lensRing * 360}deg)` }} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 1480, opacity: label, transform: `translateX(${(1 - label) * 40}px)` }}>
        <span style={{ fontSize: 56, fontWeight: 800, color: "#fff", background: "linear-gradient(90deg, #ff5fa8, #7a6cff)", padding: "14px 40px", borderRadius: 60, boxShadow: "0 10px 30px rgba(122,108,255,0.5)" }}>নরম ও আরামদায়ক কাপড়</span>
      </div>

      {/* button */}
      <div style={{ position: "absolute", bottom: 170, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: chip, transform: `scale(${0.8 + 0.2 * chip})` }}>
        <span style={{ fontSize: 64, fontWeight: 800, color: "#fff", background: "#3a2230", padding: "22px 66px", borderRadius: 80 }}>ইনবক্সে অর্ডার করুন</span>
      </div>
    </AbsoluteFill>
  );
};
