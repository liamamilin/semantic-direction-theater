// Zero-Text 3-Act Mime Scene: #33 抉择 (Choice — 33/33 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["抉择"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "refuse" || en === "balk at" || en === "insist on" || en === "drop") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.2; eng.spawnParticles(300, 155, "#ef4444", 16, 3.0); }
      }, 820);
    } else if (en === "select" || en === "elect" || en === "single out" || en === "hold out for") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(310, 135, "#fde047", 18, 2.9);
      }, 880);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["抉择"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 拒绝 (refusal — 6) ====================
    if (dir === "拒绝") {
      if (en === "refuse") {
        eng.drawFlame(180, 172, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        const hit = p > 0.4;
        const bx = hit ? 295 + (p - 0.4) * 210 : 445 - (p / 0.4) * 150;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx, 146, 38, 34, 6); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.fillRect(272, 128, 12, 72);
      } else if (en === "decline") {
        // Polite bow gently gliding invitation card back to blue flame
        eng.drawFlame(185, 174 + Math.sin(prog * Math.PI) * 8, 0.9, 0.86, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(425, 172, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -3 });
        const cx = 250 + prog * 125;
        ctx.fillStyle = "#fef3c7"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(cx, 148, 36, 24, 4); ctx.fill(); ctx.stroke();
      } else if (en === "turn down") {
        // Offer card flips smoothly downward into muted tray!
        eng.drawFlame(190, 172, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = "#334155"; ctx.fillRect(320, 192, 92, 12);
        ctx.save(); ctx.translate(366, 142 + prog * 40); ctx.rotate(prog * Math.PI);
        ctx.fillStyle = prog > 0.5 ? "#64748b" : "#38bdf8"; ctx.fillRect(-26, -14, 52, 28);
        ctx.restore();
      } else if (en === "balk at") {
        // Tall red barrier looms ahead -> approaching flame brakes hard & skids back!
        ctx.fillStyle = "#dc2626"; ctx.fillRect(380, 96, 22, 108);
        const fx = p < 0.45 ? 140 + (p / 0.45) * 185 : 325 - ((p - 0.45) / 0.55) * 95;
        eng.drawFlame(fx, 174, 0.9, 0.9, 1, { mood: p > 0.45 ? "surprised" : "calm", lookX: 3 });
      } else if (en === "be unwilling to") {
        // Blue tugs pull-rope right while orange digs heels leaning stubbornly left!
        eng.drawFlame(435, 172, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: -3 });
        ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([6, 4]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(215, 166); ctx.lineTo(395, 166); ctx.stroke(); ctx.setLineDash([]);
        ctx.save(); ctx.translate(185, 176); ctx.rotate(-0.28 * prog);
        eng.drawFlame(0, 0, 0.92, 0.92, 1, { mood: "tense", lookX: 3 }); ctx.restore();
      } else {
        // say no to — Tempting pink-gold lure drifts close; principled flame holds crisp red-white crossed circle!
        eng.drawFlame(185, 172, 0.94, 0.94, 1, { mood: "calm", lookX: 3 });
        P.drawStar(ctx, 435 - prog * 95, 152, 18, eng.t * 3, "#f472b6", 1);
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(285, 152, 26 * prog, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(267, 134); ctx.lineTo(303, 170); ctx.stroke();
      }
      return;
    }

    // ==================== 2. 选择 (choice — 6) ====================
    if (dir === "选择") {
      if (en === "choose") {
        // 3 shapes float right -> golden triangle lights up & glides toward flame!
        eng.drawFlame(155, 172, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(385, 108, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.fillRect(369, 176, 32, 26);
        const tx = 385 - prog * 145;
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(tx, 132); ctx.lineTo(tx + 20, 166); ctx.lineTo(tx - 20, 166); ctx.closePath(); ctx.fill();
      } else if (en === "pick") {
        // Casual fruit-picking: 4 colorful orbs on branch; happy flame plucks 1 bright yellow orb!
        ctx.strokeStyle = "#78350f"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(240, 108); ctx.lineTo(465, 108); ctx.stroke();
        ["#f472b6", "#38bdf8", "#fde047", "#4ade80"].forEach((col, i) => {
          const isPicked = i === 2;
          const ox = 275 + i * 52 - (isPicked ? prog * 95 : 0);
          const oy = 126 + (isPicked ? prog * 34 : 0);
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ox, oy, 13, 0, Math.PI * 2); ctx.fill();
        });
        eng.drawFlame(175, 174, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      } else if (en === "select") {
        // Quality scanner sweeps 4 items, spotlighting & lifting the sparkling cyan diamond!
        [195, 265, 335, 405].forEach((x, i) => {
          if (i === 2) {
            const lift = prog > 0.6 ? (prog - 0.6) * 85 : 0;
            P.drawStar(ctx, x, 164 - lift, 18, eng.t * 2, "#38bdf8", 1);
          } else {
            ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(x, 168, 14, 0, Math.PI * 2); ctx.fill();
          }
        });
        const sx = 175 + prog * 160;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sx, 96); ctx.lineTo(sx, 196); ctx.stroke();
      } else if (en === "opt for") {
        // Switch lever routes flame cleanly onto upper emerald track A!
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(120, 182); ctx.lineTo(475, 182); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(235, 182); ctx.lineTo(315, 126); ctx.lineTo(475, 126); ctx.stroke();
        const fx = 140 + prog * 285;
        const fy = fx < 235 ? 168 : (fx < 315 ? 168 - ((fx - 235) / 80) * 56 : 112);
        eng.drawFlame(fx, fy, 0.84, 0.84, 1, { mood: "happy", lookX: 3 });
      } else if (en === "elect") {
        // 3 ballots drop into box -> elected winner rises onto podium crowned with gold star!
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(150, 152, 84, 52);
        [0, 1, 2].forEach((i) => {
          const bp = eng.clamp01(p * 2.2 - i * 0.25);
          if (bp < 1) { ctx.fillStyle = "#fde047"; ctx.fillRect(178 + (i - 1) * 14, 92 + bp * 64, 16, 12); }
        });
        const rise = p > 0.45 ? eng.easeOutCubic((p - 0.45) / 0.55) * 44 : 0;
        eng.drawFlame(395, 178 - rise, 0.92, 0.92, 1, { color: "gold", mood: "happy" });
        if (p > 0.72) P.drawStar(ctx, 395, 86, 16, eng.t * 2, "#fde047", 1);
      } else {
        // single out — Row of 5 blue flames; sharp spotlight beam lifts #4 cleanly above the crowd!
        [150, 225, 300, 375, 450].forEach((x, i) => {
          const isPicked = i === 3;
          const lift = isPicked ? prog * 36 : 0;
          if (isPicked) P.drawSpotlight(ctx, x, 24, 92, 0.28 * prog, "253,224,71", eng.t);
          eng.drawFlame(x, 180 - lift, isPicked ? 0.92 : 0.72, isPicked ? 0.92 : 0.72, isPicked ? 1 : 0.75, { color: isPicked ? "gold" : "blue", mood: "happy" });
        });
      }
      return;
    }

    // ==================== 3. 偏好 (preference — 6) ====================
    if (dir === "偏好") {
      if (en === "prefer") {
        // Smooth glide toward warm golden sun on left which grows brighter while blue square stays dim
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(165, 142, 20 + prog * 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.fillRect(425, 134, 30, 30);
        eng.drawFlame(300 - prog * 78, 174, 0.92, 0.92, 1, { mood: "happy", lookX: -3 });
      } else if (en === "favor") {
        // Bright sponsor spotlight & emerald aura heavily illuminate side A while B sits in shadow
        P.drawSpotlight(ctx, 210, 24, 135, 0.28 * prog, "74,222,128", eng.t);
        eng.drawFlame(210, 172, 0.96, 0.96, 1, { color: "gold", mood: "happy" });
        eng.drawFlame(415, 178, 0.76, 0.76, 0.45, { color: "blue", mood: "calm" });
      } else if (en === "would rather") {
        // Stark contrast: spiky red hazard right vs cozy emerald star left -> flame leaps decisively left!
        P.drawStar(ctx, 165, 152, 20, eng.t * 1.5, "#4ade80", 1);
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(435, 128); ctx.lineTo(462, 178); ctx.lineTo(408, 178); ctx.closePath(); ctx.fill();
        const fx = 335 - prog * 125, fy = 174 - Math.sin(prog * Math.PI) * 46;
        eng.drawFlame(fx, fy, 0.9, 0.9, 1, { mood: "happy", lookX: -3 });
      } else if (en === "like better") {
        // 1 small pink dot for left orb vs 3 bright golden stars for right orb!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(195, 164, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(195, 124, 7 * prog, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(405, 164, 24, 0, Math.PI * 2); ctx.fill();
        [372, 405, 438].forEach((sx, i) => P.drawStar(ctx, sx, 118, 11 * prog, eng.t * 2 + i, "#fde047", 1));
      } else if (en === "lean toward") {
        // Flame tilts noticeably toward glowing cyan option on right without leaving base yet!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(435, 152, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(165, 152, 18, 0, Math.PI * 2); ctx.fill();
        ctx.save(); ctx.translate(300, 186); ctx.rotate(prog * 0.42);
        eng.drawFlame(0, -14, 0.92, 0.92, 1, { mood: "happy", lookX: 3 }); ctx.restore();
      } else {
        // incline to — Gentle curved ramp slopes smoothly down toward warm amber goal!
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(135, 126); ctx.lineTo(465, 192); ctx.stroke();
        const fx = 175 + prog * 235, fy = 122 + prog * 54;
        eng.drawFlame(fx, fy, 0.86, 0.86, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 465, 172, 16, eng.t, "#fbbf24", 1);
      }
      return;
    }

    // ==================== 4. 回避 (avoidance — 6) ====================
    if (dir === "回避") {
      if (en === "avoid") {
        // Smooth curved detour arc right over crimson obstacle boulder!
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(300, 178, 26, 0, Math.PI * 2); ctx.fill();
        const fx = 135 + prog * 330, fy = 176 - Math.sin(prog * Math.PI) * 76;
        eng.drawFlame(fx, fy, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
      } else if (en === "refrain from") {
        // Tempting pink orb inside red prohibition ring; flame halts calmly behind cyan self-control line!
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(285, 108); ctx.lineTo(285, 204); ctx.stroke();
        eng.drawFlame(235, 174, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(415, 156, 20, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(415, 156, 34, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "shun") {
        // Flame turns completely around walking deliberately far away left from lonely gray-purple orb!
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(425, 172, 22, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(315 - prog * 175, 174, 0.9, 0.9, 1, { mood: "calm", lookX: -3 });
      } else if (en === "abstain from") {
        // Chalice on right remains untouched while disciplined flame sits serene inside pure white-gold halo!
        ctx.fillStyle = "#a855f7"; ctx.beginPath(); ctx.moveTo(400, 146); ctx.lineTo(440, 146); ctx.lineTo(426, 178); ctx.lineTo(414, 178); ctx.closePath(); ctx.fill();
        ctx.fillRect(417, 178, 6, 24);
        eng.drawFlame(215, 174, 0.92, 0.92, 1, { mood: "calm" });
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(215, 166, 44 * prog, 0, Math.PI * 2); ctx.stroke();
      } else if (en === "steer clear of") {
        // Little cyan boat sails wide sweeping safety arc far around jagged crimson reef!
        ctx.fillStyle = "#991b1b";
        ctx.beginPath(); ctx.moveTo(270, 204); ctx.lineTo(295, 156); ctx.lineTo(320, 178); ctx.lineTo(340, 152); ctx.lineTo(360, 204); ctx.closePath(); ctx.fill();
        const bx = 120 + prog * 360, by = 176 - Math.sin(prog * Math.PI) * 92;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.moveTo(bx - 18, by); ctx.lineTo(bx + 18, by); ctx.lineTo(bx + 10, by + 12); ctx.lineTo(bx - 10, by + 12); ctx.closePath(); ctx.fill();
      } else {
        // eschew — Refined golden flame glides gracefully upward along pure silver path above rough dark spikes!
        [200, 280, 360, 440].forEach((sx) => {
          ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.moveTo(sx - 18, 206); ctx.lineTo(sx, 168); ctx.lineTo(sx + 18, 206); ctx.closePath(); ctx.fill();
        });
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(135, 146); ctx.lineTo(465, 96); ctx.stroke();
        eng.drawFlame(155 + prog * 280, 134 - prog * 44, 0.88, 0.88, 1, { color: "gold", mood: "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 5. 放弃 (abandonment — 5) ====================
    if (dir === "放弃") {
      if (en === "give up") {
        // Stops halfway up slope, raises tiny white flag & slides gently down!
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.moveTo(175, 206); ctx.lineTo(445, 96); ctx.lineTo(445, 206); ctx.closePath(); ctx.fill();
        const fx = p < 0.45 ? 215 + (p / 0.45) * 95 : 310 - ((p - 0.45) / 0.55) * 85;
        const fy = p < 0.45 ? 180 - (p / 0.45) * 38 : 142 + ((p - 0.45) / 0.55) * 38;
        eng.drawFlame(fx, fy, 0.86, 0.86, 1, { mood: "sad", lookX: p > 0.45 ? -2 : 3 });
        if (p > 0.42) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(fx + 14, fy - 42, 22, 14); ctx.fillRect(fx + 12, fy - 42, 3, 34); }
      } else if (en === "abandon") {
        // Sinking tilted gray ship left; flame leaps away briskly without looking back!
        ctx.save(); ctx.translate(185, 186 + prog * 14); ctx.rotate(-0.22 * prog);
        ctx.fillStyle = "#475569"; ctx.fillRect(-45, -14, 90, 26); ctx.restore();
        eng.drawFlame(220 + prog * 235, 170 - Math.sin(prog * Math.PI) * 38, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
      } else if (en === "renounce") {
        // Lifts golden crown permanently off head, placing it on stone plinth & stepping back!
        ctx.fillStyle = "#334155"; ctx.fillRect(365, 154, 68, 50);
        const cx = 215 + prog * 184, cy = 122 + prog * 18;
        P.drawStar(ctx, cx, cy, 16, 0, "#fde047", 1);
        eng.drawFlame(215 - prog * 45, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      } else if (en === "forgo") {
        // Bypasses near pink treat below to climb toward higher distant golden trophy!
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(275, 188, 15, 0, Math.PI * 2); ctx.fill();
        P.drawStar(ctx, 455, 102, 18, eng.t * 1.5, "#fde047", 1);
        eng.drawFlame(155 + prog * 245, 168 - prog * 54, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      } else {
        // drop — Simply lets heavy blue cube fall straight down to the floor!
        eng.drawFlame(215, 164, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(276, 118 + prog * 58, 44, 34, 6); ctx.fill();
      }
      return;
    }

    // ==================== 6. 坚持 (insistence — 4) ====================
    if (en === "insist on") {
      // Blue tries nudging golden marker right; stubborn orange plants firm locking it dead-center!
      eng.drawFlame(215, 172, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(395 - Math.sin(eng.t * 6) * 14, 174, 0.86, 0.86, 1, { color: "blue", mood: "tense", lookX: -3 });
      ctx.fillStyle = "#fbbf24"; ctx.fillRect(286, 128, 28, 76);
      P.drawRipple(ctx, 300, 166, 22 + prog * 42, "253,224,71", 1 - prog * 0.5, 2.5);
    } else if (en === "persist in") {
      // Heavy wind & rain blast from right while gritty flame pushes steadily forward step by step!
      P.drawRain(ctx, eng.t, 120, 520, 60, 200, "rgba(148,163,184,0.55)", 18, -28);
      eng.drawFlame(145 + prog * 285, 176, 0.94, 0.9, 1, { mood: "tense", lookX: 3 });
      P.drawStar(ctx, 465, 152, 16, eng.t * 2, "#4ade80", 1);
    } else if (en === "stick to") {
      // Walks unwaveringly along bright emerald guideline rail ignoring flashing pink distractions!
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(115, 182); ctx.lineTo(485, 182); ctx.stroke();
      [255, 365].forEach((dx, i) => P.drawStar(ctx, dx, 108, 12 + Math.sin(eng.t * 6 + i) * 3, eng.t * 3, "#f472b6", 0.7));
      eng.drawFlame(145 + prog * 305, 168, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
    } else {
      // hold out for — Small silver coin slides by ignored; flame waits firmly until gleaming gold diamond arrives!
      eng.drawFlame(185, 174, 0.94, 0.94, 1, { mood: p > 0.68 ? "happy" : "calm", lookX: 3 });
      if (p < 0.45) {
        ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(445 - (p / 0.45) * 145, 166, 12, 0, Math.PI * 2); ctx.fill();
      } else {
        const dp = eng.easeOutCubic((p - 0.45) / 0.55);
        P.drawStar(ctx, 465 - dp * 195, 152, 22, eng.t * 2, "#fde047", 1);
      }
    }
  };
})();
