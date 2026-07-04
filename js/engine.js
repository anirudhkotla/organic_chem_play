/* engine.js — recognition engine.
   Given the jar's atom counts, decides (in priority order):
     1. "match"     — exactly one known molecule (equation via its formation story)
     2. "reaction"  — a known balanced reaction fires, possibly with bystander
                      molecules and a few leftover atoms
     3. "partition" — atoms split exactly into 2+ stable molecules
     4. "partial"   — most atoms form molecules, a few are left over
     5. "single" / "hint" / "impossible" / "building" — teaching messages
   Also computes "try next" reaction suggestions.
   Lives on window.CHEM.engine. */
(function () {
  "use strict";

  const NOBLE = { He: 1, Ne: 1, Ar: 1, Kr: 1, Xe: 1, Rn: 1 };

  function totalOf(counts) {
    let t = 0;
    for (const k in counts) t += counts[k];
    return t;
  }

  /* "3 C + 8 H" — the loose-atoms side of an equation */
  function atomsSide(counts) {
    return Object.keys(counts).sort().map(function (s) {
      return (counts[s] > 1 ? counts[s] + " " : "") + s;
    }).join(" + ");
  }

  /* "C₃H₈ + Cl₂" — molecules side, grouping duplicates into coefficients */
  function productsSide(mols) {
    const tally = {};
    const order = [];
    mols.forEach(function (m) {
      if (!tally[m.canonical]) { tally[m.canonical] = { m: m, n: 0 }; order.push(m.canonical); }
      tally[m.canonical].n++;
    });
    return order.map(function (k) {
      const t = tally[k];
      return (t.n > 1 ? t.n + " " : "") + t.m.formula;
    }).join(" + ");
  }

  function fits(need, have) {
    for (const s in need) if ((have[s] || 0) < need[s]) return false;
    return true;
  }

  /* ---------- exact-cover partition of counts into known molecules ---------- */
  function partition(counts) {
    const mols = Object.keys(CHEM.MOLECULES).map(function (k) { return CHEM.MOLECULES[k]; })
      .sort(function (a, b) { return totalOf(b.counts) - totalOf(a.counts); });
    const totalAll = totalOf(counts);
    if (totalAll === 0) return null;
    let best = null; // { parts, used, leftover }
    const seen = {};
    const rem = {};
    for (const s in counts) rem[s] = counts[s];

    function key(startIdx) {
      return startIdx + "|" + Object.keys(rem).sort().map(function (s) { return s + rem[s]; }).join("");
    }

    function consider(parts) {
      const used = totalAll - totalOf(rem);
      if (parts.length < 1 || used === 0) return;
      if (!best || used > best.used || (used === best.used && parts.length < best.parts.length)) {
        const leftover = {};
        for (const s in rem) if (rem[s] > 0) leftover[s] = rem[s];
        best = { parts: parts.slice(), used: used, leftover: leftover };
      }
    }

    function rec(startIdx, parts) {
      if (parts.length > 8) return;
      const k = key(startIdx);
      if (seen[k]) return;
      seen[k] = 1;
      consider(parts);
      if (best && best.used === totalAll && best.parts.length <= parts.length) return;
      for (let i = startIdx; i < mols.length; i++) {
        const m = mols[i];
        if (!fits(m.counts, rem)) continue;
        for (const s in m.counts) rem[s] -= m.counts[s];
        parts.push(m);
        rec(i, parts);
        parts.pop();
        for (const s in m.counts) rem[s] += m.counts[s];
        if (best && best.used === totalAll) return;
      }
    }

    rec(0, []);
    return best;
  }

  /* ---------- reaction search: a known reaction using a SUBSET of the jar ----------
     The rest of the atoms must settle into stable bystander molecules
     (plus at most a few leftover atoms). */
  function subsetReaction(counts) {
    let best = null;
    for (const k in CHEM.REACTIONS) {
      const rxn = CHEM.REACTIONS[k];
      if (!fits(rxn.counts, counts)) continue;
      const rem = {};
      let remTotal = 0;
      for (const s in counts) {
        const v = counts[s] - (rxn.counts[s] || 0);
        if (v > 0) { rem[s] = v; remTotal += v; }
      }
      let bystanders = [], leftover = rem, leftTotal = remTotal;
      if (remTotal > 0) {
        const p = partition(rem);
        if (p) { bystanders = p.parts; leftover = p.leftover; leftTotal = totalOf(p.leftover); }
      }
      if (leftTotal > 3) continue;
      const molecules = rxn.products.length + bystanders.length;
      const cand = { rxn: rxn, bystanders: bystanders, leftover: leftover, leftTotal: leftTotal, molecules: molecules };
      if (!best || cand.leftTotal < best.leftTotal ||
          (cand.leftTotal === best.leftTotal && cand.molecules < best.molecules)) {
        best = cand;
      }
    }
    return best;
  }

  /* ---------- "try next": a reaction reachable by ADDING a few atoms ---------- */
  function reactionSuggestion(counts) {
    let best = null;
    for (const k in CHEM.REACTIONS) {
      const rxn = CHEM.REACTIONS[k];
      let missing = 0, extra = 0;
      const missMap = {};
      for (const s in rxn.counts) {
        const need = rxn.counts[s] - (counts[s] || 0);
        if (need > 0) { missMap[s] = need; missing += need; }
      }
      for (const s in counts) {
        const ex = counts[s] - (rxn.counts[s] || 0);
        if (ex > 0) extra += ex;
      }
      if (!missing || missing > 4 || extra > 0) continue;
      if (!best || missing < best.missing) best = { rxn: rxn, missing: missing, missMap: missMap };
    }
    return best;
  }

  /* ---------- near-miss helpers ---------- */
  function missingFor(counts, molCounts) {
    const missing = {};
    let missTotal = 0;
    for (const sym in counts) {
      if (!molCounts[sym] || counts[sym] > molCounts[sym]) return null;
    }
    for (const sym in molCounts) {
      const need = molCounts[sym] - (counts[sym] || 0);
      if (need > 0) { missing[sym] = need; missTotal += need; }
    }
    return { missing: missing, total: missTotal };
  }

  function describeMissing(missing) {
    const parts = [];
    for (const sym in missing) {
      const el = CHEM.BY_SYM[sym];
      parts.push(missing[sym] + " more <span class='hl'>" + (el ? el.name : sym) + "</span>");
    }
    return parts.join(" and ");
  }

  function suggestion(counts) {
    const present = Object.keys(counts);
    let best = null;
    for (const k in CHEM.MOLECULES) {
      const m = CHEM.MOLECULES[k];
      const usesOnlyPresent = Object.keys(m.counts).every(function (s) { return present.indexOf(s) >= 0; });
      if (!usesOnlyPresent) continue;
      let miss = 0;
      for (const s in m.counts) miss += Math.max(0, m.counts[s] - (counts[s] || 0));
      if (miss === 0) continue;
      if (!best || miss < best.miss) best = { m: m, miss: miss };
    }
    return best;
  }

  function valencyLine(counts) {
    return Object.keys(counts).sort().map(function (s) {
      const el = CHEM.BY_SYM[s];
      if (!el) return s;
      return "<span class='hl'>" + el.name + "</span> wants <b>" + el.valency + "</b>";
    }).join(", ");
  }

  /* ---------- main ---------- */
  function recognize(counts) {
    const total = totalOf(counts);
    if (total === 0) return { status: "empty" };

    const key = CHEM.canonicalOf(counts);
    const syms = Object.keys(counts);

    /* 1. one exact molecule */
    const mol = CHEM.MOLECULES[key];
    if (mol) {
      return { status: "match", molecule: mol,
        equation: mol.via || (atomsSide(counts) + " → " + mol.formula),
        nextRxn: reactionSuggestion(counts) };
    }

    /* noble gas mixed in */
    const noble = syms.find(function (s) { return NOBLE[s] && CHEM.BY_SYM[s]; });
    if (noble && syms.length > 1) {
      const el = CHEM.BY_SYM[noble];
      return { status: "impossible", hint:
        "<span class='hl'>" + el.name + "</span> is a <b>noble gas</b> — its electron shell is already full, " +
        "so it almost never bonds with anyone. It's happy being a loner! " +
        "These atoms won't form a stable compound. Try removing it and experimenting with the others." };
    }

    /* single atom: element intro */
    if (total === 1) {
      const sym = syms[0];
      const frag = CHEM.FRAGMENTS[key];
      if (frag) return { status: "single", hint: frag, sym: sym };
      const el = CHEM.BY_SYM[sym];
      return { status: "single", sym: sym, hint:
        "You placed <span class='hl'>" + el.name + "</span>! It usually forms <b>" + el.valency +
        "</b> bond" + (el.valency === 1 ? "" : "s") + ". " + el.uses + " Try adding more atoms and see what happens!" };
    }

    /* 2 & 3 & 4. reaction vs plain partition — prefer the outcome with the
       fewest homeless atoms; on a tie, the REAL reaction wins over
       molecules just sitting next to each other. */
    const pl = partition(counts);
    const sr = subsetReaction(counts);
    const plLeft = pl ? totalOf(pl.leftover) : Infinity;
    const plMols = pl ? pl.parts.length : Infinity;

    if (sr && (sr.leftTotal < plLeft || (sr.leftTotal === plLeft && sr.molecules <= plMols))) {
      const products = sr.rxn.products.map(function (k) { return CHEM.MOLECULES[k]; });
      if (products.every(Boolean)) {
        return { status: "reaction", reaction: sr.rxn,
          products: products.concat(sr.bystanders),
          bystanders: sr.bystanders, leftover: sr.leftover,
          equation: sr.rxn.equation };
      }
    }

    if (pl) {
      const leftoverTotal = plLeft;
      if (leftoverTotal === 0 && pl.parts.length >= 2) {
        return { status: "partition", parts: pl.parts, leftover: {},
          equation: atomsSide(counts) + " → " + productsSide(pl.parts),
          nextRxn: reactionSuggestion(counts) };
      }
      /* partial cover only when most atoms found a home (avoids hijacking
         better "one atom away" hints, e.g. CH3 -> methane) */
      if (leftoverTotal > 0 && leftoverTotal <= 3 && pl.used >= 4) {
        const usedCounts = {};
        pl.parts.forEach(function (m) {
          for (const s in m.counts) usedCounts[s] = (usedCounts[s] || 0) + m.counts[s];
        });
        return { status: "partial", parts: pl.parts, leftover: pl.leftover,
          equation: atomsSide(usedCounts) + " → " + productsSide(pl.parts),
          nextRxn: reactionSuggestion(counts) };
      }
    }

    /* scripted fragment hint */
    const frag = CHEM.FRAGMENTS[key];
    if (frag) return { status: "hint", hint: frag };

    /* near-miss: subset of a known molecule */
    let bestMiss = null;
    for (const k in CHEM.MOLECULES) {
      const m = CHEM.MOLECULES[k];
      const res = missingFor(counts, m.counts);
      if (res && res.total > 0 && res.total <= 4) {
        if (!bestMiss || res.total < bestMiss.total) bestMiss = { mol: m, missing: res.missing, total: res.total };
      }
    }
    if (bestMiss) {
      return { status: "hint", hint:
        "You're close to something! Add " + describeMissing(bestMiss.missing) +
        " and you'll make <span class='hl'>" + bestMiss.mol.name + "</span> (" + bestMiss.mol.formula + ")." };
    }

    /* generic: explain WHY, then suggest something buildable */
    let hint = "No stable reaction here yet. Atoms only bond when their needs line up — " +
      valencyLine(counts) + " bond" + (syms.length > 1 ? "s each" : "s") + ", and these amounts don't fit together.";
    const sug = suggestion(counts);
    if (sug) {
      hint += " Tip: add " + sug.miss + " more atom" + (sug.miss > 1 ? "s" : "") +
        " to build <span class='hl'>" + sug.m.name + "</span> (" + sug.m.formula + ")!";
    } else {
      hint += " Try changing the amounts with <b>+</b> and <b>−</b>, or start from Carbon and Hydrogen!";
    }
    return { status: "building", hint: hint };
  }

  /* Bond character between two atoms, from electronegativity difference. */
  function bondCharacter(symA, symB, order) {
    const a = CHEM.BY_SYM[symA], b = CHEM.BY_SYM[symB];
    const orderName = order === 3 ? "Triple bond" : order === 2 ? "Double bond" : "Single bond";
    if (!a || !b || a.en == null || b.en == null) return { type: "Covalent bond", detail: orderName };
    const d = Math.abs(a.en - b.en);
    if (d > 1.7) return { type: "Ionic bond", detail: "One atom gives its electron away completely (ΔEN " + d.toFixed(2) + ")" };
    if (d > 0.4) return { type: "Polar covalent bond", detail: orderName + " — shared unevenly (ΔEN " + d.toFixed(2) + ")" };
    return { type: "Nonpolar covalent bond", detail: orderName + " — shared equally (ΔEN " + d.toFixed(2) + ")" };
  }

  window.CHEM = window.CHEM || {};
  window.CHEM.engine = { recognize: recognize, bondCharacter: bondCharacter };
})();
