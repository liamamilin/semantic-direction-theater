// Zero-Text 3-Act Mime Scene: #30 情感 (Emotion — 58/58 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["情感"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "rage" || en === "hate" || en === "abominate" || en === "be startled" || en === "be frightened of") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5.5; eng.spawnParticles(300, 150, "#ef4444", 20, 3.5); }
      }, 780);
    } else if (en === "love" || en === "exult" || en === "delight in" || en === "rejoice" || en === "marvel") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 130, "#fde047", 20, 3.0);
      }, 880);
    } else {
      eng.spawnParticles(300, 155, "#f472b6", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["情感"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 喜爱 (liking — 6) ====================
    if (dir === "喜爱") {
      if (en === "like") {
        eng.drawFlame(195, 172 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 405, 158, 20, eng.t * 1.2, "#38bdf8", 1);
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(235 + prog * 130, 148 - Math.sin(prog * Math.PI) * 24, 9, 0, Math.PI * 2); ctx.fill();
      } else if (en === "love") {
        const d = (1 - prog) * 58;
        eng.drawFlame(262 - d, 172, 0.94, 0.94, 1, { mood: "happy", lookX: 2 });
        eng.drawFlame(338 + d, 172, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -2 });
        ctx.fillStyle = `rgba(244,63,94,${0.24 * prog})`; ctx.beginPath(); ctx.arc(300, 156, 66 * prog, 0, Math.PI * 2); ctx.fill();
        P.drawStar(ctx, 300, 102 - prog * 14, 18 * prog, eng.t * 2, "#f43f5e", 1);
      } else if (en === "enjoy") {
        // Surfing a smooth golden joy ribbon effortlessly!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 115; x <= 485; x += 8) {
          const y = 182 + Math.sin(x * 0.035 - eng.t * 3) * 18;
          if (x === 115) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const fx = 155 + prog * 280, fy = 160 + Math.sin(fx * 0.035 - eng.t * 3) * 18;
        eng.drawFlame(fx, fy, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      } else if (en === "be fond of") {
        // Warm hearth glow; orange flame leans gently toward cute little blue companion with soft rose ripples
        ctx.fillStyle = "rgba(251,146,60,0.14)"; ctx.beginPath(); ctx.arc(300, 168, 92, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(245 + prog * 18, 172, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(345, 180, 0.68, 0.68, 1, { color: "blue", mood: "happy", lookX: -2 });
        P.drawRipple(ctx, 345, 166, 18 + prog * 46, "244,114,182", 1 - prog * 0.6, 2.2);
      } else if (en === "care for") {
        // Protective warm emerald-gold umbrella arc shielding tiny glowing sprout!
        ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(300, 202); ctx.lineTo(300, 166); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 162, 11, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(225, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 178, 52 * prog, Math.PI, 0); ctx.stroke();
      } else {
        // delight in — Joyful bouncing fountain of multicolored sparkles around ecstatic flame!
        const jump = Math.abs(Math.sin(eng.t * 7)) * 22;
        eng.drawFlame(300, 176 - jump, 0.94, 0.94, 1, { color: "gold", mood: "happy" });
        ["#fde047", "#f472b6", "#38bdf8", "#4ade80"].forEach((col, i) => {
          const a = -Math.PI * 0.85 + i * 0.56;
          P.drawStar(ctx, 300 + Math.cos(a) * (36 + prog * 64), 146 + Math.sin(a) * (28 + prog * 54), 12 * prog, eng.t * 3 + i, col, 1);
        });
      }
      return;
    }

    // ==================== 2. 厌恶 (dislike — 6) ====================
    if (dir === "厌恶") {
      if (en === "dislike") {
        eng.drawFlame(215 - prog * 28, 174, 0.9, 0.9, 1, { mood: "calm", lookX: -2 });
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(380, 146, 44, 44, 6); ctx.fill();
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(285, 164); ctx.lineTo(325, 164); ctx.stroke();
      } else if (en === "hate") {
        // Fierce crimson lightning bolt violently shoving dark block far away!
        eng.drawFlame(155, 172, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(195, 158); ctx.lineTo(245, 144); ctx.lineTo(265, 170); ctx.lineTo(315 + prog * 65, 158); ctx.stroke();
        ctx.fillStyle = "#334155"; ctx.fillRect(345 + prog * 125, 138, 44, 44);
      } else if (en === "detest") {
        // Heavy iron-red X-wall slams down completely blocking thorny green sphere!
        eng.drawFlame(165, 172, 0.9, 0.9, 1, { mood: "tense", lookX: -2 });
        ctx.fillStyle = "#dc2626"; ctx.fillRect(288, 72 + prog * 26, 20, 110);
        ctx.fillStyle = "#4d7c0f"; ctx.beginPath(); ctx.arc(415, 164, 24, 0, Math.PI * 2); ctx.fill();
      } else if (en === "loathe") {
        // Visceral toxic-green fumes make flame recoil shuddering backward!
        ctx.fillStyle = "#65a30d"; ctx.beginPath(); ctx.arc(415, 176, 22, 0, Math.PI * 2); ctx.fill();
        [0, 1].forEach((k) => {
          ctx.strokeStyle = "rgba(132,204,22,0.75)"; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let y = 152; y >= 94; y -= 8) {
            const x = 405 + k * 20 + Math.sin(y * 0.14 + eng.t * 5) * 8;
            if (y === 152) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
        const sh = Math.sin(eng.t * 28) * 3;
        eng.drawFlame(255 - prog * 95 + sh, 174, 0.88, 0.88, 1, { mood: "sad", lookX: -3 });
      } else if (en === "abhor") {
        // Pure radiant flame casts moral crimson banishing beam away from jagged dark stain
        eng.drawFlame(175, 170, 0.94, 0.94, 1, { color: "gold", mood: "tense", lookX: 3 });
        ctx.fillStyle = "rgba(239,68,68,0.28)";
        ctx.beginPath(); ctx.moveTo(215, 152); ctx.lineTo(445, 108); ctx.lineTo(445, 198); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.moveTo(410, 188); ctx.lineTo(428, 140); ctx.lineTo(456, 188); ctx.closePath(); ctx.fill();
      } else {
        // abominate — Dramatic crimson thunderbolt blasts dark obsidian block clean off stage!
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(300, 44); ctx.lineTo(286, 104); ctx.lineTo(316, 118); ctx.lineTo(300, 168); ctx.stroke();
        const blast = p > 0.42 ? eng.easeOutCubic((p - 0.42) / 0.58) * 185 : 0;
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.5;
        ctx.fillRect(272 + blast, 154 - blast * 0.3, 56, 48); ctx.strokeRect(272 + blast, 154 - blast * 0.3, 56, 48);
      }
      return;
    }

    // ==================== 3. 恐惧 (fear — 5) ====================
    if (dir === "恐惧") {
      if (en === "fear") {
        // Giant dark looming spire stretches right while orange flame shrinks back
        ctx.fillStyle = "#1e1b4b";
        ctx.beginPath(); ctx.moveTo(340, 206); ctx.lineTo(425, 68); ctx.lineTo(500, 206); ctx.closePath(); ctx.fill();
        eng.drawFlame(235 - prog * 75, 178, 0.92 - prog * 0.18, 0.92 - prog * 0.18, 1, { mood: "sad", lookX: 3 });
      } else if (en === "dread") {
        // Slow ominous dark storm & heavy approaching red ring make flame crouch low in gloom
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.arc(430 - prog * 75, 102, 34, 0, Math.PI * 2); ctx.arc(465 - prog * 75, 110, 26, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(215, 186, 0.9, 0.72, 1, { mood: "sad", lookX: 3 });
        P.drawRipple(ctx, 430 - prog * 75, 102, 36 + prog * 68, "239,68,68", 0.65, 2.5);
      } else if (en === "be afraid of") {
        // Prickly purple ball bounces right; orange hides behind solid cyan shield!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(235, 134, 18, 70, 5); ctx.fill();
        eng.drawFlame(185, 174, 0.86, 0.86, 1, { mood: "surprised", lookX: 3 });
        ctx.fillStyle = "#7c3aed"; ctx.beginPath(); ctx.arc(395 - Math.sin(eng.t * 4) * 28, 166, 22, 0, Math.PI * 2); ctx.fill();
      } else if (en === "be scared of") {
        // Rapidly shivering flame with flying cyan sweat-drops!
        const sh = Math.sin(eng.t * 42) * 5;
        eng.drawFlame(240 + sh, 174, 0.88, 0.88, 1, { mood: "surprised", lookX: 3 });
        [0, 1].forEach((i) => {
          const sp = (p * 2 + i * 0.4) % 1;
          ctx.fillStyle = "#7dd3fc"; ctx.beginPath(); ctx.arc(210 - sp * 38, 140 - sp * 26, 4.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(435, 152, 34, 0, Math.PI * 2); ctx.fill();
      } else {
        // be frightened of — Sudden crimson-white flash startles flame leaping backward!
        const flash = p > 0.35 && p < 0.55;
        if (flash) { ctx.fillStyle = "rgba(254,240,138,0.28)"; ctx.fillRect(100, 60, 400, 150); }
        const recoil = p > 0.35 ? eng.easeOutCubic((p - 0.35) / 0.55) * 115 : 0;
        eng.drawFlame(310 - recoil, 172 - (p > 0.35 && p < 0.65 ? 28 : 0), 0.9, 0.9, 1, { mood: p > 0.35 ? "surprised" : "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 4. 喜悦 (joy — 6) ====================
    if (dir === "喜悦") {
      if (en === "rejoice") {
        // Grand sunrise fan rays across whole stage while flame lifts twin golden stars!
        for (let i = 0; i < 7; i++) {
          const a = -Math.PI + (i / 6) * Math.PI;
          ctx.strokeStyle = `rgba(253,224,71,${0.32 * prog})`; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(300, 200); ctx.lineTo(300 + Math.cos(a) * 175 * prog, 200 + Math.sin(a) * 135 * prog); ctx.stroke();
        }
        eng.drawFlame(300, 174, 0.96, 0.96, 1, { color: "gold", mood: "happy" });
        P.drawStar(ctx, 245, 118, 14 * prog, eng.t * 2, "#fde047", 1);
        P.drawStar(ctx, 355, 118, 14 * prog, -eng.t * 2, "#fde047", 1);
      } else if (en === "be glad") {
        // Dark cloud drifts off right -> relieved emerald-gold aura warms smiling flame!
        ctx.fillStyle = `rgba(100,116,139,${0.6 * (1 - prog)})`;
        ctx.beginPath(); ctx.arc(300 + prog * 175, 102, 28, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 174, 0.94, 0.94, 1, { mood: "happy" });
        P.drawRipple(ctx, 300, 162, 26 + prog * 75, "74,222,128", 1 - prog * 0.5, 2.5);
      } else if (en === "be pleased") {
        // Composed satisfied nod with neat green checkmark orb clicking into place
        eng.drawFlame(240, 174 + Math.sin(eng.t * 5) * 4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(375, 152, 22 * prog, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#064e3b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(365, 152); ctx.lineTo(373, 160); ctx.lineTo(387, 144); ctx.stroke();
      } else if (en === "exult") {
        // Triumphant leap atop golden podium with twin firework bursts!
        ctx.fillStyle = "#d97706"; ctx.fillRect(256, 176, 88, 30);
        const jump = Math.abs(Math.sin(eng.t * 6.5)) * 32;
        eng.drawFlame(300, 150 - jump, 0.96, 0.96, 1, { color: "gold", mood: "happy" });
        [185, 415].forEach((fx) => P.drawStar(ctx, fx, 108, 18 * prog, eng.t * 4, "#f472b6", 1));
      } else if (en === "be delighted") {
        // 4 blooming pink-gold petals open joyfully around bouncing flame!
        eng.drawFlame(300, 174 - Math.abs(Math.sin(eng.t * 5)) * 14, 0.92, 0.92, 1, { mood: "happy" });
        [0, 1, 2, 3].forEach((i) => {
          const a = i * (Math.PI / 2) + eng.t * 1.2;
          ctx.fillStyle = i % 2 === 0 ? "#f472b6" : "#fde047";
          ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 58 * prog, 152 + Math.sin(a) * 42 * prog, 11 * prog, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // be happy — Sunny floating balloons & gentle cheerful bobbing!
        eng.drawFlame(300, 176 + bob, 0.94, 0.94, 1, { mood: "happy" });
        [["#fde047", 215], ["#38bdf8", 385]].forEach(([col, bx], i) => {
          const by = 114 - prog * 18 + Math.sin(eng.t * 3 + i) * 6;
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bx, by, 16, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx, by + 16); ctx.lineTo(bx, by + 44); ctx.stroke();
        });
      }
      return;
    }

    // ==================== 5. 悲伤 (sorrow — 6) ====================
    if (dir === "悲伤") {
      if (en === "grieve") {
        // Deep indigo veil; flame bows beside fading hollow gold outline
        ctx.fillStyle = "rgba(15,23,42,0.5)"; ctx.fillRect(100, 72, 400, 134);
        eng.drawFlame(235, 180, 0.9, 0.8, 1, { mood: "sad", lookX: 2 });
        ctx.strokeStyle = `rgba(253,224,71,${0.55 * (1 - prog * 0.5)})`; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(375, 164, 24, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "mourn") {
        // Quiet memorial stone + flickering small tribute candle; two muted flames stand bowed
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(276, 118, 48, 86, 14); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 108, 6 + Math.sin(eng.t * 8) * 1.5, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(200, 178, 0.82, 0.78, 0.85, { color: "blue", mood: "sad", lookX: 2 });
        eng.drawFlame(400, 178, 0.82, 0.78, 0.85, { color: "blue", mood: "sad", lookX: -2 });
      } else if (en === "lament") {
        // Wilting pink petal drifts down in autumn violet breeze while flame watches wistfully
        eng.drawFlame(195, 174, 0.9, 0.9, 1, { mood: "sad", lookX: 3 });
        const px = 340 + Math.sin(prog * Math.PI * 2) * 32, py = 92 + prog * 102;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.ellipse(px, py, 13, 6, prog * 2, 0, Math.PI * 2); ctx.fill();
      } else if (en === "be sad") {
        // Classic gentle raincloud directly above downcast flame
        ctx.fillStyle = "#64748b";
        ctx.beginPath(); ctx.arc(285, 96, 20, 0, Math.PI * 2); ctx.arc(315, 96, 22, 0, Math.PI * 2); ctx.fill();
        P.drawRain(ctx, eng.t, 265, 335, 114, 198, "rgba(125,211,252,0.7)", 10, 0);
        eng.drawFlame(300, 180, 0.9, 0.82, 1, { color: "blue", mood: "sad" });
      } else if (en === "sorrow") {
        // Quiet still deep-blue concentric melancholic twilight rings
        eng.drawFlame(300, 178, 0.9, 0.85, 0.92, { color: "blue", mood: "sad" });
        [0, 1, 2].forEach((i) => {
          ctx.strokeStyle = `rgba(96,165,250,${0.55 - i * 0.15})`; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(300, 168, 34 + i * 24 + prog * 14, 0, Math.PI * 2); ctx.stroke();
        });
      } else {
        // weep for — Luminous crystal teardrops stream steadily downward onto a tiny faded bloom!
        eng.drawFlame(265, 168, 0.92, 0.92, 1, { mood: "sad", lookX: 2 });
        [0, 1, 2].forEach((i) => {
          const tp = (p * 1.8 + i * 0.33) % 1;
          ctx.fillStyle = "#7dd3fc"; ctx.beginPath(); ctx.arc(284 + i * 10, 152 + tp * 48, 4.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(345, 194, 10, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 6. 愤怒 (anger — 6) ====================
    if (dir === "愤怒") {
      if (en === "be angry with") {
        eng.drawFlame(180, 170, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(420, 172, 0.9, 0.9, 1, { color: "blue", mood: "surprised", lookX: -3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(222, 150); ctx.lineTo(295, 138); ctx.lineTo(315, 164); ctx.lineTo(378, 152); ctx.stroke();
      } else if (en === "resent") {
        // Blue sits on shiny gold pedestal while sidelined orange smolders dark purple-red embers!
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(365, 174, 88, 30);
        eng.drawFlame(409, 148, 0.88, 0.88, 1, { color: "blue", mood: "happy" });
        eng.drawFlame(175, 176, 0.9, 0.86, 1, { mood: "tense", lookX: 3 });
        P.drawRipple(ctx, 175, 168, 22 + prog * 44, "220,38,38", 0.75, 2.5);
      } else if (en === "fume") {
        // Pacing left-right puffing hot steam clouds straight out of crown!
        const fx = 300 + Math.sin(eng.t * 5) * 65;
        eng.drawFlame(fx, 174, 0.94, 0.94, 1, { mood: "tense" });
        [0, 1, 2].forEach((i) => {
          const sp = (p * 2.2 + i * 0.33) % 1;
          ctx.fillStyle = `rgba(248,113,113,${0.8 - sp * 0.7})`;
          ctx.beginPath(); ctx.arc(fx + (i - 1) * 14, 134 - sp * 58, 9 + sp * 10, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "seethe") {
        // Tight dark-red shell containing violently churning internal magma bubbles!
        ctx.fillStyle = "#450a0a"; ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 156, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [0, 1, 2, 3].forEach((i) => {
          const a = eng.t * 6 + i * 1.57;
          ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 20, 156 + Math.sin(a) * 20, 9, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "rage") {
        // Volcanic crimson shockwaves & fiery spikes blasting outward!
        const sh = Math.sin(eng.t * 36) * 4;
        eng.drawFlame(300 + sh, 172, 1.08, 1.08, 1, { mood: "tense" });
        [0, 1, 2].forEach((i) => {
          const rp = (eng.t * 1.5 + i * 0.33) % 1;
          P.drawRipple(ctx, 300, 156, 20 + rp * 155, "239,68,68", 1 - rp, 4);
        });
      } else {
        // bristle — 12 sharp defensive spikes snap abruptly outward as blue orb approaches!
        eng.drawFlame(255, 172, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        for (let i = 0; i < 12; i++) {
          const a = i * (Math.PI * 2 / 12);
          ctx.strokeStyle = "#f97316"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(255 + Math.cos(a) * 32, 162 + Math.sin(a) * 32);
          ctx.lineTo(255 + Math.cos(a) * (32 + prog * 26), 162 + Math.sin(a) * (32 + prog * 26)); ctx.stroke();
        }
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(435 - prog * 65, 162, 16, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 7. 希望 (hope — 5) ====================
    if (dir === "希望") {
      if (en === "hope") {
        // Tiny emerald sprout pushes up from dark soil toward warm golden sunbeam!
        P.drawSpotlight(ctx, 300, 24, 155, 0.24 * prog, "253,224,71", eng.t);
        ctx.fillStyle = "#334155"; ctx.fillRect(190, 186, 220, 20);
        ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(300, 186); ctx.lineTo(300, 186 - prog * 62); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 186 - prog * 66, 13 * prog, 0, Math.PI * 2); ctx.fill();
      } else if (en === "be hopeful") {
        // Overcast clouds split open revealing bright amber-blue sky as flame smiles upward
        ctx.fillStyle = "#64748b";
        ctx.beginPath(); ctx.arc(265 - prog * 95, 96, 26, 0, Math.PI * 2); ctx.arc(335 + prog * 95, 96, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 96, 20 * prog, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 176, 0.92, 0.92, 1, { mood: "happy" });
      } else if (en === "look forward to") {
        // Stepping stones lead eagerly toward pulsing festival star on right!
        [235, 290, 345].forEach((dx) => { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(dx, 194, 7, 0, Math.PI * 2); ctx.fill(); });
        eng.drawFlame(155 + prog * 45, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 435, 142, 22 + Math.sin(eng.t * 5) * 3, eng.t * 1.5, "#fde047", 1);
      } else if (en === "wish") {
        // Shooting star streaks across night sky while flame launches a glowing wish-spark upward!
        const sx = 475 - prog * 310, sy = 76 + prog * 42;
        P.drawStar(ctx, sx, sy, 14, eng.t * 3, "#fde047", 1);
        ctx.strokeStyle = "rgba(253,224,71,0.5)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 54, sy - 8); ctx.stroke();
        eng.drawFlame(220, 178, 0.9, 0.9, 1, { mood: "happy", lookX: 2 });
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(220 + prog * 65, 142 - prog * 48, 7, 0, Math.PI * 2); ctx.fill();
      } else {
        // trust that — Warm golden bridge arches smoothly over misty gap to steady beacon!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(165, 186); ctx.quadraticCurveTo(300, 126, 165 + prog * 270, 186); ctx.stroke();
        eng.drawFlame(165, 172, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        P.drawStar(ctx, 445, 152, 16, eng.t, "#4ade80", 1);
      }
      return;
    }

    // ==================== 8. 惊讶 (surprise — 6) ====================
    if (dir === "惊讶") {
      if (en === "be surprised at") {
        // Gift box pops open -> flame hops with surprised eyes & yellow burst ring!
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(365, 158, 52, 44);
        const pop = p > 0.35;
        if (pop) P.drawStar(ctx, 391, 118, 18, eng.t * 3, "#fde047", 1);
        eng.drawFlame(215, 174 - (pop ? 18 : 0), 0.92, 0.92, 1, { mood: pop ? "surprised" : "calm", lookX: 3 });
      } else if (en === "marvel") {
        // Shimmering multicolor aurora ribbon dances across sky while awestruck flame gazes up!
        ["#4ade80", "#38bdf8", "#c084fc"].forEach((col, i) => {
          ctx.strokeStyle = col; ctx.lineWidth = 5;
          ctx.beginPath();
          for (let x = 135; x <= 465; x += 10) {
            const y = 92 + i * 14 + Math.sin(x * 0.03 + eng.t * 3 + i) * 14;
            if (x === 135) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
        eng.drawFlame(300, 178, 0.92, 0.92, 1, { mood: "surprised" });
      } else if (en === "be astonished") {
        // Giant glowing meteor halts mid-air -> triple white-gold shock rings expand!
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(385, 124, 28 * prog, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(185, 174, 0.94, 0.94, 1, { mood: "surprised", lookX: 3 });
        [0, 1, 2].forEach((i) => P.drawRipple(ctx, 185, 152, 24 + i * 24 + prog * 36, "253,224,71", 0.7 - i * 0.2, 2.5));
      } else if (en === "be amazed") {
        // Dazzling geometric kaleidoscope of 6 rotating stars around delighted flame!
        eng.drawFlame(300, 176, 0.9, 0.9, 1, { mood: "happy" });
        for (let i = 0; i < 6; i++) {
          const a = i * (Math.PI / 3) + eng.t * 1.8;
          P.drawStar(ctx, 300 + Math.cos(a) * 64 * prog, 144 + Math.sin(a) * 44 * prog, 12 * prog, eng.t * 3, i % 2 ? "#38bdf8" : "#f472b6", 1);
        }
      } else if (en === "be startled") {
        // Sharp red bolt snaps right behind flame making it jump straight up!
        const hit = p > 0.36;
        if (hit) {
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(395, 86); ctx.lineTo(375, 124); ctx.lineTo(395, 134); ctx.lineTo(372, 168); ctx.stroke();
        }
        const jump = hit ? Math.sin(eng.clamp01((p - 0.36) / 0.45) * Math.PI) * 48 : 0;
        eng.drawFlame(270, 176 - jump, 0.92, 0.92, 1, { mood: hit ? "surprised" : "calm", lookX: 3 });
      } else {
        // be taken aback — Unexpected cyan wave pushes flame two steps backward onto its heels!
        const push = p > 0.35 ? eng.easeOutCubic((p - 0.35) / 0.65) * 95 : 0;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(415 - prog * 115, 162, 28, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
        eng.drawFlame(285 - push, 174, 0.92, 0.92, 1, { mood: p > 0.35 ? "surprised" : "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 9. 担忧 (worry — 4) ====================
    if (dir === "担忧") {
      if (en === "worry") {
        eng.drawFlame(300, 176, 0.92, 0.92, 1, { mood: "sad" });
        [0, 1, 2].forEach((i) => {
          const a = eng.t * 2.2 + i * (Math.PI * 2 / 3);
          ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 44, 114 + Math.sin(a) * 16, 13, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "be anxious") {
        // Rapidly pulsing crimson heartbeat waveform behind jittering flame!
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 115; x <= 485; x += 12) {
          const spike = ((x / 12) % 4 === 0) ? -28 : 0;
          const y = 136 + spike * Math.sin(eng.t * 14);
          if (x === 115) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        eng.drawFlame(300 + Math.sin(eng.t * 32) * 3, 176, 0.9, 0.9, 1, { mood: "tense" });
      } else if (en === "fret") {
        // Restless tight pacing back and forth between two tiny amber pebbles!
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(215, 196, 6, 0, Math.PI * 2); ctx.arc(385, 196, 6, 0, Math.PI * 2); ctx.fill();
        const fx = 300 + Math.sin(eng.t * 6.5) * 58;
        eng.drawFlame(fx, 174, 0.88, 0.88, 1, { mood: "tense", lookX: Math.cos(eng.t * 6.5) > 0 ? 3 : -3 });
      } else {
        // be concerned about — Caring flame casts protective cyan-amber spotlight over fragile little blue flame!
        eng.drawFlame(185, 172, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(405, 180, 0.7, 0.7, 1, { color: "blue", mood: "sad", lookX: -2 });
        ctx.strokeStyle = "rgba(56,189,248,0.7)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(405, 172, 36 * prog, 0, Math.PI * 2); ctx.stroke();
      }
      return;
    }

    // ==================== 10. 后悔 (regret — 4) ====================
    if (dir === "后悔") {
      if (en === "regret") {
        // Looking back left at a cracked hourglass with reverse violet arc
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(165, 128); ctx.lineTo(205, 128); ctx.lineTo(165, 192); ctx.lineTo(205, 192); ctx.closePath(); ctx.stroke();
        eng.drawFlame(385, 174, 0.92, 0.92, 1, { mood: "sad", lookX: -3 });
        ctx.strokeStyle = "#c084fc"; ctx.setLineDash([6, 4]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(355, 146); ctx.quadraticCurveTo(285, 92, 355 - prog * 145, 146); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "repent") {
        // Purifying golden beam clears dark gray blotches as bowed flame turns clean & radiant!
        P.drawSpotlight(ctx, 300, 22, 150, 0.25 * prog, "254,240,138", eng.t);
        eng.drawFlame(300, 178, 0.92, 0.84 + prog * 0.1, 1, { color: prog > 0.7 ? "gold" : "orange", mood: prog > 0.7 ? "calm" : "sad" });
        [0, 1, 2].forEach((i) => {
          ctx.fillStyle = `rgba(71,85,105,${1 - prog})`;
          ctx.beginPath(); ctx.arc(265 + i * 35, 168 - prog * 55, 8, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "rue") {
        // Staring bitterly at a red wrong-turn sign on left, shaking head in heavy remorse
        ctx.fillStyle = "#dc2626"; ctx.fillRect(160, 124, 48, 22); ctx.fillStyle = "#64748b"; ctx.fillRect(181, 146, 6, 56);
        eng.drawFlame(375 + Math.sin(eng.t * 10) * 4, 176, 0.92, 0.86, 1, { mood: "sad", lookX: -3 });
      } else {
        // be sorry for — Empathetic orange flame shares warm pink comfort halo with sad little blue flame!
        eng.drawFlame(235 + prog * 28, 174, 0.92, 0.92, 1, { mood: "sad", lookX: 3 });
        eng.drawFlame(355, 180, 0.76, 0.76, 1, { color: "blue", mood: "sad", lookX: -2 });
        ctx.fillStyle = `rgba(244,114,182,${0.22 * prog})`; ctx.beginPath(); ctx.arc(315, 170, 68 * prog, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 11. 嫉妒 (envy — 4) ====================
    if (en === "envy") {
      // Blue holds golden crown on right; orange gazes longingly with green-gold thought-crown overhead!
      eng.drawFlame(420, 172, 0.92, 0.92, 1, { color: "blue", mood: "happy" });
      P.drawStar(ctx, 420, 118, 16, 0, "#fde047", 1);
      eng.drawFlame(180, 174, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
      ctx.strokeStyle = "#4ade80"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(180, 118, 18 * prog, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    } else if (en === "be jealous of") {
      // Two blue flames cozy under pink heart; sidelined orange burns sharp green-red sparks!
      eng.drawFlame(355, 174, 0.86, 0.86, 1, { color: "blue", mood: "happy", lookX: 2 });
      eng.drawFlame(435, 174, 0.86, 0.86, 1, { color: "blue", mood: "happy", lookX: -2 });
      P.drawStar(ctx, 395, 118, 14, eng.t * 1.5, "#f472b6", 1);
      eng.drawFlame(165, 174, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
      P.drawRipple(ctx, 165, 160, 18 + prog * 48, "34,197,94", 0.8, 2.5);
    } else if (en === "begrudge") {
      // Grumpy orange casts dark green shadow cloud trying to dim blue's golden star!
      eng.drawFlame(425, 172, 0.9, 0.9, 1, { color: "blue", mood: "happy" });
      P.drawStar(ctx, 425, 120, 16, eng.t, "#fde047", 1);
      eng.drawFlame(165, 174, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
      ctx.fillStyle = "rgba(22,101,52,0.68)";
      ctx.beginPath(); ctx.arc(235 + prog * 175, 124, 24, 0, Math.PI * 2); ctx.fill();
    } else {
      // be envious of — Tall gleaming trophy tower on right; shorter orange stretches up with envious emerald eyes!
      ctx.fillStyle = "#1e3a8a"; ctx.fillRect(375, 124, 68, 80);
      P.drawStar(ctx, 409, 100, 20, eng.t * 1.5, "#fde047", 1);
      eng.drawFlame(200, 176 - prog * 12, 0.86, 0.86 + prog * 0.2, 1, { mood: "tense", lookX: 3 });
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(232, 152); ctx.lineTo(232 + prog * 140, 112); ctx.stroke();
    }
  };
})();
