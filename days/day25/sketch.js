// GENUARY DAY 25: Organic geometry
// Circle packing — non-overlapping discs grown by rejection sampling.
// Strict geometry that settles into an organic, cellular look.
let DESSIN = 125, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("GREEN");
  INIT();
  randomSeed(25);
  const circles = [];
  for (let i = 0; i < 4000 && circles.length < 180; i++) {
    const r = random(5, 42);
    const x = random(r + 6, NP - r - 6), y = random(r + 6, NP - r - 6);
    let ok = true;
    for (const c of circles) { if (Math.hypot(x - c.x, y - c.y) < r + c.r + 3) { ok = false; break; } }
    if (ok) { circles.push({ x, y, r }); circlePoly(x, y, r); }
  }
  TRACE();
}

function circlePoly(cx, cy, r) {
  const k = Math.max(10, int(r));
  for (let i = 0; i <= k; i++) {
    const a = map(i, 0, k, 0, TWO_PI);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + r * Math.cos(a))},${int(cy + r * Math.sin(a))}`);
  }
}
