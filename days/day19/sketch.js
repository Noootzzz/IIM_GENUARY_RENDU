// GENUARY DAY 19: 16x16
// A 16x16 field of Truchet tiles: each cell drops two quarter-arcs in one
// of two orientations, and the 256 choices weave into flowing labyrinths.
let DESSIN = 119, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_BLUE");
  INIT();
  randomSeed(19);
  const n = 16, cs = NP / n;
  for (let gx = 0; gx < n; gx++) {
    for (let gy = 0; gy < n; gy++) {
      truchet(gx * cs, gy * cs, cs, random() < 0.5);
    }
  }
  TRACE2();
}

function truchet(x, y, s, flip) {
  const r = s / 2;
  if (flip) {
    drawArc(x, y, r, 0, HALF_PI);            // corner top-left
    drawArc(x + s, y + s, r, PI, PI + HALF_PI);
  } else {
    drawArc(x + s, y, r, HALF_PI, PI);
    drawArc(x, y + s, r, -HALF_PI, 0);
  }
}

function drawArc(cx, cy, r, a0, a1) {
  const k = 12;
  for (let i = 0; i <= k; i++) {
    const a = a0 + (a1 - a0) * (i / k);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + r * Math.cos(a))},${int(cy + r * Math.sin(a))}`);
  }
}
