// GENUARY DAY 1: One color, one shape
// A single rounded superellipse — one closed contour, one ink.
let DESSIN = 101, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  const cx = NP / 2, cy = NP / 2, r = NP * 0.40, n = 240, m = 4;
  for (let i = 0; i <= n; i++) {
    const a = map(i, 0, n, 0, TWO_PI);
    const ca = Math.cos(a), sa = Math.sin(a);
    const x = cx + r * Math.sign(ca) * Math.pow(Math.abs(ca), 2 / m);
    const y = cy + r * Math.sign(sa) * Math.pow(Math.abs(sa), 2 / m);
    LPRINT(`${i === 0 ? "M" : "D"}${int(x)},${int(y)}`);
  }
  TRACE();
}
