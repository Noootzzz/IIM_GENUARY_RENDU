// GENUARY DAY 20: One line
// A Hilbert space-filling curve — a single continuous stroke that never
// lifts off the paper, perfect for a pen plotter.
let DESSIN = 120, NP = 480, PI = Math.PI;
let pts = [];

function setup() {
  PALETTE("RED");
  INIT();
  const order = 5, n = 1 << order;       // 32x32
  const total = n * n;
  for (let i = 0; i < total; i++) {
    const p = hilbert(i, order);
    const m = (NP - 40) / n;
    pts.push([20 + p.x * m + m / 2, 20 + p.y * m + m / 2]);
  }
  pts.forEach((p, i) => LPRINT(`${i === 0 ? "M" : "D"}${int(p[0])},${int(p[1])}`));
  TRACE2();
}

function hilbert(i, order) {
  const base = [[0, 0], [0, 1], [1, 1], [1, 0]];
  let p = { x: base[i & 3][0], y: base[i & 3][1] };
  i >>= 2;
  for (let j = 1; j < order; j++) {
    const n = 1 << j;
    const q = i & 3;
    let t;
    if (q === 0) { t = p.x; p.x = p.y; p.y = t; }
    else if (q === 1) { p.y += n; }
    else if (q === 2) { p.x += n; p.y += n; }
    else { t = p.x; p.x = n - 1 - p.y + n; p.y = n - 1 - t; }
    i >>= 2;
  }
  return p;
}
