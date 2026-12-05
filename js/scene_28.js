// Zero-Text 3-Act Mime Scene: #28 感知 (Perception — 32/32 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["感知"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "behold" || en === "spot" || en === "detect" || en === "savor") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(320, 140, "#fde047", 18, 3.0);
      }, 880);
    } else if (en === "catch" || en === "pick up" || en === "touch") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 150, "#38bdf8", 16, 2.8);
      }, 820);
    } else {
      eng.spawnParticles(300, 155, "#a78bfa", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["感知"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 看见 (sight — 5) ====================
    if (dir === "看见") {
      if (en === "see") {
        // Natural effortless sight cone reveals glowing golden flower entering field of view
        eng.drawFlame(155, 170 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = `rgba(56,189,248,${0.16 * prog})`;
        ctx.beginPath(); ctx.moveTo(190, 152); ctx.lineTo(465, 92); ctx.lineTo(465, 206); ctx.closePath(); ctx.fill();
        P.drawStar(ctx, 410, 152, 20 * prog, eng.t * 1.2, "#fde047", prog);
      } else if (en === "behold") {
        // Grand majestic spectacle: parting clouds unveil massive radiant sunburst over twin peaks; awestruck flame gazes up!
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(180, 206); ctx.lineTo(280, 118); ctx.lineTo(360, 206); ctx.lineTo(430, 128); ctx.lineTo(520, 206); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(355, 118 - prog * 18, 28 * prog, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, 355, 118 - prog * 18, 34 + prog * 68, "253,224,71", 1 - prog * 0.5, 2.5);
        // Clouds parting left & right
        ctx.fillStyle = "rgba(148,163,184,0.7)";
        ctx.beginPath(); ctx.arc(285 - prog * 110, 92, 26, 0, Math.PI * 2); ctx.arc(425 + prog * 110, 92, 26, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(140, 178, 0.86, 0.86, 1, { mood: "surprised", lookX: 3 });
      } else if (en === "catch sight of") {
        // Casual walk -> sudden pink comet zips past upper-right -> flame's eyes & sightline snap straight to it!
        eng.drawFlame(160 + prog * 45, 174, 0.9, 0.9, 1, { mood: p > 0.35 ? "surprised" : "calm", lookX: 3 });
        const cx = 310 + prog * 210, cy = 84 + Math.sin(prog * Math.PI) * 18;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(244,114,182,0.5)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - 38, cy - 6); ctx.lineTo(cx, cy); ctx.stroke();
        if (p > 0.35) {
          ctx.strokeStyle = "#fde047"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(190 + prog * 45, 152); ctx.lineTo(cx, cy); ctx.stroke(); ctx.setLineDash([]);
        }
      } else if (en === "spot") {
        // 12 muted crowd dots on right; sharp emerald reticle zips straight onto the 1 hidden golden gem and locks!
        eng.drawFlame(135, 172, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 4; c++) {
            const dx = 285 + c * 52, dy = 112 + r * 38;
            const isTarget = r === 1 && c === 2;
            ctx.fillStyle = isTarget ? "#fde047" : "#475569";
            ctx.beginPath(); ctx.arc(dx, dy, isTarget ? 10 : 8, 0, Math.PI * 2); ctx.fill();
          }
        }
        const tx = 285 + 2 * 52, ty = 112 + 1 * 38;
        const rx = 240 + prog * (tx - 240), ry = 95 + prog * (ty - 95);
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(rx, ry, 20, 0, Math.PI * 2); ctx.stroke();
        if (prog > 0.85) P.drawRipple(ctx, tx, ty, 20 + (prog - 0.85) * 140, "74,222,128", 1 - (prog - 0.85) * 5, 2.5);
      } else {
        // glimpse — Narrow vertical shutter opens briefly revealing cyan star for a split second before sliding shut!
        const open = Math.sin(eng.clamp01((p - 0.15) / 0.7) * Math.PI);
        P.drawStar(ctx, 300, 148, 22, eng.t * 2, "#38bdf8", open);
        const gap = open * 46;
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(140, 84, 160 - gap, 128);
        ctx.fillRect(300 + gap, 84, 160 - gap, 128);
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5; ctx.strokeRect(140, 84, 320, 128);
      }
      return;
    }

    // ==================== 2. 观看 (watching — 5) ====================
    if (dir === "观看") {
      if (en === "look at") {
        // Deliberate directed gaze beam onto a crisp blue diamond exhibit
        eng.drawFlame(165, 170, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(205, 152); ctx.lineTo(205 + prog * 185, 152); ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.moveTo(415, 122); ctx.lineTo(445, 152); ctx.lineTo(415, 182); ctx.lineTo(385, 152); ctx.closePath(); ctx.fill();
      } else if (en === "watch") {
        // Tracking a dynamic moving emerald ball bouncing across stage!
        const bx = 260 + Math.sin(p * Math.PI * 2.5) * 125 + 60;
        const by = 186 - Math.abs(Math.sin(p * Math.PI * 5)) * 76;
        eng.drawFlame(135, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "rgba(74,222,128,0.45)"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(170, 154); ctx.lineTo(bx, by); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
      } else if (en === "view") {
        // Formal gallery viewing: illuminated golden museum frame on pedestal with velvet rope; composed flame surveys it
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4; ctx.fillStyle = "#1e293b";
        ctx.beginPath(); ctx.roundRect(320, 88, 136, 94, 6); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 388, 135, 18, eng.t * 0.6, "#38bdf8", 1);
        ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(295, 194); ctx.quadraticCurveTo(388, 206, 480, 194); ctx.stroke();
        eng.drawFlame(175 + prog * 35, 172, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      } else if (en === "observe") {
        // Scientific observation: orbiting cyan atom on right; precision lens & 3 rising measurement bars record data!
        eng.drawFlame(140, 172, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(385, 134, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(385 + Math.cos(eng.t * 3) * 34, 134 + Math.sin(eng.t * 3) * 34, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(385, 134, 10, 0, Math.PI * 2); ctx.fill();
        [0, 1, 2].forEach((i) => {
          ctx.fillStyle = "#4ade80";
          ctx.fillRect(225 + i * 24, 196 - prog * (22 + i * 14), 14, prog * (22 + i * 14));
        });
      } else {
        // gaze at — Dreamy prolonged admiration at a luminous crescent moon & twinkling night stars!
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(425, 104, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#171d2b"; ctx.beginPath(); ctx.arc(435, 98, 22, 0, Math.PI * 2); ctx.fill();
        [[335, 86], [485, 130], [375, 146]].forEach(([sx, sy], i) => P.drawStar(ctx, sx, sy, 7, eng.t + i, "#e0f2fe", 0.6 + 0.4 * Math.sin(eng.t * 3 + i)));
        eng.drawFlame(185, 176 + bob * 0.3, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "rgba(244,114,182,0.45)"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(222, 152); ctx.quadraticCurveTo(310, 118, 222 + prog * 172, 152 - prog * 44); ctx.stroke();
      }
      return;
    }

    // ==================== 3. 听见 (hearing — 5) ====================
    if (dir === "听见") {
      if (en === "hear") {
        // Ambient golden sound waves from a ringing bell arrive naturally at orange flame's ear
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(445, 136, 16, Math.PI, 0); ctx.lineTo(465, 152); ctx.lineTo(425, 152); ctx.closePath(); ctx.fill();
        for (let k = 0; k < 3; k++) {
          const wp = (eng.t * 0.9 + k * 0.33) % 1;
          ctx.strokeStyle = `rgba(253,224,71,${1 - wp})`; ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.arc(420 - wp * 195, 152, 14 + wp * 18, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
        }
        eng.drawFlame(175, 170 + bob * 0.3, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "listen to") {
        // Active attentive listening: orange flame leans in with glowing cyan listening-arc catching blue flame's music notes!
        eng.drawFlame(180 + prog * 24, 172, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(218 + prog * 24, 158, 24, -0.8, 0.8); ctx.stroke();
        eng.drawFlame(440, 170 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        [0, 1, 2].forEach((i) => {
          const np = (p * 1.5 + i * 0.3) % 1;
          ctx.fillStyle = "#c084fc";
          ctx.beginPath(); ctx.arc(405 - np * 155, 142 + Math.sin(np * Math.PI * 2) * 14, 7, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "overhear") {
        // Partition wall between rooms; two blue flames whisper on right -> stray purple waves curl over wall to surprised orange flame!
        ctx.fillStyle = "#334155"; ctx.fillRect(286, 114, 14, 92);
        eng.drawFlame(175, 172, 0.9, 0.9, 1, { mood: p > 0.45 ? "surprised" : "calm", lookX: 3 });
        eng.drawFlame(385, 174, 0.78, 0.78, 1, { color: "blue", mood: "calm", lookX: 3 });
        eng.drawFlame(465, 174, 0.78, 0.78, 1, { color: "blue", mood: "calm", lookX: -3 });
        const t = prog;
        const wx = 415 - t * 225, wy = 148 - Math.sin(t * Math.PI) * 68;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(wx, wy, 8, 0, Math.PI * 2); ctx.fill();
      } else if (en === "catch") {
        // Fast stream of sound beads zips by; nimble golden catch-ring snags the middle bead cleanly mid-air!
        eng.drawFlame(170, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const bx = 470 - prog * 170;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(bx, 138, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(300, 138, 22 * eng.clamp01(p * 1.8), 0, Math.PI * 2); ctx.stroke();
        if (prog > 0.82) P.drawRipple(ctx, 300, 138, 22 + (prog - 0.82) * 120, "74,222,128", 1 - (prog - 0.82) * 4.5, 2.5);
      } else {
        // pick up — Faint dotted cyan signal drifts thinly -> high-sensitivity gold dish locks on & amplifies into glowing star!
        ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.setLineDash([4, 6]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(495, 128); ctx.lineTo(275, 148); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(245, 156, 30, -0.9, 0.9); ctx.stroke();
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(230, 178, 8, 26);
        if (prog > 0.45) {
          const ap = (prog - 0.45) / 0.55;
          P.drawStar(ctx, 275, 148, 18 * ap, eng.t * 2.5, "#38bdf8", 1);
          P.drawRipple(ctx, 275, 148, 16 + ap * 54, "56,189,248", 1 - ap, 2.2);
        }
      }
      return;
    }

    // ==================== 4. 察觉 (detection — 5) ====================
    if (dir === "察觉") {
      if (en === "perceive") {
        // Subtle ambient shift ripples quietly; flame's violet-gold intuitive aura expands in calm awareness
        ctx.fillStyle = `rgba(139,92,246,${0.12 * prog})`; ctx.fillRect(100, 80, 400, 128);
        eng.drawFlame(300, 172, 0.94, 0.94, 1, { mood: "calm" });
        P.drawRipple(ctx, 300, 152, 24 + prog * 95, "192,132,252", 1 - prog * 0.45, 2.8);
        if (prog > 0.6) P.drawStar(ctx, 300, 110, 14 * ((prog - 0.6) / 0.4), eng.t * 1.6, "#fde047", 1);
      } else if (en === "detect") {
        // Rotating emerald radar sweeps dark circle; hidden red anomaly dot pings brightly on pass!
        ctx.strokeStyle = "rgba(74,222,128,0.45)"; ctx.lineWidth = 2;
        [24, 48, 72].forEach((r) => { ctx.beginPath(); ctx.arc(300, 150, r, 0, Math.PI * 2); ctx.stroke(); });
        const ang = -Math.PI / 2 + prog * Math.PI * 2;
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 150); ctx.lineTo(300 + Math.cos(ang) * 72, 150 + Math.sin(ang) * 72); ctx.stroke();
        if (prog > 0.35) {
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(338, 128, 7, 0, Math.PI * 2); ctx.fill();
          P.drawRipple(ctx, 338, 128, 8 + ((eng.t * 1.5) % 1) * 32, "239,68,68", 1 - ((eng.t * 1.5) % 1), 2);
        }
      } else if (en === "notice") {
        // 4 slate tiles in a row; tile #3 is slightly tilted -> passing flame pauses & pops bright yellow spark over it!
        [0, 1, 2, 3].forEach((i) => {
          ctx.save(); ctx.translate(185 + i * 76, 182);
          if (i === 2) ctx.rotate(-0.22);
          ctx.fillStyle = i === 2 && prog > 0.55 ? "#fbbf24" : "#475569";
          ctx.beginPath(); ctx.roundRect(-24, -14, 48, 28, 5); ctx.fill();
          ctx.restore();
        });
        const fx = 120 + Math.min(0.65, prog) * 240;
        eng.drawFlame(fx, 146, 0.86, 0.86, 1, { mood: prog > 0.55 ? "surprised" : "calm", lookX: 3 });
        if (prog > 0.55) P.drawStar(ctx, 337, 134, 14, eng.t * 2, "#fde047", 1);
      } else if (en === "discern") {
        // Thick gray fog shrouds right; piercing cyan beam resolves hidden crisp triangle vs circle silhouette!
        eng.drawFlame(140, 170, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        ctx.fillStyle = `rgba(100,116,139,${0.65 * (1 - prog * 0.7)})`;
        ctx.beginPath(); ctx.roundRect(290, 96, 200, 108, 14); ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(180, 152); ctx.lineTo(180 + prog * 175, 152); ctx.stroke();
        // Distinct shapes emerging clearly
        ctx.globalAlpha = prog;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(355, 122); ctx.lineTo(385, 176); ctx.lineTo(325, 176); ctx.closePath(); ctx.stroke();
        ctx.strokeStyle = "#4ade80";
        ctx.beginPath(); ctx.arc(435, 150, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      } else {
        // make out — Scattered blurry dots pull together inside a squinting frame until a crisp star resolves!
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5; ctx.strokeRect(215, 92, 170, 112);
        const spread = (1 - prog) * 34;
        [0, 1, 2, 3, 4].forEach((i) => {
          const a = i * (Math.PI * 2 / 5) - Math.PI / 2;
          const x = 300 + Math.cos(a) * (20 + spread), y = 148 + Math.sin(a) * (20 + spread);
          ctx.fillStyle = `rgba(253,224,71,${0.35 + prog * 0.65})`;
          ctx.beginPath(); ctx.arc(x, y, 7 - prog * 2, 0, Math.PI * 2); ctx.fill();
        });
        if (prog > 0.75) P.drawStar(ctx, 300, 148, 22 * ((prog - 0.75) / 0.25), 0, "#fde047", 1);
      }
      return;
    }

    // ==================== 5. 嗅闻 (smell — 4) ====================
    if (dir === "嗅闻") {
      if (en === "smell") {
        // Gentle pink-gold aroma ribbons waft naturally from blooming flower on right to smiling flame!
        eng.drawFlame(170, 172 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(435, 174, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(435, 174, 8, 0, Math.PI * 2); ctx.fill();
        [0, 1].forEach((k) => {
          ctx.strokeStyle = k === 0 ? "rgba(244,114,182,0.75)" : "rgba(253,224,71,0.65)"; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let x = 420; x >= 420 - prog * 210; x -= 8) {
            const y = 152 - k * 16 + Math.sin(x * 0.06 + eng.t * 4) * 9;
            if (x === 420) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      } else if (en === "sniff") {
        // 3 rhythmic quick inward inhale pulses drawing crisp aroma curls right into flame's nose!
        const pulse = Math.abs(Math.sin(p * Math.PI * 3));
        eng.drawFlame(220, 172, 0.92 + pulse * 0.08, 0.92 - pulse * 0.05, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(385, 178, 16, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 3; i++) {
          const sp = (p * 3 - i * 0.25) % 1;
          if (sp > 0) {
            ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(365 - sp * 115, 152 + (i - 1) * 14, 10, 0, Math.PI * 1.2); ctx.stroke();
          }
        }
      } else if (en === "scent") {
        // Hound-like tracking along a winding dotted amber scent trail across the stage floor toward a glowing target!
        ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([6, 6]); ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 115; x <= 475; x += 10) {
          const y = 186 + Math.sin(x * 0.04) * 14;
          if (x === 115) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke(); ctx.setLineDash([]);
        const fx = 120 + prog * 310, fy = 172 + Math.sin(fx * 0.04) * 14;
        eng.drawFlame(fx, fy, 0.88, 0.78, 1, { mood: "tense", lookX: 3 });
        P.drawStar(ctx, 475, 174, 14, eng.t * 2, "#fbbf24", 1);
      } else {
        // sniff at — Skeptical close sniff at a weird green orb -> flame puffs dismissively & backs away!
        ctx.fillStyle = "#84cc16"; ctx.beginPath(); ctx.arc(385, 176, 18, 0, Math.PI * 2); ctx.fill();
        const fx = p < 0.45 ? 210 + (p / 0.45) * 105 : 315 - ((p - 0.45) / 0.55) * 125;
        eng.drawFlame(fx, 172, 0.9, 0.9, 1, { mood: p > 0.45 ? "tense" : "calm", lookX: p > 0.55 ? -2 : 3 });
        if (p > 0.4 && p < 0.7) {
          ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(338, 148); ctx.lineTo(358, 128); ctx.stroke();
        }
      }
      return;
    }

    // ==================== 6. 品尝 (taste — 4) ====================
    if (dir === "品尝") {
      if (en === "taste") {
        // Golden spoon carries a bright pink flavor droplet to flame -> colorful taste sparkles burst around!
        eng.drawFlame(215, 172, 0.94, 0.94, 1, { mood: prog > 0.65 ? "happy" : "calm", lookX: 3 });
        const sx = 395 - prog * 135;
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sx, 158); ctx.lineTo(sx + 48, 158); ctx.stroke();
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(sx - 4, 155, 9, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.7) {
          ["#fde047", "#4ade80", "#f472b6"].forEach((col, i) => P.drawStar(ctx, 185 + i * 30, 116 - (prog - 0.7) * 35, 10, eng.t * 3 + i, col, 1));
        }
      } else if (en === "sample") {
        // Large 4-slice golden pie on right; flame delicately lifts just 1 small tasting wedge while main pie stays intact!
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.moveTo(410, 168); ctx.arc(410, 168, 42, Math.PI * 0.4, Math.PI * 2); ctx.closePath(); ctx.fill();
        const wx = 410 - prog * 155, wy = 168 - Math.sin(prog * Math.PI) * 34;
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.arc(wx, wy, 36, 0, Math.PI * 0.4); ctx.closePath(); ctx.fill();
        eng.drawFlame(175, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      } else if (en === "savor") {
        // Blissful slow savoring: flame floats gently wrapped in languid expanding rose-gold aroma halos!
        eng.drawFlame(300, 172 + Math.sin(eng.t * 2.5) * 4, 0.98, 0.98, 1, { color: "gold", mood: "happy" });
        [0, 1, 2].forEach((i) => {
          const r = 34 + i * 24 + prog * 28;
          ctx.strokeStyle = i % 2 === 0 ? `rgba(253,224,71,${0.7 - i * 0.18})` : `rgba(244,114,182,${0.65 - i * 0.15})`;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(300, 162, r, 0, Math.PI * 2); ctx.stroke();
        });
      } else {
        // have a taste of — Dipping a tiny spoon tip into a glowing amber cup for one bright sparkling drop!
        ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.roundRect(355, 152, 68, 52, 10); ctx.fill();
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(363, 160, 52, 12);
        eng.drawFlame(195, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const dx = 385 - prog * 145, dy = 158 - Math.sin(prog * Math.PI) * 44;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(dx, dy, 7, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.8) P.drawStar(ctx, 225, 126, 12, eng.t * 2.5, "#fde047", 1);
      }
      return;
    }

    // ==================== 7. 触摸 (touch — 4) ====================
    if (en === "touch") {
      // Gentle single point-contact between orange flame and glowing cyan sphere emitting crisp contact ripple!
      const fx = 165 + prog * 128;
      eng.drawFlame(fx, 170, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(360, 164, 28, 0, Math.PI * 2); ctx.fill();
      if (prog > 0.78) P.drawRipple(ctx, 332, 164, 12 + (prog - 0.78) * 160, "125,211,252", 1 - (prog - 0.78) * 4, 2.8);
    } else if (en === "feel") {
      // Sensing texture & warm pulse along a wavy coral-blue surface!
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6;
      ctx.beginPath();
      for (let x = 140; x <= 460; x += 8) {
        const y = 186 + Math.sin(x * 0.06) * 10;
        if (x === 140) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const fx = 175 + prog * 235, fy = 162 + Math.sin(fx * 0.06) * 10;
      eng.drawFlame(fx, fy, 0.88, 0.88, 1, { mood: "calm", lookX: 2 });
      P.drawRipple(ctx, fx, fy + 22, 12 + ((eng.t * 1.4) % 1) * 34, "244,114,182", 1 - ((eng.t * 1.4) % 1), 2);
    } else if (en === "handle (an object)") {
      // Lifting & rotating a faceted amber cube smoothly in mid-air inspecting its weight and balance!
      eng.drawFlame(220, 174, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
      ctx.save(); ctx.translate(345, 144 + Math.sin(eng.t * 4) * 6); ctx.rotate(Math.sin(prog * Math.PI * 2) * 0.6);
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(-24, -24, 48, 48, 7); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else {
      // stroke — Soothing gentle back-and-forth golden silk arc caressing a peacefully resting little blue flame!
      eng.drawFlame(300, 178, 0.86, 0.82, 1, { color: "blue", mood: "happy" });
      const sx = 300 + Math.sin(eng.t * 3.2) * 48;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(sx - 28, 134); ctx.quadraticCurveTo(sx, 118, sx + 28, 134); ctx.stroke();
      P.drawRipple(ctx, 300, 168, 28 + ((eng.t * 0.8) % 1) * 48, "244,114,182", 1 - ((eng.t * 0.8) % 1), 2);
    }
  };
})();
