// Zero-Text 3-Act Mime Scene: #32 意愿 (Will — 28/28 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["意愿"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "determine" || en === "resolve" || en === "aim" || en === "fix on") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.2; eng.spawnParticles(310, 150, "#fde047", 18, 3.1); }
      }, 820);
    } else if (en === "decide" || en === "consent" || en === "settle on" || en === "make up one's mind") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 145, "#4ade80", 16, 2.8);
      }, 880);
    } else {
      eng.spawnParticles(300, 155, "#f472b6", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["意愿"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 想要 (desire — 6) ====================
    if (dir === "想要") {
      if (en === "want") {
        eng.drawFlame(175 + prog * 36, 172, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 425, 148, 20, eng.t * 1.5, "#fde047", 1);
        ctx.strokeStyle = "#fbbf24"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(215 + prog * 36, 156); ctx.lineTo(400, 148); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "wish (to)") {
        // Gentle formal wish lantern rising softly toward star
        eng.drawFlame(215, 176 + Math.sin(prog * Math.PI) * 6, 0.9, 0.88, 1, { mood: "happy", lookX: 3 });
        const lx = 265 + prog * 115, ly = 166 - prog * 64;
        ctx.fillStyle = "rgba(56,189,248,0.35)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(lx, ly, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 435, 96, 15, eng.t, "#fde047", 1);
      } else if (en === "desire") {
        // Deep intense ruby-gold magnetic aura pulling glowing crown jewel!
        eng.drawFlame(185, 172, 0.96, 0.96, 1, { color: "gold", mood: "tense", lookX: 3 });
        [0, 1, 2].forEach((i) => P.drawRipple(ctx, 185, 162, 24 + i * 24 + prog * 38, "244,63,94", 0.7 - i * 0.2, 2.5));
        P.drawStar(ctx, 435 - prog * 75, 156, 20, eng.t * 2, "#f43f5e", 1);
      } else if (en === "would like") {
        // Courteous polite request: neat glowing tray with gentle pastel-gold arc
        eng.drawFlame(175, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#e2e8f0"; ctx.fillRect(355, 178, 86, 8);
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(398, 166, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(215, 160); ctx.quadraticCurveTo(300, 122, 215 + prog * 155, 160); ctx.stroke();
      } else if (en === "feel like") {
        // Casual playful whim bubble popping over relaxed flame!
        eng.drawFlame(220, 176 + bob, 0.92, 0.92, 1, { mood: "happy", lookX: 2 });
        const pop = eng.easeOutBack(eng.clamp01(p * 1.7));
        ctx.fillStyle = "rgba(244,114,182,0.22)"; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(355, 114, 34 * pop, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(355, 114, 12 * pop, 0, Math.PI * 2); ctx.fill();
      } else {
        // care to — Polite offered cyan cup; flame tilts thoughtfully with gentle dotted inclination ring
        eng.drawFlame(195, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(425, 174, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(338, 152, 28, 22, 5); ctx.fill();
        ctx.strokeStyle = "#7dd3fc"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(285, 154, 24 * prog, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }
      return;
    }

    // ==================== 2. 打算 (intention — 6) ====================
    if (dir === "打算") {
      if (en === "intend") {
        // Crisp solid golden vector arrow straight from flame's mind to emerald destination node!
        eng.drawFlame(165, 172, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(205, 154); ctx.lineTo(205 + prog * 195, 154); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(425, 154, 18, 0, Math.PI * 2); ctx.fill();
      } else if (en === "mean (to)") {
        // Original inner blueprint star glowing in flame's thought-halo pointing gently to intended target
        eng.drawFlame(205, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(205, 114, 24, 0, Math.PI * 2); ctx.stroke();
        P.drawStar(ctx, 205, 114, 12, eng.t * 1.5, "#fde047", 1);
        ctx.strokeStyle = "rgba(125,211,252,0.7)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(232, 118); ctx.lineTo(232 + prog * 165, 156); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(415, 158, 14, 0, Math.PI * 2); ctx.fill();
      } else if (en === "plan") {
        // Structured 3-node cyan timeline lighting up 1 -> 2 -> 3 in sequence!
        [185, 300, 415].forEach((nx, i) => {
          const lit = prog > i * 0.28 + 0.08;
          if (i < 2) {
            ctx.strokeStyle = lit ? "#38bdf8" : "#334155"; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(nx + 20, 152); ctx.lineTo(nx + 95, 152); ctx.stroke();
          }
          ctx.fillStyle = lit ? "#4ade80" : "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(nx, 152, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      } else if (en === "aim") {
        // Archery bullseye on right; laser sightline locks dead-center!
        [36, 24, 12].forEach((r, i) => {
          ctx.strokeStyle = i === 2 ? "#ef4444" : "#f8fafc"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(430, 152, r, 0, Math.PI * 2); ctx.stroke();
        });
        eng.drawFlame(145, 172, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(185, 152); ctx.lineTo(185 + prog * 245, 152); ctx.stroke();
        if (prog > 0.85) P.drawStar(ctx, 430, 152, 15, eng.t * 4, "#fde047", 1);
      } else if (en === "have in mind") {
        // Quiet mental cloud already holding a steady glowing candidate star inside
        eng.drawFlame(300, 178, 0.92, 0.92, 1, { mood: "calm" });
        ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 108, 36 * prog, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 300, 108, 16 * prog, 0, "#fde047", 1);
      } else {
        // purpose — Solemn golden compass locks firmly north as gold-trimmed flame sets course!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(300, 134, 44, 0, Math.PI * 2); ctx.stroke();
        ctx.save(); ctx.translate(300, 134); ctx.rotate((1 - prog) * 1.6);
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
        eng.drawFlame(300, 192, 0.72, 0.72, 1, { color: "gold", mood: "calm" });
      }
      return;
    }

    // ==================== 3. 决定 (decision — 6) ====================
    if (dir === "决定") {
      if (en === "decide") {
        // Fork in road -> upper golden path lights up brightly & flame steps confidently onto it!
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(135, 172); ctx.lineTo(275, 172); ctx.lineTo(445, 202); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(275, 172); ctx.lineTo(445, 118); ctx.stroke();
        const fx = 165 + prog * 235;
        const fy = fx < 275 ? 164 : 164 - ((fx - 275) / 170) * 52;
        eng.drawFlame(fx, fy, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      } else if (en === "determine") {
        // Heavy golden anchor-block slams straight down locking emerald base with decisive shockwave!
        const slam = eng.easeOutCubic(eng.clamp01(p * 1.9));
        ctx.fillStyle = "#4ade80"; ctx.fillRect(215, 188, 170, 16);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(268, 66 + slam * 76, 64, 46, 8); ctx.fill();
        if (slam > 0.92) P.drawRipple(ctx, 300, 188, 20 + (p - 0.5) * 145, "253,224,71", 1 - (p - 0.5) * 1.9, 3);
      } else if (en === "resolve") {
        // Blazing diamond-gold core expands shattering gray hesitation ring!
        eng.drawFlame(300, 174, 0.96, 0.96, 1, { color: "gold", mood: "tense" });
        if (p < 0.48) {
          ctx.strokeStyle = "#64748b"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(300, 162, 46, 0, Math.PI * 2); ctx.stroke();
        } else {
          const bp = (p - 0.48) / 0.52;
          P.drawRipple(ctx, 300, 162, 46 + bp * 95, "253,224,71", 1 - bp, 3.5);
          P.drawStar(ctx, 300, 102, 18 * bp, eng.t * 2, "#fde047", 1);
        }
      } else if (en === "settle on") {
        // 3 candidate orbs; orb #2 glows bright emerald & locks gently while others fade!
        [200, 300, 400].forEach((ox, i) => {
          const chosen = i === 1;
          ctx.globalAlpha = chosen ? 1 : 1 - prog * 0.72;
          ctx.fillStyle = chosen && prog > 0.55 ? "#4ade80" : "#38bdf8";
          ctx.beginPath(); ctx.arc(ox, 152, chosen ? 22 + prog * 6 : 16, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (prog > 0.6) P.drawRipple(ctx, 300, 152, 28 + (prog - 0.6) * 110, "74,222,128", 1 - (prog - 0.6) * 2.4, 2.5);
      } else if (en === "fix on") {
        // Reticle sweeps 4 horizontal nodes & pins node #3 with sharp crimson-gold lock!
        [170, 255, 340, 425].forEach((nx, i) => {
          ctx.fillStyle = i === 2 && prog > 0.72 ? "#fde047" : "#475569";
          ctx.beginPath(); ctx.arc(nx, 156, 13, 0, Math.PI * 2); ctx.fill();
        });
        const rx = 170 + prog * 170;
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(rx, 156, 22, 0, Math.PI * 2); ctx.stroke();
      } else {
        // make up one's mind — Swinging pendulum damps to zero & locks firmly onto bright green check!
        const damp = Math.max(0, 1 - p * 1.45);
        const ang = Math.sin(eng.t * 10) * 0.7 * damp + (1 - damp) * 0.45;
        ctx.save(); ctx.translate(300, 92); ctx.rotate(ang);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 82); ctx.stroke();
        ctx.fillStyle = damp < 0.05 ? "#4ade80" : "#fbbf24";
        ctx.beginPath(); ctx.arc(0, 82, 14, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      return;
    }

    // ==================== 4. 愿意 (willingness — 4) ====================
    if (dir === "愿意") {
      if (en === "be willing to") {
        // Open welcoming emerald gate swings wide as happy flame nods in cooperation!
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(300, 202); ctx.lineTo(300 - prog * 64, 122); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(300, 202); ctx.lineTo(300 + prog * 64, 122); ctx.stroke();
        eng.drawFlame(300, 174 + Math.sin(eng.t * 5) * 4, 0.92, 0.92, 1, { mood: "happy" });
      } else if (en === "be ready to") {
        // Coiled runner at green start line with eager golden launch sparks!
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(275, 112); ctx.lineTo(275, 204); ctx.stroke();
        eng.drawFlame(225 + prog * 30, 178, 0.96, 0.84, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 335, 152, 14 * prog, eng.t * 3, "#fde047", 1);
      } else if (en === "be prepared to") {
        // Equipped cyan shield facing dark amber storm cloud—ready to bear the cost!
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(435, 114, 28, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(215, 174, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(235, 168, 42 * prog, -0.8, 0.8); ctx.stroke();
      } else {
        // consent — Formal scroll receives crisp emerald-gold seal of explicit consent!
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(215, 128, 170, 72, 8); ctx.fill(); ctx.stroke();
        if (prog > 0.45) {
          const sp = eng.easeOutBack((prog - 0.45) / 0.55);
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 164, 22 * sp, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#064e3b"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(290, 164); ctx.lineTo(298, 172); ctx.lineTo(312, 156); ctx.stroke();
        }
      }
      return;
    }

    // ==================== 5. 渴望 (longing — 6) ====================
    if (en === "long for") {
      // Distant glowing star across wide twilight sea; flame gazes tenderly from hill!
      ctx.fillStyle = "rgba(30,58,138,0.5)"; ctx.fillRect(100, 184, 400, 22);
      eng.drawFlame(155, 172, 0.9, 0.9, 1, { mood: "sad", lookX: 3 });
      P.drawStar(ctx, 465, 108, 18 + Math.sin(eng.t * 3) * 3, eng.t, "#fde047", 1);
      ctx.strokeStyle = "rgba(253,224,71,0.45)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(192, 152); ctx.lineTo(192 + prog * 245, 152 - prog * 40); ctx.stroke(); ctx.setLineDash([]);
    } else if (en === "yearn for") {
      // Bittersweet aching violet-gold ribbons reaching up toward luminous crescent moon!
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(435, 96, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#171d2b"; ctx.beginPath(); ctx.arc(444, 91, 18, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(185, 178, 0.9, 0.9, 1, { mood: "sad", lookX: 3 });
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(212, 156); ctx.quadraticCurveTo(310, 138, 212 + prog * 195, 156 - prog * 56); ctx.stroke();
    } else if (en === "crave") {
      // Intense pulsing pink-amber magnet spirals pulling jittering flame toward dazzling neon orb!
      const sh = Math.sin(eng.t * 28) * 3;
      eng.drawFlame(175 + prog * 75 + sh, 172, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
      ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(425, 154, 22, 0, Math.PI * 2); ctx.fill();
      [0, 1, 2].forEach((i) => P.drawRipple(ctx, 425, 154, 22 + ((eng.t * 1.4 + i * 0.33) % 1) * 95, "244,114,182", 0.7, 2.5));
    } else if (en === "pine for") {
      // Wistful drooping flame beside window frame as silver-blue petals drift toward distant silhouette
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3; ctx.strokeRect(145, 102, 92, 92);
      eng.drawFlame(191, 176, 0.84 - prog * 0.1, 0.88 - prog * 0.08, 0.9, { mood: "sad", lookX: 3 });
      ctx.fillStyle = "rgba(125,211,252,0.75)";
      ctx.beginPath(); ctx.arc(245 + prog * 165, 146 - Math.sin(prog * Math.PI) * 26, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(148,163,184,0.35)"; ctx.beginPath(); ctx.arc(445, 156, 22, 0, Math.PI * 2); ctx.fill();
    } else if (en === "hanker after") {
      // Restless bouncy flame peeking around corner wall with twitching dotted yellow gaze toward shiny prize!
      ctx.fillStyle = "#334155"; ctx.fillRect(215, 128, 20, 76);
      eng.drawFlame(185 + Math.sin(eng.t * 5) * 10, 174, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      P.drawStar(ctx, 425, 148, 18, eng.t * 2, "#fde047", 1);
      ctx.strokeStyle = "#fde047"; ctx.setLineDash([4, 5]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(235, 152); ctx.lineTo(235 + prog * 168, 148); ctx.stroke(); ctx.setLineDash([]);
    } else {
      // hunger for — Pulsing empty golden ring inside flame eagerly drawing streams of bright light-sparks inward!
      eng.drawFlame(300, 174, 0.94, 0.94, 1, { mood: "tense" });
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(300, 166, 16, 0, Math.PI * 2); ctx.stroke();
      [0, 1, 2, 3, 4].forEach((i) => {
        const a = i * (Math.PI * 2 / 5) + eng.t * 0.8;
        const r = 115 * (1 - prog) + 18;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300 + Math.cos(a) * r, 162 + Math.sin(a) * r * 0.6, 7, 0, Math.PI * 2); ctx.fill();
      });
    }
  };
})();
