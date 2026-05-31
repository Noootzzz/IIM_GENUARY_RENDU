// GENUARY DAY 11: Quine
// A self-referential figure: a square spiral of squares that points back
// at its own centre — a drawing about the structure that makes it.
let DESSIN = 111, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_BLUE");
  INIT();
  const cx = NP / 2, cy = NP / 2;
  let r = NP * 0.46, ang = 0;
  const n = 26;
  for (let i = 0; i < n; i++) {
    rotSquare(cx, cy, r, ang);
    r *= 0.86;
    ang += 0.20;
  }
  TRACE();
}

function rotSquare(cx, cy, r, rot) {
  for (let k = 0; k <= 4; k++) {
    const a = rot + k * HALF_PI + QUARTER_PI;
    LPRINT(`${k === 0 ? "M" : "D"}${int(cx + r * Math.cos(a))},${int(cy + r * Math.sin(a))}`);
  }
}
