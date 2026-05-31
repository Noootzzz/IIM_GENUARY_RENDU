// GENUARY DAY 10: Polar coordinates
// A family of rose curves r = cos(k*theta), overlaid at increasing k,
// everything positioned purely by angle and radius.
let DESSIN = 110, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const cx = NP / 2, cy = NP / 2, maxR = NP * 0.44, steps = 720;
  for (let k = 2; k <= 6; k++) {
    for (let i = 0; i <= steps; i++) {
      const th = map(i, 0, steps, 0, TWO_PI);
      const r = maxR * Math.abs(Math.cos(k * th)) * (0.4 + 0.12 * k);
      const x = cx + r * Math.cos(th), y = cy + r * Math.sin(th);
      LPRINT(`${i === 0 ? "M" : "D"}${int(x)},${int(y)}`);
    }
  }
  TRACE2();
}
