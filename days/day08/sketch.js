// GENUARY DAY 8: A City
// A procedural skyline of towers, each gridded with windows, plus a
// faint mirrored reflection below the waterline.
let DESSIN = 108, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("YELLOW");
  INIT();
  randomSeed(8);
  const ground = 330;
  let x = 18;
  while (x < NP - 18) {
    const w = int(random(34, 64));
    const h = int(random(70, 230));
    const top = ground - h;
    building(x, top, w, h);
    // reflection
    reflection(x, ground, w, Math.min(h, 90));
    x += w + int(random(6, 16));
  }
  // waterline
  LPRINT(`M0,${ground}D${NP},${ground}`);
  TRACE2();
}

function building(x, y, w, h) {
  LPRINT(`M${x},${y + h}D${x},${y}D${x + w},${y}D${x + w},${y + h}`);
  for (let wy = y + 12; wy < y + h - 8; wy += 16) {
    for (let wx = x + 7; wx < x + w - 7; wx += 12) {
      drawBox(wx, wy, 6, 9);
    }
  }
}
function reflection(x, ground, w, h) {
  for (let i = 0; i < h; i += 10) {
    const ln = w - (i / h) * w;
    LPRINT(`M${int(x + (w - ln) / 2)},${int(ground + i)}D${int(x + (w + ln) / 2)},${int(ground + i)}`);
  }
}
function drawBox(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
