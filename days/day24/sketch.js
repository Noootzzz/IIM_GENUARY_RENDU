// GENUARY DAY 24: Perfectionist's nightmare
// A grid of squares that should be identical, but each is rotated and
// nudged by an amount that grows toward the corner. Almost perfect.
let DESSIN = 124, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_BLUE");
  INIT();
  randomSeed(24);
  const n = 11, cs = NP / n, s = cs * 0.34;
  for (let gx = 0; gx < n; gx++) {
    for (let gy = 0; gy < n; gy++) {
      const cx = gx * cs + cs / 2, cy = gy * cs + cs / 2;
      const err = (gx + gy) / (2 * (n - 1));            // grows toward bottom-right
      const rot = err * random(-0.5, 0.5);
      const ox = err * random(-6, 6), oy = err * random(-6, 6);
      rotSquare(cx + ox, cy + oy, s, rot);
    }
  }
  TRACE();
}

function rotSquare(cx, cy, s, rot) {
  for (let k = 0; k <= 4; k++) {
    const a = rot + k * HALF_PI + QUARTER_PI;
    LPRINT(`${k === 0 ? "M" : "D"}${int(cx + s * Math.cos(a))},${int(cy + s * Math.sin(a))}`);
  }
}
