// GENUARY DAY 26: Recursive grids   [the favourite]
// A quadtree: every cell decides whether to split into four smaller
// cells. Five lines of recursion, endless variety.
let DESSIN = 126, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  randomSeed(7);
  drawGrid(16, 16, NP - 32, NP - 32, 5);
  TRACE();
}

function drawGrid(x, y, w, h, depth) {
  drawBox(x, y, w, h);
  if (depth === 0) return;
  // force the first three levels to split, then let chance thin it out,
  // so the quadtree is always dense but never uniform.
  if (depth <= 2 && random() < 0.45) return;
  const hw = w / 2, hh = h / 2;
  drawGrid(x, y, hw, hh, depth - 1);
  drawGrid(x + hw, y, hw, hh, depth - 1);
  drawGrid(x, y + hh, hw, hh, depth - 1);
  drawGrid(x + hw, y + hh, hw, hh, depth - 1);
}

function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
