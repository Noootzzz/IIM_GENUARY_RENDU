/* ============================================================
   NON-AI CHATBOT — pure rule-based (no machine learning, no API).
   It pattern-matches keywords and answers from the GENUARY data.
   It knows all 31 days and has a favourite (Day 26, recursive grids).
   Requires: js/genuary-data.js loaded first (provides GENUARY).
   ============================================================ */
(function () {
  const FAV_DAY = 26;
  const byDay = (n) => GENUARY.find((g) => g.day === n);

  // ---- build UI ----
  const toggle = document.createElement("button");
  toggle.id = "bot-toggle";
  toggle.textContent = "▮ TALK TO THE PLOTTER";

  const panel = document.createElement("div");
  panel.id = "bot-panel";
  panel.innerHTML = `
    <div class="bot-head">
      <span>PLOTTER-BOT <small>// non-AI · rule-based</small></span>
      <button id="bot-close" style="background:#000;color:#F7EB23;border:1px solid #000;cursor:pointer;font-family:inherit">✕</button>
    </div>
    <div id="bot-log"></div>
    <div class="bot-suggest">
      <button data-q="what is your favourite">favourite?</button>
      <button data-q="tell me about day 26">day 26</button>
      <button data-q="how does it work">how it works</button>
      <button data-q="list all days">list days</button>
      <button data-q="who made this">who?</button>
    </div>
    <form id="bot-form" autocomplete="off">
      <input id="bot-input" placeholder="ask about any day… e.g. 'day 14'" />
      <button type="submit">SEND</button>
    </form>`;

  document.body.appendChild(toggle);
  document.body.appendChild(panel);

  const log = panel.querySelector("#bot-log");
  const input = panel.querySelector("#bot-input");
  const form = panel.querySelector("#bot-form");

  function open() {
    panel.classList.add("open");
    if (!log.dataset.greeted) {
      botSay(
        "Hi. I'm Plotter-Bot — a NON-AI chatbot. No neural net, just rules and a lookup table.\n\n" +
        "I know every one of Nathan's 31 Genuary 2026 drawings. Try:\n" +
        "• \"day 14\"  • \"your favourite\"  • \"how does it work\"  • \"palette of day 22\""
      );
      log.dataset.greeted = "1";
    }
    input.focus();
  }
  function close() { panel.classList.remove("open"); }

  toggle.addEventListener("click", () => panel.classList.contains("open") ? close() : open());
  panel.querySelector("#bot-close").addEventListener("click", close);
  panel.querySelectorAll(".bot-suggest button").forEach((b) =>
    b.addEventListener("click", () => { userSay(b.dataset.q); respond(b.dataset.q); }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    userSay(v);
    input.value = "";
    setTimeout(() => respond(v), 180); // tiny "thinking" delay
  });

  function append(text, who) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }
  const botSay = (t) => append(t, "bot");
  const userSay = (t) => append(t, "user");

  // ---- the rule engine ----
  function respond(raw) {
    const q = raw.toLowerCase();

    // day lookup: "day 14", "jour 3", "#7", "day26"
    const m = q.match(/(?:day|jour|#)\s*0*(\d{1,2})/);
    if (m) {
      const n = parseInt(m[1], 10);
      const g = byDay(n);
      if (g) return botSay(describe(g) + (n === FAV_DAY ? "\n\n(★ this one is my favourite, by the way.)" : ""));
      return botSay(`There are only days 1–31. "${n}" is off the calendar.`);
    }

    if (/(fav|favorite|favourite|favori|best|prefer|meilleur)/.test(q)) {
      const g = byDay(FAV_DAY);
      return botSay(
        `★ My favourite is DAY ${g.day} — "${g.title}".\n\n` +
        `${g.blurb}\n\nWhy I love it: it's the clearest example of recursion in the whole set. ` +
        `A cell decides, with 70% probability, to split into four smaller cells, down to depth 4. ` +
        `Same five lines of code, infinitely different results — that's generative art in a nutshell.\n\n` +
        `Type "day 26" to open it, or ask "how does day 26 work".`);
    }

    if (/(how).*(work|made|code|26)|how does it work|comment.*marche|library|librairie|lprint|trace/.test(q)) {
      return botSay(
        "Every drawing is built on Jean-Paul Delahaye's 1985 book \"Dessins geometriques\", recoded in p5.js by v3ga.\n\n" +
        "The trick: instead of normal p5 drawing calls, each sketch builds a STRING of plotter commands with LPRINT() — " +
        "\"M x,y\" means move-to, \"D x,y\" means draw-to. Then TRACE() parses that string and replays it with " +
        "beginShape()/vertex()/endShape(). It's literally emulating how a Canon X-07 drove a pen plotter in the 80s. " +
        "Five fixed ink palettes, no fills, lines only — so any piece can be sent straight to a real plotter.");
    }

    if (/(list|all days|tous les jours|liste|31|index|overview|sommaire)/.test(q)) {
      const lines = GENUARY.map((g) => `${String(g.day).padStart(2, "0")} · ${g.title}`).join("\n");
      return botSay("All 31 days:\n\n" + lines + "\n\nAsk \"day N\" for details on any of them.");
    }

    if (/palette|color|colour|couleur|ink/.test(q)) {
      // palette of a specific day handled above via day match; generic:
      return botSay(
        "The whole project uses only 5 ink palettes (background → stroke):\n" +
        "• NEW_YELLOW: acid yellow → cobalt blue\n• NEW_BLUE: cobalt blue → acid yellow\n" +
        "• RED: sand → oxblood\n• GREEN: sea → deep teal\n• YELLOW: ochre → navy\n\n" +
        "Ask e.g. \"palette of day 22\" — wait, just say \"day 22\" and I'll tell you its palette too.");
    }

    if (/(who|qui).*(you|made|are|created|author|behind|toi)|nathan|boisleux|artist|auteur/.test(q)) {
      return botSay(
        "These 31 drawings are by Nathan Boisleux, a student at IIM, exploring creative coding & generative art. " +
        "I'm just the bot guarding the gallery. See the \"about me\" page for the full bio.");
    }

    if (/delahaye|book|livre|1985|history|histoire|plotter|canon|origin/.test(q)) {
      return botSay(
        "Jean-Paul Delahaye is a French mathematician/computer scientist. In 1985 he published \"Dessins geometriques " +
        "et artistiques avec votre micro-ordinateur\" (Eyrolles) — BASIC programs for the Canon X-07 that output to a " +
        "Canon X-710 pen plotter. v3ga recoded them in p5.js with Delahaye's blessing. Nathan's Genuary builds on that lineage.");
    }

    if (/(hi|hello|hey|salut|bonjour|yo|coucou)/.test(q)) {
      return botSay("Hello! Ask me about any of the 31 days, or type \"favourite\" to hear which one I love most.");
    }
    if (/(thank|merci|thx|cheers)/.test(q)) {
      return botSay("Anytime. Go click a card and watch the lines draw themselves.");
    }
    if (/(help|aide|what can you|que peux)/.test(q)) {
      return botSay("I can: open any day (\"day 9\"), name my favourite, explain the LPRINT/TRACE library, " +
        "list all 31 titles, talk palettes, or tell you about the artist & the 1985 book. Fire away.");
    }
    if (/genuary/.test(q)) {
      return botSay("Genuary is a yearly creative-coding challenge: one drawing a day in January, each from a given prompt. " +
        "Nathan did all 31 in the plotter style. Ask \"list all days\" to see every prompt.");
    }

    // fallback
    const g = byDay(FAV_DAY);
    return botSay(
      "I'm rule-based, so I only understand a few patterns — that question slipped past my rules.\n" +
      "Try: \"day 12\", \"your favourite\", \"how does it work\", \"list all days\", or \"who made this\".\n\n" +
      `(Tip: my favourite is Day ${g.day}, \"${g.title}\".)`);
  }

  function describe(g) {
    const p = (PALETTE_HEX && PALETTE_HEX[g.palette]) || null;
    const palLine = p ? `${g.palette} (bg ${p.bg} / ink ${p.stroke})` : g.palette;
    return `DAY ${g.day} — "${g.title}"\nDESSIN #${g.dessin} · palette ${palLine}\n\n${g.blurb}`;
  }
})();
