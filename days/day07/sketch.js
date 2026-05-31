// GENUARY DAY 7: Boolean algebra
// Three overlapping circles (a Venn diagram). The shared regions are
// emphasised with hatching — AND, OR and XOR made visible.
let DESSIN = 107, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("GREEN");
  INIT();
  const R = 110, cx = NP / 2, cy = NP / 2 - 10;
  const C = [
    [cx, cy - 55],
    [cx - 64, cy + 55],
    [cx + 64, cy + 55],
  ];
  C.forEach((c) => drawCircle(c[0], c[1], R, 90));
  // hatch the pairwise intersection zone (centre) where all overlap
  for (let y = cy - 30; y < cy + 50; y += 7) {
    let xs = [];
    for (let x = cx - 120; x < cx + 120; x++) {
      const inside = C.filter((c) => Math.hypot(x - c[0], y - c[1]) < R).length;
      if (inside >= 2) xs.push(x);
    }
    if (xs.length) {
      LPRINT(`M${int(xs[0])},${int(y)}`);
      LPRINT(`D${int(xs[xs.length - 1])},${int(y)}`);
    }
  }
  TRACE2();
}

function drawCircle(cx, cy, r, k) {
  for (let i = 0; i <= k; i++) {
    const a = map(i, 0, k, 0, TWO_PI);
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + r * Math.cos(a))},${int(cy + r * Math.sin(a))}`);
  }
}
