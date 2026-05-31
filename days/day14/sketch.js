// GENUARY DAY 14: Everything fits perfectly — tessellation
// A hexagonal tiling that covers the plane with no gaps, the cleanest
// "everything fits" geometry there is.
let DESSIN = 114, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("GREEN");
  INIT();
  const s = 34;                 // hex radius
  const w = Math.sqrt(3) * s;   // horizontal spacing
  const h = 1.5 * s;            // vertical spacing
  for (let row = -1; row * h < NP + s; row++) {
    for (let col = -1; col * w < NP + w; col++) {
      const x = col * w + (row % 2 ? w / 2 : 0);
      const y = row * h;
      hexagon(x, y, s);
    }
  }
  TRACE();
}

function hexagon(cx, cy, s) {
  for (let i = 0; i <= 6; i++) {
    const a = -HALF_PI + i * (TWO_PI / 6);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + s * Math.cos(a))},${int(cy + s * Math.sin(a))}`);
  }
}
