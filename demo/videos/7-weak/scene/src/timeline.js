// Every value in the film is a pure function of time in seconds.
// No clock, no accumulated state: any frame can be rendered on its own.

export const FPS = 24;
export const FRAMES = 480;

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const ss = (a, b, t) => { const u = clamp01((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const smoother = (a, b, t) => { const u = clamp01((t - a) / (b - a)); return u * u * u * (u * (u * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
// integral of ss(a, b, .) from a to t
const ssInt = (a, b, t) => {
  if (t <= a) return 0;
  const T = b - a;
  if (t >= b) return T * 0.5 + (t - b);
  const u = (t - a) / T;
  return T * (u * u * u - 0.5 * u * u * u * u);
};

const DEG = Math.PI / 180;

// --- compass swing -------------------------------------------------------
// A quintic carries the handle from 128 deg to north and hands over, with
// matching velocity and acceleration, to a damped oscillation that overshoots
// by 9 deg and swings back by 3 deg.
const SW = { t0: 11.0, T: 1.55, from: 128, A: 14.68, w: 5.07 };
SW.s = 0.3497 * SW.w;
const V1 = -SW.A * SW.w * SW.T;
const A1 = 2 * SW.s * SW.A * SW.w * SW.T * SW.T;
const C3 = 10 * -SW.from - 4 * V1 + 0.5 * A1;
const C4 = -15 * -SW.from + 7 * V1 - A1;
const C5 = 6 * -SW.from - 3 * V1 + 0.5 * A1;

function handleAngle(t) { // degrees clockwise from north
  if (t <= SW.t0) return SW.from;
  const u = (t - SW.t0) / SW.T;
  if (u < 1) return SW.from + u * u * u * (C3 + u * (C4 + u * C5));
  const s = t - SW.t0 - SW.T;
  return -SW.A * Math.exp(-SW.s * s) * Math.sin(SW.w * s) * (1 - ss(13.6, 14.4, t));
}

// --- star / coffee rotation ----------------------------------------------
const OMEGA = 0.42;
const starAngle = (t) => OMEGA * (ssInt(3.0, 4.6, t) - ssInt(10.0, 15.0, t));

// --- end-card geometry -----------------------------------------------------
export const D_END = 10.97;      // camera distance at which the mark is 400 px across
export const MARK_SHIFT = 56;    // px the mark rises to make room for the name

export function state(t) {
  const toCard = smoother(14.4, 16.1, t);
  const lnD = Math.log(1.34)
    + Math.log(1.2 / 1.34) * smoother(-1.0, 6.6, t)
    + Math.log(6.6 / 1.2) * smoother(6.0, 11.6, t)
    + Math.log(D_END / 6.6) * toCard;

  const flat = smoother(14.4, 15.9, t);
  const breath = t > 16.6 && t < 19.0 ? Math.sin(Math.PI * (t - 16.6) / 2.4) ** 2 : 0;

  // radius of the still point, in world units (log interpolation follows the zoom)
  const lnR = lerp(lerp(Math.log(0.0026), Math.log(0.015), smoother(6.5, 11.0, t)), Math.log(0.036), toCard);

  return {
    t,
    dist: Math.exp(lnD),
    tilt: (24 + 14 * ss(4.5, 8.5, t)) * (1 - smoother(8.0, 11.4, t)) * DEG,
    shift: MARK_SHIFT * toCard,
    handle: handleAngle(t) * DEG,
    phi: starAngle(t),
    lag: 0.8 * smoother(11.35, 15.0, t),
    night: 1 - ss(5.8, 8.6, t),
    dawn: ss(6.2, 10.4, t),
    sunWarm: 1 - ss(8.5, 13.0, t),
    cookieShift: -1.4 * (1 - ss(7.0, 13.0, t)),
    warm: ss(6.4, 9.0, t),
    crema: ss(7.4, 10.6, t),
    arcFade: 1 - ss(14.3, 15.5, t),
    retract: smoother(14.2, 15.6, t),
    ripple: 0.035 * ss(11.2, 12.1, t) * (1 - ss(12.8, 14.4, t)),
    flat,
    ptR: Math.exp(lnR),
    ptSoft: lerp(0.7, 0.05, ss(7.0, 11.0, t)),
    ptAmp: ss(-0.6, 0.9, t),
    ptGlow: lerp(0.32, 0.2, toCard) * ss(-0.6, 0.9, t) + 0.17 * breath,
    steam: 0.13 * ss(8.6, 10.6, t) * (1 - ss(13.0, 14.3, t)),
  };
}

// --- wordmark --------------------------------------------------------------
// Letters are centre-line strokes with round ends, like the cup's handle.
// Cap height 96 px, stroke 15 px. Coordinates are canvas pixels from top left.
export const STROKE_R = 7.5;
const H = 81;
const LETTERS = [
  { w: 70, seg: [[0, 0, 0, H], [68, 0, 0, 50], [24, 32.4, 70, H]] },               // K
  { w: 72, seg: [[0, 0, 0, 45], [72, 0, 72, 45]], bowl: [36, 45, 36] },            // U
  { w: 72, seg: [[0, 0, 72, 0], [72, 0, 0, H], [0, H, 72, H]] },                   // Z
  { w: 60, seg: [[0, 0, 0, H], [0, 0, 60, 0], [0, 40.5, 53, 40.5], [0, H, 60, H]] }, // E
  { w: 76, seg: [[0, 0, 38, 42], [76, 0, 38, 42], [38, 42, 38, H]] },              // Y
];
const GAPS = [50, 54, 54, 42];
const TOP = 775.5;

export const word = (() => {
  const total = LETTERS.reduce((s, l) => s + l.w, 0) + GAPS.reduce((a, b) => a + b, 0);
  let x = 960 - total / 2;
  const segs = [], ids = [], spans = [];
  let bowl = null;
  LETTERS.forEach((l, i) => {
    l.seg.forEach(([a, b, c, d]) => { segs.push([x + a, TOP + b, x + c, TOP + d]); ids.push(i); });
    if (l.bowl) bowl = [x + l.bowl[0], TOP + l.bowl[1], l.bowl[2]];
    spans.push([x - STROKE_R - 2, x + l.w + STROKE_R + 2]);
    x += l.w + (GAPS[i] || 0);
  });
  return { segs, ids, spans, bowl };
})();

export const WIPE_SOFT = 16;
export function wipes(t) { // x position of the reveal edge for each letter
  return word.spans.map(([a, b], i) => {
    const t0 = 15.42 + i * 3 / FPS;
    return lerp(a, b + WIPE_SOFT, ss(t0, t0 + 0.5, t));
  });
}
