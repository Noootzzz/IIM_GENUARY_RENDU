// GENUARY DAY 22: Pen plotter ready
// Topographic contour lines from a Perlin noise field — clean, layered
// vector paths made to be sent straight to a plotter.
let DESSIN = 122, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_BLUE");
  INIT();
  noiseDetail(4, 0.5);
  const rows = 46;
  for (let r = 0; r < rows; r++) {
    const baseY = map(r, 0, rows - 1, 20, NP - 20);
    LPRINT(`M0,${int(baseY)}`);
    for (let x = 0; x <= NP; x += 4) {
      const n = noise(x * 0.006, baseY * 0.012);
      const y = baseY + (n - 0.5) * 130;
      LPRINT(`D${int(x)},${int(y)}`);
    }
  }
  TRACE2();
}
