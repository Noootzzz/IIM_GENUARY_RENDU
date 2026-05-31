// GENUARY DAY 30: It's not a bug, it's a feature
// A clean nest of concentric squares, then deliberately "corrupted":
// horizontal bands are sliced and shifted like a datamosh glitch.
let DESSIN = 130, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_BLUE");
  INIT();
  randomSeed(30);
  const cx = NP / 2, cy = NP / 2;
  // concentric squares, but each horizontal scanline of the shape is
  // displaced by a per-band glitch offset.
  for (let r = 20; r < NP / 2 - 10; r += 12) {
    const top = cy - r, bot = cy + r;
    // top & bottom edges
    glitchLine(cx - r, top, cx + r, top);
    glitchLine(cx - r, bot, cx + r, bot);
    // left & right edges, broken into glitchy segments
    glitchLine(cx - r, top, cx - r, bot);
    glitchLine(cx + r, top, cx + r, bot);
  }
  TRACE2();
}

function glitchLine(x1, y1, x2, y2) {
  const off = random() < 0.30 ? random(-26, 26) : 0;
  const yo = random() < 0.18 ? random(-8, 8) : 0;
  LPRINT(`M${int(x1 + off)},${int(y1 + yo)}D${int(x2 + off)},${int(y2 + yo)}`);
}
