// Zero-Text 3-Act Mime Scene: #20 制约 (Constraint — 24/24 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["制约"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "block" || en === "impact") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 6; eng.spawnParticles(320, 162, "#fde047", 20, 3.8); }
      }, 700);
    } else if (en === "avert" || en === "permit" || en === "shape") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 152, "#4ade80", 18, 3.0);
      }, 1100);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["制约"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 阻止 (prevention — 6) ====================
    if (dir === "阻止") {
      if (en === "prevent") {
        // Teal proactive shield rises BEFORE red spark can reach golden orb on right!
        const shield = eng.easeOutBack(eng.clamp01(p * 2.2));
        ctx.fillStyle = "#2dd4bf"; ctx.beginPath(); ctx.roundRect(292, 206 - shield * 108, 14, shield * 108, 6); ctx.fill();
        P.drawStar(ctx, 435, 162, 18, eng.t * 1.5, "#fde047", 1);
        const sx = p < 0.48 ? 115 + (p / 0.48) * 165 : 280 - (p - 0.48) * 90;
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(sx, 162, 12, 0, Math.PI * 2); ctx.fill();
      } else if (en === "stop (sb from)") {
        // Orange flame steps firmly in front of red line & halts rushing blue flame
        ctx.strokeStyle = "#ef4444"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(355, 102); ctx.lineTo(355, 206); ctx.stroke(); ctx.setLineDash([]);
        const halt = eng.clamp01(p * 2.1);
        eng.drawFlame(135 + eng.easeOutCubic(halt) * 135, 168, 0.9, 0.9, 1, { color: "blue", mood: halt > 0.85 ? "surprised" : "tense", lookX: 3 });
        eng.drawFlame(325, 168, 0.96, 0.96, 1, { mood: "tense", lookX: -3 });
      } else if (en === "keep from") {
        // Elastic golden tether holds eager blue flame safely back from hazardous red zone on right
        ctx.fillStyle = "rgba(239,68,68,0.18)"; ctx.beginPath(); ctx.arc(445, 166, 52, 0, Math.PI * 2); ctx.fill();
        const pull = Math.sin(eng.t * 5) * 14;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(135, 174); ctx.lineTo(275 + pull, 168); ctx.stroke();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(135, 174, 10, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(285 + pull, 168, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: 3 });
      } else if (en === "block") {
        // Heavy concrete wall slams straight down cutting off a flowing blue beam!
        const drop = eng.easeOutCubic(eng.clamp01(p * 2.2));
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(284, 32 + drop * 66, 32, 108, 4); ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(95, 158); ctx.lineTo(drop > 0.7 ? 282 : 505, 158); ctx.stroke();
      } else if (en === "preclude") {
        // Solid golden option A locks in on left -> dashed option B on right immediately fades out with red X!
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(185, 158, 32 * prog, 0, Math.PI * 2); ctx.fill();
        const fade = Math.max(0.12, 1 - prog * 0.95);
        ctx.strokeStyle = `rgba(148,163,184,${fade})`; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(415, 158, 32, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        if (prog > 0.45) {
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(395, 138); ctx.lineTo(435, 178); ctx.moveTo(435, 138); ctx.lineTo(395, 178); ctx.stroke();
        }
      } else {
        // avert — Falling crimson meteor aimed right at flame gets deflected cleanly off-course by cyan arc!
        eng.drawFlame(300, 172 + bob * 0.4, 0.92, 0.92, 1, { mood: p > 0.45 ? "happy" : "surprised" });
        const def = p > 0.4;
        if (!def) {
          const u = p / 0.4;
          P.drawMeteor(ctx, 220 + u * 65, 24 + u * 86, 13);
        } else {
          const u = (p - 0.4) / 0.6;
          ctx.strokeStyle = `rgba(56,189,248,${1 - u})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(300, 146, 46, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
          P.drawMeteor(ctx, 285 + u * 235, 110 - u * 75, 13);
        }
      }
      return;
    }

    // ==================== 2. 听任 (allowance — 6) ====================
    if (dir === "听任") {
      if (en === "let") {
        // Wide open obstacle-free lane; blue flame skips freely right across!
        const hop = Math.abs(Math.sin(prog * Math.PI * 5)) * 16;
        eng.drawFlame(115 + prog * 365, 168 - hop, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "allow") {
        // Toll barrier arm rises smoothly to green light; flame glides cleanly through
        const lift = eng.easeOutCubic(eng.clamp01(p * 1.8));
        ctx.fillStyle = "#334155"; ctx.fillRect(286, 152, 16, 54);
        ctx.save(); ctx.translate(294, 158); ctx.rotate(-lift * 1.35);
        ctx.fillStyle = lift > 0.7 ? "#4ade80" : "#f59e0b"; ctx.fillRect(0, -4, 82, 8); ctx.restore();
        eng.drawFlame(135 + prog * 320, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "permit") {
        // Official green permit stamp flashes overhead -> tall formal gate doors slide open for passage
        const open = p > 0.32 ? eng.easeOutCubic((p - 0.32) / 0.4) : 0;
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 74, 16 * eng.clamp01(p * 3), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(262, 104 - open * 68, 76, 102 - open * 68);
        eng.drawFlame(135 + prog * 325, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "let be") {
        // Peaceful sleeping flame in center; approaching probe dot pauses & gently withdraws without disturbing
        eng.drawFlame(300, 170 + bob * 0.3, 0.94, 0.94, 1, { mood: "calm" });
        const reach = p < 0.45 ? p / 0.45 : 1 - (p - 0.45) / 0.55;
        ctx.fillStyle = "rgba(148,163,184,0.8)"; ctx.beginPath(); ctx.arc(125 + reach * 115, 154, 10, 0, Math.PI * 2); ctx.fill();
      } else if (en === "tolerate") {
        // Annoying pulsing spiky red orb buzzes on right; orange flame frowns mildly behind calm blue filter
        eng.drawFlame(205, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 2.5 });
        ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(205, 164, 46, -0.8, 0.8); ctx.stroke();
        P.drawStar(ctx, 395 + Math.sin(eng.t * 22) * 4, 164, 20, eng.t * 4, "#f43f5e", 1);
      } else {
        // put up with — Loud vibrating red megaphone blasts shockwaves overhead while flame sweats & grits teeth!
        const vib = Math.sin(eng.t * 36) * 2.5;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.moveTo(276 + vib, 96); ctx.lineTo(324 + vib, 78); ctx.lineTo(324 + vib, 114); ctx.closePath(); ctx.fill();
        P.drawRipple(ctx, 300, 108, 18 + ((eng.t * 60) % 42), "239,68,68", 0.7, 2.2);
        eng.drawFlame(300 + vib * 0.6, 174, 1.0, 0.88, 1, { mood: "sad" });
      }
      return;
    }

    // ==================== 3. 影响 (influence — 6) ====================
    if (dir === "影响") {
      if (en === "affect") {
        // Drop ripples from left gently rock the flame on the right
        const rp = eng.clamp01(p * 1.4);
        P.drawRipple(ctx, 165, 184, 16 + rp * 240, "56,189,248", 1 - rp, 2.6);
        const sway = p > 0.35 ? Math.sin((p - 0.35) * 16) * 8 * (1 - p) : 0;
        eng.drawFlame(385 + sway, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "normal", lookX: -2 });
      } else if (en === "influence") {
        // Warm golden mentor flame radiates gentle aura; dim gray flame on right gradually glows warm gold!
        eng.drawFlame(175, 168 + bob * 0.4, 0.96, 0.96, 1, { color: "gold", mood: "happy", lookX: 3 });
        for (let k = 0; k < 3; k++) {
          const rp = ((eng.t * 0.9 + k * 0.33) % 1);
          ctx.strokeStyle = `rgba(253,224,71,${0.8 * (1 - rp)})`; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(215 + rp * 155, 160, 16 + rp * 20, -0.7, 0.7); ctx.stroke();
        }
        eng.drawFlame(415, 168 + bob * 0.4, 0.94, 0.94, 1, { color: prog > 0.55 ? "gold" : "gray", mood: prog > 0.55 ? "happy" : "calm", lookX: -2.5 });
      } else if (en === "impact") {
        // High-speed orange meteor slams hard into huge blue sphere sending massive shockwaves!
        const hit = p > 0.36;
        if (!hit) P.drawMeteor(ctx, 95 + (p / 0.36) * 185, 158, 15);
        const shift = hit ? eng.easeOutCubic((p - 0.36) / 0.5) * 32 : 0;
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.arc(345 + shift, 158, 44, 0, Math.PI * 2); ctx.fill();
        if (hit) P.drawRipple(ctx, 310, 158, 18 + (p - 0.36) * 135, "251,146,60", 1 - (p - 0.36) * 1.5, 3.5);
      } else if (en === "shape") {
        // Rough gray clay blob sculpted by twin golden arcs into a crisp gleaming diamond!
        const morph = prog;
        ctx.strokeStyle = "rgba(253,224,71,0.65)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 158, 62 - morph * 12, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke();
        ctx.beginPath(); ctx.arc(300, 158, 62 - morph * 12, -Math.PI * 0.3, Math.PI * 0.3); ctx.stroke();
        if (morph < 0.55) {
          ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.ellipse(300, 158, 36, 28, 0.2, 0, Math.PI * 2); ctx.fill();
        } else {
          const s = (morph - 0.55) / 0.45;
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.moveTo(300, 120); ctx.lineTo(300 + 28 * s + 10, 158); ctx.lineTo(300, 196); ctx.lineTo(300 - 28 * s - 10, 158); ctx.closePath(); ctx.fill();
        }
      } else if (en === "bear on") {
        // Heavy blue weight drops onto left pan of balance scale, tipping the judgment needle decisively!
        const tilt = -prog * 0.32;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 124); ctx.stroke();
        ctx.save(); ctx.translate(300, 128); ctx.rotate(tilt);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-105, 0); ctx.lineTo(105, 0); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(-122, 10, 38, 32, 6); ctx.fill();
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(84, 10, 34, 18, 5); ctx.fill();
        ctx.restore();
      } else {
        // act on — Green catalyst drop lands inside blue orb triggering bubbling emerald reaction!
        if (p < 0.35) {
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 56 + (p / 0.35) * 92, 9, 0, Math.PI * 2); ctx.fill();
        }
        const reacted = p > 0.35;
        ctx.fillStyle = reacted ? "#22c55e" : "#3b82f6";
        ctx.beginPath(); ctx.arc(300, 162, 34 + (reacted ? Math.sin(eng.t * 14) * 4 : 0), 0, Math.PI * 2); ctx.fill();
        if (reacted) P.drawRipple(ctx, 300, 162, 36 + (p - 0.35) * 70, "74,222,128", 1 - (p - 0.35) * 1.4, 2.5);
      }
      return;
    }

    // ==================== 4. 依赖 (dependence — 6) ====================
    if (en === "depend on") {
      // Right flame's brightness pulses directly in sync with left blue power core via glowing conduit
      const power = 0.35 + Math.abs(Math.sin(eng.t * 2.5)) * 0.65;
      ctx.fillStyle = `rgba(56,189,248,${power})`; ctx.beginPath(); ctx.arc(165, 166, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(56,189,248,${power})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(194, 166); ctx.lineTo(375, 166); ctx.stroke();
      eng.drawFlame(415, 168, 0.72 + power * 0.32, 0.72 + power * 0.32, 0.4 + power * 0.6, { mood: "happy", lookX: -2.5 });
    } else if (en === "rely on") {
      // Orange flame leans trustingly back against sturdy smiling blue partner!
      eng.drawFlame(335, 168, 0.98, 0.98, 1, { color: "blue", mood: "happy", lookX: -2 });
      const lean = prog * 36;
      eng.drawFlame(245 + lean, 170, 0.9, 0.9, 1, { mood: "happy", lookX: 2 });
      if (prog > 0.85) P.drawStar(ctx, 305, 114, 13, eng.t * 2, "#f472b6", 1);
    } else if (en === "hinge on") {
      // Massive blue door swings solely around ONE gleaming golden pivot hinge on the left!
      ctx.save(); ctx.translate(225, 152); ctx.rotate(Math.sin(p * Math.PI * 2) * 0.22);
      ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(0, -48, 165, 96, 8); ctx.fill(); ctx.stroke();
      ctx.restore();
      // Gleaming central hinge pin
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(225, 152, 13, 0, Math.PI * 2); ctx.fill();
      P.drawRipple(ctx, 225, 152, 18 + ((eng.t * 32) % 26), "253,224,71", 0.7, 2.2);
    } else if (en === "rest on") {
      // Golden pyramid sits solidly supported atop a thick sturdy blue foundation stone
      ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(195, 176, 210, 28, 6); ctx.fill();
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath(); ctx.moveTo(225, 176); ctx.lineTo(300, 88); ctx.lineTo(375, 176); ctx.closePath(); ctx.fill();
    } else if (en === "be contingent on") {
      // Left conditional toggle flips green -> dashed circuit fires -> right star materializes!
      const on = p > 0.45;
      ctx.fillStyle = on ? "#4ade80" : "#475569"; ctx.beginPath(); ctx.roundRect(135, 142, 62, 36, 18); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(on ? 179 : 153, 160, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = on ? "#4ade80" : "rgba(148,163,184,0.45)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(202, 160); ctx.lineTo(395, 160); ctx.stroke(); ctx.setLineDash([]);
      P.drawStar(ctx, 430, 160, 22, eng.t * 1.5, on ? "#fde047" : "#475569", on ? 1 : 0.35, !on);
    } else {
      // hang on (a condition) — Golden star dangles precariously from a single thin taut thread swaying gently!
      const sway = Math.sin(eng.t * 3.5) * 18;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(300, 24); ctx.lineTo(300 + sway, 152); ctx.stroke();
      ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(300, 24, 6, 0, Math.PI * 2); ctx.fill();
      P.drawStar(ctx, 300 + sway, 164, 20, eng.t * 1.2, "#fde047", 1);
    }
  };
})();
