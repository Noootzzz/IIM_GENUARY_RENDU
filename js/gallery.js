/* ============================================================
   Gallery — builds the 31-card grid from GENUARY and opens a
   modal that runs the real sketch live (days/dayNN/index.html).
   Requires js/genuary-data.js first.
   ============================================================ */
(function () {
  const grid = document.getElementById("grid");
  const pad2 = (n) => String(n).padStart(2, "0");

  GENUARY.forEach((g) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="daynum">DAY ${pad2(g.day)}</span>
      <img class="thumb" loading="lazy" src="img/${g.img}" alt="Genuary day ${g.day}: ${g.title}" />
      <div class="meta">
        <span class="ttl">${g.title}</span>
        <span class="pal">#${g.dessin} · ${g.palette}</span>
      </div>`;
    card.addEventListener("click", () => openModal(g));
    grid.appendChild(card);
  });

  // ---- modal ----
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-inner">
      <div class="modal-head">
        <span class="mday"></span>
        <span class="mttl"></span>
        <button class="mclose" title="close">✕</button>
      </div>
      <div class="modal-body">
        <iframe title="live sketch"></iframe>
        <div class="info"></div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const frame = modal.querySelector("iframe");
  const mday = modal.querySelector(".mday");
  const mttl = modal.querySelector(".mttl");
  const info = modal.querySelector(".info");

  function openModal(g) {
    mday.textContent = "DAY " + pad2(g.day);
    mttl.textContent = g.title;
    const dir = "days/day" + pad2(g.day) + "/";
    frame.src = dir + "index.html";
    info.innerHTML = `
      <p>${g.blurb}</p>
      <div class="label">Dessin</div><p>#${g.dessin}</p>
      <div class="label">Palette</div><p>${g.palette}</p>
      <div class="label">Source</div>
      <p><a class="run" href="${dir}sketch.js" target="_blank" rel="noopener">view sketch.js ↗</a></p>
      <p style="font-size:.75rem;color:#888">Tip: focus the canvas and press SPACE to save a PNG/SVG.</p>`;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("open");
    frame.src = "about:blank"; // stop the sketch
    document.body.style.overflow = "";
  }
  modal.querySelector(".mclose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
})();
