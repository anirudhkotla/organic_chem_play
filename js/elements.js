/* elements.js — periodic element data for the chemistry sandbox.
   Colors follow modern CPK / chemistry-visualization conventions.
   No modules (works on file://): everything lives on window.CHEM. */
(function () {
  "use strict";

  // category -> soft pastel accent used for periodic-table grouping
  const CATEGORY_COLOR = {
    "nonmetal": "#7ed957",
    "noble gas": "#c599ff",
    "alkali metal": "#ff8a5c",
    "alkaline earth metal": "#ffc75f",
    "metalloid": "#5cd6c0",
    "halogen": "#59c1ff",
    "transition metal": "#ff9ec7",
    "post-transition metal": "#9bb0c9",
    "lanthanide": "#d7a0ff",
    "actinide": "#ff8fb0"
  };

  /* Each element:
     sym, name, z (atomic number), mass, color (tile / atom color),
     valency (common), config (electron), en (electronegativity, Pauling),
     ox (common oxidation states), category, uses (short kid-friendly),
     group, period, col/row -> position in an 18-col periodic table. */
  const ELEMENTS = [
    { sym:"H",  name:"Hydrogen",  z:1,  mass:1.008,  color:"#ffffff", ring:"#c9d4e0", valency:1, config:"1s¹", en:2.20, ox:"+1, −1", category:"nonmetal", uses:"The lightest atom — fuels stars and rockets, and joins with oxygen to make water.", col:1, row:1 },
    { sym:"He", name:"Helium",    z:2,  mass:4.0026, color:"#d9f6ff", ring:"#a9e8f2", valency:0, config:"1s²", en:null, ox:"0", category:"noble gas", uses:"Makes balloons float and keeps rockets cold. Never reacts — it's a loner!", col:18, row:1 },
    { sym:"Li", name:"Lithium",   z:3,  mass:6.94,   color:"#ffb997", ring:"#f38b5c", valency:1, config:"[He]2s¹", en:0.98, ox:"+1", category:"alkali metal", uses:"Powers phone and laptop batteries.", col:1, row:2 },
    { sym:"Be", name:"Beryllium", z:4,  mass:9.0122, color:"#ffe08a", ring:"#f5c14b", valency:2, config:"[He]2s²", en:1.57, ox:"+2", category:"alkaline earth metal", uses:"Light and stiff — used in spacecraft and telescopes.", col:2, row:2 },
    { sym:"B",  name:"Boron",     z:5,  mass:10.81,  color:"#7fe3cf", ring:"#3fc7ae", valency:3, config:"[He]2s²2p¹", en:2.04, ox:"+3", category:"metalloid", uses:"Makes glass tough and is found in some soaps.", col:13, row:2 },
    { sym:"C",  name:"Carbon",    z:6,  mass:12.011, color:"#3a3f4a", ring:"#1f2430", valency:4, config:"[He]2s²2p²", en:2.55, ox:"+4, +2, −4", category:"nonmetal", uses:"The star of Organic Chemistry! Builds diamonds, pencils, and every living thing.", col:14, row:2, star:true },
    { sym:"N",  name:"Nitrogen",  z:7,  mass:14.007, color:"#5b8dff", ring:"#3567e0", valency:3, config:"[He]2s²2p³", en:3.04, ox:"−3, +3, +5", category:"nonmetal", uses:"Most of the air you breathe. Helps plants grow.", col:15, row:2 },
    { sym:"O",  name:"Oxygen",    z:8,  mass:15.999, color:"#ff5c5c", ring:"#e23a3a", valency:2, config:"[He]2s²2p⁴", en:3.44, ox:"−2", category:"nonmetal", uses:"You breathe it every second! Powers fire and rusts iron.", col:16, row:2 },
    { sym:"F",  name:"Fluorine",  z:9,  mass:18.998, color:"#8fe86b", ring:"#5cc93f", valency:1, config:"[He]2s²2p⁵", en:3.98, ox:"−1", category:"halogen", uses:"Protects your teeth in toothpaste.", col:17, row:2 },
    { sym:"Ne", name:"Neon",      z:10, mass:20.180, color:"#c599ff", ring:"#a56bf0", valency:0, config:"[He]2s²2p⁶", en:null, ox:"0", category:"noble gas", uses:"Glows bright orange-red in signs.", col:18, row:2 },
    { sym:"Na", name:"Sodium",    z:11, mass:22.990, color:"#ff8a5c", ring:"#f0602f", valency:1, config:"[Ne]3s¹", en:0.93, ox:"+1", category:"alkali metal", uses:"Half of table salt! Reacts wildly with water.", col:1, row:3 },
    { sym:"Mg", name:"Magnesium", z:12, mass:24.305, color:"#ffc75f", ring:"#f0a930", valency:2, config:"[Ne]3s²", en:1.31, ox:"+2", category:"alkaline earth metal", uses:"Burns with a brilliant white light. Inside every green leaf.", col:2, row:3 },
    { sym:"Al", name:"Aluminium", z:13, mass:26.982, color:"#b8c4d6", ring:"#8fa0ba", valency:3, config:"[Ne]3s²3p¹", en:1.61, ox:"+3", category:"post-transition metal", uses:"Makes cans, foil, and airplanes.", col:13, row:3 },
    { sym:"Si", name:"Silicon",   z:14, mass:28.085, color:"#5cd6c0", ring:"#2fb8a0", valency:4, config:"[Ne]3s²3p²", en:1.90, ox:"+4, −4", category:"metalloid", uses:"The brain of every computer chip. Also sand and glass.", col:14, row:3 },
    { sym:"P",  name:"Phosphorus",z:15, mass:30.974, color:"#ffab5c", ring:"#f08a2f", valency:3, config:"[Ne]3s²3p³", en:2.19, ox:"−3, +3, +5", category:"nonmetal", uses:"Lights matches and helps your bones and DNA.", col:15, row:3 },
    { sym:"S",  name:"Sulfur",    z:16, mass:32.06,  color:"#ffe14d", ring:"#f0c81f", valency:2, config:"[Ne]3s²3p⁴", en:2.58, ox:"−2, +4, +6", category:"nonmetal", uses:"Smells like rotten eggs! Found in volcanoes and gunpowder.", col:16, row:3 },
    { sym:"Cl", name:"Chlorine",  z:17, mass:35.45,  color:"#59c1ff", ring:"#2f9ae0", valency:1, config:"[Ne]3s²3p⁵", en:3.16, ox:"−1, +1, +5, +7", category:"halogen", uses:"Keeps swimming pools clean and is the other half of salt.", col:17, row:3 },
    { sym:"Ar", name:"Argon",     z:18, mass:39.948, color:"#c599ff", ring:"#a56bf0", valency:0, config:"[Ne]3s²3p⁶", en:null, ox:"0", category:"noble gas", uses:"Fills light bulbs so they don't burn out.", col:18, row:3 },
    { sym:"K",  name:"Potassium", z:19, mass:39.098, color:"#ff8a5c", ring:"#f0602f", valency:1, config:"[Ar]4s¹", en:0.82, ox:"+1", category:"alkali metal", uses:"In bananas! Keeps your muscles working.", col:1, row:4 },
    { sym:"Ca", name:"Calcium",   z:20, mass:40.078, color:"#ffc75f", ring:"#f0a930", valency:2, config:"[Ar]4s²", en:1.00, ox:"+2", category:"alkaline earth metal", uses:"Builds strong bones and teeth. In milk and chalk.", col:2, row:4 },
    { sym:"Fe", name:"Iron",      z:26, mass:55.845, color:"#ff9ec7", ring:"#e86ba0", valency:2, config:"[Ar]3d⁶4s²", en:1.83, ox:"+2, +3", category:"transition metal", uses:"Makes steel and carries oxygen in your blood.", col:8, row:4 },
    { sym:"Cu", name:"Copper",    z:29, mass:63.546, color:"#ff9ec7", ring:"#e86ba0", valency:2, config:"[Ar]3d¹⁰4s¹", en:1.90, ox:"+1, +2", category:"transition metal", uses:"Carries electricity in wires and makes pennies.", col:11, row:4 },
    { sym:"Zn", name:"Zinc",      z:30, mass:65.38,  color:"#ff9ec7", ring:"#e86ba0", valency:2, config:"[Ar]3d¹⁰4s²", en:1.65, ox:"+2", category:"transition metal", uses:"Protects steel from rust and helps you heal.", col:12, row:4 },
    { sym:"Br", name:"Bromine",   z:35, mass:79.904, color:"#c46a3f", ring:"#a04e2a", valency:1, config:"[Ar]3d¹⁰4s²4p⁵", en:2.96, ox:"−1, +1, +5", category:"halogen", uses:"A rare red-brown liquid used in some films and dyes.", col:17, row:4 },
    { sym:"I",  name:"Iodine",    z:53, mass:126.90, color:"#a05cff", ring:"#7f2fe0", valency:1, config:"[Kr]4d¹⁰5s²5p⁵", en:2.66, ox:"−1, +1, +5, +7", category:"halogen", uses:"Purple crystals! Added to salt to keep you healthy.", col:17, row:5 }
  ];

  const BY_SYM = {};
  ELEMENTS.forEach(function (e) { BY_SYM[e.sym] = e; });

  window.CHEM = window.CHEM || {};
  window.CHEM.ELEMENTS = ELEMENTS;
  window.CHEM.BY_SYM = BY_SYM;
  window.CHEM.CATEGORY_COLOR = CATEGORY_COLOR;
  // Elements shown as big quick-access cards around the bench (Carbon first & starred).
  window.CHEM.PALETTE = ["C","H","O","N","Cl","Br","F","I","S","P","Na","K","Mg","Ca","Li","Fe","Cu","Zn","Si"];
})();
