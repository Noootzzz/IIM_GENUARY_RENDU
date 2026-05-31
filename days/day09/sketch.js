// GENUARY DAY 9: Crazy automaton
// Elementary cellular automaton (Rule 90 -> Sierpinski). Each live cell
// becomes a small square; time runs down the canvas.
let DESSIN = 109, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  const cols = 60, cs = NP / cols, rule = 90;
  let row = new Array(cols).fill(0);
  row[Math.floor(cols / 2)] = 1;
  const rows = Math.floor(NP / cs);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (row[c]) drawBox(c * cs + 1, r * cs + 1, cs - 2, cs - 2);
    }
    const next = new Array(cols).fill(0);
    for (let c = 0; c < cols; c++) {
      const l = row[(c - 1 + cols) % cols], m = row[c], rt = row[(c + 1) % cols];
      const idx = (l << 2) | (m << 1) | rt;
      next[c] = (rule >> idx) & 1;
    }
    row = next;
  }
  TRACE();
}

function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
