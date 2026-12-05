// Zero-Text 3-Act Mime Scene: #31 态度 (Attitude — 29/29 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["态度"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "be let down" || en === "despise" || en === "scorn") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.2; eng.spawnParticles(300, 155, "#ef4444", 16, 3.0); }
      }, 820);
    } else if (en === "believe in" || en === "admire" || en === "esteem" || en === "appreciate") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(310, 135, "#fde047", 18, 2.9);
      }, 880);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["态度"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 信任 (trust — 5) ====================
    if (dir === "信任") {
      if (en === "trust") {
        // Trust-fall: orange flame leans smoothly backward into blue flame's waiting golden safety arc!
        ctx.save(); ctx.translate(235 + prog * 45, 174); ctx.rotate(prog * 0.45);
        eng.drawFlame(0, 0, 0.9, 0.9, 1, { mood: "happy" }); ctx.restore();
        eng.drawFlame(365, 174, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(320, 170, 38, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
      } else if (en === "count on") {
        // Cliff gap bridged right on cue by rock-solid blue flame!
        ctx.fillStyle = "#334155"; ctx.fillRect(105, 188, 125, 18); ctx.fillRect(365, 188, 130, 18);
        const bx = 295, by = 220 - Math.min(1, p * 2.2) * 34;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx - 58, by, 116, 18, 5); ctx.fill();
        eng.drawFlame(155 + prog * 265, 162, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      } else if (en === "have faith in") {
        // Walking steadily into thick mist guided by a radiant inner golden beacon!
        ctx.fillStyle = "rgba(100,116,139,0.45)"; ctx.beginPath(); ctx.roundRect(310, 92, 180, 114, 14); ctx.fill();
        const fx = 155 + prog * 185;
        eng.drawFlame(fx, 174, 0.92, 0.92, 1, { color: "gold", mood: "calm", lookX: 3 });
        P.drawStar(ctx, fx, 122, 14, eng.t * 1.5, "#fde047", 1);
      } else if (en === "confide in") {
        // Secret pink orb shared privately from orange's chest to blue confidant who seals it in a golden ring!
        eng.drawFlame(185, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(415, 174, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(215 + prog * 175, 158, 10, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.78) {
          ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(415, 162, 34, 0, Math.PI * 2); ctx.stroke();
        }
      } else {
        // believe in — Warm sunrise aura beamed onto little blue flame until it grows tall & golden!
        eng.drawFlame(165, 172, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = `rgba(253,224,71,${0.18 * prog})`;
        ctx.beginPath(); ctx.moveTo(205, 152); ctx.lineTo(445, 96); ctx.lineTo(445, 206); ctx.closePath(); ctx.fill();
        const sc = 0.62 + prog * 0.44;
        eng.drawFlame(405, 182 - prog * 14, sc, sc, 1, { color: prog > 0.7 ? "gold" : "blue", mood: "happy", lookX: -2 });
      }
      return;
    }

    // ==================== 2. 感激 (gratitude — 4) ====================
    if (dir === "感激") {
      if (en === "be grateful") {
        eng.drawFlame(200, 174 + Math.sin(prog * Math.PI) * 8, 0.92, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(405, 172, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        P.drawStar(ctx, 200, 162, 12 * prog, eng.t * 2, "#fde047", 1);
        P.drawRipple(ctx, 200, 162, 18 + prog * 56, "253,224,71", 1 - prog * 0.6, 2.5);
      } else if (en === "appreciate") {
        // Blue presents cyan gem -> orange lifts it into warm golden appreciation spotlight!
        P.drawSpotlight(ctx, 300, 28, 130, 0.24 * prog, "253,224,71", eng.t);
        eng.drawFlame(185, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 174, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -3 });
        P.drawStar(ctx, 300, 152 - prog * 22, 18, eng.t * 1.6, "#38bdf8", 1);
      } else if (en === "be thankful") {
        // Storm cloud passes harmlessly -> relieved emerald-gold aura under clear sky!
        ctx.fillStyle = `rgba(100,116,139,${0.65 * (1 - prog)})`;
        ctx.beginPath(); ctx.arc(190 + prog * 280, 92, 26, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 176, 0.94, 0.94, 1, { mood: "happy" });
        P.drawRipple(ctx, 300, 158, 22 + prog * 86, "74,222,128", 1 - prog * 0.5, 2.8);
      } else {
        // feel grateful — Soft concentric warm amber-rose waves swelling quietly from heart!
        eng.drawFlame(300, 176 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy" });
        [0, 1, 2].forEach((i) => {
          ctx.strokeStyle = i % 2 === 0 ? `rgba(251,191,36,${0.7 - i * 0.18})` : `rgba(244,114,182,${0.65 - i * 0.16})`;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(300, 166, 28 + i * 22 + prog * 24, 0, Math.PI * 2); ctx.stroke();
        });
      }
      return;
    }

    // ==================== 3. 满意 (satisfaction — 4) ====================
    if (dir === "满意") {
      if (en === "be satisfied with") {
        // Meter bar fills right to green target line -> flame nods with crisp green check-halo!
        ctx.fillStyle = "#1e293b"; ctx.fillRect(310, 114, 155, 28);
        ctx.fillStyle = "#4ade80"; ctx.fillRect(310, 114, prog * 155, 28);
        eng.drawFlame(195, 174 + Math.sin(eng.t * 5) * 3, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        if (prog > 0.8) P.drawStar(ctx, 388, 128, 15, eng.t * 2, "#fde047", 1);
      } else if (en === "be content with") {
        // Serene flame smiling inside warm cozy amber circle ignoring flashy distant stars!
        ctx.fillStyle = "rgba(251,191,36,0.16)"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(255, 166, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        eng.drawFlame(255, 176, 0.9, 0.9, 1, { mood: "happy" });
        P.drawStar(ctx, 455, 118, 14, eng.t * 2.5, "#64748b", 0.5);
      } else if (en === "feel satisfied") {
        // Completed golden cube sits glowing; flame leans back peacefully with gentle rising ring!
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(355, 154, 46, 46, 7); ctx.fill();
        eng.drawFlame(225, 176 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy", lookX: 2 });
        P.drawRipple(ctx, 225, 128 - prog * 18, 14 + prog * 38, "253,224,71", 1 - prog * 0.7, 2.2);
      } else {
        // rest content — Settling comfortably atop soft blue pillow-cloud on a gentle hill!
        ctx.fillStyle = "rgba(125,211,252,0.35)"; ctx.beginPath(); ctx.ellipse(300, 192, 92, 20, 0, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 168 + Math.sin(eng.t * 2) * 3, 0.92, 0.86, 1, { mood: "happy" });
        ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 162, 58, 0, Math.PI * 2); ctx.stroke();
      }
      return;
    }

    // ==================== 4. 失望 (disappointment — 4) ====================
    if (dir === "失望") {
      if (en === "be disappointed") {
        // High golden expectation bubble pops into dust -> flame slumps down!
        const pop = p > 0.42;
        if (!pop) {
          ctx.fillStyle = "rgba(253,224,71,0.35)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(300, 102, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else {
          P.drawRipple(ctx, 300, 102, 28 + (p - 0.42) * 95, "148,163,184", 1 - (p - 0.42) * 1.7, 2);
        }
        eng.drawFlame(300, 174 + (pop ? 12 : 0), 0.92, pop ? 0.78 : 0.92, 1, { mood: pop ? "sad" : "happy" });
      } else if (en === "be disappointed with") {
        // Gift box opens revealing a dull gray pebble -> flame droops looking at it
        ctx.fillStyle = "#334155"; ctx.fillRect(365, 162, 56, 40);
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(393, 156, 12, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(215, 178 + prog * 6, 0.9, 0.82, 1, { mood: "sad", lookX: 3 });
      } else if (en === "be let down") {
        // Blue helper steps away as orange leans -> orange drops down with hurt violet-red ripple!
        eng.drawFlame(375 + prog * 95, 174, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: 3 });
        const drop = p > 0.35 ? eng.easeOutCubic((p - 0.35) / 0.65) * 28 : 0;
        eng.drawFlame(255, 162 + drop, 0.9, 0.84, 1, { mood: p > 0.35 ? "sad" : "happy", lookX: 3 });
        if (p > 0.55) P.drawRipple(ctx, 255, 192, 14 + (p - 0.55) * 110, "244,63,94", 1 - (p - 0.55) * 2.2, 2.5);
      } else {
        // feel disappointed — Inner amber glow dims steadily to cool slate-blue as flame sinks!
        eng.drawFlame(300, 172 + prog * 12, 0.92, 0.92 - prog * 0.14, 1 - prog * 0.25, { color: prog > 0.55 ? "blue" : "orange", mood: "sad" });
        ctx.strokeStyle = `rgba(148,163,184,${0.6 * prog})`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 176, 42 - prog * 14, 0, Math.PI * 2); ctx.stroke();
      }
      return;
    }

    // ==================== 5. 敬重 (respect — 4) ====================
    if (dir === "敬重") {
      if (en === "respect") {
        // Equal dignified mutual bow across clean golden boundary line!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(300, 118); ctx.lineTo(300, 204); ctx.stroke();
        const bow = Math.sin(prog * Math.PI) * 9;
        eng.drawFlame(215, 172 + bow, 0.92, 0.88, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(385, 172 + bow, 0.92, 0.88, 1, { color: "blue", mood: "calm", lookX: -3 });
      } else if (en === "admire") {
        // Radiant blue flame shines starry artistic beams -> orange gazes with pink-gold awe!
        eng.drawFlame(405, 168, 0.96, 0.96, 1, { color: "blue", mood: "happy" });
        [0, 1, 2].forEach((i) => P.drawStar(ctx, 365 + i * 40, 108, 12, eng.t * 2 + i, "#fde047", 1));
        eng.drawFlame(185, 176, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 245, 134, 11 * prog, eng.t * 2, "#f472b6", 1);
      } else if (en === "look up to") {
        // Tall mentor atop pedestal; smaller orange looks up along rising golden aspiration dots!
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(365, 146, 90, 58);
        eng.drawFlame(410, 118, 0.96, 0.96, 1, { color: "gold", mood: "happy", lookX: -2 });
        eng.drawFlame(185, 182, 0.78, 0.78, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(215, 166); ctx.lineTo(215 + prog * 155, 166 - prog * 48); ctx.stroke(); ctx.setLineDash([]);
      } else {
        // esteem — Grand golden column crowned with laurel star; formal flame sends violet-gold tribute beam!
        ctx.fillStyle = "#334155"; ctx.fillRect(375, 112, 56, 92);
        P.drawStar(ctx, 403, 94, 18, eng.t, "#fde047", 1);
        eng.drawFlame(175, 174, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(215, 152); ctx.lineTo(215 + prog * 155, 108); ctx.stroke();
      }
      return;
    }

    // ==================== 6. 轻视 (contempt — 4) ====================
    if (dir === "轻视") {
      if (en === "despise") {
        // Turns sharply away pushing stark crimson wall against dark muddy orb!
        eng.drawFlame(175, 174, 0.92, 0.92, 1, { mood: "tense", lookX: -3 });
        ctx.fillStyle = "#dc2626"; ctx.fillRect(285, 108, 14, 96 * prog);
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(415, 180, 22, 0, Math.PI * 2); ctx.fill();
      } else if (en === "scorn") {
        // Flicks mocking amber-red arc swatting offered blue card dismissively away!
        eng.drawFlame(215, 172, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        const swat = p > 0.4;
        const cx = swat ? 315 + (p - 0.4) * 240 : 415 - (p / 0.4) * 100;
        const cy = swat ? 156 - (p - 0.4) * 95 : 156;
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(cx, cy, 30, 20);
      } else if (en === "look down on") {
        // Perches haughtily atop tall pillar casting chilly downward beam onto tiny blue flame below!
        ctx.fillStyle = "#1e293b"; ctx.fillRect(145, 134, 72, 70);
        eng.drawFlame(181, 108, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        ctx.fillStyle = `rgba(148,163,184,${0.25 * prog})`;
        ctx.beginPath(); ctx.moveTo(210, 114); ctx.lineTo(435, 166); ctx.lineTo(395, 204); ctx.closePath(); ctx.fill();
        eng.drawFlame(410, 186, 0.64, 0.64, 1, { color: "blue", mood: "sad", lookX: -3 });
      } else {
        // disdain — High-nosed icy flame floats aloft ignoring orb below without even glancing!
        eng.drawFlame(300, 114 - prog * 14, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(220, 152); ctx.lineTo(380, 152); ctx.stroke();
        ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(300, 188, 14, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 7. 在乎 (care — 4) ====================
    if (en === "care about") {
      // Glowing pink heart-tether links flame directly to delicate cyan star; flame rushes closer as it wobbles!
      const sx = 415 + Math.sin(eng.t * 8) * 6;
      eng.drawFlame(175 + prog * 115, 172, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      P.drawStar(ctx, sx, 154, 18, eng.t * 1.5, "#38bdf8", 1);
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(210 + prog * 115, 162); ctx.lineTo(sx - 18, 154); ctx.stroke();
    } else if (en === "mind") {
      // Tiny red speck drops onto neat white table -> flame instantly notices with crisp amber alert ring!
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(235, 184, 160, 14);
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(355, 180, 5, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(185, 170, 0.9, 0.9, 1, { mood: "surprised", lookX: 3 });
      P.drawRipple(ctx, 355, 180, 10 + prog * 42, "245,158,11", 1 - prog * 0.5, 2.5);
    } else if (en === "be concerned with") {
      // Precision cyan spotlight & orbiting focus rings centered directly on key blueprint gear!
      P.drawSpotlight(ctx, 365, 28, 125, 0.24 * prog, "56,189,248", eng.t);
      eng.drawFlame(175, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      ctx.save(); ctx.translate(365, 156); ctx.rotate(eng.t * 1.8);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
    } else {
      // take to heart — Sharp blue remark-dart sinks deep into flame's chest pulsing lingering violet-pink ripple!
      eng.drawFlame(345, 172, 0.94, 0.94, 1, { mood: p > 0.45 ? "sad" : "calm", lookX: -3 });
      if (p < 0.45) {
        const dx = 140 + (p / 0.45) * 195;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.moveTo(dx + 16, 162); ctx.lineTo(dx - 8, 154); ctx.lineTo(dx - 8, 170); ctx.closePath(); ctx.fill();
      } else {
        const rp = (p - 0.45) / 0.55;
        P.drawRipple(ctx, 345, 166, 12 + rp * 64, "192,132,252", 1 - rp * 0.5, 3);
      }
    }
  };
})();
