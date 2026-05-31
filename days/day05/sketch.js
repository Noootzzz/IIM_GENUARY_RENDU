// GENUARY DAY 5: Write "Genuary" — avoid using a font
// Each letter is drawn as raw stroke segments on a 4x6 grid, no typeface.
let DESSIN = 105, NP = 480, PI = Math.PI;

// stroke definitions: list of polylines, each a list of [col,row] in a 0..3 x 0..5 grid
const GLYPHS = {
  G: [[[3,1],[2,0],[1,0],[0,1],[0,4],[1,5],[2,5],[3,4],[3,3],[2,3]]],
  E: [[[3,0],[0,0],[0,5],[3,5]],[[0,2.5],[2,2.5]]],
  N: [[[0,5],[0,0],[3,5],[3,0]]],
  U: [[[0,0],[0,4],[1,5],[2,5],[3,4],[3,0]]],
  A: [[[0,5],[1.5,0],[3,5]],[[0.7,3],[2.3,3]]],
  R: [[[0,5],[0,0],[2,0],[3,1],[3,2],[2,3],[0,3]],[[1.5,3],[3,5]]],
  Y: [[[0,0],[1.5,2.5],[3,0]],[[1.5,2.5],[1.5,5]]],
};

function setup() {
  PALETTE("NEW_BLUE");
  INIT();
  const word = "GENUARY";
  const cw = 56, ch = 86, gap = 6;
  const totalW = word.length * (cw + gap) - gap;
  const ox = (NP - totalW) / 2, oy = (NP - ch) / 2;
  for (let i = 0; i < word.length; i++) {
    const gx = ox + i * (cw + gap);
    drawGlyph(GLYPHS[word[i]], gx, oy, cw, ch);
  }
  TRACE2();
}

function drawGlyph(strokes, gx, gy, w, h) {
  for (const poly of strokes) {
    poly.forEach((p, j) => {
      const x = gx + (p[0] / 3) * w;
      const y = gy + (p[1] / 5) * h;
      LPRINT(`${j === 0 ? "M" : "D"}${int(x)},${int(y)}`);
    });
  }
}
