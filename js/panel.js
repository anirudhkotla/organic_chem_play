/* panel.js — compact "Lab Notes": shows ONLY the most recent note,
   plus the animated badge row. SVG icons only, no emoji. */
(function () {
  "use strict";

  let noteEl, badgesEl;
  let lastKey = "";

  const BADGE_DEFS = {
    exothermic:  { ic: "flame",     label: "Exothermic",       anim: "anim-flicker", color: "#f0642f" },
    endothermic: { ic: "snowflake", label: "Endothermic",      anim: "anim-drift",   color: "#4d9fe8" },
    gas:         { ic: "bubbles",   label: "Gas Evolution",    anim: "anim-float",   color: "#4db5d9" },
    catalyst:    { ic: "sparkles",  label: "Catalyst Helps",   anim: "anim-sparkle", color: "#e8a03f" },
    precipitate: { ic: "arrowDown", label: "Precipitation",    anim: "anim-fall",    color: "#8a7a5c" },
    oxidation:   { ic: "bolt",      label: "Oxidation",        anim: "anim-sparkle", color: "#f08a2f" },
    reduction:   { ic: "battery",   label: "Reduction",        anim: "anim-pulse",   color: "#4dbd8f" },
    reversible:  { ic: "cycle",     label: "Reversible",       anim: "anim-spin",    color: "#8a6bf0" },
    hydrolysis:  { ic: "droplet",   label: "Hydrolysis",       anim: "anim-fall",    color: "#4d9fe8" },
    hydration:   { ic: "wave",      label: "Hydration",        anim: "anim-drift",   color: "#4d9fe8" },
    acidbase:    { ic: "flask",     label: "Acid–Base",        anim: "anim-pulse",   color: "#c94d8f" },
    combustion:  { ic: "flame",     label: "Combustion",       anim: "anim-flicker", color: "#e8452f" },
    organic:     { ic: "leaf",      label: "Organic Reaction", anim: "anim-drift",   color: "#4daa3f" },
    ionic:       { ic: "atom",      label: "Ionic Bond",       anim: "anim-pulse",   color: "#8a6bf0" },
    covalent:    { ic: "share",     label: "Covalent Bond",    anim: "anim-pulse",   color: "#5c7de8" },
    polymer:     { ic: "bricks",    label: "Polymerization",   anim: "anim-float",   color: "#b0764d" }
  };

  function init(noteElement, badgesElement) {
    noteEl = noteElement;
    badgesEl = badgesElement;
    idle();
  }

  function idle() {
    set("Hi, young scientist! <b>Drag atoms</b> from the cards into the jar. " +
      "Watch what happens when they meet — the newest note always appears right here.", "");
    lastKey = "idle";
  }

  /* replace the panel content with one fresh note */
  function set(html, cls, key) {
    if (key && key === lastKey) return;
    if (key) lastKey = key;
    noteEl.innerHTML = "";
    const d = document.createElement("div");
    d.className = "step" + (cls ? " " + cls : "");
    d.innerHTML = html;
    noteEl.appendChild(d);
    noteEl.scrollTop = 0;
  }

  function showBadges(list) {
    badgesEl.innerHTML = "";
    (list || []).forEach(function (b, i) {
      const def = BADGE_DEFS[b];
      if (!def) return;
      const el = document.createElement("span");
      el.className = "badge";
      el.style.animationDelay = (i * 0.08) + "s";
      el.innerHTML = "<span class='ic " + def.anim + "' style='color:" + def.color + "'>" +
        CHEM.icon(def.ic) + "</span>" + def.label;
      badgesEl.appendChild(el);
    });
  }

  function clearBadges() { badgesEl.innerHTML = ""; }

  const ENERGY_TEXT = {
    exothermic: "<b>Releases heat</b> — energy flows OUT (exothermic)",
    endothermic: "<b>Absorbs heat</b> — energy flows IN (endothermic)",
    neutral: "Not much energy change"
  };

  function field(chipCls, chipText, value) {
    return "<div class='field'><span class='chip " + chipCls + "'>" + chipText + "</span>" + value + "</div>";
  }

  function onResult(res, counts) {
    if (res.status === "empty") {
      clearBadges();
      set("The jar is empty again. Ready for the next experiment!", "", "empty");
      return;
    }
    clearBadges();
    const prefix = res.status === "impossible" ? "" : "";
    set(prefix + res.hint, "", res.status[0] + ":" + CHEM.canonicalOf(counts));
  }

  function moleculeCard(mol, headline) {
    const fg = (mol.functionalGroups && mol.functionalGroups.length)
      ? mol.functionalGroups.join(", ") : "None — just simple bonds";
    return "<h3>" + (headline || mol.name) + " <span class='formula'>" + mol.formula + "</span></h3>" +
      "<p>" + mol.explanation + "</p>" +
      field("c1", "Common name", mol.common) +
      field("c1", "IUPAC name", mol.iupac) +
      field("c2", "Structure", "<b>" + mol.structural + "</b>") +
      field("c3", "Reaction", mol.reactionType) +
      field("c3", "Bond type", mol.bondType) +
      field("c4", "Groups", fg) +
      field("c4", "Energy", ENERGY_TEXT[mol.energy] || mol.energy) +
      field("c5", "Industry", mol.industry) +
      field("c5", "Everyday", mol.everyday) +
      (mol.safety ? field("c6", "Safety", mol.safety) : "") +
      field("c2", "Fun fact", mol.funFact);
  }

  function showMolecule(mol) {
    showBadges(mol.badges);
    set(moleculeCard(mol), "mol-card", "m:" + mol.canonical);
  }

  /* a real balanced reaction happened */
  function showReaction(rxn, products) {
    showBadges(rxn.badges);
    const seen = {};
    const productList = products.filter(function (m) {
      if (seen[m.canonical]) return false;
      seen[m.canonical] = 1;
      return true;
    }).map(function (m) {
      return "<li><b>" + m.name + "</b> (" + m.formula + ") — " + m.everyday + "</li>";
    }).join("");
    set("<h3>" + rxn.name + "</h3>" +
      "<div class='eq-inline'>" + rxn.equation + "</div>" +
      "<p>" + rxn.note + "</p>" +
      field("c3", "Reaction", rxn.type) +
      "<div class='field'><span class='chip c5'>Products</span></div>" +
      "<ul class='prod-list'>" + productList + "</ul>",
      "mol-card", "r:" + rxn.equation);
  }

  /* atoms sorted themselves into several molecules (with possible leftovers) */
  function showPartition(parts, leftover) {
    const badgeUnion = [];
    parts.forEach(function (m) {
      (m.badges || []).forEach(function (b) { if (badgeUnion.indexOf(b) < 0) badgeUnion.push(b); });
    });
    showBadges(badgeUnion);

    const seen = {}, items = [];
    parts.forEach(function (m) {
      if (seen[m.canonical]) { seen[m.canonical].n++; return; }
      seen[m.canonical] = { m: m, n: 1 };
      items.push(seen[m.canonical]);
    });
    const list = items.map(function (it) {
      return "<li>" + (it.n > 1 ? "<b>" + it.n + " × </b>" : "") + "<b>" + it.m.name + "</b> (" + it.m.formula + ")</li>";
    }).join("");

    let leftoverNote = "";
    const loSyms = Object.keys(leftover || {});
    if (loSyms.length) {
      let loTotal = 0;
      const names = loSyms.map(function (s) {
        const el = CHEM.BY_SYM[s];
        loTotal += leftover[s];
        return leftover[s] + " <span class='hl'>" + (el ? el.name : s) + "</span>";
      }).join(" and ");
      leftoverNote = "<p>" + names + " atom" + (loTotal > 1 ? "s are" : " is") +
        " still floating free — nothing in the jar wants to bond " +
        "with it in this amount. Try the <b>+</b> button to give it a partner!</p>";
    }

    set("<h3>Your atoms sorted themselves out!</h3>" +
      "<p>Atoms always look for the most stable partners. In this jar they formed:</p>" +
      "<ul class='prod-list'>" + list + "</ul>" + leftoverNote +
      "<p>Hover any molecule's bonds to inspect them, or keep adding atoms — some mixes " +
      "(like fuel + oxygen) turn into completely new products!</p>",
      "mol-card", "pt:" + parts.map(function (m) { return m.canonical; }).sort().join("+") + JSON.stringify(leftover));
  }

  window.CHEM = window.CHEM || {};
  window.CHEM.panel = {
    init: init, set: set, onResult: onResult,
    showMolecule: showMolecule, showReaction: showReaction, showPartition: showPartition,
    showBadges: showBadges, clearBadges: clearBadges
  };
})();
