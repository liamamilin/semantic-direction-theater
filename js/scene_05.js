// Zero-Text 3-Act Mime Scene: #05 状态 (State — 10/10 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["状态"] = (eng, { en }) => {
    eng.fx.dur = en === "drag on" ? 3.0 : 2.6;
    if (en === "find oneself") {
      setTimeout(() => {
        if (eng.fx.en === "find oneself") eng.spawnParticles(300, 145, "#fde047", 16, 2.8);
      }, 650);
    } else if (en === "end up in") {
      setTimeout(() => {
        if (eng.fx.en === "end up in") { eng.shake = 4; eng.spawnParticles(420, 175, "#f43f5e", 16, 3.0); }
      }, 1500);
    } else if (en === "last on") {
      setTimeout(() => {
        if (eng.fx.en === "last on") eng.spawnParticles(360, 165, "#4ade80", 16, 2.6);
      }, 1250);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.0);
    }
  };

  window.SCENE_RENDERERS["状态"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 处于 (state — 4 bespoke forms) ====================
    if (dir === "处于") {
      if (en === "be in a state of") {
        // Whole glowing atmospheric chamber + 4 orbiting ambient state waves enclosing flame
        ctx.fillStyle = "rgba(99,102,241,0.14)";
        ctx.strokeStyle = "rgba(129,140,248,0.85)";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(212, 92, 176, 114, 28); ctx.fill(); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = eng.t * 1.3 + i * (Math.PI / 2);
          ctx.fillStyle = i % 2 === 0 ? "#818cf8" : "#38bdf8";
          ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 66, 150 + Math.sin(a) * 36, 5, 0, Math.PI * 2); ctx.fill();
        }
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "calm" });
      } else if (en === "find oneself") {
        // Dark veil snaps open -> sudden spotlight reveals unfamiliar glowing circle -> flame looks around surprised
        const snap = eng.easeOutBack(eng.clamp01((p - 0.18) / 0.32));
        if (p < 0.18) {
          eng.drawFlame(300, 168, 0.9, 0.9, 0.35, { mood: "calm" });
        } else {
          P.drawSpotlight(ctx, 300, 32, 165, 0.24 * snap, "253,224,71", eng.t);
          ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.arc(300, 164, 58 * snap, 0, Math.PI * 2); ctx.stroke();
          const look = Math.sin(eng.t * 7) * 3.8;
          eng.drawFlame(300, 168 + bob * 0.5, 0.96, 0.96, 1, { mood: "surprised", lookX: look });
          P.drawRipple(ctx, 300, 126, 12 + (p - 0.18) * 55, "253,224,71", 1 - (p - 0.18), 2);
        }
      } else if (en === "end up in") {
        // Winding dashed S-path from left drops flame into a glowing crimson destination pit on right
        ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 95; x <= 420; x += 10) {
          const u = (x - 95) / 325;
          const y = 166 - Math.sin(u * Math.PI * 2.5) * 30;
          if (x === 95) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke(); ctx.setLineDash([]);
        // Destination crimson pit
        ctx.fillStyle = "rgba(244,63,94,0.16)"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(420, 168, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const u = eng.easeInOutSine(eng.clamp01(p * 1.15));
        const fx = 95 + u * 325;
        const fy = 166 - Math.sin(u * Math.PI * 2.5) * 30 * (1 - u * 0.6);
        eng.drawFlame(fx, fy, 0.9, 0.9, 1, { mood: u > 0.85 ? "tense" : "normal", lookX: 2.5 });
      } else {
        // be in a condition of — Diagnostic chamber with live vertical meter bar & gentle green scanline
        ctx.fillStyle = "rgba(16,185,129,0.08)"; ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(238, 96, 124, 108, 12); ctx.fill(); ctx.stroke();
        // Left diagnostic condition gauge
        ctx.fillStyle = "rgba(51,65,85,0.8)"; ctx.beginPath(); ctx.roundRect(192, 102, 16, 98, 6); ctx.fill();
        const level = 42 + Math.sin(eng.t * 3) * 14 + prog * 24;
        ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.roundRect(195, 198 - level, 10, level, 4); ctx.fill();
        eng.drawFlame(300, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "calm" });
        // Vertical scanning laser
        const scanY = 104 + ((eng.t * 58) % 92);
        ctx.strokeStyle = "rgba(52,211,153,0.75)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(244, scanY); ctx.lineTo(356, scanY); ctx.stroke();
      }
      return;
    }

    // ==================== 2. 持续 (lasting — 6 bespoke forms) ====================
    if (en === "persist") {
      // Fierce angled storm wind/rain slams from left; flame leans stubbornly into it without yielding
      P.drawRain(ctx, eng.t, 40, 560, 10, 204, "rgba(148,163,184,0.55)", 24, -28);
      const brace = Math.sin(eng.t * 28) * 1.4;
      eng.drawFlame(300 + brace, 168, 0.96, 1.02, 1, { mood: "tense", lookX: -3 });
      // Defiant spark shield arc facing wind
      ctx.strokeStyle = "rgba(251,146,60,0.85)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(300, 162, 42, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
    } else if (en === "endure") {
      // Heavy stone slab presses overhead while clock spins fast; stone weathers & cracks, flame turns resilient gold
      P.drawClock(ctx, 475, 72, 24, p * Math.PI * 8, false);
      const slabY = 92 + Math.sin(eng.t * 6) * 1.5;
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(236, slabY, 128, 28, 6); ctx.fill();
      if (p > 0.45) {
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(295, slabY); ctx.lineTo(288, slabY + 14); ctx.lineTo(304, slabY + 28); ctx.stroke();
      }
      eng.drawFlame(300, 174, 1.04, 0.88, 1, { color: p > 0.6 ? "gold" : "orange", mood: "tense" });
      P.drawTimeline(ctx, 232, prog, null, 0);
    } else if (en === "linger") {
      // Soft translucent lavender-gold figure-8 drift leaving fading perfume ripples that refuse to vanish
      const lx = 300 + Math.sin(eng.t * 1.8) * 58;
      const ly = 156 + Math.sin(eng.t * 3.6) * 16;
      for (let k = 0; k < 4; k++) {
        const dt = k * 0.35;
        const tx = 300 + Math.sin((eng.t - dt) * 1.8) * 58;
        const ty = 156 + Math.sin((eng.t - dt) * 3.6) * 16;
        P.drawRipple(ctx, tx, ty, 18 + k * 10, "192,132,252", 0.55 - k * 0.12, 2);
      }
      eng.drawFlame(lx, ly, 0.88, 0.88, 0.72, { mood: "calm" });
    } else if (en === "abide") {
      // Solemn temple pillars + eternal sanctuary pedestal; flame glows serenely under rotating golden halo
      ctx.fillStyle = "#334155";
      ctx.fillRect(216, 102, 16, 104);
      ctx.fillRect(368, 102, 16, 104);
      ctx.fillRect(204, 92, 192, 12);
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(262, 192, 76, 14, 4); ctx.fill();
      // Rotating serene golden halo
      ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(300, 148, 44, eng.t, eng.t + Math.PI * 1.5); ctx.stroke();
      eng.drawFlame(300, 164, 0.96, 0.96, 1, { color: "gold", mood: "calm" });
    } else if (en === "drag on") {
      // Sluggish stretched flame pulling a heavy iron ball along an endlessly stretching gray bar
      const slow = eng.clamp01(p * 0.85);
      const fx = 205 + slow * 170;
      ctx.fillStyle = "rgba(148,163,184,0.28)";
      ctx.beginPath(); ctx.roundRect(95, 224, 140 + slow * 280, 12, 6); ctx.fill();
      // Heavy iron ball & chain trailing behind
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fx - 18, 184); ctx.lineTo(fx - 76, 194); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(fx - 86, 194, 15, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(fx, 174, 1.12, 0.8, 1, { mood: "tense", lookX: 2 });
      P.drawClock(ctx, 490, 74, 20, p * Math.PI * 1.2, false);
    } else {
      // last on — Continues steadily PAST the expected red deadline line with emerald endurance aura
      ctx.strokeStyle = "#ef4444"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(315, 92); ctx.lineTo(315, 206); ctx.stroke(); ctx.setLineDash([]);
      const x = 135 + prog * 315;
      const past = x > 315;
      if (past) {
        P.drawRipple(ctx, x, 164, 34 + Math.sin(eng.t * 6) * 6, "74,222,128", 0.7, 2.5);
      }
      eng.drawFlame(x, 168 + bob * 0.4, 0.95, 0.95, 1, { color: past ? "gold" : "orange", mood: "happy", lookX: 3 });
      P.drawTimeline(ctx, 232, eng.clamp01(p * 1.1), 315, past ? 1 : 0);
    }
  };
})();
