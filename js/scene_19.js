// Zero-Text 3-Act Mime Scene: #19 使因 (Bringing about — 24/24 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["使因"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "cause" || en === "spur" || en === "force") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(320, 158, "#fde047", 18, 3.4); }
      }, 750);
    } else if (en === "enable" || en === "motivate" || en === "bring about") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(345, 138, "#4ade80", 20, 3.2);
      }, 1100);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["使因"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 致使 (causation — 7) ====================
    if (dir === "致使") {
      if (en === "cause") {
        // Red cue ball strikes blue domino cleanly triggering direct knockdown
        const hit = p > 0.36;
        const bx = hit ? 275 : 115 + (p / 0.36) * 160;
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(bx, 184, 16, 0, Math.PI * 2); ctx.fill();
        const fall = hit ? eng.easeOutCubic((p - 0.36) / 0.45) : 0;
        P.drawDomino(ctx, 315, 204, fall * 1.35, "#38bdf8");
        if (hit && p < 0.65) P.drawRipple(ctx, 295, 180, 14 + (p - 0.36) * 85, "253,224,71", 1 - (p - 0.36) * 3, 2.5);
      } else if (en === "bring about") {
        // Golden gear turns -> whole stage backdrop blooms from dim slate into warm golden dawn!
        ctx.fillStyle = `rgba(251,191,36,${prog * 0.16})`; ctx.fillRect(0, 0, 600, 206);
        ctx.save(); ctx.translate(185, 162); ctx.rotate(prog * Math.PI * 2);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 28, Math.sin(a) * 28); ctx.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); ctx.stroke(); }
        ctx.restore();
        eng.drawFlame(395, 168 + bob, 0.8 + prog * 0.3, 0.8 + prog * 0.3, 1, { color: prog > 0.5 ? "gold" : "gray", mood: prog > 0.5 ? "happy" : "calm" });
      } else if (en === "lead to") {
        // 4 stepping nodes light up along a causal chain leading straight to golden outcome star
        const pts = [[125, 178], [235, 152], [345, 172], [455, 134]];
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        const seg = prog * (pts.length - 1);
        for (let i = 1; i < pts.length; i++) {
          if (seg >= i) ctx.lineTo(pts[i][0], pts[i][1]);
          else if (seg > i - 1) {
            const f = seg - (i - 1);
            ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f);
          }
        }
        ctx.stroke();
        pts.forEach(([x, y], i) => {
          if (i === 3) P.drawStar(ctx, x, y, 18, eng.t * 2, seg >= 2.9 ? "#fde047" : "#475569", 1);
          else { ctx.fillStyle = seg >= i ? "#4ade80" : "#475569"; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill(); }
        });
      } else if (en === "result in") {
        // Cause orb enters central funnel -> yields a bright emerald outcome fruit on the right
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(260, 124); ctx.lineTo(320, 150); ctx.lineTo(320, 170); ctx.lineTo(260, 196); ctx.stroke();
        if (p < 0.45) {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(135 + (p / 0.45) * 145, 160, 14, 0, Math.PI * 2); ctx.fill();
        } else {
          const out = eng.easeOutBack(eng.clamp01((p - 0.45) / 0.45));
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(335 + out * 105, 160, 18 * out, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "give rise to") {
        // Trigger stone at bottom pulses -> 3 new purple phenomenon bubbles rise steadily into sky!
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(262, 180, 76, 24, 6); ctx.fill();
        [0, 1, 2].forEach((i) => {
          const rp = eng.clamp01((p - i * 0.18) / 0.6);
          if (rp > 0) {
            const x = 300 + (i - 1) * 44;
            ctx.fillStyle = `rgba(192,132,252,${0.85 * (1 - rp * 0.25)})`;
            ctx.beginPath(); ctx.arc(x, 176 - rp * 96, 12 + rp * 6, 0, Math.PI * 2); ctx.fill();
          }
        });
      } else if (en === "produce (a result)") {
        // Reagent drop falls into beaker -> triggers bright golden reaction sparkle fountain!
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(264, 134, 72, 70, [4, 4, 14, 14]); ctx.stroke();
        if (p < 0.35) {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300, 62 + (p / 0.35) * 104, 8, 0, Math.PI * 2); ctx.fill();
        } else {
          const rp = eng.easeOutCubic((p - 0.35) / 0.55);
          ctx.fillStyle = "rgba(253,224,71,0.55)"; ctx.fillRect(268, 166, 64, 34);
          P.drawStar(ctx, 300, 126 - rp * 34, 20 * rp, eng.t * 3, "#fde047", 1);
        }
      } else {
        // enable — Tall obstacle blocks flame -> glowing golden wings appear & empower flame to soar cleanly over!
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(286, 114, 28, 92, 5); ctx.fill();
        const fly = p > 0.28 ? eng.easeInOutSine((p - 0.28) / 0.65) : 0;
        const x = 155 + fly * 290, y = 168 - Math.sin(fly * Math.PI) * 96;
        if (p > 0.2) {
          ctx.fillStyle = "rgba(253,224,71,0.75)";
          ctx.beginPath(); ctx.ellipse(x - 18, y - 4, 18, 7, -0.35, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(x + 18, y - 4, 18, 7, 0.35, 0, Math.PI * 2); ctx.fill();
        }
        eng.drawFlame(x, y, 0.9, 0.9, 1, { color: p > 0.25 ? "gold" : "orange", mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 2. 使役 (compulsion — 6) ====================
    if (dir === "使役") {
      if (en === "make (sb do)") {
        // Direct firm push from left orange flame sets right blue flame into motion
        const push = prog;
        eng.drawFlame(165 + push * 55, 168, 0.95, 0.95, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(205 + push * 55, 164); ctx.lineTo(255 + push * 135, 164); ctx.stroke();
        eng.drawFlame(275 + push * 145, 168, 0.9, 0.9, 1, { color: "blue", mood: "normal", lookX: 3 });
      } else if (en === "have (sb do)") {
        // Boss on elevated platform sends a neat blue task card -> blue flame nods happily & acts
        ctx.fillStyle = "#334155"; ctx.fillRect(105, 146, 95, 60);
        eng.drawFlame(152, 120, 0.85, 0.85, 1, { color: "gold", mood: "calm", lookX: 3 });
        const cardX = 195 + eng.easeOutCubic(eng.clamp01(p * 1.8)) * 145;
        if (p < 0.6) { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(cardX, 134, 24, 18, 4); ctx.fill(); }
        const act = p > 0.55 ? eng.easeOutCubic((p - 0.55) / 0.42) * 95 : 0;
        eng.drawFlame(365 + act, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "get (sb to do)") {
        // Warm pink persuasion ripples win over hesitant blue flame -> smiles & willingly moves!
        eng.drawFlame(175, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const won = p > 0.48;
        if (!won) {
          for (let k = 0; k < 3; k++) {
            const rp = ((eng.t * 1.2 + k * 0.33) % 1);
            ctx.strokeStyle = `rgba(244,114,182,${1 - rp})`; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(215 + rp * 115, 158, 12 + rp * 14, -0.7, 0.7); ctx.stroke();
          }
        }
        const move = won ? eng.easeOutCubic((p - 0.48) / 0.48) * 110 : 0;
        eng.drawFlame(355 + move, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: won ? "happy" : "calm", lookX: won ? 3 : -2.5 });
      } else if (en === "force") {
        // Bold crimson pressure wall shoves resisting, skidding blue flame violently rightward
        const shove = prog * 175;
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(180 + shove, 108, 18, 98, 4); ctx.fill();
        eng.drawFlame(142 + shove, 168, 0.95, 0.95, 1, { mood: "tense", lookX: 3.5 });
        eng.drawFlame(232 + shove + Math.sin(eng.t * 32) * 1.8, 172, 0.92, 0.88, 1, { color: "blue", mood: "tense", lookX: -2 });
      } else if (en === "compel") {
        // Solemn authoritative overhead indigo law-ring beams irresistible downward pull moving blue flame
        ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(300, 68, 62, 16, 0, 0, Math.PI * 2); ctx.stroke();
        P.drawSpotlight(ctx, 300, 74, 155, 0.2, "129,140,248", eng.t);
        eng.drawFlame(220 + prog * 175, 170, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: 2.5 });
      } else {
        // drive (sb) — Relentless pulsing crimson walls crowd blue flame right to the far cliff edge!
        const push = prog * 235;
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = `rgba(239,68,68,${0.85 - i * 0.22})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(110 + push - i * 24, 96); ctx.lineTo(110 + push - i * 24, 204); ctx.stroke();
        }
        eng.drawFlame(220 + push + Math.sin(eng.t * 34) * 2, 168, 0.9, 0.9, 1, { color: "blue", mood: "surprised", lookX: 3 });
      }
      return;
    }

    // ==================== 3. 促使 (inducement — 5) ====================
    if (dir === "促使") {
      if (en === "prompt") {
        // Crisp golden cue-bulb pings beside idle flame -> immediately snaps alert & steps forward!
        const ping = p > 0.28;
        if (ping) {
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(175, 118, 14, 0, Math.PI * 2); ctx.fill();
          P.drawRipple(ctx, 175, 118, 16 + (p - 0.28) * 55, "253,224,71", 1 - (p - 0.28) * 1.4, 2);
        }
        const move = ping ? eng.easeOutCubic((p - 0.28) / 0.65) * 185 : 0;
        eng.drawFlame(235 + move, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: ping ? "happy" : "calm", lookX: 3 });
      } else if (en === "induce") {
        // Dangling glowing golden fruit gently sways ahead, luring blue flame steadily toward it
        const sway = Math.sin(eng.t * 3.5) * 10;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(435, 34); ctx.lineTo(435 + sway, 134); ctx.stroke();
        P.drawStar(ctx, 435 + sway, 144, 17, eng.t * 1.4, "#fde047", 1);
        eng.drawFlame(165 + prog * 195, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "spur") {
        // Sharp golden spur star kicks behind -> blue flame rockets forward with blazing speed lines!
        const kick = p > 0.26;
        if (!kick) P.drawStar(ctx, 125 + (p / 0.26) * 45, 168, 14, eng.t * 6, "#f59e0b", 1);
        const sprint = kick ? eng.easeOutCubic((p - 0.26) / 0.68) * 295 : 0;
        const x = 195 + sprint;
        if (kick) {
          ctx.strokeStyle = "rgba(253,224,71,0.7)"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x - 62, 162); ctx.lineTo(x - 22, 162); ctx.stroke();
        }
        eng.drawFlame(x, 168 - (kick ? Math.abs(Math.sin(sprint * 0.06)) * 12 : 0), 1.0, 0.9, 1, { color: "blue", mood: kick ? "happy" : "normal", lookX: 3.5 });
      } else if (en === "motivate") {
        // Inner golden heart-fire ignites INSIDE flame's chest -> glows bright & climbs eagerly upward!
        const lit = eng.easeOutCubic(eng.clamp01(p * 1.4));
        const x = 175 + prog * 235, y = 172 - prog * 36;
        P.drawRipple(ctx, x, y, 24 + lit * 34, "253,224,71", 0.55, 2.5);
        eng.drawFlame(x, y, 0.96, 0.96, 1, { color: lit > 0.4 ? "gold" : "blue", mood: "happy", lookX: 3 });
      } else {
        // impel — Strong deep-indigo moral/inner current waves surge forward propelling determined flame
        for (let i = 0; i < 3; i++) {
          const wx = 120 + prog * 260 - i * 32;
          ctx.strokeStyle = `rgba(167,139,250,${0.8 - i * 0.22})`; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(wx, 166, 36, -0.7, 0.7); ctx.stroke();
        }
        eng.drawFlame(185 + prog * 235, 168, 0.96, 0.96, 1, { color: "blue", mood: "tense", lookX: 3.5 });
      }
      return;
    }

    // ==================== 4. 源于 (origination — 6) ====================
    if (en === "result from") {
      // Bright outcome orb on right traces backward arrow straight to blue cause node on left
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(165, 160, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(435, 160, 22, 0, Math.PI * 2); ctx.fill();
      const bx = 408 - prog * 212;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(408, 160); ctx.lineTo(bx, 160); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx + 10, 152); ctx.lineTo(bx, 160); ctx.lineTo(bx + 10, 168); ctx.stroke();
    } else if (en === "stem from") {
      // Glowing deep root & trunk grows upward branching into a radiant golden blossom at top!
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(260, 206); ctx.quadraticCurveTo(300, 198, 300, 180); ctx.moveTo(340, 206); ctx.quadraticCurveTo(300, 198, 300, 180); ctx.stroke();
      const stemH = prog * 78;
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(300, 182); ctx.lineTo(300, 182 - stemH); ctx.stroke();
      if (prog > 0.65) P.drawStar(ctx, 300, 100, 20 * ((prog - 0.65) / 0.35), eng.t * 1.5, "#fde047", 1);
    } else if (en === "arise from") {
      // Swirling misty cloud-pool below gives birth to a rising luminous purple star
      P.drawCloud(ctx, 300, 188, 1.35, "rgba(100,116,139,0.75)");
      P.drawStar(ctx, 300, 182 - prog * 86, 18 * prog, eng.t * 2, "#c084fc", prog);
    } else if (en === "come of") {
      // Little blue seed planted on left sprouts across timeline into an emerald shoot on right
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(165, 190, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(185, 190); ctx.lineTo(405, 190); ctx.stroke(); ctx.setLineDash([]);
      const g = eng.easeOutBack(eng.clamp01((p - 0.25) / 0.55));
      if (g > 0) {
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(425, 202); ctx.lineTo(425, 202 - g * 58); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.ellipse(438, 152, 12 * g, 6 * g, -0.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (en === "be due to") {
      // Tilting tower on right connects via crisp attribution pointer straight to loose base block on left
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(145, 174, 42, 30, 5); ctx.fill();
      ctx.save(); ctx.translate(415, 204); ctx.rotate(0.24 * prog);
      ctx.fillStyle = "#64748b"; ctx.fillRect(-18, -82, 36, 82); ctx.restore();
      ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(395, 162); ctx.lineTo(395 - prog * 200, 184); ctx.stroke(); ctx.setLineDash([]);
    } else {
      // follow from — Two crisp logical premise blocks [A][B] illuminate in order, deducing golden conclusion star [C]!
      [0, 1].forEach((i) => {
        const on = p > i * 0.22;
        ctx.fillStyle = on ? "#38bdf8" : "#334155";
        ctx.beginPath(); ctx.roundRect(125 + i * 86, 140, 64, 44, 8); ctx.fill();
      });
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(286, 162); ctx.lineTo(286 + prog * 110, 162); ctx.stroke();
      if (p > 0.55) P.drawStar(ctx, 435, 162, 22 * eng.easeOutBack((p - 0.55) / 0.35), eng.t * 2, "#fde047", 1);
    }
  };
})();
