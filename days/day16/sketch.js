// GENUARY DAY 16: Order and disorder
// A grid of short segments. On the left they are perfectly aligned; the
// further right, the more their angle and length scatter into noise.
let DESSIN = 116, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  const cols = 20, rows = 20, cs = NP / cols;
  for (let gx = 0; gx < cols; gx++) {
    for (let gy = 0; gy < rows; gy++) {
      const cx = gx * cs + cs / 2, cy = gy * cs + cs / 2;
      const chaos = gx / (cols - 1);
      const a = chaos * random(-PI, PI);
      const len = cs * 0.42 * (1 - 0.4 * chaos * random());
      LPRINT(`M${int(cx - len * Math.cos(a))},${int(cy - len * Math.sin(a))}`);
      LPRINT(`D${int(cx + len * Math.cos(a))},${int(cy + len * Math.sin(a))}`);
    }
  }
  TRACE2();
}
