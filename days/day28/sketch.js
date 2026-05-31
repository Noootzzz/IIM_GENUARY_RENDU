// GENUARY DAY 28: No libraries, no canvas, only HTML elements
// Reinterpreted for the plotter as a wireframe of an HTML page layout:
// header, hero, three columns of text-rules, and a footer.
let DESSIN = 128, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const m = 24, pw = NP - 2 * m;
  let y = m;
  drawBox(m, y, pw, 46); textRules(m + 10, y + 12, 120, 3, 9); y += 56;            // header + logo lines
  drawBox(m, y, pw, 150); cross(m + 16, y + 16, pw - 32, 118); y += 160;            // hero w/ image X
  const gap = 12, cw = (pw - 2 * gap) / 3;
  for (let c = 0; c < 3; c++) {
    const cx = m + c * (cw + gap);
    drawBox(cx, y, cw, 110);
    textRules(cx + 8, y + 10, cw - 16, 9, 9);
  }
  y += 120;
  drawBox(m, y, pw, 40); textRules(m + 10, y + 14, pw - 20, 2, 10);                 // footer
  TRACE2();
}

function textRules(x, y, w, n, gap) {
  for (let i = 0; i < n; i++) {
    const ww = (i === n - 1) ? w * 0.6 : w;
    LPRINT(`M${int(x)},${int(y + i * gap)}D${int(x + ww)},${int(y + i * gap)}`);
  }
}
function cross(x, y, w, h) {
  drawBox(x, y, w, h);
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y + h)}`);
  LPRINT(`M${int(x + w)},${int(y)}D${int(x)},${int(y + h)}`);
}
function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
