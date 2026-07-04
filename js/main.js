/* main.js — bootstrap: injects icons, builds the palette, wires all modules. */
(function () {
  "use strict";

  /* ---------- inject SVG icons into placeholders ---------- */
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = CHEM.icon(el.dataset.icon);
  });
  document.getElementById("brand-icon").innerHTML = CHEM.icon("flask");
  document.getElementById("celebrate-icon").innerHTML = CHEM.icon("sparkles");

  /* ---------- shared tooltip ---------- */
  const tipEl = document.getElementById("tooltip");
  window.CHEM.tip = {
    show: function (html, x, y) {
      tipEl.innerHTML = html;
      tipEl.hidden = false;
      const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
      let tx = x + 16, ty = y + 16;
      if (tx + w > window.innerWidth - 8) tx = x - w - 12;
      if (ty + h > window.innerHeight - 8) ty = y - h - 12;
      tipEl.style.left = Math.max(6, tx) + "px";
      tipEl.style.top = Math.max(6, ty) + "px";
    },
    hide: function () { tipEl.hidden = true; }
  };

  /* ---------- equation bar + celebration overlay ---------- */
  const eqBar = document.getElementById("equation-bar");
  const eqContent = document.getElementById("equation-content");
  const celebEl = document.getElementById("celebration");

  window.CHEM.ui = {
    equation: function (text) {
      if (!text) { eqBar.hidden = true; return; }
      eqContent.textContent = text;
      eqBar.hidden = false;
      eqBar.classList.remove("eq-pop");
      void eqBar.offsetWidth; // restart animation
      eqBar.classList.add("eq-pop");
    },
    celebrate: function (mol) {
      document.getElementById("celebrate-title").textContent =
        "You made " + mol.name + "! (" + mol.formula + ")";
      document.getElementById("celebrate-fact").textContent = mol.funFact;
      celebEl.hidden = false;
    }
  };
  document.getElementById("celebrate-close").addEventListener("click", function () {
    celebEl.hidden = true;
  });
  celebEl.addEventListener("click", function (ev) {
    if (ev.target === celebEl) celebEl.hidden = true;
  });

  /* ---------- achievements modal ---------- */
  const achieveModal = document.getElementById("achieve-modal");
  document.getElementById("btn-achievements").addEventListener("click", function () {
    CHEM.achievements.renderList(document.getElementById("achieve-list"));
    achieveModal.hidden = false;
  });
  document.getElementById("achieve-close").addEventListener("click", function () {
    achieveModal.hidden = true;
  });
  achieveModal.addEventListener("click", function (ev) {
    if (ev.target === achieveModal) achieveModal.hidden = true;
  });

  /* ---------- palette cards ---------- */
  const cardsEl = document.getElementById("palette-cards");
  CHEM.PALETTE.forEach(function (sym) {
    const el = CHEM.BY_SYM[sym];
    if (!el) return;
    const card = document.createElement("div");
    card.className = "atom-card" + (el.star ? " star" : "");
    card.style.setProperty("--c", el.color);
    card.style.setProperty("--ring", el.ring);
    card.style.setProperty("--txt", el.sym === "C" ? "#fff" : "#333");
    card.innerHTML = "<span class='sym'>" + sym + "</span><span class='nm'>" + el.name + "</span>";

    card.addEventListener("pointerdown", function (ev) {
      ev.preventDefault();
      CHEM.chamber.startGhostDrag(sym, ev);
    });
    card.addEventListener("pointerenter", function (ev) {
      if (ev.pointerType === "touch") return;
      CHEM.tip.show("<h4>" + el.name + " (" + sym + ")</h4>" + el.uses +
        "<br><small>Drag me into the jar!</small>", ev.clientX, ev.clientY);
    });
    card.addEventListener("pointerleave", function () { CHEM.tip.hide(); });
    cardsEl.appendChild(card);
  });

  /* ---------- wire modules ---------- */
  CHEM.chamber.init(
    document.getElementById("chamber"),
    document.getElementById("atom-layer"),
    document.getElementById("bond-layer"));

  CHEM.effects.init(document.getElementById("fx-canvas"));

  CHEM.panel.init(
    document.getElementById("note"),
    document.getElementById("badges"));

  CHEM.periodic.init(
    document.getElementById("ptable"),
    document.getElementById("periodic-drawer"),
    document.getElementById("btn-table"),
    document.getElementById("btn-close-table"));

  document.getElementById("btn-clear").addEventListener("click", function () {
    CHEM.chamber.clearAll();
  });
})();
