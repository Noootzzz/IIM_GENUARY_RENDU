# GUIDE — what's done, and the few steps only you can do

Everything buildable is built. Three things need *your* hands: publishing the
Eden.art agent, hosting the site, and printing/folding the paper zine. Steps below.

---

## ✅ Already done (in this folder)

```
index.html        super-unique splash page (webcurios-style)  ← Final-project splash
gallery.html      live gallery of all 31 days + non-AI chatbot ← Genuary project
about.html        about-me page (bio, contact, github, generative-art info)
project.html      about-the-project page (+ QR)
zine-small.html   SMALL ZINE — 4 pages, print-ready
zine-big.html     BIG ZINE — 16 pages, saddle-stitch, print-ready
EDEN_AGENT.md     copy/paste pack for the Eden.art agent
days/dayNN/       all 31 runnable sketches (sketch.js + index.html)
lib/              p5.min.js + init_trace.js (LPRINT/TRACE library)
img/              31 rendered drawings + cover composition
css/  js/         styles + logic (gallery, chatbot, splash, data)
```

Open `index.html` in a browser to see the whole thing. Everything works offline
**except** the QR images (they come from api.qrserver.com — internet needed to
render/print them).

---

## 1. Publish the Eden.art agent (SMALL ZINE PROJECT, steps 1–3)

1. Go to **https://eden.art** and log in (Eden often uses wallet or email login).
2. Top-right → your profile → **Create** → **Agent** (or **Create an agent**).
3. Fill the form using **EDEN_AGENT.md**:
   - **Name** → block 1
   - **Description / tagline** → block 2
   - **Instructions / persona** → block 3
   - **Knowledge / lore** → block 4 (paste, or save block 4 as a .txt and upload)
   - **Greeting** → block 5
   - **Example prompts / starters** → block 6
4. (Optional) Upload 2–3 of your drawings from `img/` as the agent avatar / samples
   — e.g. `DESSIN_GEOMETRIQUE_126_NEW_YELLOW.png` (your favourite) and
   `dessin_geometriques_cover_composition_1280w.png`.
5. **Save**, then open the agent's settings and set **Visibility = Public**.
6. Copy the public URL (looks like `https://eden.art/agents/<id>`).
7. **Send Sofy**: that link + your name + email + GitHub (she generates the small
   zine — but you also already have `zine-small.html`, so you can hand that over too).

---

## 2. Host the site & send the live link (Genuary + Final project)

Easiest free options (pick one):

- **GitHub Pages**: push this folder to a repo → Settings → Pages → deploy from
  `main` / root. URL: `https://<user>.github.io/<repo>/`.
- **Netlify Drop**: drag this whole folder onto https://app.netlify.com/drop —
  instant URL, no account needed for a quick deploy.

The QR codes currently point at the GitHub repo
(`https://github.com/Noootzzz/IIM_GENUARY_RENDU`). If you also deploy the site live:
- In `about.html`, `project.html`, `zine-small.html`, `zine-big.html`, find every
  `data=https://github.com/Noootzzz/IIM_GENUARY_RENDU` and replace with `data=<YOUR-LIVE-URL>`.
- Then send Sofy the live link.

---

## 3. Print & fold the saddle-stitched zine (Final project, item 4–6)

Tutorial you were given: https://www.youtube.com/watch?v=A1VzheSHW5k

**Big zine (`zine-big.html`) — 16 A5 pages = 4 sheets of A4:**
1. Open `zine-big.html`, click **⎙ Print / Save as PDF**.
2. In the print dialog: paper **A4**, **landscape**, layout **Booklet / Saddle**
   (Chrome: "Pages per sheet" workflows differ — if no Booklet option, save as
   **PDF A5 single pages** first, then impose with a free tool like
   *Bookbinder* / *BookletCreator* / Acrobat "Booklet").
3. Print **double-sided**, flip on **short edge**.
4. Stack the 4 sheets, fold in half, **staple twice on the spine** (saddle stitch).
   Page order is already set so it reads correctly once folded.

**Small zine (`zine-small.html`) — 4 A5 pages = 1 sheet of A4:**
- Print the 4 pages, double-sided, fold once. (Classic single-fold mini-zine.)

> Tip: before printing, make sure you have internet so the QR images load, or
> swap the QR `<img>` for a locally saved QR PNG.

---

## 4. What to send Sofy (checklist)

- [ ] Public Eden.art agent link
- [ ] Live website link (GitHub Pages / Netlify)
- [ ] Your name: **Nathan Boisleux**, email: nootcommercial@gmail.com, GitHub URL
- [ ] The printed + folded saddle-stitched big zine (physical)
- [ ] (Small zine: hand over `zine-small.html`/PDF or let Sofy generate it)

---

### GitHub
Your repo is **github.com/Noootzzz/IIM_GENUARY_RENDU** — wired into the about page,
project page, both zines, the QR codes, and the Eden pack.
