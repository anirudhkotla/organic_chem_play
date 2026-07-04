/* icons.js — inline SVG icon set (no external packages: works on file://).
   Feather-style 24x24 stroke icons. CHEM.icon(name, cls) -> svg markup. */
(function () {
  "use strict";

  const P = {
    flame: '<path d="M12 22c-4.4 0-8-3.1-8-7.2 0-4.6 4.5-6.6 4.5-11.3C11.6 5 13 7.7 12.4 10c1.2-.2 2.3-1.4 2.3-3.2 3 2.6 5.3 5.6 5.3 8 0 4.1-3.6 7.2-8 7.2z"/>',
    snowflake: '<path d="M12 2v20M4 7l16 10M20 7L4 17M12 2l-2 2.5M12 2l2 2.5M12 22l-2-2.5M12 22l2-2.5"/>',
    bubbles: '<circle cx="8" cy="15" r="4.5"/><circle cx="16.5" cy="8.5" r="3"/><circle cx="17.5" cy="16.5" r="2"/>',
    sparkles: '<path d="M11 4l1.6 4.4L17 10l-4.4 1.6L11 16l-1.6-4.4L5 10l4.4-1.6L11 4z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z"/>',
    arrowDown: '<path d="M12 4v14M6 12l6 6 6-6"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>',
    battery: '<rect x="2" y="8" width="16" height="9" rx="2"/><path d="M22 11v3M7 12.5h6"/>',
    cycle: '<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M18 2.5v4h-4"/>',
    droplet: '<path d="M12 3c3.2 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.8-6.8 6-11z"/>',
    wave: '<path d="M2 10c2-3 4-3 6 0s4 3 6 0 4-3 6 0M2 16c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>',
    flask: '<path d="M9.5 2.5h5M10.5 2.5v6l-6.2 9.6A2 2 0 0 0 6 21.5h12a2 2 0 0 0 1.7-3.4L13.5 8.5v-6"/><path d="M7 15.5h10"/>',
    leaf: '<path d="M4 20C4 10.5 10.5 4 21 3.5 20.5 14 14 20.5 5 20.5z"/><path d="M4 20c2.5-6 6.5-10 12-12.5"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(65 12 12)"/>',
    share: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
    bricks: '<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="13" y="4" width="8" height="6" rx="1"/><rect x="8" y="13" width="8" height="6" rx="1"/>',
    trophy: '<path d="M8 21.5h8M12 17.5v4M7 3.5h10v6a5 5 0 0 1-10 0v-6z"/><path d="M7 5.5H3.5a3 3 0 0 0 3.5 4M17 5.5h3.5a3 3 0 0 1-3.5 4"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1"/>',
    eraser: '<path d="M20 20.5H8.5l-5-5a2 2 0 0 1 0-2.8l9-9a2 2 0 0 1 2.8 0l5.7 5.7a2 2 0 0 1 0 2.8l-7.8 7.8"/><path d="M7 10.5l7 7"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6z"/>',
    ring: '<circle cx="12" cy="14.5" r="6.5"/><path d="M9 8.5l3-5 3 5"/>',
    link: '<path d="M10 13.5a5 5 0 0 0 7 0l2.5-2.5a5 5 0 0 0-7-7L11 5.5"/><path d="M14 10.5a5 5 0 0 0-7 0L4.5 13a5 5 0 0 0 7 7l1.5-1.5"/>',
    crystal: '<path d="M7 3h10l4 6-9 12L3 9l4-6z"/><path d="M3 9h18M12 21L8.5 9 12 3l3.5 6L12 21"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>',
    arrowRight: '<path d="M4 12h15M14 6.5L19.5 12 14 17.5"/>',
    bond: '<path d="M5 9.5h14M5 14.5h14"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17.5" rx="2"/><path d="M9 2.5h6v3.5H9zM9 11.5h6M9 15.5h4"/>',
    lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    beaker: '<path d="M8 3v6l-4 9.5a2 2 0 0 0 1.9 2.5h12.2a2 2 0 0 0 1.9-2.5L16 9V3"/><path d="M6.5 14.5h11M6 3h12"/>',
    medal: '<circle cx="12" cy="14.5" r="5.5"/><path d="M9 9.5L6 2.5M15 9.5l3-7M9.5 3.5h5"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.5v.5"/>'
  };

  function icon(name, cls, style) {
    const body = P[name] || P.info;
    return '<svg class="ico' + (cls ? " " + cls : "") + '"' + (style ? ' style="' + style + '"' : "") +
      ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"' +
      ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  window.CHEM = window.CHEM || {};
  window.CHEM.icon = icon;
})();
