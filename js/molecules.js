/* molecules.js — molecule & reaction database for the chemistry sandbox.
   Keyed by canonical formula (element counts sorted by symbol, e.g. "C1H4").
   layout: 2D geometry in arbitrary units — the chamber scales it to fit.
   bonds: [atomIndexA, atomIndexB, order]. No modules: lives on window.CHEM. */
(function () {
  "use strict";

  const MOLECULES = {};

  function canonicalOf(counts) {
    return Object.keys(counts).sort().map(function (s) { return s + counts[s]; }).join("");
  }

  function M(def) {
    def.canonical = canonicalOf(def.counts);
    MOLECULES[def.canonical] = def;
  }

  function dia(a, b, order) {
    return { atoms: [{ sym: a, x: -50, y: 0 }, { sym: b, x: 50, y: 0 }], bonds: [[0, 1, order]] };
  }

  /* ============ diatomics & small inorganics ============ */
  M({ formula: "H₂", counts: { H: 2 }, name: "Hydrogen Gas", common: "Hydrogen", iupac: "Dihydrogen",
    structural: "H—H", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "exothermic"],
    explanation: "Two Hydrogen atoms hugged and shared their electrons! Each Hydrogen only needs one friend to feel complete, so they always travel in pairs.",
    industry: "Used as clean rocket fuel and to make ammonia for fertilizers.",
    everyday: "Hydrogen fuel-cell cars run on it and only leave water behind!",
    safety: "Hydrogen gas burns very easily — scientists handle it carefully.",
    funFact: "Hydrogen makes up about 75% of all the ordinary matter in the universe!",
    layout: dia("H", "H", 1) });

  M({ formula: "O₂", counts: { O: 2 }, name: "Oxygen Gas", common: "Oxygen", iupac: "Dioxygen",
    structural: "O=O", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "oxidation"],
    explanation: "Two Oxygen atoms joined with a double bond — they share TWO pairs of electrons! This is the oxygen you breathe every second.",
    industry: "Hospitals use pure oxygen to help patients breathe.",
    everyday: "Every breath you take pulls O₂ into your lungs!",
    safety: "Pure oxygen makes fires burn much faster.",
    funFact: "The oxygen you breathe was made by plants and tiny ocean algae!",
    layout: dia("O", "O", 2) });

  M({ formula: "N₂", counts: { N: 2 }, name: "Nitrogen Gas", common: "Nitrogen", iupac: "Dinitrogen",
    structural: "N≡N", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas"],
    explanation: "Two Nitrogen atoms formed a TRIPLE bond — three shared pairs of electrons! It's one of the strongest bonds in chemistry, which makes N₂ very calm and unreactive.",
    industry: "Used to make fertilizers and to keep packaged food fresh.",
    everyday: "About 78% of the air around you right now is nitrogen gas!",
    safety: "Totally safe to breathe — it's most of the air!",
    funFact: "The triple bond in N₂ is so strong that lightning is one of the few things that can break it!",
    layout: dia("N", "N", 3) });

  M({ formula: "F₂", counts: { F: 2 }, name: "Fluorine Gas", common: "Fluorine", iupac: "Difluorine",
    structural: "F—F", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "oxidation"],
    explanation: "Two Fluorine atoms paired up! Fluorine is the most 'electron-hungry' element of all — it reacts with almost everything.",
    industry: "Used to make non-stick pans and toothpaste ingredients.",
    everyday: "Fluoride (a calm cousin of fluorine) protects your teeth!",
    safety: "Pure fluorine gas is extremely reactive — only experts handle it.",
    funFact: "Fluorine is so reactive it can even attack glass!",
    layout: dia("F", "F", 1) });

  M({ formula: "Cl₂", counts: { Cl: 2 }, name: "Chlorine Gas", common: "Chlorine", iupac: "Dichlorine",
    structural: "Cl—Cl", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas"],
    explanation: "Two Chlorine atoms shared one pair of electrons to make a yellow-green gas. Each chlorine wanted just one more electron, so sharing worked perfectly!",
    industry: "Cleans drinking water and swimming pools around the world.",
    everyday: "That 'swimming pool smell' comes from chlorine compounds!",
    safety: "Chlorine gas is poisonous — in pools it's used in tiny, safe amounts.",
    funFact: "Chlorine helped make tap water safe to drink — one of the biggest life-savers in history!",
    layout: dia("Cl", "Cl", 1) });

  M({ formula: "Br₂", counts: { Br: 2 }, name: "Bromine", common: "Bromine", iupac: "Dibromine",
    structural: "Br—Br", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent"],
    explanation: "Two Bromine atoms bonded into a deep red-brown liquid — one of only two elements that are liquid at room temperature!",
    industry: "Used in flame retardants and photographic film.",
    everyday: "Some hot-tub cleaners use bromine instead of chlorine.",
    safety: "Bromine liquid can burn skin — lab gloves required!",
    funFact: "Bromine and Mercury are the only two elements that are liquid at room temperature!",
    layout: dia("Br", "Br", 1) });

  M({ formula: "I₂", counts: { I: 2 }, name: "Iodine", common: "Iodine", iupac: "Diiodine",
    structural: "I—I", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "precipitate"],
    explanation: "Two Iodine atoms joined into shiny purple-black crystals. When heated, iodine skips being a liquid and turns straight into purple vapor!",
    industry: "Used in medicine, disinfectants, and added to table salt.",
    everyday: "Iodine in salt keeps your thyroid gland healthy!",
    safety: "Safe in tiny food amounts; concentrated iodine stains and irritates.",
    funFact: "Solid iodine turns directly into purple gas — that's called sublimation!",
    layout: dia("I", "I", 1) });

  M({ formula: "O₃", counts: { O: 3 }, name: "Ozone", common: "Ozone", iupac: "Trioxygen",
    structural: "O=O—O", reactionType: "Covalent bond formation", bondType: "Polar covalent",
    functionalGroups: [], energy: "endothermic", badges: ["covalent", "gas", "endothermic"],
    explanation: "Three Oxygen atoms formed a bent molecule called Ozone! Making it needs energy (like lightning), so this is an endothermic reaction.",
    industry: "Used to purify water and disinfect air.",
    everyday: "The ozone layer high in the sky protects you from sunburn rays!",
    safety: "Great high in the sky, but breathing ozone near the ground is unhealthy.",
    funFact: "That fresh smell after a thunderstorm? That's a little bit of ozone made by lightning!",
    layout: { atoms: [{ sym: "O", x: 0, y: 25 }, { sym: "O", x: -75, y: -25 }, { sym: "O", x: 75, y: -25 }], bonds: [[0, 1, 2], [0, 2, 1]] } });

  M({ formula: "HCl", counts: { H: 1, Cl: 1 }, name: "Hydrogen Chloride", common: "Hydrochloric acid (in water)", iupac: "Hydrogen chloride",
    structural: "H—Cl", reactionType: "Acid formation", bondType: "Polar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "acidbase", "exothermic"],
    explanation: "Hydrogen and Chlorine shared electrons — but Chlorine pulls them harder, making a polar bond! Dissolved in water, this becomes hydrochloric acid.",
    industry: "Used to clean metals and make many other chemicals.",
    everyday: "Your own stomach makes hydrochloric acid to digest food!",
    safety: "Strong acid — it can burn. Your stomach has a special lining to stay safe!",
    funFact: "Your stomach acid is strong enough to dissolve a metal nail (but please don't try)!",
    layout: dia("H", "Cl", 1) });

  /* ============ oxides & simple compounds ============ */
  M({ formula: "H₂O", counts: { H: 2, O: 1 }, name: "Water", common: "Water", iupac: "Oxidane (water)",
    structural: "H—O—H", reactionType: "Synthesis (combination)", bondType: "Polar covalent",
    functionalGroups: ["Hydroxyl-like O—H bonds"], energy: "exothermic", badges: ["covalent", "exothermic", "hydration"],
    explanation: "You made WATER — the most famous molecule on Earth! Oxygen grabbed two Hydrogens and bent them at about 104.5°. Making water from its atoms releases lots of heat.",
    industry: "Used in nearly every factory, farm, and power plant on Earth.",
    everyday: "You drink it, swim in it, and you're about 60% made of it!",
    safety: "Totally safe — in fact, you need about 8 cups a day!",
    funFact: "Water is the only substance found naturally as solid, liquid, AND gas on Earth!",
    celebrate: true, achievement: "first-molecule",
    layout: { atoms: [{ sym: "O", x: 0, y: 20 }, { sym: "H", x: -70, y: -30 }, { sym: "H", x: 70, y: -30 }], bonds: [[0, 1, 1], [0, 2, 1]] } });

  M({ formula: "H₂O₂", counts: { H: 2, O: 2 }, name: "Hydrogen Peroxide", common: "Peroxide", iupac: "Hydrogen peroxide",
    structural: "H—O—O—H", reactionType: "Synthesis", bondType: "Polar covalent",
    functionalGroups: ["Peroxide group (O—O)"], energy: "endothermic", badges: ["covalent", "oxidation", "endothermic"],
    explanation: "Two Oxygens held hands in the middle with a Hydrogen on each end! That O—O bond is weak and eager to break, which makes peroxide a great cleaner.",
    industry: "Bleaches paper and fabric, and disinfects wounds.",
    everyday: "The fizzy liquid that bubbles on a scraped knee!",
    safety: "The brown bottle kind is safe on skin; strong versions are for experts.",
    funFact: "The bubbles on a cut are oxygen escaping as peroxide breaks apart!",
    layout: { atoms: [{ sym: "H", x: -120, y: 30 }, { sym: "O", x: -45, y: -15 }, { sym: "O", x: 45, y: 15 }, { sym: "H", x: 120, y: -30 }], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1]] } });

  M({ formula: "CO", counts: { C: 1, O: 1 }, name: "Carbon Monoxide", common: "Carbon monoxide", iupac: "Carbon monoxide",
    structural: "C≡O", reactionType: "Incomplete combustion product", bondType: "Polar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "combustion"],
    explanation: "Carbon and one Oxygen formed a triple bond! This happens when things burn without enough oxygen. Add ONE more Oxygen and you'd get the much friendlier CO₂!",
    industry: "Used to extract pure metals like iron from their ores.",
    everyday: "Made by car engines and heaters when air is limited — that's why homes have CO detectors!",
    safety: "Invisible and odorless but dangerous to breathe — detectors keep families safe.",
    funFact: "CO detectors save thousands of lives every year by sniffing out this sneaky gas!",
    layout: dia("C", "O", 3) });

  M({ formula: "CO₂", counts: { C: 1, O: 2 }, name: "Carbon Dioxide", common: "Carbon dioxide", iupac: "Carbon dioxide",
    structural: "O=C=O", reactionType: "Combustion product / synthesis", bondType: "Polar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "combustion", "exothermic"],
    explanation: "Carbon sat in the middle and double-bonded an Oxygen on each side — a perfectly straight molecule! You breathe it out, plants breathe it in.",
    industry: "Puts the fizz in soda and the puff in fire extinguishers.",
    everyday: "Every bubble in your soda is CO₂ escaping!",
    safety: "Safe in air and soda; too much in a closed room makes you sleepy.",
    funFact: "Plants eat CO₂ and sunlight to make sugar — that's photosynthesis!",
    celebrate: true,
    layout: { atoms: [{ sym: "O", x: -95, y: 0 }, { sym: "C", x: 0, y: 0 }, { sym: "O", x: 95, y: 0 }], bonds: [[0, 1, 2], [1, 2, 2]] } });

  M({ formula: "SO₂", counts: { S: 1, O: 2 }, name: "Sulfur Dioxide", common: "Sulfur dioxide", iupac: "Sulfur dioxide",
    structural: "O=S=O", reactionType: "Combustion of sulfur", bondType: "Polar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "combustion", "exothermic"],
    explanation: "Sulfur burned with Oxygen to make a bent, sharp-smelling gas. Volcanoes puff out tons of it!",
    industry: "Used to make sulfuric acid and to preserve dried fruit.",
    everyday: "Keeps dried apricots looking orange instead of brown!",
    safety: "Irritates lungs — one reason factories clean their smoke.",
    funFact: "Volcanoes release millions of tons of SO₂ — it can even cool the whole planet slightly!",
    layout: { atoms: [{ sym: "S", x: 0, y: 25 }, { sym: "O", x: -80, y: -25 }, { sym: "O", x: 80, y: -25 }], bonds: [[0, 1, 2], [0, 2, 2]] } });

  M({ formula: "SO₃", counts: { S: 1, O: 3 }, name: "Sulfur Trioxide", common: "Sulfur trioxide", iupac: "Sulfur trioxide",
    structural: "SO₃ (trigonal planar)", reactionType: "Oxidation with catalyst", bondType: "Polar covalent",
    functionalGroups: [], energy: "exothermic", badges: ["covalent", "gas", "oxidation", "catalyst", "exothermic"],
    explanation: "Sulfur bonded THREE Oxygens in a flat triangle! In factories this needs a special helper called a catalyst. Mix it with water and you get sulfuric acid.",
    industry: "The key step in making sulfuric acid — the world's most-produced chemical!",
    everyday: "Indirectly helps make your fertilizers, batteries, and detergents.",
    safety: "Reacts fiercely with water — strictly a factory chemical.",
    funFact: "More sulfuric acid is made each year than any other chemical on Earth!",
    layout: { atoms: [{ sym: "S", x: 0, y: 0 }, { sym: "O", x: 0, y: -90 }, { sym: "O", x: -80, y: 55 }, { sym: "O", x: 80, y: 55 }], bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 2]] } });

  M({ formula: "NO₂", counts: { N: 1, O: 2 }, name: "Nitrogen Dioxide", common: "Nitrogen dioxide", iupac: "Nitrogen dioxide",
    structural: "O=N—O", reactionType: "Oxidation", bondType: "Polar covalent",
    functionalGroups: [], energy: "endothermic", badges: ["covalent", "gas", "oxidation", "endothermic", "reversible"],
    explanation: "Nitrogen bonded two Oxygens into a reddish-brown gas. It takes energy to make (endothermic) — car engines and lightning make it!",
    industry: "A step in making nitric acid for fertilizers.",
    everyday: "Part of the brownish haze over busy cities on smoggy days.",
    safety: "Not good to breathe — clean-air rules limit it.",
    funFact: "NO₂ molecules can pair up into N₂O₄ and split apart again — a reversible reaction!",
    layout: { atoms: [{ sym: "N", x: 0, y: 25 }, { sym: "O", x: -80, y: -25 }, { sym: "O", x: 80, y: -25 }], bonds: [[0, 1, 2], [0, 2, 1]] } });

  M({ formula: "NH₃", counts: { N: 1, H: 3 }, name: "Ammonia", common: "Ammonia", iupac: "Azane (ammonia)",
    structural: "NH₃ (pyramid)", reactionType: "Synthesis (Haber process)", bondType: "Polar covalent",
    functionalGroups: ["Amine-like N—H bonds"], energy: "exothermic", badges: ["covalent", "gas", "exothermic", "catalyst", "reversible"],
    explanation: "Nitrogen grabbed three Hydrogens to form a little pyramid! In factories, this reaction needs a catalyst and is reversible — it can go forwards AND backwards.",
    industry: "The Haber process makes ammonia for fertilizers that feed half the world!",
    everyday: "That strong smell in some window cleaners? Ammonia!",
    safety: "Strong fumes — never mix cleaning products together.",
    funFact: "The invention of ammonia fertilizer is why farms can feed billions of people!",
    layout: { atoms: [{ sym: "N", x: 0, y: -15 }, { sym: "H", x: -75, y: 50 }, { sym: "H", x: 75, y: 50 }, { sym: "H", x: 0, y: -95 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] } });

  /* ============ ionic & acid-base ============ */
  M({ formula: "NaCl", counts: { Na: 1, Cl: 1 }, name: "Sodium Chloride", common: "Table salt", iupac: "Sodium chloride",
    structural: "Na⁺ Cl⁻", reactionType: "Ionic bond formation", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "exothermic", "precipitate"],
    explanation: "Sodium GAVE its electron to Chlorine completely — no sharing! Now Na⁺ and Cl⁻ stick together like magnets. That's an ionic bond, and it makes... table salt!",
    industry: "Used for food, de-icing roads, and making chlorine and soap.",
    everyday: "It's on your french fries right now (probably)!",
    safety: "A little makes food tasty; your body needs some every day.",
    funFact: "Explosive sodium + poisonous chlorine = the salt you eat. Chemistry is wild!",
    celebrate: true,
    layout: dia("Na", "Cl", 1) });

  M({ formula: "NaOH", counts: { Na: 1, O: 1, H: 1 }, name: "Sodium Hydroxide", common: "Lye / caustic soda", iupac: "Sodium hydroxide",
    structural: "Na⁺ OH⁻", reactionType: "Base formation", bondType: "Ionic + covalent",
    functionalGroups: ["Hydroxide ion (OH⁻)"], energy: "exothermic", badges: ["ionic", "acidbase", "exothermic"],
    explanation: "Sodium teamed up with a hydroxide group (O—H) to make a strong BASE — the opposite of an acid! Bases feel slippery and can neutralize acids.",
    industry: "Makes soap, paper, and cleans clogged drains.",
    everyday: "Soap exists because lye can turn oils into soap!",
    safety: "Very caustic — it can burn skin. Soap-makers wear gloves and goggles.",
    funFact: "Pretzels get their shiny brown crust from a quick dip in a weak lye bath!",
    layout: { atoms: [{ sym: "Na", x: -95, y: 0 }, { sym: "O", x: 5, y: 0 }, { sym: "H", x: 90, y: 0 }], bonds: [[0, 1, 1], [1, 2, 1]] } });

  M({ formula: "KOH", counts: { K: 1, O: 1, H: 1 }, name: "Potassium Hydroxide", common: "Caustic potash", iupac: "Potassium hydroxide",
    structural: "K⁺ OH⁻", reactionType: "Base formation", bondType: "Ionic + covalent",
    functionalGroups: ["Hydroxide ion (OH⁻)"], energy: "exothermic", badges: ["ionic", "acidbase", "exothermic"],
    explanation: "Potassium joined a hydroxide group to make another strong base, very similar to sodium hydroxide but made with Potassium!",
    industry: "Makes liquid soaps and alkaline batteries.",
    everyday: "Inside many of the batteries in your remote control!",
    safety: "Caustic like lye — handle with care.",
    funFact: "The 'alkaline' in alkaline batteries IS potassium hydroxide!",
    layout: { atoms: [{ sym: "K", x: -95, y: 0 }, { sym: "O", x: 5, y: 0 }, { sym: "H", x: 90, y: 0 }], bonds: [[0, 1, 1], [1, 2, 1]] } });

  M({ formula: "CaO", counts: { Ca: 1, O: 1 }, name: "Calcium Oxide", common: "Quicklime", iupac: "Calcium oxide",
    structural: "Ca²⁺ O²⁻", reactionType: "Ionic bond formation", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "exothermic"],
    explanation: "Calcium gave TWO electrons to Oxygen — a super-strong ionic bond! Quicklime gets seriously HOT when water touches it.",
    industry: "Makes cement, mortar, and steel.",
    everyday: "The buildings around you probably contain it in their cement!",
    safety: "Gets hot with water and irritates skin — builders wear gloves.",
    funFact: "Before electric lights, theaters burned quicklime for a brilliant glow — the original 'limelight'!",
    layout: dia("Ca", "O", 1) });

  M({ formula: "CaCO₃", counts: { Ca: 1, C: 1, O: 3 }, name: "Calcium Carbonate", common: "Chalk / limestone", iupac: "Calcium carbonate",
    structural: "Ca²⁺ CO₃²⁻", reactionType: "Precipitation", bondType: "Ionic + covalent",
    functionalGroups: ["Carbonate ion (CO₃²⁻)"], energy: "exothermic", badges: ["ionic", "precipitate"],
    explanation: "Calcium joined a carbonate group (one Carbon with three Oxygens)! In water this settles out as a white solid — a precipitate. It builds seashells, chalk, and marble!",
    industry: "Limestone for buildings, chalk, toothpaste, and antacid tablets.",
    everyday: "Eggshells, seashells, and classroom chalk are all calcium carbonate!",
    safety: "So safe it's in antacid tablets people chew for tummy aches.",
    funFact: "The White Cliffs of Dover are made of countless tiny sea-creature shells of CaCO₃!",
    celebrate: true,
    layout: { atoms: [{ sym: "Ca", x: -140, y: 0 }, { sym: "C", x: 10, y: 0 }, { sym: "O", x: 10, y: -95 }, { sym: "O", x: 95, y: 55 }, { sym: "O", x: -70, y: 60 }], bonds: [[0, 4, 1], [1, 2, 2], [1, 3, 1], [1, 4, 1]] } });

  M({ formula: "NaHCO₃", counts: { Na: 1, H: 1, C: 1, O: 3 }, name: "Sodium Bicarbonate", common: "Baking soda", iupac: "Sodium hydrogen carbonate",
    structural: "Na⁺ HCO₃⁻", reactionType: "Acid-base salt formation", bondType: "Ionic + covalent",
    functionalGroups: ["Bicarbonate ion (HCO₃⁻)"], energy: "exothermic", badges: ["ionic", "acidbase", "gas"],
    explanation: "You built BAKING SODA! Sodium plus a bicarbonate group. When it meets an acid (like vinegar), it fizzes and releases CO₂ bubbles!",
    industry: "Baking, fire extinguishers, and antacids.",
    everyday: "It makes cakes and cookies rise in the oven!",
    safety: "Safe enough to eat — it's in your kitchen right now.",
    funFact: "The classic volcano science project is baking soda + vinegar making CO₂ foam!",
    celebrate: true,
    layout: { atoms: [{ sym: "Na", x: -160, y: 0 }, { sym: "O", x: -70, y: 45 }, { sym: "C", x: 20, y: 0 }, { sym: "O", x: 20, y: -95 }, { sym: "O", x: 110, y: 45 }, { sym: "H", x: 185, y: 5 }], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1], [4, 5, 1]] } });

  M({ formula: "H₂SO₄", counts: { H: 2, S: 1, O: 4 }, name: "Sulfuric Acid", common: "Battery acid", iupac: "Sulfuric acid",
    structural: "H₂SO₄", reactionType: "Acid formation", bondType: "Polar covalent",
    functionalGroups: ["Two O—H acid groups"], energy: "exothermic", badges: ["covalent", "acidbase", "exothermic", "hydration"],
    explanation: "Sulfur in the middle, four Oxygens around it, two wearing Hydrogen hats — that's sulfuric acid, the king of industrial chemicals! It LOVES water and releases lots of heat when mixed.",
    industry: "Fertilizers, car batteries, metal processing — the #1 industrial chemical.",
    everyday: "Car batteries use it to store electricity!",
    safety: "Very corrosive — chemists always add acid TO water, never the reverse!",
    funFact: "The clouds of planet Venus are made of sulfuric acid droplets!",
    layout: { atoms: [{ sym: "S", x: 0, y: 0 }, { sym: "O", x: 0, y: -95 }, { sym: "O", x: 0, y: 95 }, { sym: "O", x: -95, y: 0 }, { sym: "O", x: 95, y: 0 }, { sym: "H", x: -175, y: 0 }, { sym: "H", x: 175, y: 0 }], bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1], [3, 5, 1], [4, 6, 1]] } });

  M({ formula: "HNO₃", counts: { H: 1, N: 1, O: 3 }, name: "Nitric Acid", common: "Nitric acid", iupac: "Nitric acid",
    structural: "HNO₃", reactionType: "Acid formation", bondType: "Polar covalent",
    functionalGroups: ["O—H acid group"], energy: "exothermic", badges: ["covalent", "acidbase", "oxidation"],
    explanation: "Nitrogen bonded three Oxygens, one holding a Hydrogen — a strong acid that's also a powerful oxidizer!",
    industry: "Makes fertilizers, dyes, and even rocket propellants.",
    everyday: "Helped grow the food on your plate via fertilizers.",
    safety: "Strong acid that stains skin yellow — strictly gloves-on chemistry.",
    funFact: "Nitric acid + hydrochloric acid = 'aqua regia', a mix that can dissolve GOLD!",
    layout: { atoms: [{ sym: "N", x: 0, y: 0 }, { sym: "O", x: -30, y: -95 }, { sym: "O", x: 85, y: 50 }, { sym: "O", x: -95, y: 45 }, { sym: "H", x: -175, y: 15 }], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1]] } });

  /* ============ organic — the stars! ============ */
  M({ formula: "CH₄", counts: { C: 1, H: 4 }, name: "Methane", common: "Natural gas", iupac: "Methane",
    structural: "CH₄", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: ["Alkane"], energy: "exothermic", badges: ["organic", "covalent", "gas", "combustion"],
    explanation: "You built METHANE — the simplest organic molecule! Carbon loves forming exactly FOUR bonds, and here it grabbed four Hydrogens. This is the very first step of Organic Chemistry!",
    industry: "Natural gas heats homes and powers stoves and power plants.",
    everyday: "If your kitchen has a gas stove, the blue flame is burning methane!",
    safety: "Flammable! Gas companies add a smelly chemical so leaks are easy to notice.",
    funFact: "Cows burp methane — a single cow can burp over 200 pounds of it a year!",
    celebrate: true, achievement: "first-hydrocarbon",
    layout: { atoms: [{ sym: "C", x: 0, y: 0 }, { sym: "H", x: 0, y: -95 }, { sym: "H", x: 0, y: 95 }, { sym: "H", x: -95, y: 0 }, { sym: "H", x: 95, y: 0 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] } });

  M({ formula: "C₂H₆", counts: { C: 2, H: 6 }, name: "Ethane", common: "Ethane", iupac: "Ethane",
    structural: "CH₃—CH₃", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: ["Alkane"], energy: "exothermic", badges: ["organic", "covalent", "gas", "combustion"],
    explanation: "TWO Carbons linked together, each finishing its four bonds with Hydrogens! Carbon-carbon chains like this are the backbone of all organic chemistry — you're building the chain!",
    industry: "Turned into ethylene to make plastics.",
    everyday: "A small part of the natural gas that heats homes.",
    safety: "Flammable gas, like its cousin methane.",
    funFact: "Ethane rains from the sky on Saturn's moon Titan — it has ethane lakes!",
    achievement: "chain-builder",
    layout: { atoms: [{ sym: "C", x: -50, y: 0 }, { sym: "C", x: 50, y: 0 }, { sym: "H", x: -130, y: 0 }, { sym: "H", x: -85, y: -80 }, { sym: "H", x: -85, y: 80 }, { sym: "H", x: 130, y: 0 }, { sym: "H", x: 85, y: -80 }, { sym: "H", x: 85, y: 80 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [1, 7, 1]] } });

  M({ formula: "C₃H₈", counts: { C: 3, H: 8 }, name: "Propane", common: "LPG / camping gas", iupac: "Propane",
    structural: "CH₃—CH₂—CH₃", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: ["Alkane"], energy: "exothermic", badges: ["organic", "covalent", "gas", "combustion"],
    explanation: "A THREE-carbon chain! Each carbon still makes exactly four bonds. Longer chains = bigger molecules = this is how organic chemistry builds everything from fuels to plastics!",
    industry: "Fuels barbecue grills, camping stoves, and rural home heating.",
    everyday: "The white tank under a barbecue grill is full of propane!",
    safety: "Stored squeezed into liquid form — treat tanks with respect.",
    funFact: "Propane turns to liquid easily when squeezed, so LOTS fits in one tank!",
    layout: { atoms: [{ sym: "C", x: -100, y: 20 }, { sym: "C", x: 0, y: -35 }, { sym: "C", x: 100, y: 20 }, { sym: "H", x: -180, y: -15 }, { sym: "H", x: -130, y: 100 }, { sym: "H", x: -75, y: -95 }, { sym: "H", x: 0, y: -120 }, { sym: "H", x: 75, y: -95 }, { sym: "H", x: 180, y: -15 }, { sym: "H", x: 130, y: 100 }, { sym: "H", x: 30, y: 90 }], bonds: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1], [2, 7, 1], [2, 8, 1], [2, 9, 1], [0, 10, 1]] } });

  M({ formula: "C₄H₁₀", counts: { C: 4, H: 10 }, name: "Butane", common: "Lighter fluid", iupac: "Butane",
    structural: "CH₃—CH₂—CH₂—CH₃", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: ["Alkane"], energy: "exothermic", badges: ["organic", "covalent", "gas", "combustion"],
    explanation: "A FOUR-carbon chain — you're a chain master now! Butane is the fuel inside pocket lighters. Notice the zigzag shape: real carbon chains bend just like this!",
    industry: "Lighters, aerosol sprays, and blended into fuels.",
    everyday: "Click a lighter — that little flame is burning butane!",
    safety: "Flammable! Lighters keep it safely sealed inside.",
    funFact: "Butane boils at just −1°C, so on a freezing day a lighter can refuse to light!",
    celebrate: true, achievement: "chain-master",
    layout: { atoms: [{ sym: "C", x: -150, y: 25 }, { sym: "C", x: -50, y: -30 }, { sym: "C", x: 50, y: 25 }, { sym: "C", x: 150, y: -30 }, { sym: "H", x: -230, y: -10 }, { sym: "H", x: -175, y: 105 }, { sym: "H", x: -125, y: -105 }, { sym: "H", x: -25, y: -110 }, { sym: "H", x: 25, y: 105 }, { sym: "H", x: 75, y: 105 }, { sym: "H", x: 230, y: 10 }, { sym: "H", x: 175, y: -110 }, { sym: "H", x: 125, y: -110 }, { sym: "H", x: -95, y: 100 }], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1], [2, 9, 1], [3, 10, 1], [3, 11, 1], [3, 12, 1], [0, 13, 1]] } });

  M({ formula: "C₂H₄", counts: { C: 2, H: 4 }, name: "Ethylene", common: "Ethylene", iupac: "Ethene",
    structural: "CH₂=CH₂", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: ["Alkene (C=C double bond)"], energy: "exothermic", badges: ["organic", "covalent", "gas", "polymer"],
    explanation: "Two Carbons formed a DOUBLE bond! With only four Hydrogens, the carbons share two pairs of electrons with each other. Double bonds make molecules reactive — ethylene loves to link into long chains (polymers)!",
    industry: "The world's most-made organic chemical — it becomes polyethylene plastic!",
    everyday: "Plastic bags and bottles started life as ethylene. It also ripens bananas!",
    safety: "Flammable gas; totally safe as the natural ripening signal in fruit.",
    funFact: "Put a ripe banana next to green ones — its ethylene gas ripens the others!",
    achievement: "double-bond",
    layout: { atoms: [{ sym: "C", x: -50, y: 0 }, { sym: "C", x: 50, y: 0 }, { sym: "H", x: -125, y: -65 }, { sym: "H", x: -125, y: 65 }, { sym: "H", x: 125, y: -65 }, { sym: "H", x: 125, y: 65 }], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]] } });

  M({ formula: "C₂H₂", counts: { C: 2, H: 2 }, name: "Acetylene", common: "Welding gas", iupac: "Ethyne",
    structural: "H—C≡C—H", reactionType: "Covalent bond formation", bondType: "Nonpolar covalent",
    functionalGroups: ["Alkyne (C≡C triple bond)"], energy: "exothermic", badges: ["organic", "covalent", "gas", "combustion"],
    explanation: "A TRIPLE bond between two Carbons — three shared pairs! All four atoms line up perfectly straight. All that stored energy makes acetylene burn incredibly hot.",
    industry: "Welding torches use it to cut and join metal.",
    everyday: "Metal fences and car frames may have been welded with acetylene!",
    safety: "Burns at over 3000°C — strictly for trained welders!",
    funFact: "An acetylene torch flame is hot enough to melt steel like butter!",
    layout: { atoms: [{ sym: "H", x: -150, y: 0 }, { sym: "C", x: -50, y: 0 }, { sym: "C", x: 50, y: 0 }, { sym: "H", x: 150, y: 0 }], bonds: [[0, 1, 1], [1, 2, 3], [2, 3, 1]] } });

  (function benzene() {
    const atoms = [], bonds = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 3 * i - Math.PI / 2;
      atoms.push({ sym: "C", x: Math.round(Math.cos(a) * 85), y: Math.round(Math.sin(a) * 85) });
    }
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 3 * i - Math.PI / 2;
      atoms.push({ sym: "H", x: Math.round(Math.cos(a) * 160), y: Math.round(Math.sin(a) * 160) });
    }
    for (let i = 0; i < 6; i++) {
      bonds.push([i, (i + 1) % 6, i % 2 === 0 ? 2 : 1]);
      bonds.push([i, i + 6, 1]);
    }
    M({ formula: "C₆H₆", counts: { C: 6, H: 6 }, name: "Benzene", common: "Benzene", iupac: "Benzene",
      structural: "C₆H₆ (hexagonal ring)", reactionType: "Aromatic ring formation", bondType: "Covalent (aromatic)",
      functionalGroups: ["Aromatic ring"], energy: "exothermic", badges: ["organic", "covalent"],
      explanation: "WOW — you built a RING! Six Carbons joined in a perfect hexagon with electrons shared around the whole loop. This 'aromatic ring' shape appears in medicines, dyes, and even your DNA!",
      industry: "The starting point for plastics, dyes, detergents, and medicines.",
      everyday: "Rings like this are hiding inside aspirin and vanilla flavoring!",
      safety: "Benzene itself is toxic — chemists use it only inside sealed equipment.",
      funFact: "Chemist August Kekulé said he dreamed of a snake biting its own tail — and woke up realizing benzene is a ring!",
      celebrate: true, achievement: "ring-maker",
      layout: { atoms: atoms, bonds: bonds } });
  })();

  M({ formula: "CH₃OH", counts: { C: 1, H: 4, O: 1 }, name: "Methanol", common: "Wood alcohol", iupac: "Methanol",
    structural: "CH₃—OH", reactionType: "Covalent bond formation", bondType: "Polar covalent",
    functionalGroups: ["Alcohol (—OH group)"], energy: "exothermic", badges: ["organic", "covalent", "combustion"],
    explanation: "Carbon with three Hydrogens PLUS an —OH group — your first ALCOHOL! The —OH (hydroxyl) group is a famous 'functional group': it changes how the whole molecule behaves.",
    industry: "Fuel for race cars and a building block for many chemicals.",
    everyday: "Windshield-washer fluid often contains methanol so it won't freeze.",
    safety: "Poisonous to drink — very different from the alcohol in beverages!",
    funFact: "Some race cars burn methanol because its flame is easier to put out with water!",
    achievement: "first-alcohol",
    layout: { atoms: [{ sym: "C", x: -55, y: 0 }, { sym: "O", x: 55, y: 0 }, { sym: "H", x: -55, y: -95 }, { sym: "H", x: -55, y: 95 }, { sym: "H", x: -145, y: 0 }, { sym: "H", x: 135, y: -60 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1]] } });

  M({ formula: "C₂H₅OH", counts: { C: 2, H: 6, O: 1 }, name: "Ethanol", common: "Alcohol", iupac: "Ethanol",
    structural: "CH₃—CH₂—OH", reactionType: "Fermentation / hydration of ethylene", bondType: "Polar covalent",
    functionalGroups: ["Alcohol (—OH group)"], energy: "exothermic", badges: ["organic", "covalent", "combustion", "hydration"],
    explanation: "A two-carbon chain wearing an —OH group — ETHANOL! Tiny yeast make it from sugar (fermentation). The —OH group lets it mix perfectly with water.",
    industry: "Hand sanitizer, fuel added to gasoline, and solvents.",
    everyday: "Hand sanitizer is mostly ethanol — that's what zaps the germs!",
    safety: "Kills germs on hands; only adults may drink beverages containing it.",
    funFact: "Brazil runs millions of cars on ethanol made from sugarcane!",
    celebrate: true, achievement: "first-alcohol",
    layout: { atoms: [{ sym: "C", x: -110, y: 0 }, { sym: "C", x: 0, y: 0 }, { sym: "O", x: 100, y: -20 }, { sym: "H", x: -190, y: 0 }, { sym: "H", x: -130, y: -90 }, { sym: "H", x: -130, y: 90 }, { sym: "H", x: 15, y: 95 }, { sym: "H", x: 15, y: -95 }, { sym: "H", x: 180, y: -60 }], bonds: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]] } });

  M({ formula: "CH₃COOH", counts: { C: 2, H: 4, O: 2 }, name: "Acetic Acid", common: "Vinegar", iupac: "Ethanoic acid",
    structural: "CH₃—COOH", reactionType: "Oxidation of ethanol", bondType: "Polar covalent",
    functionalGroups: ["Carboxylic acid (—COOH)"], energy: "exothermic", badges: ["organic", "covalent", "acidbase", "oxidation"],
    explanation: "You made the acid in VINEGAR! See the —COOH group: a carbon holding both a double-bonded Oxygen AND an —OH. That's a carboxylic acid — the 'sour' functional group of organic chemistry!",
    industry: "Food preservation, making plastics and glues.",
    everyday: "Salad dressing, pickles, and ketchup all get their tang from it!",
    safety: "Kitchen vinegar (5%) is food; pure 'glacial' acetic acid can burn.",
    funFact: "Vinegar is what you get when friendly bacteria 'eat' the alcohol in cider or wine!",
    celebrate: true, achievement: "acid-maker",
    layout: { atoms: [{ sym: "C", x: -110, y: 10 }, { sym: "C", x: 0, y: -30 }, { sym: "O", x: 10, y: -130 }, { sym: "O", x: 95, y: 30 }, { sym: "H", x: 175, y: -5 }, { sym: "H", x: -190, y: -30 }, { sym: "H", x: -130, y: 100 }, { sym: "H", x: -75, y: -70 }], bonds: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]] } });

  M({ formula: "C₃H₆O", counts: { C: 3, H: 6, O: 1 }, name: "Acetone", common: "Nail-polish remover", iupac: "Propan-2-one",
    structural: "CH₃—CO—CH₃", reactionType: "Covalent bond formation", bondType: "Polar covalent",
    functionalGroups: ["Ketone (C=O in the middle)"], energy: "exothermic", badges: ["organic", "covalent"],
    explanation: "Three carbons with a double-bonded Oxygen on the MIDDLE one — that's a KETONE! Acetone is a super-solvent: it dissolves things water can't touch.",
    industry: "Dissolves paints, glues, and makes plexiglass.",
    everyday: "The sharp smell of nail-polish remover is acetone!",
    safety: "Very flammable and dries out skin — use in airy rooms.",
    funFact: "Your own body makes tiny amounts of acetone when it burns fat for energy!",
    layout: { atoms: [{ sym: "C", x: 0, y: -10 }, { sym: "O", x: 0, y: -115 }, { sym: "C", x: -105, y: 45 }, { sym: "C", x: 105, y: 45 }, { sym: "H", x: -185, y: 0 }, { sym: "H", x: -130, y: 125 }, { sym: "H", x: -55, y: 115 }, { sym: "H", x: 185, y: 0 }, { sym: "H", x: 130, y: 125 }, { sym: "H", x: 55, y: 115 }], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [2, 4, 1], [2, 5, 1], [2, 6, 1], [3, 7, 1], [3, 8, 1], [3, 9, 1]] } });

  M({ formula: "HCHO", counts: { C: 1, H: 2, O: 1 }, name: "Formaldehyde", common: "Formalin (in water)", iupac: "Methanal",
    structural: "H—CHO", reactionType: "Oxidation of methanol", bondType: "Polar covalent",
    functionalGroups: ["Aldehyde (—CHO)"], energy: "exothermic", badges: ["organic", "covalent", "gas", "oxidation"],
    explanation: "One Carbon, a double-bonded Oxygen, and two Hydrogens — the simplest ALDEHYDE! The —CHO group sits at the END of a molecule, unlike a ketone which sits in the middle.",
    industry: "Makes glues for plywood and preserves biological specimens.",
    everyday: "Museum specimens in jars float in formaldehyde solution.",
    safety: "Strong-smelling and irritating — used in ventilated labs.",
    funFact: "Formaldehyde has even been detected floating in space between the stars!",
    layout: { atoms: [{ sym: "C", x: 0, y: 20 }, { sym: "O", x: 0, y: -85 }, { sym: "H", x: -85, y: 80 }, { sym: "H", x: 85, y: 80 }], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]] } });

  (function glucose() {
    /* simplified open-chain glucose: 6-carbon zigzag, C1 is the aldehyde end */
    const atoms = [
      { sym: "C", x: -250, y: 0 },   // C1 (CHO)
      { sym: "C", x: -150, y: -50 }, // C2
      { sym: "C", x: -50, y: 0 },    // C3
      { sym: "C", x: 50, y: -50 },   // C4
      { sym: "C", x: 150, y: 0 },    // C5
      { sym: "C", x: 250, y: -50 },  // C6
      { sym: "O", x: -320, y: -60 }, // =O on C1
      { sym: "H", x: -290, y: 80 },  // H on C1
      { sym: "O", x: -150, y: -150 }, { sym: "H", x: -95, y: -215 },  // OH on C2
      { sym: "O", x: -50, y: 105 }, { sym: "H", x: 5, y: 170 },       // OH on C3
      { sym: "O", x: 50, y: -150 }, { sym: "H", x: 105, y: -215 },    // OH on C4
      { sym: "O", x: 150, y: 105 }, { sym: "H", x: 205, y: 170 },     // OH on C5
      { sym: "O", x: 330, y: 0 }, { sym: "H", x: 400, y: -45 },       // OH on C6
      { sym: "H", x: -190, y: 40 },  // H on C2
      { sym: "H", x: -10, y: -90 },  // H on C3
      { sym: "H", x: 10, y: 40 },    // H on C4
      { sym: "H", x: 190, y: -90 },  // H on C5
      { sym: "H", x: 250, y: -145 }, { sym: "H", x: 310, y: -110 }    // 2 H on C6
    ];
    const bonds = [
      [0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1],
      [0, 6, 2], [0, 7, 1],
      [1, 8, 1], [8, 9, 1], [2, 10, 1], [10, 11, 1],
      [3, 12, 1], [12, 13, 1], [4, 14, 1], [14, 15, 1],
      [5, 16, 1], [16, 17, 1],
      [1, 18, 1], [2, 19, 1], [3, 20, 1], [4, 21, 1], [5, 22, 1], [5, 23, 1]
    ];
    M({ formula: "C₆H₁₂O₆", counts: { C: 6, H: 12, O: 6 }, name: "Glucose", common: "Blood sugar", iupac: "D-Glucose",
      structural: "C₆H₁₂O₆ (chain form)", reactionType: "Photosynthesis product", bondType: "Polar covalent",
      functionalGroups: ["Aldehyde (—CHO)", "Five alcohol (—OH) groups"], energy: "endothermic", badges: ["organic", "covalent", "endothermic", "catalyst"],
      explanation: "INCREDIBLE — you built GLUCOSE, the sugar that powers your whole body! Plants make it from CO₂ and water using sunlight energy (endothermic!). Count the —OH groups: five of them, plus an aldehyde!",
      industry: "Food and drinks, IV fluids in hospitals, and fermentation.",
      everyday: "Your brain is running on glucose RIGHT NOW as you read this!",
      safety: "It's sugar — sweet and safe, just brush your teeth!",
      funFact: "Photosynthesis makes about 150 billion tons of glucose worldwide every year!",
      celebrate: true, achievement: "sugar-wizard",
      layout: { atoms: atoms, bonds: bonds } });
  })();

  M({ formula: "CH₃NH₂", counts: { C: 1, H: 5, N: 1 }, name: "Methylamine", common: "Methylamine", iupac: "Methanamine",
    structural: "CH₃—NH₂", reactionType: "Covalent bond formation", bondType: "Polar covalent",
    functionalGroups: ["Amine (—NH₂ group)"], energy: "exothermic", badges: ["organic", "covalent", "gas"],
    explanation: "A carbon group attached to an —NH₂ group — your first AMINE! Amines are 'nitrogen cousins' of alcohols and they're the building blocks of proteins.",
    industry: "Making medicines, pesticides, and solvents.",
    everyday: "Amines are why fish smells like... fish!",
    safety: "Strong fishy-ammonia smell; industrial use only.",
    funFact: "The smell of old fish is amines escaping — lemon juice neutralizes them, which is why fish is served with lemon!",
    achievement: "amine-finder",
    layout: { atoms: [{ sym: "C", x: -60, y: 0 }, { sym: "N", x: 55, y: 0 }, { sym: "H", x: -60, y: -95 }, { sym: "H", x: -60, y: 95 }, { sym: "H", x: -150, y: 0 }, { sym: "H", x: 130, y: -60 }, { sym: "H", x: 130, y: 60 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1]] } });

  M({ formula: "C₂H₅NO₂", counts: { C: 2, H: 5, N: 1, O: 2 }, name: "Glycine", common: "Glycine (amino acid)", iupac: "Aminoacetic acid",
    structural: "H₂N—CH₂—COOH", reactionType: "Amino acid formation", bondType: "Polar covalent",
    functionalGroups: ["Amine (—NH₂)", "Carboxylic acid (—COOH)"], energy: "exothermic", badges: ["organic", "covalent", "polymer"],
    explanation: "You built an AMINO ACID — the LEGO brick of proteins! It has an amine group on one end and an acid group on the other. Amino acids chain together (polymerize!) to build every protein in your body!",
    industry: "Food flavoring, supplements, and medicine research.",
    everyday: "Your muscles, hair, and skin are proteins built from amino acids like this!",
    safety: "Completely safe — your body makes it every day.",
    funFact: "Glycine has been found on comets — amino acids exist in outer space!",
    celebrate: true, achievement: "life-builder",
    layout: { atoms: [{ sym: "N", x: -190, y: 0 }, { sym: "C", x: -80, y: -40 }, { sym: "C", x: 30, y: 10 }, { sym: "O", x: 40, y: -110 }, { sym: "O", x: 130, y: 70 }, { sym: "H", x: 215, y: 35 }, { sym: "H", x: -265, y: -55 }, { sym: "H", x: -240, y: 75 }, { sym: "H", x: -95, y: -140 }, { sym: "H", x: -110, y: 60 }], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1], [4, 5, 1], [0, 6, 1], [0, 7, 1], [1, 8, 1], [1, 9, 1]] } });

  M({ formula: "CH₃Cl", counts: { C: 1, H: 3, Cl: 1 }, name: "Chloromethane", common: "Methyl chloride", iupac: "Chloromethane",
    structural: "CH₃—Cl", reactionType: "Substitution (halogenation)", bondType: "Polar covalent",
    functionalGroups: ["Halide (C—Cl)"], energy: "exothermic", badges: ["organic", "covalent", "gas"],
    explanation: "Methane where one Hydrogen got SWAPPED for a Chlorine — a substitution reaction! Halogen atoms love to sneak into organic molecules this way.",
    industry: "Used to make silicone rubber for kitchen tools.",
    everyday: "Silicone spatulas and phone cases trace back to this molecule!",
    safety: "A gas handled in sealed industrial systems.",
    funFact: "Giant kelp in the ocean naturally makes chloromethane!",
    layout: { atoms: [{ sym: "C", x: -40, y: 0 }, { sym: "Cl", x: 70, y: 0 }, { sym: "H", x: -40, y: -95 }, { sym: "H", x: -40, y: 95 }, { sym: "H", x: -130, y: 0 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] } });

  M({ formula: "CCl₄", counts: { C: 1, Cl: 4 }, name: "Carbon Tetrachloride", common: "Carbon tet", iupac: "Tetrachloromethane",
    structural: "CCl₄", reactionType: "Full halogenation", bondType: "Polar covalent",
    functionalGroups: ["Halide (C—Cl ×4)"], energy: "exothermic", badges: ["organic", "covalent"],
    explanation: "ALL four of Carbon's bonds went to Chlorine atoms! Once a popular cleaning fluid, scientists later discovered it harms people and the ozone layer — proof that chemistry keeps learning!",
    industry: "Once used in dry cleaning and fire extinguishers; now mostly banned.",
    everyday: "Grandparents may remember its sweet smell at the dry cleaner's.",
    safety: "Toxic — a molecule scientists chose to retire. Science updates itself!",
    funFact: "Banning chemicals like this helped the ozone hole start healing — a real science success story!",
    layout: { atoms: [{ sym: "C", x: 0, y: 0 }, { sym: "Cl", x: 0, y: -105 }, { sym: "Cl", x: 0, y: 105 }, { sym: "Cl", x: -105, y: 0 }, { sym: "Cl", x: 105, y: 0 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] } });

  /* ============ metal compounds ============ */
  M({ formula: "MgO", counts: { Mg: 1, O: 1 }, name: "Magnesium Oxide", common: "Magnesia", iupac: "Magnesium oxide",
    structural: "Mg²⁺ O²⁻", reactionType: "Combustion of magnesium", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "exothermic", "combustion"],
    explanation: "Magnesium gave two electrons to Oxygen! When magnesium burns in oxygen it makes a blinding white light and leaves this white powder.",
    industry: "Fireproof bricks for furnaces and antacid medicine.",
    everyday: "Some tummy-ache medicines are 'milk of magnesia' — this molecule with water!",
    safety: "The powder is safe; burning magnesium is so bright it can hurt eyes.",
    funFact: "Old camera flashes worked by burning magnesium in a bulb!",
    layout: dia("Mg", "O", 1) });

  M({ formula: "MgCl₂", counts: { Mg: 1, Cl: 2 }, name: "Magnesium Chloride", common: "Magnesium chloride", iupac: "Magnesium chloride",
    structural: "Cl⁻ Mg²⁺ Cl⁻", reactionType: "Ionic bond formation", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "exothermic"],
    explanation: "Magnesium gave one electron to EACH of two Chlorines — that's why the formula is MgCl₂! Metals from column 2 always grab two partners like this.",
    industry: "De-ices roads and helps make tofu!",
    everyday: "Sprinkled on icy roads in winter so cars don't slip.",
    safety: "Safe — it's even used in food and bath salts.",
    funFact: "Sea water is full of magnesium chloride — that's partly why it tastes bitter!",
    layout: { atoms: [{ sym: "Cl", x: -100, y: 0 }, { sym: "Mg", x: 0, y: 0 }, { sym: "Cl", x: 100, y: 0 }], bonds: [[0, 1, 1], [1, 2, 1]] } });

  M({ formula: "ZnO", counts: { Zn: 1, O: 1 }, name: "Zinc Oxide", common: "Zinc white", iupac: "Zinc oxide",
    structural: "Zn²⁺ O²⁻", reactionType: "Oxidation of zinc", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "oxidation"],
    explanation: "Zinc and Oxygen made a white powder you've probably worn! Zinc oxide blocks the sun's rays, so it's the white cream in sunscreen.",
    industry: "Sunscreen, baby powder, rubber, and paint.",
    everyday: "The white sunscreen stripe on a lifeguard's nose is zinc oxide!",
    safety: "So gentle it's used in diaper rash cream.",
    funFact: "Zinc oxide sunscreen works like millions of tiny mirrors bouncing sunlight away!",
    layout: dia("Zn", "O", 1) });

  M({ formula: "ZnCl₂", counts: { Zn: 1, Cl: 2 }, name: "Zinc Chloride", common: "Zinc chloride", iupac: "Zinc chloride",
    structural: "Cl⁻ Zn²⁺ Cl⁻", reactionType: "Metal + acid reaction", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "exothermic"],
    explanation: "Zinc bonded two Chlorines! You get this when zinc metal dissolves in hydrochloric acid — with hydrogen gas bubbling away.",
    industry: "Soldering, batteries, and preserving wood.",
    everyday: "Helps solder hold the wires together inside your gadgets.",
    safety: "Lab chemical — not for touching or tasting.",
    funFact: "Smoke machines in theaters once used zinc chloride to make fake fog!",
    layout: { atoms: [{ sym: "Cl", x: -100, y: 0 }, { sym: "Zn", x: 0, y: 0 }, { sym: "Cl", x: 100, y: 0 }], bonds: [[0, 1, 1], [1, 2, 1]] } });

  M({ formula: "CuO", counts: { Cu: 1, O: 1 }, name: "Copper Oxide", common: "Black copper oxide", iupac: "Copper(II) oxide",
    structural: "Cu²⁺ O²⁻", reactionType: "Oxidation of copper", bondType: "Ionic",
    functionalGroups: [], energy: "exothermic", badges: ["ionic", "oxidation"],
    explanation: "Copper met Oxygen and turned black! This is why shiny copper pans slowly darken — the surface atoms grab oxygen from the air.",
    industry: "Ceramic glazes, batteries, and pigments.",
    everyday: "The dark layer on an old copper coin is copper oxide.",
    safety: "Fine as a solid; don't breathe the dust.",
    funFact: "The Statue of Liberty turned green because its copper skin reacted with air — chemistry in slow motion over 30 years!",
    layout: dia("Cu", "O", 1) });

  M({ formula: "C₂H₄Cl₂", counts: { C: 2, H: 4, Cl: 2 }, name: "1,2-Dichloroethane", common: "Ethylene dichloride", iupac: "1,2-Dichloroethane",
    structural: "ClCH₂—CH₂Cl", reactionType: "Addition (alkene + halogen)", bondType: "Polar covalent",
    functionalGroups: ["Halide (C—Cl ×2)"], energy: "exothermic", badges: ["organic", "covalent", "exothermic"],
    explanation: "Ethylene's double bond OPENED UP and grabbed one Chlorine on each side — an ADDITION reaction! Double bonds are like stored energy: they love to open and welcome new atoms.",
    industry: "The main ingredient for making PVC plastic pipes.",
    everyday: "Water pipes and window frames made of PVC started as this molecule!",
    safety: "Industrial chemical — made and used inside sealed equipment.",
    funFact: "Almost all of the world's dichloroethane becomes PVC — one of the most-used plastics ever!",
    layout: { atoms: [{ sym: "C", x: -55, y: 0 }, { sym: "C", x: 55, y: 0 }, { sym: "Cl", x: -140, y: -75 }, { sym: "Cl", x: 140, y: -75 }, { sym: "H", x: -140, y: 75 }, { sym: "H", x: -55, y: -105 }, { sym: "H", x: 140, y: 75 }, { sym: "H", x: 55, y: 105 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 4, 1], [0, 5, 1], [1, 3, 1], [1, 6, 1], [1, 7, 1]] } });

  M({ formula: "NH₄Cl", counts: { N: 1, H: 4, Cl: 1 }, name: "Ammonium Chloride", common: "Sal ammoniac", iupac: "Ammonium chloride",
    structural: "NH₄⁺ Cl⁻", reactionType: "Acid–base combination", bondType: "Ionic + covalent",
    functionalGroups: ["Ammonium ion (NH₄⁺)"], energy: "exothermic", badges: ["ionic", "acidbase", "precipitate"],
    explanation: "Ammonia gas met hydrogen chloride gas and — POOF — white smoke! The NH₃ caught an extra H⁺ to become NH₄⁺, and Cl⁻ stuck to it. Two invisible gases making visible smoke is a classic magic trick of chemistry!",
    industry: "Batteries, fertilizer, and salty licorice candy!",
    everyday: "In some countries, 'salmiak' salty licorice is flavored with it!",
    safety: "Safe in tiny food amounts; the smoke tickles your nose.",
    funFact: "Two clear gases meet in mid-air and make white smoke without any fire — chemists love showing this one off!",
    layout: { atoms: [{ sym: "N", x: -40, y: 0 }, { sym: "H", x: -40, y: -100 }, { sym: "H", x: -40, y: 100 }, { sym: "H", x: -135, y: 55 }, { sym: "H", x: -135, y: -55 }, { sym: "Cl", x: 105, y: 0 }], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]] } });

  M({ formula: "Ca(OH)₂", counts: { Ca: 1, O: 2, H: 2 }, name: "Calcium Hydroxide", common: "Slaked lime", iupac: "Calcium hydroxide",
    structural: "HO—Ca—OH", reactionType: "Hydration of quicklime", bondType: "Ionic + covalent",
    functionalGroups: ["Hydroxide ions (OH⁻ ×2)"], energy: "exothermic", badges: ["ionic", "acidbase", "exothermic", "hydration"],
    explanation: "Quicklime (CaO) drank a water molecule and got HOT — this is called slaking! The result is a strong base used since ancient Roman times to make mortar for buildings.",
    industry: "Cement, mortar, whitewash paint, and cleaning drinking water.",
    everyday: "The Colosseum in Rome is still standing thanks to lime mortar!",
    safety: "A strong base — builders wear gloves when mixing mortar.",
    funFact: "Romans mixed slaked lime with volcanic ash to invent concrete 2000 years ago — some of it is STILL solid today!",
    layout: { atoms: [{ sym: "H", x: -195, y: 0 }, { sym: "O", x: -100, y: 0 }, { sym: "Ca", x: 0, y: 0 }, { sym: "O", x: 100, y: 0 }, { sym: "H", x: 195, y: 0 }], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1]] } });

  /* ============ reaction rules: total atom counts -> real balanced reaction ============
     When the jar's atoms match a rule (exactly, or as a subset with stable
     bystanders), the REACTANTS form first, then morph into the products with
     the balanced equation. `reactants` lists reactant molecules by canonical
     key — atoms not covered by them (lone metals like Na, Zn) stay loose. */
  const REACTIONS = {};
  function R(def) { REACTIONS[canonicalOf(def.counts)] = def; }

  R({ counts: { H: 4, O: 2 },
    equation: "2 H₂ + O₂ → 2 H₂O",
    reactants: ["H2", "H2", "O2"],
    products: ["H2O1", "H2O1"],
    name: "Hydrogen combustion",
    type: "Combustion / synthesis",
    badges: ["combustion", "exothermic", "covalent"],
    note: "Hydrogen and Oxygen react with a squeaky POP! Two H₂ molecules join one O₂ to make two waters. This powers real rockets!" });

  R({ counts: { C: 1, H: 4, O: 4 },
    equation: "CH₄ + 2 O₂ → CO₂ + 2 H₂O",
    products: ["C1O2", "H2O1", "H2O1"],
    name: "Methane combustion",
    type: "Combustion",
    badges: ["combustion", "exothermic", "gas"],
    note: "Methane burned in oxygen — the blue flame of a gas stove! Every carbon grabs two oxygens, every four hydrogens grab one. Perfectly balanced." });

  R({ counts: { C: 3, H: 8, O: 10 },
    equation: "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O",
    products: ["C1O2", "C1O2", "C1O2", "H2O1", "H2O1", "H2O1", "H2O1"],
    name: "Propane combustion",
    type: "Combustion",
    badges: ["combustion", "exothermic", "gas"],
    note: "Propane burning — a barbecue grill in action! One propane needs FIVE oxygen molecules to burn completely." });

  R({ counts: { C: 2, H: 6, O: 7 },
    equation: "C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O",
    products: ["C1O2", "C1O2", "H2O1", "H2O1", "H2O1"],
    name: "Ethanol combustion",
    type: "Combustion",
    badges: ["combustion", "exothermic", "gas"],
    note: "Ethanol burns clean — this is why some cars can run on alcohol fuel!" });

  R({ counts: { C: 1, H: 4, Cl: 2 },
    equation: "CH₄ + Cl₂ → CH₃Cl + HCl",
    products: ["C1Cl1H3", "Cl1H1"],
    name: "Chlorination of methane",
    type: "Substitution (halogenation)",
    badges: ["organic", "covalent", "catalyst"],
    note: "A SUBSTITUTION reaction! One Chlorine kicked a Hydrogen off methane and took its place. The pushed-out Hydrogen grabbed the other Chlorine. In real labs, sunlight kick-starts this swap!" });

  R({ counts: { N: 2, H: 6 },
    equation: "N₂ + 3 H₂ → 2 NH₃",
    products: ["H3N1", "H3N1"],
    name: "Haber process",
    type: "Synthesis (reversible, catalyzed)",
    badges: ["catalyst", "reversible", "exothermic", "covalent"],
    note: "The famous Haber process! Nitrogen's super-strong triple bond gets broken with heat, pressure, and an iron catalyst — making the ammonia that fertilizes the world's farms." });

  R({ counts: { Na: 2, Cl: 2 },
    equation: "2 Na + Cl₂ → 2 NaCl",
    products: ["Cl1Na1", "Cl1Na1"],
    name: "Sodium meets chlorine",
    type: "Ionic synthesis",
    badges: ["ionic", "exothermic"],
    note: "A dramatic reaction! Each Sodium hands its spare electron to a Chlorine — flash of light, burst of heat, and out comes... table salt." });

  R({ counts: { Na: 1, Cl: 1, H: 2, O: 1 },
    equation: "NaOH + HCl → NaCl + H₂O",
    products: ["Cl1Na1", "H2O1"],
    name: "Neutralization",
    type: "Acid–base neutralization",
    badges: ["acidbase", "exothermic", "ionic"],
    note: "An acid met a base and they CANCELLED each other out! The H⁺ from the acid and the OH⁻ from the base made water, and the leftovers made salt. That's neutralization!" });

  R({ counts: { Mg: 2, O: 2 },
    equation: "2 Mg + O₂ → 2 MgO",
    products: ["Mg1O1", "Mg1O1"],
    name: "Burning magnesium",
    type: "Combustion / oxidation",
    badges: ["combustion", "oxidation", "exothermic", "ionic"],
    note: "Magnesium burns with a light so bright you shouldn't stare at it! Each metal atom gives two electrons to an oxygen." });

  R({ counts: { Zn: 1, H: 2, Cl: 2 },
    equation: "Zn + 2 HCl → ZnCl₂ + H₂",
    products: ["Cl2Zn1", "H2"],
    name: "Zinc meets acid",
    type: "Single displacement",
    badges: ["gas", "exothermic", "ionic"],
    note: "Zinc PUSHED the hydrogen out of the acid and took its place — a displacement reaction! Watch the hydrogen gas fizz away as bubbles. This is a classic school-lab experiment." });

  /* ============ near-miss fragment hints (canonical key -> teaching text) ============ */
  const FRAGMENTS = {
    "C1": "You placed <span class='hl'>Carbon</span> — the star of Organic Chemistry! Carbon loves forming <span class='hl'>four bonds</span>. Try adding 4 Hydrogens to build methane, or press <b>+</b> to grow a carbon chain!",
    "C1O1_note": "Carbon + Oxygen can form Carbon Monoxide (CO) or Carbon Dioxide (CO₂) depending on how much Oxygen is present.",
    "H1": "One <span class='hl'>Hydrogen</span> — the smallest atom of all! It only needs ONE friend. Add another Hydrogen to make H₂, or bring in Carbon or Oxygen!",
    "O1": "One <span class='hl'>Oxygen</span> — it wants TWO bonds. Add another Oxygen for O₂ (the air you breathe) or two Hydrogens for water!",
    "N1": "One <span class='hl'>Nitrogen</span> — it likes THREE bonds. Add another Nitrogen for N₂, or three Hydrogens for ammonia!",
    "C2": "TWO Carbons — a chain is starting! Carbon chains are the backbone of organic chemistry. Add Hydrogens: 6 makes ethane, 4 makes ethylene (double bond!), 2 makes acetylene (triple bond!)",
    "C3": "THREE Carbons in the jar! Add 8 Hydrogens to build propane — barbecue fuel!",
    "C4": "FOUR Carbons! Add 10 Hydrogens for butane — the fuel inside lighters!",
    "C6": "SIX Carbons... interesting! Add 6 Hydrogens and something magical happens — a RING called benzene!",
    "C1H1": "Carbon and Hydrogen — the two best friends of organic chemistry! Carbon wants 4 bonds total. Add 3 more Hydrogens for methane!",
    "H1O1": "Hydrogen and Oxygen like each other! Add one more Hydrogen and you'll make the most famous molecule on Earth...",
    "C1H2": "Getting closer! Carbon has room for more. Two more Hydrogens = methane!",
    "C1H3": "SO close! Carbon wants exactly four bonds — just ONE more Hydrogen for methane! (Or add Chlorine for chloromethane!)",
    "Na1": "Sodium — a wild metal that explodes in water! It really wants to GIVE AWAY one electron. Chlorine would love to take it...",
    "Cl1": "Chlorine — it really wants ONE more electron. Sodium would happily give one (making salt!), or Hydrogen can share (making acid!)."
  };

  window.CHEM = window.CHEM || {};
  window.CHEM.MOLECULES = MOLECULES;
  window.CHEM.REACTIONS = REACTIONS;
  window.CHEM.FRAGMENTS = FRAGMENTS;
  window.CHEM.canonicalOf = canonicalOf;
})();
