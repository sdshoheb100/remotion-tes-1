import { interpolate, Easing } from "remotion";

/** value that goes from `from` to `to` between frame a and b (clamped), with an easing */
export const seg = (frame: number, a: number, b: number, from = 0, to = 1, e: "out" | "inout" | "lin" = "out") => {
  const opt: any = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  if (e === "out") opt.easing = Easing.out(Easing.cubic);
  if (e === "inout") opt.easing = Easing.inOut(Easing.cubic);
  return interpolate(frame, [a, b], [from, to], opt);
};

/** same number every time for the same input (video frames must not be random) */
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** 12 -> "১২" */
export const bn = (n: number) => String(Math.round(n)).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
