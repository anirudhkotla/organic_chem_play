/* achievements.js — gentle discovery badges, saved in localStorage. */
(function () {
  "use strict";

  const KEY = "chemlab-kids-achievements";

  const DEFS = [
    { id: "first-molecule", icon: "star", title: "First Discovery!",
      desc: "You built your very first molecule.",
      test: function () { return true; } },
    { id: "first-hydrocarbon", icon: "link", title: "Hydrocarbon Hero",
      desc: "You built a molecule made only of Carbon and Hydrogen.",
      test: function (mol) {
        const syms = Object.keys(mol.counts);
        return syms.length === 2 && mol.counts.C && mol.counts.H;
      } },
    { id: "first-alcohol", icon: "droplet", title: "Alcohol Alchemist",
      desc: "You made a molecule with an —OH alcohol group.",
      test: function (mol) {
        return (mol.functionalGroups || []).some(function (g) { return g.indexOf("Alcohol") === 0; });
      } },
    { id: "acid-maker", icon: "flask", title: "Acid Maker",
      desc: "You created an acid — sour science!",
      test: function (mol) { return (mol.badges || []).indexOf("acidbase") >= 0; } },
    { id: "double-bond", icon: "bond", title: "Double Trouble",
      desc: "You built a molecule with a double or triple bond.",
      test: function (mol) {
        return mol.layout.bonds.some(function (b) { return b[2] >= 2; });
      } },
    { id: "chain-master", icon: "link", title: "Chain Master",
      desc: "You linked four or more Carbons into a chain.",
      test: function (mol) { return (mol.counts.C || 0) >= 4; } },
    { id: "ring-maker", icon: "ring", title: "Ring Wizard",
      desc: "You built benzene — the famous aromatic ring!",
      test: function (mol) { return mol.canonical === "C6H6"; } },
    { id: "life-builder", icon: "share", title: "Builder of Life",
      desc: "You made an amino acid or sugar — the chemistry of living things!",
      test: function (mol) { return mol.canonical === "C2H5N1O2" || mol.canonical === "C6H12O6"; } },
    { id: "salt-chef", icon: "crystal", title: "Salt Chef",
      desc: "You made an ionic compound — atoms trading electrons!",
      test: function (mol) { return (mol.badges || []).indexOf("ionic") >= 0; } },
    { id: "collector", icon: "trophy", title: "Molecule Collector",
      desc: "You discovered 10 different molecules!",
      test: function (mol, discovered) { return Object.keys(discovered).length >= 10; } }
  ];

  let state = { unlocked: {}, discovered: {} };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) state = JSON.parse(raw);
      state.unlocked = state.unlocked || {};
      state.discovered = state.discovered || {};
    } catch (e) { /* private mode etc. — play without saving */ }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function toast(icon, title, desc) {
    const zone = document.getElementById("toast-zone");
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = "<span class='t-icon'>" + CHEM.icon(icon) + "</span><span><b>" + title + "</b><br><small>" + desc + "</small></span>";
    zone.appendChild(t);
    setTimeout(function () { t.remove(); }, 4600);
  }

  function onMolecule(mol) {
    state.discovered[mol.canonical] = mol.name;
    DEFS.forEach(function (d) {
      if (state.unlocked[d.id]) return;
      if (d.test(mol, state.discovered)) {
        state.unlocked[d.id] = Date.now();
        toast(d.icon, "Achievement: " + d.title, d.desc);
      }
    });
    save();
  }

  function renderList(listEl) {
    listEl.innerHTML = "";
    DEFS.forEach(function (d) {
      const got = !!state.unlocked[d.id];
      const row = document.createElement("div");
      row.className = "achieve-row" + (got ? "" : " locked");
      row.innerHTML = "<span class='a-icon'>" + CHEM.icon(d.icon) + "</span><span><h4>" + d.title +
        " <span class='a-state'>" + CHEM.icon(got ? "check" : "lock") + "</span></h4><p>" + d.desc + "</p></span>";
      listEl.appendChild(row);
    });
  }

  load();

  window.CHEM = window.CHEM || {};
  window.CHEM.achievements = { onMolecule: onMolecule, renderList: renderList };
})();
