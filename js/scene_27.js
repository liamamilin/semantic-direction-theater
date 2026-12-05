// Zero-Text 3-Act Mime Scene: #27 评说 (Appraisal — 16/16 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["评说"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "condemn" || en === "censure" || en === "blame") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(320, 155, "#ef4444", 18, 3.3); }
      }, 820);
    } else if (en === "acclaim" || en === "applaud" || en === "congratulate" || en === "commend") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 130, "#fde047", 20, 3.0);
      }, 900);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["评说"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 称赞 (praise — 6) ====================
    if (dir === "称赞") {
      if (en === "praise") {
        // Warm genuine praise: orange flame beams golden light rays onto blue flame as 3 golden stars float upward
        eng.drawFlame(165, 170 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(420, 170 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3;
        [-18, 0, 18].forEach((dy) => {
          ctx.beginPath(); ctx.moveTo(208, 156 + dy * 0.4); ctx.lineTo(208 + prog * 172, 156 + dy); ctx.stroke();
        });
        [0, 1, 2].forEach((i) => {
          const sp = eng.clamp01((p * 1.4 - i * 0.18));
          if (sp > 0) P.drawStar(ctx, 392 + i * 28, 134 - sp * 42, 11 * sp, eng.t * 1.8 + i, "#fde047", 1);
        });
      } else if (en === "commend") {
        // Official commendation: elevated royal dais, spotlight, senior gold flame pins ribbon-medal onto blue flame!
        P.drawSpotlight(ctx, 360, 24, 145, 0.24, "253,224,71", eng.t);
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(110, 176, 380, 28);
        eng.drawFlame(220, 146, 0.94, 0.94, 1, { color: "gold", mood: "calm", lookX: 3 });
        eng.drawFlame(375, 148, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        const mx = 260 + prog * 115, my = 148 - Math.sin(prog * Math.PI) * 24;
        ctx.fillStyle = "#dc2626"; ctx.fillRect(mx - 5, my + 4, 10, 16);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(mx, my, 10, 0, Math.PI * 2); ctx.fill();
      } else if (en === "applaud") {
        // Stage applause: blue star-performer stands center spotlight while 3 audience flames clap bright rhythmic bursts!
        P.drawSpotlight(ctx, 300, 20, 155, 0.22, "56,189,248", eng.t);
        eng.drawFlame(300, 140 + bob * 0.5, 0.94, 0.94, 1, { color: "blue", mood: "happy" });
        [165, 300, 435].forEach((ax, i) => {
          const clap = Math.abs(Math.sin(eng.t * 10 + i * 0.9));
          eng.drawFlame(ax, 194 - clap * 6, 0.62, 0.62, 0.95, { mood: "happy" });
          if (clap > 0.72) P.drawRipple(ctx, ax, 168, 12 + (clap - 0.72) * 80, "253,224,71", 1 - (clap - 0.72) * 3, 2);
        });
      } else if (en === "acclaim") {
        // Widespread public acclaim: golden masterpiece star on crimson pedestal bathed in 4 sweeping spotlights & confetti!
        ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.roundRect(245, 176, 110, 28, 5); ctx.fill();
        [150, 250, 350, 450].forEach((sx, i) => {
          ctx.strokeStyle = `rgba(253,224,71,${0.22 * prog})`; ctx.lineWidth = 18;
          ctx.beginPath(); ctx.moveTo(sx, 204); ctx.lineTo(300, 118); ctx.stroke();
        });
        P.drawStar(ctx, 300, 126, 26 * prog, eng.t * 1.4, "#fde047", 1);
        [0, 1, 2, 3, 4].forEach((i) => {
          const a = -Math.PI * 0.85 + i * 0.42;
          P.drawStar(ctx, 300 + Math.cos(a) * (62 + prog * 36), 126 + Math.sin(a) * (48 + prog * 24), 9 * prog, eng.t * 3 + i, "#f472b6", 1);
        });
      } else if (en === "speak well of") {
        // Praising someone behind their back / to a third party: orange chats with green listener about distant blue halo!
        eng.drawFlame(155, 174 + bob * 0.3, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(275, 174 + bob * 0.3, 0.86, 0.86, 1, { color: "gold", mood: "happy", lookX: -3 });
        // Thought-cloud portrait of distant blue flame ringed with golden sparks
        ctx.fillStyle = "rgba(30,41,59,0.85)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(430, 128, 44 * prog, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (prog > 0.4) {
          eng.drawFlame(430, 144, 0.68, 0.68, 1, { color: "blue", mood: "happy" });
          P.drawStar(ctx, 466, 98, 11, eng.t * 2, "#fde047", 1);
        }
      } else {
        // compliment — Warm face-to-face personal compliment: delicate pink flower-spark drifts to blue flame's crown making it bounce!
        eng.drawFlame(205, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const bounce = prog > 0.72 ? Math.sin((prog - 0.72) / 0.28 * Math.PI) * 18 : 0;
        eng.drawFlame(395, 172 - bounce, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        const fx = 240 + prog * 145, fy = 148 - Math.sin(prog * Math.PI) * 32;
        P.drawStar(ctx, fx, fy, 13, eng.t * 2.4, "#f472b6", 1);
        if (prog > 0.78) P.drawRipple(ctx, 395, 138, 12 + (prog - 0.78) * 110, "244,114,182", 1 - (prog - 0.78) * 4, 2.2);
      }
      return;
    }

    // ==================== 2. 责备 (blame — 6) ====================
    if (dir === "责备") {
      if (en === "blame") {
        // Pointing responsibility for a broken mess onto blue flame: shattered gray shards -> bold crimson arrow locks onto blue!
        ctx.fillStyle = "#64748b";
        ctx.fillRect(272, 186, 16, 12); ctx.fillRect(294, 192, 18, 10); ctx.fillRect(316, 184, 14, 14);
        eng.drawFlame(150, 170, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(445, 172, 0.9, 0.9, 1, { color: "blue", mood: "sad", lookX: -3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(192, 152); ctx.lineTo(192 + prog * 212, 158); ctx.stroke();
        const ax = 192 + prog * 212;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.moveTo(ax + 12, 158); ctx.lineTo(ax - 4, 148); ctx.lineTo(ax - 4, 168); ctx.closePath(); ctx.fill();
      } else if (en === "criticize") {
        // Analytical critique: framed work center; orange critic marks 3 crimson flaw-dots sequentially along the board!
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(230, 88, 140, 110, 8); ctx.fill(); ctx.stroke();
        eng.drawFlame(145, 170, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(455, 172, 0.86, 0.86, 1, { color: "blue", mood: "calm", lookX: -3 });
        [[268, 118], [312, 142], [284, 170]].forEach(([dx, dy], i) => {
          if (prog > i * 0.28 + 0.1) {
            ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(dx, dy, 11, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(dx - 6, dy - 6); ctx.lineTo(dx + 6, dy + 6); ctx.stroke();
          }
        });
      } else if (en === "condemn") {
        // Severe moral condemnation: towering dark-red verdict beam strikes downward isolating dark jagged wrong in crimson ring!
        const slam = eng.easeOutCubic(eng.clamp01(p * 1.9));
        ctx.fillStyle = `rgba(220,38,38,${0.32 * slam})`;
        ctx.beginPath(); ctx.moveTo(265, 24); ctx.lineTo(335, 24); ctx.lineTo(368, 198); ctx.lineTo(232, 198); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(276, 194); ctx.lineTo(292, 146); ctx.lineTo(314, 162); ctx.lineTo(328, 194); ctx.closePath(); ctx.fill();
        if (slam > 0.85) {
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(300, 172, 46, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (en === "fault") {
        // Nitpicking a tiny flaw: magnifying glass sweeps across smooth blue block, zooming onto 1 tiny micro-crack!
        ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(195, 118, 210, 74, 10); ctx.fill(); ctx.stroke();
        // Tiny crack on right portion
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(342, 142); ctx.lineTo(350, 154); ctx.lineTo(344, 166); ctx.stroke();
        const gx = 215 + prog * 130;
        ctx.strokeStyle = "#f97316"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(gx, 154, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(gx + 17, 171); ctx.lineTo(gx + 34, 188); ctx.stroke();
        if (prog > 0.8) P.drawRipple(ctx, 346, 154, 14 + (prog - 0.8) * 120, "245,158,11", 1 - (prog - 0.8) * 4, 2.5);
      } else if (en === "censure") {
        // Official parliamentary/institutional reprimand: formal crimson-gold banner drops stamping thick red censure bar across dais!
        ctx.fillStyle = "#0f172a"; ctx.fillRect(210, 174, 180, 30);
        eng.drawFlame(300, 150, 0.88, 0.88, 1, { color: "blue", mood: "sad" });
        const drop = eng.easeOutCubic(eng.clamp01(p * 1.6));
        ctx.fillStyle = "#991b1b"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(190, 48 + drop * 44, 220, 34, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ef4444"; ctx.fillRect(218, 62 + drop * 44, 164 * prog, 6);
      } else {
        // reproach — Hurt, disappointed gentle reproof: sad orange flame sends slow bruised-violet sigh wave to downcast blue flame!
        eng.drawFlame(185, 172, 0.92, 0.92, 1, { mood: "sad", lookX: 2.5 });
        eng.drawFlame(415, 180 + prog * 6, 0.88, 0.82, 1, { color: "blue", mood: "sad", lookX: -2 });
        ctx.strokeStyle = "rgba(167,139,250,0.85)"; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 228; x <= 228 + prog * 145; x += 6) {
          const y = 154 + Math.sin(x * 0.08 - eng.t * 3) * 8;
          if (x === 228) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      return;
    }

    // ==================== 3. 致意 (courtesy — 4) ====================
    if (en === "thank") {
      // Warm heartfelt gratitude: orange flame bows softly as radiant emerald-gold appreciation rings & stars drift to blue helper!
      const bow = Math.sin(prog * Math.PI) * 10;
      eng.drawFlame(190, 172 + bow, 0.92, 0.86, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(410, 170, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
      P.drawStar(ctx, 235 + prog * 135, 146 - Math.sin(prog * Math.PI) * 34, 14, eng.t * 2, "#4ade80", 1);
      if (prog > 0.72) P.drawRipple(ctx, 410, 152, 18 + (prog - 0.72) * 120, "74,222,128", 1 - (prog - 0.72) * 3.5, 2.5);
    } else if (en === "apologize") {
      // Sincere apology: orange flame bows deeply low sliding a luminous white-cyan peace orb across a small crack toward blue!
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(295, 194); ctx.lineTo(304, 204); ctx.lineTo(312, 192); ctx.stroke();
      eng.drawFlame(175, 182, 0.9, 0.76, 1, { mood: "sad", lookX: 3 });
      eng.drawFlame(425, 170, 0.92, 0.92, 1, { color: "blue", mood: prog > 0.75 ? "happy" : "calm", lookX: -3 });
      ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(225 + prog * 155, 166, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (en === "congratulate") {
      // Joyful celebration: crowned blue winner on right; orange rushes over bursting golden-pink celebratory fireworks!
      eng.drawFlame(395, 170, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -2 });
      P.drawStar(ctx, 395, 118, 15, 0, "#fde047", 1);
      eng.drawFlame(145 + prog * 125, 170 - Math.abs(Math.sin(prog * Math.PI * 2)) * 14, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      if (prog > 0.5) {
        const fp = (prog - 0.5) * 2;
        [0, 1, 2, 3, 4, 5].forEach((i) => {
          const a = i * (Math.PI / 3) + eng.t;
          P.drawStar(ctx, 340 + Math.cos(a) * fp * 66, 108 + Math.sin(a) * fp * 44, 10 * (1 - fp * 0.3), eng.t * 3, i % 2 ? "#fde047" : "#f472b6", 1);
        });
      }
    } else {
      // greet — Warm meeting greeting: both flames walk in from left & right meeting under a golden rising-sun welcome arch!
      ctx.strokeStyle = `rgba(253,224,71,${0.7 * prog})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(300, 198, 92 * prog, Math.PI, 0); ctx.stroke();
      eng.drawFlame(125 + prog * 115, 172 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(475 - prog * 115, 172 - bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
      if (prog > 0.78) P.drawStar(ctx, 300, 128, 14, eng.t * 2, "#fde047", 1);
    }
  };
})();
