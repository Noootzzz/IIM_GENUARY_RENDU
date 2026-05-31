// GENUARY DAY 21: Bauhaus poster
// A bold asymmetric composition from primary shapes: a big circle, a
// strong diagonal, a hatched bar and a stack of rules.
let DESSIN = 121, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  // big circle, upper right
  drawCircle(330, 150, 110, 80);
  // hatched square, lower left
  hatchSquare(60, 250, 150, 150, 9);
  // bold diagonal
  LPRINT(`M40,40D440,440`);
  // stacked rules across the top
  for (let i = 0; i < 5; i++) LPRINT(`M40,${70 + i * 14}D250,${70 + i * 14}`);
  // small triangle accent
  LPRINT(`M300,330D400,330D350,430D300,330`);
  TRACE2();
}

function hatchSquare(x, y, w, h, gap) {
  drawBox(x, y, w, h);
  for (let d = -h; d < w; d += gap) {
    const x1 = constrain(x + d, x, x + w);
    const y1 = y + (x + d < x ? (x - (x + d)) : 0);
    const x2 = constrain(x + d + h, x, x + w);
    const y2 = y + h - ((x + d + h) > (x + w) ? (x + d + h - (x + w)) : 0);
    LPRINT(`M${int(x1)},${int(y1)}D${int(x2)},${int(y2)}`);
  }
}
function drawCircle(cx, cy, r, k) {
  for (let i = 0; i <= k; i++) { const a = map(i, 0, k, 0, TWO_PI); LPRINT(`${i === 0 ? "M" : "D"}${int(cx + r * Math.cos(a))},${int(cy + r * Math.sin(a))}`); }
}
function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
