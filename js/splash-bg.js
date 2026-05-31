/* ============================================================
   Splash generative background — p5.js instance mode.
   Continuously plots geometric line drawings in the spirit of
   the "Dessins geometriques" library, cycling the 5 palettes.
   ============================================================ */
const SPLASH_PALETTES = [
  ["#013ABB", "#F7EB23"],
  ["#F7EB23", "#013ABB"],
  ["#E4BAA8", "#8F080E"],
  ["#99C7BB", "#005B51"],
  ["#E6DB76", "#040A53"],
];

const splashSketch = (p) => {
  let mode = 0, t = 0, pal, switchAt;

  p.setup = () => {
    const c = p.createCanvas(p.windowWidth, p.windowHeight);
    c.parent("bg");
    p.strokeWeight(1.2);
    newComposition();
  };

  function newComposition() {
    pal = p.random(SPLASH_PALETTES);
    p.background(pal[0]);
    p.stroke(pal[1]);
    p.noFill();
    mode = p.floor(p.random(4));
    t = 0;
    switchAt = p.floor(p.random(220, 420));
  }

  p.draw = () => {
    t++;
    p.push();
    p.translate(p.width / 2, p.height / 2);
    const s = p.min(p.width, p.height) * 0.42;

    if (mode === 0) {            // rotating star polygon (etoiles)
      const k = 7 + (t % 11);
      p.beginShape();
      for (let i = 0; i <= k; i++) {
        const a = (i * 3 * p.TWO_PI) / k + t * 0.01;
        p.vertex(s * p.cos(a), s * p.sin(a));
      }
      p.endShape();
    } else if (mode === 1) {     // phyllotaxis dots (fibonacci)
      const ga = p.PI * (3 - p.sqrt(5));
      const n = t * 3;
      for (let i = n; i < n + 6; i++) {
        const r = 4 * p.sqrt(i);
        if (r > s * 1.6) continue;
        const a = i * ga;
        p.point(r * p.cos(a), r * p.sin(a));
      }
    } else if (mode === 2) {     // orbital lissajous curve (courbes)
      const a = 3, b = 4, d = t * 0.02;
      p.beginShape();
      for (let i = 0; i < 200; i++) {
        const th = (i / 200) * p.TWO_PI;
        p.vertex(s * p.sin(a * th + d), s * p.sin(b * th));
      }
      p.endShape();
    } else {                     // recursive nested squares (quadrillage)
      const step = t * 1.5;
      p.push();
      p.rotate(t * 0.005);
      for (let r = step % 40; r < s; r += 40) {
        p.rect(-r, -r, r * 2, r * 2);
      }
      p.pop();
    }
    p.pop();

    if (t > switchAt) newComposition();
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    newComposition();
  };
};

new p5(splashSketch);
