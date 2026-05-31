// GENUARY DAY 6: Lights on / off
// A grid of bulbs: "on" cells are dense concentric squares, "off" cells
// a single slashed box. A noise field decides the switch.
let DESSIN = 106, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const cells = 9, cs = NP / cells;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const x = gx * cs, y = gy * cs;
      const on = noise(gx * 0.45, gy * 0.45) > 0.5;
      if (on) {
        for (let k = 0; k < 4; k++) {
          const pad = 4 + k * 4;
          drawBox(x + pad, y + pad, cs - 2 * pad, cs - 2 * pad);
        }
      } else {
        drawBox(x + 5, y + 5, cs - 10, cs - 10);
        LPRINT(`M${int(x + 5)},${int(y + 5)}`);
        LPRINT(`D${int(x + cs - 5)},${int(y + cs - 5)}`);
      }
    }
  }
  TRACE();
}

function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
