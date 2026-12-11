import productData from "./productData";
// Scene B: same design, animated with a GSAP timeline that Remotion seeks frame by frame.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from "remotion";
import gsap from "gsap";
import { CHIP, FONT, TITLE } from "./shared";

export const SceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ paused: true });
      t.fromTo(".card", { scale: 0.5, opacity: 0, y: 120 }, { scale: 1, opacity: 1, y: 0, duration: 1.0, ease: "back.out(1.7)" }, 0);
      t.fromTo(".word", { opacity: 0, y: 70, rotate: -4 }, { opacity: 1, y: 0, rotate: 0, duration: 0.55, ease: "power3.out", stagger: 0.12 }, 0.8);
      t.fromTo(".chip", { scale: 0 }, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.45)" }, 2.3);
      t.to(".card", { y: -14, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 2 }, 1.0);
      t.to(".bg", { rotate: 10, duration: 5, ease: "none" }, 0);
      tl.current = t;
    }, root);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    tl.current?.time(frame / fps);
  });

  return (
    <AbsoluteFill ref={root} style={{ fontFamily: FONT, overflow: "hidden", background: "#f7a6bd" }}>
      <div className="bg" style={{ position: "absolute", inset: -300, background: "linear-gradient(160deg, #ffd9e2, #f7a6bd)" }} />
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22, flexWrap: "wrap", padding: "0 60px" }}>
        {TITLE.map((w, i) => (
          <span key={i} className="word" style={{ fontSize: 110, fontWeight: 800, color: "#2b1b22", opacity: 0 }}>{w}</span>
        ))}
      </div>
      <div className="card" style={{ position: "absolute", top: 640, left: 140, width: 800, height: 800, borderRadius: 60, overflow: "hidden", background: "#fff",
        boxShadow: "0 40px 80px rgba(0,0,0,.25)", opacity: 0 }}>
        <Img src={productData} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <span className="chip" style={{ fontSize: 72, fontWeight: 800, color: "#fff", background: "#e0446a", padding: "22px 60px", borderRadius: 80 }}>{CHIP}</span>
      </div>
    </AbsoluteFill>
  );
};
