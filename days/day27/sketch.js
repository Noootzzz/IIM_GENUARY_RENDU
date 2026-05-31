// GENUARY DAY 27: Lifeform
// A fictional radial micro-organism: a body, a ring of wavy cilia, and
// branching tentacles tipped with little vacuoles.
let DESSIN = 127, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  randomSeed(27);
  const cx = NP / 2, cy = NP / 2;
  // body
  blob(cx, cy, 70, 7, 10);
  blob(cx, cy, 38, 6, 6);
  // tentacles
  const arms = 14;
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * TWO_PI;
    tentacle(cx, cy, a, 70, 150);
  }
  // cilia ring
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * TWO_PI;
    const r1 = 72, r2 = 84 + 6 * Math.sin(i * 0.7);
    LPRINT(`M${int(cx + r1 * Math.cos(a))},${int(cy + r1 * Math.sin(a))}`);
    LPRINT(`D${int(cx + r2 * Math.cos(a))},${int(cy + r2 * Math.sin(a))}`);
  }
  TRACE2();
}

function tentacle(cx, cy, a, r0, len) {
  let x = cx + r0 * Math.cos(a), y = cy + r0 * Math.sin(a);
  LPRINT(`M${int(x)},${int(y)}`);
  const steps = 18;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const wob = Math.sin(t * 6 + a) * 14 * t;
    const rr = r0 + t * len;
    x = cx + rr * Math.cos(a) + wob * Math.cos(a + HALF_PI);
    y = cy + rr * Math.sin(a) + wob * Math.sin(a + HALF_PI);
    LPRINT(`D${int(x)},${int(y)}`);
  }
  blob(x, y, 7, 5, 3); // tip vacuole
}

function blob(cx, cy, r, k, wob) {
  for (let i = 0; i <= k; i++) {
    const a = map(i, 0, k, 0, TWO_PI);
    const rr = r + wob * Math.sin(i * 1.7);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + rr * Math.cos(a))},${int(cy + rr * Math.sin(a))}`);
  }
}
