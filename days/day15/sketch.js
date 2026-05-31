// GENUARY DAY 15: Invisible object
// The object is never drawn — only a field of horizontal lines that bend
// around an unseen sphere, so the form appears as a void.
let DESSIN = 115, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const cx = NP / 2, cy = NP / 2, R = 120;
  for (let y = 20; y < NP; y += 11) {
    LPRINT(`M0,${y}`);
    for (let x = 0; x <= NP; x += 4) {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      let yy = y;
      if (d < R) {
        const bulge = Math.sqrt(R * R - d * d) * 0.55; // lens displacement
        yy = y - bulge * Math.sign(dy || 1);
      }
      LPRINT(`D${int(x)},${int(yy)}`);
    }
  }
  TRACE2();
}
