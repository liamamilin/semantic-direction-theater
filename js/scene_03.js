// #03 认定 (Ascription — 32 Zero-Text 3-Act Mime Animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["认定"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "be none other than" || en === "turn out to be") {
      setTimeout(() => {
        if (eng.fx.en === en) {
          eng.shake = 5;
          eng.spawnParticles(300, 152, "#fde047", 22, 3.6);
        }
      }, 720);
    } else if (en === "spell") {
      setTimeout(() => {
        if (eng.fx.en === "spell") {
          eng.shake = 7;
          eng.spawnParticles(300, 165, "#ef4444", 20, 3.8);
        }
      }, 1150);
    } else if (en === "be one and the same") {
      setTimeout(() => {
        if (eng.fx.en === "be one and the same") eng.spawnParticles(300, 166, "#fde047", 24, 3.4);
      }, 1250);
    }
  };

  function drawGear(ctx, x, y, r, teeth, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < teeth; i++) {
      const a = (i * Math.PI * 2) / teeth;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (r - 1), Math.sin(a) * (r - 1));
      ctx.lineTo(Math.cos(a) * (r + 8), Math.sin(a) * (r + 8));
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHeartIcon(ctx, x, y, s = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#f43f5e";
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-18, 0, -18, -14, -7, -14);
    ctx.bezierCurveTo(-2, -14, 0, -9, 0, -6);
    ctx.bezierCurveTo(0, -9, 2, -14, 7, -14);
    ctx.bezierCurveTo(18, -14, 18, 0, 0, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  window.SCENE_RENDERERS["认定"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const fx = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.3));
    const bob = Math.sin(eng.t * 4) * 4;

    // ==================== 1. 等同 (identity — 5) ====================
    if (dir === "等同") {
      if (fx === "be (=)") {
        eng.drawFlame(195, 168 + bob, 0.92, 0.92, 1, { mood: "happy" });
        eng.drawFlame(405, 168 + bob, 0.92, 0.92, eng.clamp01(p * 1.8), { mood: "happy" });
        const eqP = eng.easeOutBack(eng.clamp01((p - 0.18) / 0.35));
        if (eqP > 0) {
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.roundRect(300 - 20 * eqP, 152, 40 * eqP, 6, 3); ctx.fill();
          ctx.beginPath(); ctx.roundRect(300 - 20 * eqP, 168, 40 * eqP, 6, 3); ctx.fill();
        }
      } else if (fx === "be identical with") {
        // Crystal mirror axis with perfectly mirrored twin motions
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(300, 62); ctx.lineTo(300, 206); ctx.stroke();
        P.drawRipple(ctx, 300, 164, 12 + ((eng.t * 36) % 36), "56,189,248", 0.35, 1.5);
        eng.drawFlame(215, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(385, 168 + bob, -0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
      } else if (fx === "be the same as") {
        eng.drawFlame(195, 168 + bob, 0.9, 0.9, 1, { mood: "happy" });
        eng.drawFlame(405, 168 + bob, 0.9, 0.9, 1, { mood: "happy" });
        const arcP = eng.easeOutCubic(eng.clamp01((p - 0.12) / 0.45));
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(195, 112); ctx.quadraticCurveTo(300, 56, 195 + 210 * arcP, 112); ctx.stroke();
        if (arcP > 0.85) P.drawStar(ctx, 300, 84, 13 * eng.easeOutBack((arcP - 0.85) / 0.15), eng.t * 1.5, "#4ade80", 1);
      } else if (fx === "be one and the same") {
        // Two flames slide smoothly together & fuse into one radiant gold flame
        const merge = eng.easeInOutSine(eng.clamp01((p - 0.12) / 0.45));
        const dx = (1 - merge) * 120;
        if (merge < 0.96) {
          eng.drawFlame(300 - dx, 168 + bob, 0.9, 0.9, 0.85, { mood: "happy" });
          eng.drawFlame(300 + dx, 168 + bob, 0.9, 0.9, 0.85, { mood: "happy" });
        } else {
          const ap = eng.clamp01((p - 0.57) / 0.43);
          const pop = eng.easeOutBack(eng.clamp01(ap * 2.2));
          eng.drawFlame(300, 168 + bob, 0.95 + pop * 0.18, 0.95 + pop * 0.18, 1, { mood: "happy", color: "gold" });
          P.drawRipple(ctx, 300, 164, 24 + ap * 85, "253,224,71", 1 - ap, 2.5);
        }
      } else {
        // be none other than — Spotlight hits -> Dark mystery mask flies off -> Radiant gold identity revealed
        const lift = eng.easeOutCubic(eng.clamp01((p - 0.28) / 0.32));
        if (p > 0.24) P.drawSpotlight(ctx, 300, 56, 175, 0.24, "253,224,71", eng.t);
        eng.drawFlame(300, 168 + bob, 1.04, 1.04, 1, { mood: p > 0.3 ? "happy" : "calm", color: p > 0.28 ? "gold" : "orange" });
        if (lift < 1) {
          ctx.save();
          ctx.translate(300 + lift * 45, 160 - lift * 105);
          ctx.rotate(lift * 0.9);
          ctx.globalAlpha = 1 - lift;
          ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(-24, -20, 48, 34, 14); ctx.fill(); ctx.stroke();
          // Eye slits on mask
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.ellipse(-9, -4, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(9, -4, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
      return;
    }

    // ==================== 2. 归类 (classification — 5) ====================
    if (dir === "归类") {
      if (fx === "be (a)") {
        // Soft blue category frame holding subtle peers + flame inside
        ctx.fillStyle = "rgba(56,189,248,0.08)";
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(195, 108, 210, 96, 16); ctx.fill(); ctx.stroke();
        eng.drawFlame(240, 176, 0.58, 0.58, 0.35);
        eng.drawFlame(360, 176, 0.58, 0.58, 0.35);
        eng.drawFlame(300, 170 + bob * 0.5, 0.88, 0.88, 1, { mood: "happy" });
      } else if (fx === "count as") {
        // Flame hops onto counter pad -> 3rd LED indicator lights up bright green!
        const hop = eng.easeOutCubic(eng.clamp01((p - 0.1) / 0.42));
        const x = 165 + hop * 135;
        const y = 172 - Math.sin(hop * Math.PI) * 48;
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(245, 192, 110, 14, 6); ctx.fill();
        // 3 indicator bulbs above
        const lit3 = p > 0.52;
        [268, 300, 332].forEach((bx, i) => {
          const on = i < 2 || lit3;
          ctx.fillStyle = on ? "#4ade80" : "#334155";
          ctx.beginPath(); ctx.arc(bx, 90, 9, 0, Math.PI * 2); ctx.fill();
          if (i === 2 && lit3) P.drawRipple(ctx, bx, 90, 10 + (p - 0.52) * 55, "74,222,128", 1 - (p - 0.52) * 2, 2);
        });
        eng.drawFlame(x, y, 0.86, 0.86, 1, { mood: lit3 ? "happy" : "normal", lookX: 2.5 });
      } else if (fx === "qualify as") {
        // Golden hurdle bar -> Flame leaps cleanly over -> Golden crown drops on head
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(295, 142); ctx.lineTo(295, 206); ctx.stroke();
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(283, 140, 24, 6);
        const jump = eng.easeInOutSine(eng.clamp01((p - 0.1) / 0.55));
        const x = 160 + jump * 260;
        const y = 170 - Math.sin(jump * Math.PI) * 76;
        eng.drawFlame(x, y, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
        if (p > 0.65) {
          const cp = eng.easeOutBack(eng.clamp01((p - 0.65) / 0.25));
          P.drawStar(ctx, 420, 116, 12 * cp, eng.t * 2, "#fde047", 1);
        }
      } else if (fx === "fall under") {
        // Wide sapphire canopy umbrella at top -> Flame drifts neatly underneath
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.fillStyle = "rgba(56,189,248,0.14)";
        ctx.beginPath(); ctx.arc(300, 114, 88, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        const drop = eng.easeOutCubic(eng.clamp01(p / 0.65));
        eng.drawFlame(300, 116 + drop * 56, 0.86, 0.86, 1, { mood: "happy" });
      } else {
        // be classed as — Conveyor belt + overhead stamp places colored badge on flame
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(90, 196, 420, 10, 5); ctx.fill();
        const move = eng.easeInOutSine(eng.clamp01(p / 0.78));
        const x = 155 + move * 260;
        eng.drawFlame(x, 168, 0.86, 0.86, 1, { mood: "calm", lookX: 2 });
        // Stamp arm at x=285
        const stampP = p > 0.22 && p < 0.52 ? Math.sin(((p - 0.22) / 0.3) * Math.PI) : 0;
        ctx.fillStyle = "#6366f1"; ctx.fillRect(281, 45, 8, 52 + stampP * 38);
        ctx.beginPath(); ctx.roundRect(267, 94 + stampP * 38, 36, 12, 4); ctx.fill();
        if (p > 0.37) {
          ctx.fillStyle = "#818cf8";
          ctx.beginPath(); ctx.arc(x + 16, 152, 8, 0, Math.PI * 2); ctx.fill();
        }
      }
      return;
    }

    // ==================== 3. 属性 (attribution — 5) ====================
    if (dir === "属性") {
      if (fx === "be (adj)") {
        // Smooth glow transition highlighting an intrinsic blue attribute
        const glow = eng.easeInOutSine(eng.clamp01(p * 1.4));
        P.drawRipple(ctx, 300, 164, 34 + glow * 26, "56,189,248", 0.55 * glow, 2.5);
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "happy", color: glow > 0.35 ? "blue" : "orange" });
      } else if (fx === "prove to be") {
        // Gray unverified flame -> Cyan test laser scans down -> Reveals true gold core!
        const scan = eng.clamp01((p - 0.12) / 0.58);
        const proven = scan > 0.65;
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: proven ? "happy" : "calm", color: proven ? "gold" : "gray" });
        if (scan > 0 && scan < 1) {
          const sy = 112 + scan * 92;
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.moveTo(235, sy); ctx.lineTo(365, sy); ctx.stroke();
        }
        if (proven) P.drawStar(ctx, 342, 124, 12, eng.t * 2, "#fde047", 1);
      } else if (fx === "turn out to be") {
        // Mystery closed box wobbles -> Pops open -> Unexpectedly bright blue flame leaps out!
        if (p < 0.32) {
          ctx.save(); ctx.translate(300, 174); ctx.rotate(Math.sin(p * 42) * 0.1);
          ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(-30, -30, 60, 60, 10); ctx.fill();
          ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke();
          ctx.restore();
        } else {
          const hp = eng.easeOutBack(eng.clamp01((p - 0.32) / 0.42));
          eng.drawFlame(300, 168 + bob, hp, hp, 1, { mood: "surprised", color: "blue" });
          P.drawRipple(ctx, 300, 164, 24 + (p - 0.32) * 95, "56,189,248", 1 - (p - 0.32) * 1.4, 2.5);
        }
      } else if (fx === "be characterized by") {
        // 3 distinct iconic trait satellites (sun, droplet, star) orbiting & linked to flame
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "happy" });
        const cols = ["#fb923c", "#38bdf8", "#4ade80"];
        cols.forEach((col, i) => {
          const a = i * (Math.PI * 2 / 3) + eng.t * 1.3;
          const nx = 300 + Math.cos(a) * 82, ny = 152 + Math.sin(a) * 44;
          ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(300, 162); ctx.lineTo(nx, ny); ctx.stroke();
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(nx, ny, 9, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // be marked by — Bold crimson hallmark ring stamps around flame
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "calm" });
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 162, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog); ctx.stroke();
        P.drawStar(ctx, 348, 162, 9 * prog, eng.t * 2, "#fda4af", prog);
      }
      return;
    }

    // ==================== 4. 充当 (role — 5) ====================
    if (dir === "充当") {
      if (fx === "serve as") {
        // Standing on stone lighthouse plinth, sweeping warm guidance beam across night
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(272, 186, 56, 20, 4); ctx.fill();
        eng.drawFlame(300, 156, 0.9, 0.9, 1, { mood: "happy" });
        ctx.save(); ctx.translate(300, 138); ctx.rotate(Math.sin(eng.t * 2.2) * 0.35);
        const bg = ctx.createLinearGradient(0, 0, 230, 0);
        bg.addColorStop(0, "rgba(253,224,71,0.38)"); bg.addColorStop(1, "rgba(253,224,71,0)");
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(230, -44); ctx.lineTo(230, 44); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else if (fx === "act as") {
        // Translucent dashed temporary crown hovers down onto flame's head
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "happy" });
        const drop = eng.easeOutCubic(eng.clamp01(p * 1.6));
        ctx.save(); ctx.translate(300, 74 + drop * 42);
        ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([4, 3]); ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-18, 12); ctx.lineTo(-22, -6); ctx.lineTo(-8, 3); ctx.lineTo(0, -10); ctx.lineTo(8, 3); ctx.lineTo(22, -6); ctx.lineTo(18, 12); ctx.closePath(); ctx.stroke();
        ctx.restore();
      } else if (fx === "function as") {
        // Flame powers interlocking mechanical gears
        drawGear(ctx, 255, 162, 32, 8, eng.t * 1.8, "#fb923c");
        drawGear(ctx, 344, 162, 26, 6, -eng.t * 2.4 + 0.3, "#38bdf8");
        eng.drawFlame(255, 164, 0.65, 0.65, 1, { mood: "happy" });
      } else if (fx === "work as") {
        // Cute yellow safety hard-hat drops onto flame at workbench
        ctx.fillStyle = "#334155"; ctx.fillRect(235, 194, 130, 12);
        eng.drawFlame(300, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy" });
        const drop = eng.easeOutBack(eng.clamp01(p * 1.8));
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(300, 76 + drop * 50, 19, Math.PI, 0); ctx.fill();
        ctx.fillRect(276, 74 + drop * 50, 48, 5);
      } else {
        // double as — Zero-text dual utility: 1st half illuminates book on left, 2nd half boils kettle on right!
        const modeB = p >= 0.5;
        // Left book icon
        ctx.fillStyle = modeB ? "#334155" : "#e0f2fe";
        ctx.beginPath(); ctx.roundRect(140, 184, 54, 16, 3); ctx.fill();
        // Right kettle icon
        ctx.fillStyle = modeB ? "#fb923c" : "#475569";
        ctx.beginPath(); ctx.roundRect(408, 164, 46, 36, 10); ctx.fill();
        if (!modeB) {
          P.drawSpotlight(ctx, 167, 26, 105, 0.25, "253,224,71", eng.t);
        } else {
          // Boiling steam waves above kettle
          [-10, 0, 10].forEach((ox, i) => {
            ctx.strokeStyle = "rgba(226,232,240,0.75)"; ctx.lineWidth = 2;
            ctx.beginPath();
            for (let sy = 0; sy < 38; sy += 4) {
              const x = 431 + ox + Math.sin(sy * 0.2 + eng.t * 6 + i) * 4;
              if (sy === 0) ctx.moveTo(x, 158 - sy); else ctx.lineTo(x, 158 - sy);
            }
            ctx.stroke();
          });
        }
        const fxX = modeB ? 300 + eng.easeOutCubic((p - 0.5) * 2) * 45 : 300 - eng.easeOutCubic(p * 2) * 45;
        eng.drawFlame(fxX, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: modeB ? 3 : -3 });
      }
      return;
    }

    // ==================== 5. 体现 (embodiment — 6) ====================
    if (dir === "体现") {
      if (fx === "embody") {
        // Abstract floating golden filaments spiral into flame, making it glow gold from within
        const absorb = eng.easeOutCubic(eng.clamp01(p * 1.25));
        eng.drawFlame(300, 168 + bob, 1.02, 1.02, 1, { mood: "happy", color: absorb > 0.5 ? "gold" : "orange" });
        for (let i = 0; i < 10; i++) {
          const a = i * (Math.PI * 2 / 10) + p * 4;
          const r = (1 - absorb) * 105 + 14;
          if (absorb < 0.96) {
            ctx.fillStyle = "#fde047";
            ctx.beginPath(); ctx.arc(300 + Math.cos(a) * r, 162 + Math.sin(a) * r * 0.65, 3.5, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (fx === "represent") {
        // Faint crowd behind 1 bold representative flame holding a golden star banner
        [185, 238, 362, 415].forEach((gx) => eng.drawFlame(gx, 176, 0.62, 0.62, 0.26));
        eng.drawFlame(300, 164 + bob, 1.08, 1.08, 1, { mood: "happy" });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(334, 200); ctx.lineTo(334, 98); ctx.stroke();
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath(); ctx.moveTo(334, 98); ctx.lineTo(376, 112); ctx.lineTo(334, 128); ctx.closePath(); ctx.fill();
      } else if (fx === "personify") {
        // Abstract glowing ring morphs & sprouts expressive living flame character
        const m = eng.easeOutCubic(eng.clamp01(p * 1.35));
        ctx.strokeStyle = `rgba(253,224,71,${1 - m})`; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(300, 164, 38, 0, Math.PI * 2); ctx.stroke();
        if (m > 0.1) eng.drawFlame(300, 168 + bob, m, m, m, { mood: "happy", color: "gold" });
      } else if (fx === "epitomize") {
        // Vast cosmic halo compresses sharply into a faceted purple diamond enclosing flame
        const r = 148 - prog * 98;
        ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(300, 162 - r); ctx.lineTo(300 + r, 162); ctx.lineTo(300, 162 + r * 0.7); ctx.lineTo(300 - r, 162); ctx.closePath(); ctx.stroke();
        eng.drawFlame(300, 168 + bob, 0.86, 0.86, 1, { mood: "happy", color: "gold" });
      } else if (fx === "typify") {
        [160, 230, 300, 370, 440].forEach((tx, idx) => {
          eng.drawFlame(tx, 172, idx === 2 ? 0.98 : 0.62, idx === 2 ? 0.98 : 0.62, idx === 2 ? 1 : 0.32, { mood: idx === 2 ? "happy" : "calm" });
        });
        P.drawRipple(ctx, 300, 166, 44, "253,224,71", 0.85, 2.5);
      } else {
        // exemplify — Spotlight + clean star showcase frame with dotted pointer to flame
        P.drawSpotlight(ctx, 235, 45, 130, 0.2, "253,224,71", eng.t);
        eng.drawFlame(235, 168 + bob, 0.96, 0.96, 1, { mood: "happy" });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(350, 126, 92, 68, 12); ctx.stroke();
        P.drawStar(ctx, 396, 160, 16, eng.t, "#fde047", 1);
        ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(278, 160); ctx.lineTo(346, 160); ctx.stroke(); ctx.setLineDash([]);
      }
      return;
    }

    // ==================== 6. 意谓 (signification — 6) ====================
    if (fx === "mean") {
      // Flame -> Golden arrow -> Glowing heart (pure visual meaning, 0 text!)
      eng.drawFlame(185, 168 + bob, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      const ax = 240 + prog * 105;
      ctx.beginPath(); ctx.moveTo(240, 160); ctx.lineTo(ax, 160); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ax - 8, 152); ctx.lineTo(ax, 160); ctx.lineTo(ax - 8, 168); ctx.stroke();
      drawHeartIcon(ctx, 408, 160, 1.35 * eng.easeOutBack(eng.clamp01((p - 0.25) / 0.45)), 1);
    } else if (fx === "signify") {
      // Glowing rune ring emits signal waves lighting a distant golden star beacon
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(175, 160, 24, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 3; k++) {
        const rp = eng.clamp01((p - k * 0.16) / 0.6);
        ctx.strokeStyle = `rgba(56,189,248,${1 - rp})`; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(215 + rp * 155, 160, 12 + rp * 16, -0.7, 0.7); ctx.stroke();
      }
      P.drawStar(ctx, 425, 160, 22 * eng.clamp01(p * 1.4), eng.t * 1.2, "#fde047", 1);
    } else if (fx === "denote") {
      // Geometric diamond tag fires razor-sharp dashed laser onto target flame's center
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath(); ctx.moveTo(165, 138); ctx.lineTo(188, 160); ctx.lineTo(165, 182); ctx.lineTo(142, 160); ctx.closePath(); ctx.fill();
      eng.drawFlame(405, 168 + bob, 0.94, 0.94, 1, { mood: "calm", lookX: -2.5 });
      ctx.strokeStyle = "#f43f5e"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(194, 160); ctx.lineTo(194 + prog * 195, 160); ctx.stroke(); ctx.setLineDash([]);
      if (prog > 0.8) P.drawRipple(ctx, 405, 160, 14, "244,63,94", 0.9, 2);
    } else if (fx === "amount to") {
      // Golden balance scale tips smoothly to exact equilibrium
      const tilt = (1 - prog) * 0.3;
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 118); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(272, 198, 56, 8, 4); ctx.fill();
      ctx.save(); ctx.translate(300, 122); ctx.rotate(tilt);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(110, 0); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(-126, 10, 36, 28, 6); ctx.fill();
      ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(108, 24, 16, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      if (prog > 0.88) P.drawStar(ctx, 300, 104, 12, eng.t * 2, "#fde047", 1);
    } else if (fx === "come down to") {
      // Glass funnel distills 6 chaotic colored dots into 1 pure golden core drop
      ctx.strokeStyle = "rgba(226,232,240,0.75)"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(225, 76); ctx.lineTo(286, 146); ctx.lineTo(286, 174);
      ctx.moveTo(375, 76); ctx.lineTo(314, 146); ctx.lineTo(314, 174); ctx.stroke();
      const dotCols = ["#38bdf8", "#f472b6", "#4ade80", "#fb923c", "#a78bfa", "#fde047"];
      dotCols.forEach((c, i) => {
        const dp = eng.clamp01(p * 1.6 - i * 0.06);
        if (dp < 1) {
          const dx = 248 + i * 20 + (300 - (248 + i * 20)) * dp;
          const dy = 60 + dp * 92;
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(dx, dy, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      });
      if (p > 0.42) {
        const dropP = eng.easeOutCubic(eng.clamp01((p - 0.42) / 0.45));
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.arc(300, 176 + dropP * 22, 9, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, 300, 198, 10 + dropP * 32, "253,224,71", 1 - dropP, 2);
      }
    } else {
      // spell — Ominous dark storm clouds gather & strike warning lightning (foreshadowing doom, 0 text!)
      const gather = eng.easeOutCubic(eng.clamp01(p / 0.45));
      P.drawCloud(ctx, 210 + gather * 55, 58, 1.15, `rgba(71,85,105,${0.9 * gather})`);
      P.drawCloud(ctx, 390 - gather * 55, 58, 1.15, `rgba(51,65,85,${0.9 * gather})`);
      eng.drawFlame(300, 170, 0.92, 0.92, 1, { mood: p > 0.4 ? "surprised" : "calm" });
      if (p > 0.46 && p < 0.72) {
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(316, 72); ctx.lineTo(288, 114); ctx.lineTo(312, 124); ctx.lineTo(298, 166); ctx.stroke();
      }
    }
  };
})();
