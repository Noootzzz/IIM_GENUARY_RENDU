// GENUARY DAY 23: Transparency
// Overlapping wireframe cubes with crosshatched faces. With no fills,
// transparency is faked entirely through line density.
let DESSIN = 123, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("YELLOW");
  INIT();
  cube(150, 180, 120, 9);
  cube(280, 250, 140, 11);
  cube(210, 320, 90, 7);
  TRACE2();
}

function cube(x, y, s, hatch) {
  const d = s * 0.45; // depth offset (isometric-ish)
  // front face
  drawRect(x, y, s, s);
  // back face
  drawRect(x + d, y - d, s, s);
  // connectors
  LPRINT(`M${int(x)},${int(y)}D${int(x + d)},${int(y - d)}`);
  LPRINT(`M${int(x + s)},${int(y)}D${int(x + s + d)},${int(y - d)}`);
  LPRINT(`M${int(x)},${int(y + s)}D${int(x + d)},${int(y + s - d)}`);
  LPRINT(`M${int(x + s)},${int(y + s)}D${int(x + s + d)},${int(y + s - d)}`);
  // crosshatch the front face
  for (let i = hatch; i < s; i += hatch) {
    LPRINT(`M${int(x + i)},${int(y)}D${int(x + i)},${int(y + s)}`);
  }
}

function drawRect(x, y, w, h) {
  LPRINT(`M${int(x)},${int(y)}D${int(x + w)},${int(y)}D${int(x + w)},${int(y + h)}D${int(x)},${int(y + h)}D${int(x)},${int(y)}`);
}
