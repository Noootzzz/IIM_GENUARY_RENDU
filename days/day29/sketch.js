// GENUARY DAY 29: Genetic evolution and mutation
// A starting polygon "genome" is copied down the canvas; each generation
// mutates the previous one's vertices, so drift accumulates row by row.
let DESSIN = 129, NP = 480, PI = Math.PI;

function setup() {
  PALETTE("NEW_YELLOW");
  INIT();
  randomSeed(29);
  const verts = 9, gens = 8, perRow = NP / gens;
  let genome = [];
  for (let i = 0; i < verts; i++) genome.push(28 + random(-6, 6));
  for (let g = 0; g < gens; g++) {
    const cy = perRow * g + perRow / 2;
    const reps = 5, stepX = NP / reps;
    for (let r = 0; r < reps; r++) {
      drawCreature(stepX * r + stepX / 2, cy, genome);
    }
    genome = genome.map((v) => constrain(v + random(-7, 7), 10, 40)); // mutate
  }
  TRACE();
}

function drawCreature(cx, cy, radii) {
  const n = radii.length;
  for (let i = 0; i <= n; i++) {
    const idx = i % n;
    const a = (idx / n) * TWO_PI;
    LPRINT(`${i === 0 ? "M" : "D"}${int(cx + radii[idx] * Math.cos(a))},${int(cy + radii[idx] * Math.sin(a))}`);
  }
}
