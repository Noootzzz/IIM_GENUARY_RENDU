// GENUARY DAY 31: GLSL day
// A shader vibe without a shader: two dense line gratings — one straight,
// one slightly rotated — interfere into a moiré field.
let DESSIN = 131, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  grating(0, 6);                 // vertical grating
  grating(0.10, 6);              // same grating, rotated ~6 degrees -> moiré
  TRACE2();
}

function grating(rot, gap) {
  const cx = NP / 2, cy = NP / 2;
  for (let x = -NP; x < 2 * NP; x += gap) {
    const x1 = x, y1 = -NP, x2 = x, y2 = 2 * NP;
    const p1 = rot2d(x1 - cx, y1 - cy, rot, cx, cy);
    const p2 = rot2d(x2 - cx, y2 - cy, rot, cx, cy);
    LPRINT(`M${int(p1[0])},${int(p1[1])}D${int(p2[0])},${int(p2[1])}`);
  }
}

function rot2d(x, y, a, cx, cy) {
  return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
}
