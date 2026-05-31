// GENUARY DAY 13: Self portrait
// An abstract face from primitives: a head outline, hatched hair, eyes,
// nose and mouth — identity reduced to plotter strokes.
let DESSIN = 113, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const cx = NP / 2, cy = NP / 2 + 10;
  // head
  drawEllipse(cx, cy, 130, 160, 80);
  // hair hatching on top
  for (let a = PI * 1.05; a < PI * 1.95; a += 0.10) {
    const x1 = cx + 130 * Math.cos(a), y1 = cy + 160 * Math.sin(a);
    const x2 = cx + 150 * Math.cos(a), y2 = cy + 180 * Math.sin(a);
    LPRINT(`M${int(x1)},${int(y1)}D${int(x2)},${int(y2)}`);
  }
  // eyes
  drawEllipse(cx - 42, cy - 20, 22, 14, 40);
  drawEllipse(cx + 42, cy - 20, 22, 14, 40);
  LPRINT(`M${int(cx - 42)},${int(cy - 20)}`); circleDot(cx - 42, cy - 20);
  circleDot(cx + 42, cy - 20);
  // nose
  LPRINT(`M${int(cx)},${int(cy - 12)}D${int(cx - 12)},${int(cy + 28)}D${int(cx + 8)},${int(cy + 30)}`);
  // mouth
  for (let i = 0; i <= 30; i++) {
    const t = i / 30, x = cx - 40 + 80 * t, y = cy + 70 + 18 * Math.sin(t * PI);
    LPRINT(`${i === 0 ? "M" : "D"}${int(x)},${int(y)}`);
  }
  TRACE2();
}

function circleDot(cx, cy) { drawEllipse(cx, cy, 5, 5, 16); }
function drawEllipse(cx, cy, rx, ry, k) {
  for (let i = 0; i <= k; i++) {
    const a = map(i, 0, k, 0, TWO_PI);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + rx * Math.cos(a))},${int(cy + ry * Math.sin(a))}`);
  }
}
