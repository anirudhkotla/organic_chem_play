/* periodic.js — collapsible periodic table drawer.
   Known elements (with data in elements.js) are draggable into the chamber;
   the rest render as small inert placeholders. */
(function () {
  "use strict";

  /* standard 18-column layout, periods 1–7 ("" = empty cell).
     Lanthanide/actinide inner rows omitted — La/Ac stand in for their families. */
  const ROWS = [
    ["H","","","","","","","","","","","","","","","","","He"],
    ["Li","Be","","","","","","","","","","","B","C","N","O","F","Ne"],
    ["Na","Mg","","","","","","","","","","","Al","Si","P","S","Cl","Ar"],
    ["K","Ca","Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn","Ga","Ge","As","Se","Br","Kr"],
    ["Rb","Sr","Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd","In","Sn","Sb","Te","I","Xe"],
    ["Cs","Ba","La","Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg","Tl","Pb","Bi","Po","At","Rn"],
    ["Fr","Ra","Ac","Rf","Db","Sg","Bh","Hs","Mt","Ds","Rg","Cn","Nh","Fl","Mc","Lv","Ts","Og"]
  ];

  function init(tableEl, drawerEl, openBtn, closeBtn) {
    ROWS.forEach(function (row) {
      row.forEach(function (sym) {
        const cell = document.createElement("div");
        if (!sym) {
          cell.className = "pt-cell empty";
          tableEl.appendChild(cell);
          return;
        }
        const el = CHEM.BY_SYM[sym];
        if (el) {
          cell.className = "pt-cell known";
          cell.style.setProperty("--cat", CHEM.CATEGORY_COLOR[el.category] || "#e6e6f0");
          cell.innerHTML = "<span class='z'>" + el.z + "</span>" + sym;

          cell.addEventListener("pointerdown", function (ev) {
            ev.preventDefault();
            CHEM.chamber.startGhostDrag(sym, ev);
          });
          cell.addEventListener("pointerenter", function (ev) {
            if (ev.pointerType === "touch") return;
            CHEM.tip.show("<h4>" + el.name + " (" + sym + ")</h4>" + el.uses +
              "<br><small>Drag me into the jar!</small>", ev.clientX, ev.clientY);
          });
          cell.addEventListener("pointerleave", function () { CHEM.tip.hide(); });
        } else {
          cell.className = "pt-cell inert";
          cell.textContent = sym;
          cell.title = sym + " — coming to the lab soon!";
        }
        tableEl.appendChild(cell);
      });
    });

    openBtn.addEventListener("click", function () { drawerEl.classList.toggle("open"); });
    closeBtn.addEventListener("click", function () { drawerEl.classList.remove("open"); });
  }

  window.CHEM = window.CHEM || {};
  window.CHEM.periodic = { init: init };
})();
