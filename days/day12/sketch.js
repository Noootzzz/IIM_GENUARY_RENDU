// GENUARY DAY 12: Boxes only
// Recursive subdivision of the canvas into boxes; each box may split
// again, leaving a composition built from nothing but rectangles.
let DESSIN = 112, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("YELLOW");
  INIT();
  randomSeed(12);
  subdivide(10, 10, NP - 20, NP - 20, 0);
  TRACE();
}

function subdivide(x, y, w, h, depth) {
  drawBox(x, y, w, h);
  if (depth >= 5 || (w < 60 && h < 60) || random() < 0.18) return;
  if (w > h) {
    const cut = w * random(0.35, 0.65);
    subdivide(x, y, cut, h, depth + 1);
    subdivide(x + cut, y, w - cut, h, depth + 1);
  } else {
    const cut = h * random(0.35, 0.65);
    subdivide(x, y, w, cut, depth + 1);
    subdivide(x, y + cut, w, h - cut, depth + 1);
  }
}

function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
