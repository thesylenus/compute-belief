// Every timing decision in the film lives here. Times are seconds from the start.
export const FPS = 24;
export const FRAMES = 480;
export const W = 1920;
export const H = 1080;
export const SHUTTER = 0.5; // 180 degree shutter, as a fraction of a frame

export const SHOTS = [
  { from: 0, to: 96, samples: 192 },
  { from: 96, to: 180, samples: 96 },
  { from: 180, to: 264, samples: 96 },
  { from: 264, to: 384, samples: 192 },
  { from: 384, to: 480, samples: 96 },
];

export const CAPTIONS = [
  { from: 0.35, to: 3.85, text: 'Bees drink nectar. It’s mostly water.' },
  { from: 4.15, to: 7.35, text: 'Enzymes start changing its sugars.' },
  { from: 7.65, to: 10.85, text: 'Bees pass it mouth to mouth.' },
  { from: 11.35, to: 15.85, text: 'Fanning dries it for days.' },
  { from: 17.1, to: 99, text: 'Now it’s honey, sealed in wax.' },
];

// Where the drop sits on screen at each cut (normalised device coordinates).
// Both sides of a cut use the same value, so the drop never jumps.
export const CUT = {
  open: [0.07, -0.08],
  s12: [0.0, 0.03],
  s23: [0.02, 0.04],
  s34: [0.0, 0.2],
  s45: [0.0, -0.3],
};

const c01 = (x) => Math.min(1, Math.max(0, x));
export const ramp = (a, b, t) => {
  const x = c01((t - a) / (b - a));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

// Drying in the cell. `mass` is liquid mass relative to when it landed; the
// solids stay constant, so water content and level both follow from it.
const SOLIDS = 0.3; // nectar at 70% water
const M_END = SOLIDS / 0.82; // honey at 18% water
export const mass = (t) => {
  const x = c01((t - 12.2) / 3.1);
  const e = 1 - Math.pow(1 - x, 1.7);
  const s = x * x * (3 - 2 * x);
  return 1 + (M_END - 1) * (0.45 * e + 0.55 * s);
};
export const water = (t) => 1 - SOLIDS / mass(t);

// 0 = fresh nectar, 1 = finished honey. Drives colour and optical density.
export const ripeness = (t) => {
  if (t < 4) return 0;
  if (t < 7.5) return 0.15 * ramp(5.1, 7.3, t);
  if (t < 11) return 0.15 + 0.17 * ramp(8.0, 10.6, t);
  return 0.32 + (0.68 * (1 - mass(t))) / (1 - M_END);
};
