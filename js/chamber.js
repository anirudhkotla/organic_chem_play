/* chamber.js — the reaction jar: drag & drop, movable atom nodes,
   +/− controls, recognition triggering, multi-molecule formation,
   bond drawing and the balanced-equation display. */
(function () {
  "use strict";

  const ATOM_R = 29;          // atom node radius (px), matches CSS 58px
  const EVAL_DELAY = 700;     // settle time before recognizing (ms)

  let chamberEl, atomLayer, bondLayer;
  let atoms = [];             // { id, sym, el, x, y, node }
  let nextId = 1;
  let bonds = [];             // { a, b, order, lines[], hit }
  let formedKey = null;       // signature of what is currently formed
  let evalTimer = null;
  let tweenToken = 0;

  /* ---------------- init ---------------- */
  function init(chamber, layer, svg) {
    chamberEl = chamber; atomLayer = layer; bondLayer = svg;
    chamberEl.addEventListener("pointerdown", function (ev) {
      if (ev.target === chamberEl || ev.target === atomLayer) {
        atoms.forEach(function (a) { a.node.classList.remove("selected"); });
      }
    });
  }

  function rect() { return chamberEl.getBoundingClientRect(); }

  function counts() {
    const c = {};
    atoms.forEach(function (a) { c[a.sym] = (c[a.sym] || 0) + 1; });
    return c;
  }

  /* ---------------- atom nodes ---------------- */
  function textColorFor(el) {
    return (el.sym === "C") ? "#fff" : "#333";
  }

  function addAtom(sym, x, y) {
    const el = CHEM.BY_SYM[sym];
    if (!el) return;
    const r = rect();
    x = clamp(x, ATOM_R + 8, r.width - ATOM_R - 8);
    y = clamp(y, ATOM_R + 8, r.height - ATOM_R - 8);

    const node = document.createElement("div");
    node.className = "atom pop-in";
    node.dataset.sym = sym;
    node.style.setProperty("--c", el.color);
    node.style.setProperty("--ring", el.ring);
    node.style.setProperty("--txt", textColorFor(el));
    node.innerHTML = "<span class='sym'>" + sym + "</span>" +
      "<button class='ctrl plus' title='Add one more " + el.name + "'>+</button>" +
      "<button class='ctrl minus' title='Remove this " + el.name + "'>−</button>";

    const atom = { id: nextId++, sym: sym, el: el, x: x, y: y, node: node };
    position(atom);
    atomLayer.appendChild(node);
    atoms.push(atom);
    chamberEl.classList.add("has-atoms");

    setTimeout(function () {
      node.classList.remove("pop-in");
      node.classList.add("wobble");
      setTimeout(function () { node.classList.remove("wobble"); }, 620);
    }, 460);

    wireAtom(atom);
    breakFormation();
    scheduleEval();
    return atom;
  }

  function position(atom) {
    atom.node.style.left = atom.x + "px";
    atom.node.style.top = atom.y + "px";
  }

  function removeAtom(atom) {
    const idx = atoms.indexOf(atom);
    if (idx < 0) return;
    atoms.splice(idx, 1);
    breakFormation();
    atom.node.classList.add("shrink-out");
    setTimeout(function () { atom.node.remove(); }, 300);
    if (!atoms.length) chamberEl.classList.remove("has-atoms");
    scheduleEval();
  }

  function clearAll() {
    atoms.slice().forEach(function (a) { a.node.remove(); });
    atoms = [];
    breakFormation();
    chamberEl.classList.remove("has-atoms");
    clearTimeout(evalTimer);
    CHEM.ui.equation(null);
    CHEM.panel.onResult({ status: "empty" }, {});
  }

  function wireAtom(atom) {
    const node = atom.node;

    node.querySelector(".plus").addEventListener("click", function (ev) {
      ev.stopPropagation();
      addAtom(atom.sym, atom.x + 62, atom.y + (Math.random() * 44 - 22));
    });
    node.querySelector(".minus").addEventListener("click", function (ev) {
      ev.stopPropagation();
      removeAtom(atom);
    });

    let drag = null;
    node.addEventListener("pointerdown", function (ev) {
      if (ev.target.classList.contains("ctrl")) return;
      ev.preventDefault();
      node.setPointerCapture(ev.pointerId);
      drag = { sx: ev.clientX, sy: ev.clientY, ox: atom.x, oy: atom.y, moved: false };
      node.style.zIndex = 10;
    });
    node.addEventListener("pointermove", function (ev) {
      if (!drag) return;
      const dx = ev.clientX - drag.sx, dy = ev.clientY - drag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
      if (!drag.moved) return;
      const r = rect();
      atom.x = clamp(drag.ox + dx, ATOM_R + 6, r.width - ATOM_R - 6);
      atom.y = clamp(drag.oy + dy, ATOM_R + 6, r.height - ATOM_R - 6);
      position(atom);
      updateBondsFor(atom);
      CHEM.tip && CHEM.tip.hide();
    });
    node.addEventListener("pointerup", function () {
      if (drag && !drag.moved) {
        const was = node.classList.contains("selected");
        atoms.forEach(function (a) { a.node.classList.remove("selected"); });
        if (!was) node.classList.add("selected");
      }
      drag = null;
      node.style.zIndex = 3;
    });
    node.addEventListener("pointercancel", function () { drag = null; node.style.zIndex = 3; });

    node.addEventListener("pointerenter", function (ev) {
      if (drag || ev.pointerType === "touch") return;
      const el = atom.el;
      CHEM.tip.show(
        "<h4>" + el.name + " (" + el.sym + ")</h4>" +
        trow("Atomic number", el.z) +
        trow("Atomic mass", el.mass) +
        trow("Valency", el.valency) +
        trow("Electrons", el.config) +
        trow("Electronegativity", el.en == null ? "—" : el.en) +
        trow("Oxidation states", el.ox) +
        trow("Category", el.category),
        ev.clientX, ev.clientY);
    });
    node.addEventListener("pointerleave", function () { CHEM.tip.hide(); });
  }

  function trow(k, v) { return "<div class='trow'><b>" + k + "</b><span>" + v + "</span></div>"; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------------- ghost drag from palette / periodic table ---------------- */
  function startGhostDrag(sym, startEv) {
    const el = CHEM.BY_SYM[sym];
    if (!el) return;
    const ghost = document.createElement("div");
    ghost.className = "drag-ghost";
    ghost.style.setProperty("--c", el.color);
    ghost.style.setProperty("--ring", el.ring);
    ghost.style.setProperty("--txt", textColorFor(el));
    ghost.textContent = sym;
    ghost.style.left = startEv.clientX + "px";
    ghost.style.top = startEv.clientY + "px";
    document.body.appendChild(ghost);
    CHEM.tip && CHEM.tip.hide();

    function move(ev) {
      ghost.style.left = ev.clientX + "px";
      ghost.style.top = ev.clientY + "px";
    }
    function up(ev) {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      ghost.remove();
      const r = rect();
      if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
        addAtom(sym, ev.clientX - r.left, ev.clientY - r.top);
      }
    }
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  }

  /* ---------------- recognition ---------------- */
  function scheduleEval() {
    clearTimeout(evalTimer);
    evalTimer = setTimeout(evaluate, EVAL_DELAY);
  }

  function signatureOf(products) {
    return products.map(function (m) { return m.canonical; }).sort().join("+");
  }

  function evaluate() {
    const c = counts();
    const res = CHEM.engine.recognize(c);

    if (res.status === "match") {
      const sig = "1:" + res.molecule.canonical;
      if (sig !== formedKey) formProducts([res.molecule], sig, res, c);
      return;
    }
    if (res.status === "reaction") {
      const sig = "r:" + signatureOf(res.products);
      if (sig !== formedKey) formProducts(res.products, sig, res, c);
      return;
    }
    if (res.status === "partition" || res.status === "partial") {
      const sig = "p:" + signatureOf(res.parts) + "|" + JSON.stringify(res.leftover);
      if (sig !== formedKey) formProducts(res.parts, sig, res, c);
      return;
    }

    breakFormation();
    CHEM.ui.equation(null);
    CHEM.panel.onResult(res, c);
  }

  function breakFormation() {
    if (!formedKey && !bonds.length) return;
    formedKey = null;
    tweenToken++;
    bonds.forEach(function (b) {
      b.lines.forEach(function (l) { l.remove(); });
      if (b.hit) b.hit.remove();
    });
    bonds = [];
    atoms.forEach(function (a) { a.node.classList.remove("molecule-pulse"); });
  }

  /* ---------------- formation: one or MANY molecules side by side ---------------- */
  function formProducts(products, sig, res, jarCounts) {
    breakFormation();
    formedKey = sig;

    const r = rect();
    const GAP = 46;

    // measure each product's layout bounding box
    const boxes = products.map(function (m) {
      let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      m.layout.atoms.forEach(function (a) {
        minX = Math.min(minX, a.x); maxX = Math.max(maxX, a.x);
        minY = Math.min(minY, a.y); maxY = Math.max(maxY, a.y);
      });
      return { m: m, minX: minX, maxX: maxX, minY: minY, maxY: maxY,
        w: Math.max(maxX - minX, 60) + 90, h: Math.max(maxY - minY, 60) + 90 };
    });

    // wrap products into rows so several molecules fit nicely
    const availW = r.width * 0.9, availH = r.height * 0.62;
    let scale = 1.05, rows;
    for (let iter = 0; iter < 24; iter++) {
      rows = [];
      let row = [], roww = 0;
      boxes.forEach(function (b) {
        const w = b.w * scale;
        if (row.length && roww + GAP + w > availW) { rows.push(row); row = []; roww = 0; }
        row.push(b); roww += (row.length > 1 ? GAP : 0) + w;
      });
      rows.push(row);
      const totalH = rows.reduce(function (s, rw) {
        return s + Math.max.apply(null, rw.map(function (b) { return b.h * scale; }));
      }, 0) + GAP * (rows.length - 1);
      const maxRowW = Math.max.apply(null, rows.map(function (rw) {
        return rw.reduce(function (s, b, i) { return s + (i ? GAP : 0) + b.w * scale; }, 0);
      }));
      if (totalH <= availH && maxRowW <= availW) break;
      scale *= 0.88;
      if (scale < 0.24) break;
    }

    // compute a center for every product
    const centers = [];
    const totalH = rows.reduce(function (s, rw) {
      return s + Math.max.apply(null, rw.map(function (b) { return b.h * scale; }));
    }, 0) + GAP * (rows.length - 1);
    let cy = r.height * 0.42 - totalH / 2;
    rows.forEach(function (rw) {
      const rowH = Math.max.apply(null, rw.map(function (b) { return b.h * scale; }));
      const rowW = rw.reduce(function (s, b, i) { return s + (i ? GAP : 0) + b.w * scale; }, 0);
      let cx = (r.width - rowW) / 2;
      rw.forEach(function (b) {
        centers.push({ box: b, x: cx + (b.w * scale) / 2, y: cy + rowH / 2 });
        cx += b.w * scale + GAP;
      });
      cy += rowH + GAP;
    });

    // build target slot list (one per atom of every product)
    const groups = centers.map(function (c) {
      const b = c.box, m = b.m;
      const offX = (b.minX + b.maxX) / 2, offY = (b.minY + b.maxY) / 2;
      return { m: m, center: c,
        targets: m.layout.atoms.map(function (a) {
          return { sym: a.sym, x: c.x + (a.x - offX) * scale, y: c.y + (a.y - offY) * scale };
        }) };
    });

    // greedily assign nearest free atoms of matching element to every slot
    const free = atoms.slice();
    let ok = true;
    groups.forEach(function (g) {
      g.slots = g.targets.map(function (t) {
        let best = null, bd = 1e18;
        free.forEach(function (a) {
          if (a.sym !== t.sym) return;
          const d = (a.x - t.x) * (a.x - t.x) + (a.y - t.y) * (a.y - t.y);
          if (d < bd) { bd = d; best = a; }
        });
        if (best) free.splice(free.indexOf(best), 1);
        else ok = false;
        return best;
      });
    });
    if (!ok) { formedKey = null; return; }

    // tween all assigned atoms; leftover atoms stay loose where they are
    const token = ++tweenToken;
    const moving = [];
    groups.forEach(function (g) {
      g.slots.forEach(function (a, i) {
        moving.push({ a: a, from: { x: a.x, y: a.y }, to: g.targets[i] });
      });
    });
    const t0 = performance.now(), DUR = 650;
    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function frame(now) {
      if (token !== tweenToken) return;
      const t = Math.min(1, (now - t0) / DUR), e = ease(t);
      moving.forEach(function (mv) {
        mv.a.x = mv.from.x + (mv.to.x - mv.from.x) * e;
        mv.a.y = mv.from.y + (mv.to.y - mv.from.y) * e;
        position(mv.a);
      });
      if (t < 1) requestAnimationFrame(frame);
      else settle();
    }
    requestAnimationFrame(frame);

    function settle() {
      if (token !== tweenToken) return;
      const allBadges = [];
      groups.forEach(function (g) {
        drawBonds(g.m, g.slots);
        g.slots.forEach(function (a) { a.node.classList.add("molecule-pulse"); });
      });

      // effects: reaction badges if present, else union of product badges
      const badgeSrc = res.reaction ? res.reaction.badges :
        groups.reduce(function (acc, g) {
          (g.m.badges || []).forEach(function (b) { if (acc.indexOf(b) < 0) acc.push(b); });
          return acc;
        }, []);
      groups.forEach(function (g) {
        CHEM.effects.play(badgeSrc, g.center.x, g.center.y);
      });

      CHEM.ui.equation(res.equation || null);

      if (res.status === "match") {
        CHEM.panel.showMolecule(res.molecule);
      } else if (res.status === "reaction") {
        CHEM.panel.showReaction(res.reaction, res.products);
      } else {
        CHEM.panel.showPartition(groups.map(function (g) { return g.m; }), res.leftover || {});
      }

      groups.forEach(function (g) { CHEM.achievements.onMolecule(g.m); });

      if (res.status === "match" && res.molecule.celebrate) {
        CHEM.effects.celebrate();
        CHEM.ui.celebrate(res.molecule);
      }
    }
  }

  /* ---------------- bonds (SVG) ---------------- */
  const SVG = "http://www.w3.org/2000/svg";

  function bondEndpoints(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const len = Math.max(Math.hypot(dx, dy), 1);
    const ux = dx / len, uy = dy / len;
    const pad = ATOM_R + 2;
    return { x1: a.x + ux * pad, y1: a.y + uy * pad, x2: b.x - ux * pad, y2: b.y - uy * pad, ux: ux, uy: uy };
  }

  function offsetsFor(order) {
    return order === 3 ? [-9, 0, 9] : order === 2 ? [-6, 6] : [0];
  }

  function drawBonds(mol, slotAtom) {
    mol.layout.bonds.forEach(function (bd, bi) {
      const a = slotAtom[bd[0]], b = slotAtom[bd[1]], order = bd[2];
      const rec = { a: a, b: b, order: order, lines: [], hit: null };

      offsetsFor(order).forEach(function () {
        const line = document.createElementNS(SVG, "line");
        line.setAttribute("class", "bond-line drawing");
        bondLayer.appendChild(line);
        rec.lines.push(line);
      });

      const hit = document.createElementNS(SVG, "line");
      hit.setAttribute("class", "bond-hit");
      bondLayer.appendChild(hit);
      rec.hit = hit;

      layoutBond(rec);

      rec.lines.forEach(function (line) {
        const len = Math.hypot(
          parseFloat(line.getAttribute("x2")) - parseFloat(line.getAttribute("x1")),
          parseFloat(line.getAttribute("y2")) - parseFloat(line.getAttribute("y1"))) || 1;
        line.setAttribute("stroke-dasharray", len);
        line.setAttribute("stroke-dashoffset", len);
        setTimeout(function () { line.setAttribute("stroke-dashoffset", 0); }, 60 + bi * 110);
        setTimeout(function () {
          line.classList.remove("drawing");
          line.removeAttribute("stroke-dasharray");
          line.removeAttribute("stroke-dashoffset");
        }, 800 + bi * 110);
      });

      const character = CHEM.engine.bondCharacter(a.sym, b.sym, order);
      hit.addEventListener("pointerenter", function (ev) {
        CHEM.tip.show("<h4>" + character.type + "</h4>" + character.detail +
          "<br><small>" + a.el.name + " — " + b.el.name + "</small>", ev.clientX, ev.clientY);
      });
      hit.addEventListener("pointerleave", function () { CHEM.tip.hide(); });

      bonds.push(rec);
    });
  }

  function layoutBond(rec) {
    const e = bondEndpoints(rec.a, rec.b);
    const px = -e.uy, py = e.ux;
    const offs = offsetsFor(rec.order);
    rec.lines.forEach(function (line, i) {
      const o = offs[i];
      line.setAttribute("x1", e.x1 + px * o); line.setAttribute("y1", e.y1 + py * o);
      line.setAttribute("x2", e.x2 + px * o); line.setAttribute("y2", e.y2 + py * o);
    });
    rec.hit.setAttribute("x1", e.x1); rec.hit.setAttribute("y1", e.y1);
    rec.hit.setAttribute("x2", e.x2); rec.hit.setAttribute("y2", e.y2);
  }

  function updateBondsFor(atom) {
    bonds.forEach(function (b) {
      if (b.a === atom || b.b === atom) layoutBond(b);
    });
  }

  window.CHEM = window.CHEM || {};
  window.CHEM.chamber = {
    init: init, addAtom: addAtom, clearAll: clearAll,
    startGhostDrag: startGhostDrag, counts: counts
  };
})();
