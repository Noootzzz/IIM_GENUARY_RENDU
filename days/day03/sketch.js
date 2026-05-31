// GENUARY DAY 3: Fibonacci forever
// Phyllotaxis: a seed lattice placed by the golden angle, each seed
// a tiny square scaled and rotated by its index.
let DESSIN = 103, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("GREEN");
  INIT();
  const cx = NP / 2, cy = NP / 2, N = 320, ga = PI * (3 - Math.sqrt(5)), c = 11.5;
  for (let i = 1; i < N; i++) {
    const r = c * Math.sqrt(i);
    if (r > NP * 0.46) continue;
    const a = i * ga;
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    const s = map(i, 0, N, 1.5, 8);
    squarePoly(x, y, s, a);
  }
  TRACE();
}

function squarePoly(x, y, s, rot) {
  for (let k = 0; k <= 4; k++) {
    const a = rot + k * HALF_PI + QUARTER_PI;
    LPRINT(`${k === 0 ? "M" : "D"}${int(x + s * Math.cos(a))},${int(y + s * Math.sin(a))}`);
  }
}
