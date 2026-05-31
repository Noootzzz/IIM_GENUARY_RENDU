// GENUARY DAY 4: Lowres
// A smooth disc forced through a coarse pixel grid — only the cells
// the disc overlaps are drawn, with a denser core.
let DESSIN = 104, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("YELLOW");
  INIT();
  const cells = 12, cs = NP / cells, cx = NP / 2, cy = NP / 2, R = NP * 0.40;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const mx = gx * cs + cs / 2, my = gy * cs + cs / 2;
      const d = Math.hypot(mx - cx, my - cy);
      if (d < R) {
        drawBox(gx * cs + 3, gy * cs + 3, cs - 6, cs - 6);
        if (d < R * 0.6) drawBox(gx * cs + 8, gy * cs + 8, cs - 16, cs - 16);
      }
    }
  }
  TRACE();
}

function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}`);
  LPRINT(`D${int(x + w)},${int(y)}`);
  LPRINT(`D${int(x + w)},${int(y + h)}`);
  LPRINT(`D${int(x)},${int(y + h)}`);
  LPRINT(`D${int(x)},${int(y)}`);
}
