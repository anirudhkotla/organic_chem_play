/* effects.js — canvas particle systems for reaction animations.
   rAF loop only runs while particles/emitters are alive. window.CHEM.effects. */
(function () {
  "use strict";

  let canvas, ctx, W = 0, H = 0, dpr = 1;
  let particles = [];
  let emitters = [];
  let running = false;

  function init(canvasEl) {
    canvas = canvasEl;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
  }

  function resize() {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1;
    W = r.width; H = r.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function spawn(p) {
    particles.push(Object.assign({
      x: W / 2, y: H / 2, vx: 0, vy: 0, ax: 0, ay: 0,
      life: 1, decay: 0.016, size: 5, color: "#fff", alpha: 1,
      kind: "dot", wobble: 0, glyph: ""
    }, p));
  }

  /* emitter: { duration, rate (particles/frame), make(cx,cy) } */
  function addEmitter(e) {
    emitters.push(Object.assign({ t: 0, duration: 120, rate: 2 }, e));
    start();
  }

  function start() {
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function tick() {
    if (!ctx) { running = false; return; }
    ctx.clearRect(0, 0, W, H);

    for (let i = emitters.length - 1; i >= 0; i--) {
      const e = emitters[i];
      for (let n = 0; n < e.rate; n++) e.make();
      e.t++;
      if (e.t >= e.duration) emitters.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx += p.ax; p.vy += p.ay;
      p.x += p.vx; p.y += p.vy;
      if (p.wobble) p.x += Math.sin(p.life * 20 + i) * p.wobble;
      if (p.attract) { // pull toward a point (endothermic inflow)
        p.vx += (p.attract.x - p.x) * 0.004;
        p.vy += (p.attract.y - p.y) * 0.004;
      }
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      draw(p);
    }

    if (particles.length || emitters.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  function draw(p) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * p.alpha));
    if (p.kind === "glyph") {
      ctx.font = (p.size * 3) + "px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, p.x, p.y);
    } else if (p.kind === "bubble") {
      ctx.strokeStyle = p.color; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha *= 0.35;
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(p.x - p.size * 0.3, p.y - p.size * 0.3, p.size * 0.3, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === "glow") {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      g.addColorStop(0, p.color); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === "flame") {
      const g = ctx.createRadialGradient(p.x, p.y + p.size * 0.4, 1, p.x, p.y, p.size);
      g.addColorStop(0, "#fff3b0"); g.addColorStop(0.5, p.color); g.addColorStop(1, "rgba(255,120,50,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size * 0.62, p.size, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === "star") {
      // 4-point sparkle
      ctx.fillStyle = p.color;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.life * 3);
      ctx.beginPath();
      const s = p.size;
      ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.fill();
      ctx.restore();
    } else if (p.kind === "drop") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - p.size * 1.3);
      ctx.quadraticCurveTo(p.x + p.size, p.y - p.size * 0.1, p.x + p.size * 0.9, p.y + p.size * 0.4);
      ctx.arc(p.x, p.y + p.size * 0.4, p.size * 0.9, 0, Math.PI, false);
      ctx.quadraticCurveTo(p.x - p.size, p.y - p.size * 0.1, p.x, p.y - p.size * 1.3);
      ctx.fill();
    } else if (p.kind === "confetti") {
      ctx.fillStyle = p.color;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.life * 12 + p.size);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    } else { // dot
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- effect recipes (cx, cy = reaction center in canvas coords) ---------- */
  const RECIPES = {
    exothermic: function (cx, cy) {
      addEmitter({ duration: 110, rate: 3, make: function () {
        const a = rand(0, Math.PI * 2), sp = rand(0.6, 2.4);
        spawn({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.4,
          kind: "glow", size: rand(6, 16), decay: 0.02,
          color: ["rgba(255,140,60,0.85)", "rgba(255,90,60,0.8)", "rgba(255,190,80,0.85)"][Math.floor(rand(0, 3))] });
      } });
    },
    endothermic: function (cx, cy) {
      addEmitter({ duration: 110, rate: 3, make: function () {
        const a = rand(0, Math.PI * 2), r = rand(100, Math.max(140, W * 0.4));
        spawn({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
          kind: "glow", size: rand(5, 12), decay: 0.015,
          attract: { x: cx, y: cy },
          color: ["rgba(90,160,255,0.8)", "rgba(140,210,255,0.8)", "rgba(180,235,255,0.85)"][Math.floor(rand(0, 3))] });
      } });
    },
    gas: function (cx, cy) {
      addEmitter({ duration: 150, rate: 1, make: function () {
        spawn({ x: rand(cx - 90, cx + 90), y: H - rand(6, H * 0.22),
          vy: rand(-1.4, -0.7), wobble: 0.5,
          kind: "bubble", size: rand(3, 9), decay: 0.008, color: "rgba(160,215,255,0.9)" });
      } });
    },
    precipitate: function (cx, cy) {
      addEmitter({ duration: 130, rate: 1, make: function () {
        spawn({ x: rand(cx - 110, cx + 110), y: rand(cy - 40, cy + 40),
          vy: rand(0.5, 1.1), ay: 0.012, wobble: 0.3,
          kind: "dot", size: rand(2, 4.5), decay: 0.007,
          color: ["#e8e2d0", "#d9d2ba", "#f2eee0"][Math.floor(rand(0, 3))] });
      } });
    },
    combustion: function (cx, cy) {
      addEmitter({ duration: 100, rate: 2, make: function () {
        spawn({ x: rand(cx - 45, cx + 45), y: rand(cy - 10, cy + 30),
          vy: rand(-1.6, -0.8), kind: "flame", size: rand(9, 20), decay: 0.024,
          color: ["#ffb347", "#ff8c42", "#ffd166"][Math.floor(rand(0, 3))] });
      } });
    },
    oxidation: function (cx, cy) {
      addEmitter({ duration: 100, rate: 2, make: function () {
        const a = rand(0, Math.PI * 2), r = rand(50, 110);
        spawn({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
          vx: -Math.sin(a) * 1.2, vy: Math.cos(a) * 1.2,
          kind: "glow", size: rand(5, 10), decay: 0.02, color: "rgba(255,110,70,0.85)" });
      } });
    },
    reduction: function (cx, cy) {
      addEmitter({ duration: 90, rate: 2, make: function () {
        const a = rand(0, Math.PI * 2), sp = rand(1, 3);
        spawn({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          kind: "star", size: rand(3, 6), decay: 0.03, color: "#ffd93f" });
      } });
    },
    ionic: function (cx, cy) {
      addEmitter({ duration: 90, rate: 1, make: function () {
        const plus = Math.random() > 0.5;
        spawn({ x: rand(cx - 90, cx + 90), y: rand(cy - 60, cy + 60),
          vy: rand(-0.6, -0.2), kind: "glyph", glyph: plus ? "＋" : "−",
          size: rand(4, 7), decay: 0.02, color: plus ? "#ff8ab5" : "#59a8e8" });
      } });
    },
    covalent: function (cx, cy) {
      addEmitter({ duration: 70, rate: 1, make: function () {
        const a = rand(0, Math.PI * 2), r = rand(40, 90);
        spawn({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
          kind: "star", size: rand(4, 7), decay: 0.024, color: "#b39dff" });
      } });
    },
    organic: function (cx, cy) {
      addEmitter({ duration: 80, rate: 1, make: function () {
        spawn({ x: rand(cx - 100, cx + 100), y: rand(cy - 70, cy + 70),
          vy: rand(-0.5, -0.2), wobble: 0.4,
          kind: "dot", size: rand(2.5, 5), decay: 0.018, color: "rgba(110,200,90,0.85)" });
      } });
    },
    polymer: function (cx, cy) {
      addEmitter({ duration: 90, rate: 1, make: function () {
        spawn({ x: cx - 130 + (particles.length % 9) * 30, y: cy + rand(-8, 8),
          kind: "confetti", size: 9, decay: 0.016, color: "#8a6bf0" });
      } });
    },
    acidbase: function (cx, cy) {
      addEmitter({ duration: 100, rate: 2, make: function () {
        const fromLeft = Math.random() > 0.5;
        spawn({ x: fromLeft ? rand(0, 40) : rand(W - 40, W), y: rand(cy - 50, cy + 60),
          vx: fromLeft ? rand(1.4, 2.4) : rand(-2.4, -1.4), wobble: 0.6,
          kind: "glow", size: rand(6, 13), decay: 0.014,
          color: fromLeft ? "rgba(255,138,181,0.75)" : "rgba(120,190,255,0.75)" });
      } });
    },
    hydration: function (cx, cy) {
      addEmitter({ duration: 80, rate: 1, make: function () {
        const a = rand(0, Math.PI * 2), r = rand(90, 150);
        spawn({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
          attract: { x: cx, y: cy }, kind: "drop",
          size: rand(4, 6), decay: 0.018, color: "rgba(90,160,230,0.85)" });
      } });
    },
    catalyst: function (cx, cy) {
      addEmitter({ duration: 80, rate: 1, make: function () {
        const a = rand(0, Math.PI * 2), r = rand(60, 100);
        spawn({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
          kind: "star", size: rand(4, 8), decay: 0.026, color: "#ffd166" });
      } });
    },
    reversible: function (cx, cy) {
      addEmitter({ duration: 70, rate: 0.5, make: function () {
        if (Math.random() > 0.5) return;
        spawn({ x: rand(cx - 80, cx + 80), y: rand(cy - 60, cy + 60),
          kind: "glow", size: 8, decay: 0.02, color: "rgba(138,107,240,0.6)" });
      } });
    },
    hydrolysis: function (cx, cy) { RECIPES.hydration(cx, cy); }
  };

  function play(badges, cx, cy) {
    if (cx == null) { cx = W / 2; cy = H / 2 - H * 0.06; }
    (badges || []).forEach(function (b) {
      if (RECIPES[b]) RECIPES[b](cx, cy);
    });
  }

  function celebrate() {
    addEmitter({ duration: 60, rate: 5, make: function () {
      spawn({ x: rand(0, W), y: -10, vy: rand(1.5, 3.5), vx: rand(-0.8, 0.8), ay: 0.02,
        kind: "confetti", size: rand(6, 12), decay: 0.007,
        color: ["#ff8ab5", "#8a6bf0", "#7ed957", "#ffd166", "#59c1ff", "#ff8a5c"][Math.floor(rand(0, 6))] });
    } });
  }

  window.CHEM = window.CHEM || {};
  window.CHEM.effects = { init: init, play: play, celebrate: celebrate, resize: resize };
})();
