// GENUARY DAY 17: Wallpaper group (p4m)
// A motif repeated on a grid with 4-fold rotation and mirror symmetry,
// the defining structure of the p4m wallpaper group.
let DESSIN = 117, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("RED");
  INIT();
  const tiles = 4, ts = NP / tiles;
  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const cx = gx * ts + ts / 2, cy = gy * ts + ts / 2;
      // 8 copies of an asymmetric motif: 4 rotations x 2 mirrors
      for (let m = 0; m < 2; m++) {
        for (let r = 0; r < 4; r++) {
          motif(cx, cy, ts / 2, r * HALF_PI, m === 1);
        }
      }
    }
  }
  TRACE2();
}

function motif(cx, cy, s, rot, mirror) {
  const pts = [[0.15, 0.1], [0.7, 0.2], [0.45, 0.55], [0.85, 0.85]];
  pts.forEach((p, i) => {
    let px = p[0] * s, py = p[1] * s;
    if (mirror) px = -px;
    const x = cx + px * Math.cos(rot) - py * Math.sin(rot);
    const y = cy + px * Math.sin(rot) + py * Math.cos(rot);
    LPRINT(`${i === 0 ? "M" : "D"}${int(x)},${int(y)}`);
  });
}
