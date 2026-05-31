// GENUARY DAY 18: Unexpected path
// A turtle on a grid following one rule: step forward, then turn left or
// right at random. The simple rule braids into a dense maze.
let DESSIN = 118, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  randomSeed(7);
  const step = 16;
  let x = NP / 2, y = NP / 2, dir = 0;
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  LPRINT(`M${int(x)},${int(y)}`);
  for (let i = 0; i < 900; i++) {
    dir = (dir + (random() < 0.5 ? 1 : 3)) % 4;       // the one rule
    let nx = x + dirs[dir][0] * step;
    let ny = y + dirs[dir][1] * step;
    nx = constrain(nx, 12, NP - 12);
    ny = constrain(ny, 12, NP - 12);
    LPRINT(`D${int(nx)},${int(ny)}`);
    x = nx; y = ny;
  }
  TRACE2();
}
