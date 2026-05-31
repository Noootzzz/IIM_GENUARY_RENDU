// GENUARY DAY 2: Twelve principles of animation — Squash & Stretch
// A bouncing ball read as stacked deformations: stretched at the
// extremes (fast), squashed flat at impact.
let DESSIN = 102, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const cx = NP / 2, n = 9;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const cy = map(i, 0, n - 1, 70, 410);
    const f = Math.abs(Math.cos(t * PI));        // 1 at ends, 0 at middle
    const rx = 34 + 42 * (1 - f);                // wide when squashed
    const ry = 34 + 58 * f;                      // tall when stretched
    ellipsePoly(cx, cy, rx, ry, 64);
  }
  TRACE();
}

function ellipsePoly(cx, cy, rx, ry, k) {
  for (let i = 0; i <= k; i++) {
    const a = map(i, 0, k, 0, TWO_PI);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + rx * Math.cos(a))},${int(cy + ry * Math.sin(a))}`);
  }
}
