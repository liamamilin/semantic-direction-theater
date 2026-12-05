// Zero-Text 3-Act Mime Scene: #12 成否 (Success and failure — 18/18 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["成否"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "achieve" || en === "pull off" || en === "bring off" || en === "accomplish") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(340, 120, "#fde047", 24, 3.6);
      }, 1300);
    } else if (en === "fail" || en === "fall through") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(300, 188, "#ef4444", 18, 3.0); }
      }, 1050);
    } else if (en === "misfire") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(310, 155, "#94a3b8", 14, 1.6);
      }, 1000);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["成否"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 尝试 (attempt — 6) ====================
    if (dir === "尝试") {
      if (en === "try") {
        // Modest low step block; flame gives a light everyday hop onto it
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(320, 174, 88, 32, 6); ctx.fill();
        const x = 185 + prog * 175;
        const y = 168 - Math.sin(prog * Math.PI) * 48 - prog * 28;
        eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "attempt") {
        // Towering steep wall on right; flame takes a bold high leap trying to scale it
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(355, 76, 62, 130, 6); ctx.fill();
        const leap = Math.sin(eng.clamp01(p * 1.35) * Math.PI);
        const x = 165 + prog * 168;
        const y = 168 - leap * 92;
        eng.drawFlame(x, y, 0.94, 0.94, 1, { mood: "tense", lookX: 3.5 });
      } else if (en === "seek (to)") {
        // Clear luminous directional arc pointing from flame toward high distant star
        P.drawStar(ctx, 455, 92, 18, eng.t * 1.6, "#fde047", 1);
        ctx.strokeStyle = "rgba(253,224,71,0.5)"; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(165, 162); ctx.quadraticCurveTo(300, 102, 440, 96); ctx.stroke(); ctx.setLineDash([]);
        const x = 155 + prog * 185, y = 168 - prog * 36;
        eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
      } else if (en === "endeavor") {
        // Long steady ramp with spinning clock; flame pushes a golden block steadily uphill with resolve
        P.drawClock(ctx, 135, 76, 22, p * Math.PI * 5, false);
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(115, 204); ctx.lineTo(485, 118); ctx.stroke();
        const u = eng.easeInOutSine(eng.clamp01(p * 1.15));
        const fx = 155 + u * 235, fy = 180 - u * 54;
        eng.drawFlame(fx, fy, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(fx + 22, fy - 12, 30, 30, 5); ctx.fill();
      } else if (en === "strive") {
        // Fighting fierce diagonal storm rain upward toward a gleaming golden crown in the sky
        P.drawRain(ctx, eng.t, 40, 560, 0, 204, "rgba(148,163,184,0.5)", 22, -26);
        P.drawStar(ctx, 445, 76, 20, eng.t * 2, "#fde047", 1);
        const x = 145 + prog * 235, y = 178 - prog * 68;
        eng.drawFlame(x + Math.sin(eng.t * 26) * 1.5, y, 0.96, 0.96, 1, { color: "gold", mood: "tense", lookX: 3.5 });
      } else {
        // have a go — Casual ring-toss carnival game; flame cheerfully tosses a playful pink ring at peg
        eng.drawFlame(175, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(425, 146, 10, 60);
        const toss = eng.easeOutCubic(eng.clamp01(p * 1.35));
        const rx = 210 + toss * 220, ry = 154 - Math.sin(toss * Math.PI) * 68 + toss * 14;
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(rx, ry, 18, 7, 0, 0, Math.PI * 2); ctx.stroke();
      }
      return;
    }

    // ==================== 2. 达成 (achievement — 6) ====================
    if (dir === "达成") {
      if (en === "achieve") {
        // Climbs 3-tier golden podium to the top pedestal & triggers victory starburst!
        ctx.fillStyle = "#334155"; ctx.fillRect(210, 176, 54, 30); ctx.fillRect(336, 186, 54, 20);
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(268, 152, 64, 54);
        const x = 145 + prog * 155;
        const y = 168 - Math.sin(prog * Math.PI) * 52 - prog * 44;
        eng.drawFlame(x, y, 0.96, 0.96, 1, { color: prog > 0.8 ? "gold" : "orange", mood: "happy" });
        if (prog > 0.85) P.drawStar(ctx, 300, 74, 18, eng.t * 2.5, "#fde047", 1);
      } else if (en === "accomplish") {
        // Complex 4-slot task board; flame lights every single slot green from 1 to 4 until full board glows!
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(148, 104, 304, 62, 12); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const lit = p > 0.12 + i * 0.18;
          ctx.fillStyle = lit ? "#22c55e" : "#1e293b";
          ctx.beginPath(); ctx.roundRect(162 + i * 72, 118, 56, 34, 6); ctx.fill();
          if (lit) P.drawStar(ctx, 190 + i * 72, 135, 9, eng.t, "#dcfce7", 1);
        }
        eng.drawFlame(300, 188, 0.82, 0.82, 1, { color: p > 0.72 ? "gold" : "orange", mood: "happy" });
      } else if (en === "attain") {
        // Majestic misty summit peak + radiant golden halo at very top; flame ascends gracefully to apex
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(120, 206); ctx.lineTo(300, 116); ctx.lineTo(480, 206); ctx.closePath(); ctx.fill();
        const y = 186 - prog * 96;
        if (prog > 0.85) P.drawRipple(ctx, 300, 90, 26 + Math.sin(eng.t * 4) * 6, "253,224,71", 0.85, 2.8);
        eng.drawFlame(300, y, 0.9, 0.9, 1, { color: prog > 0.75 ? "gold" : "orange", mood: "happy" });
      } else if (en === "pull off") {
        // Daring flaming hoop suspended mid-air; flame launches through the narrow ring & sticks the landing!
        ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(300, 124, 16, 42, 0, 0, Math.PI * 2); ctx.stroke();
        const x = 115 + prog * 360;
        const y = 172 - Math.sin(prog * Math.PI) * 76;
        eng.drawFlame(x, y, 0.92, 0.92, 1, { color: x > 315 ? "gold" : "orange", mood: "happy", lookX: 3 });
        if (x > 360) P.drawStar(ctx, 475, 112, 16, eng.t * 3, "#fde047", 1);
      } else if (en === "bring off") {
        // Two closing stone jaws nearly shut; flame darts deftly through the tiny gap holding a bright gem!
        const close = eng.easeInOutSine(eng.clamp01(p * 1.15)) * 46;
        ctx.fillStyle = "#475569";
        ctx.fillRect(280, 42, 40, 56 + close);
        ctx.fillRect(280, 206 - (36 + close * 0.4), 40, 36 + close * 0.4);
        const fast = eng.easeOutCubic(eng.clamp01(p * 1.4));
        const x = 135 + fast * 320;
        eng.drawFlame(x, 152, 0.88, 0.88, 1, { mood: x > 330 ? "happy" : "tense", lookX: 3.5 });
        P.drawStar(ctx, x + 24, 146, 10, eng.t * 3, "#4ade80", 1);
      } else {
        // manage (to) — Struggles pushing heavy crate up onto ledge, wipes brow & smiles once finally up!
        ctx.fillStyle = "#334155"; ctx.fillRect(320, 162, 160, 44);
        const up = eng.easeInOutSine(eng.clamp01(p * 1.2));
        const wob = up < 0.85 ? Math.sin(eng.t * 24) * 2 : 0;
        const bx = 220 + up * 135, by = 166 - Math.pow(up, 1.4) * 44;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx, by, 48, 38, 6); ctx.fill();
        eng.drawFlame(bx - 32 + wob, by + 12, 0.9, 0.9, 1, { mood: up > 0.85 ? "happy" : "tense", lookX: 3 });
      }
      return;
    }

    // ==================== 3. 失败 (failure — 6) ====================
    if (en === "fail") {
      // Jumps at crossbar -> knocks bar down & tumbles to floor under crimson X
      const hit = p > 0.44;
      const x = 165 + prog * 175;
      const y = !hit ? 170 - Math.sin((p / 0.44) * Math.PI * 0.6) * 52 : 138 + eng.easeOutCubic((p - 0.44) / 0.4) * 38;
      // Hurdle bar
      ctx.save(); ctx.translate(300, 146); ctx.rotate(hit ? (p - 0.44) * 2.2 : 0);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(-4, 0, 8, 60); ctx.restore();
      eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: hit ? "sad" : "tense", lookX: 2.5 });
      if (hit) {
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(286, 72); ctx.lineTo(314, 100); ctx.moveTo(314, 72); ctx.lineTo(286, 100); ctx.stroke();
      }
    } else if (en === "fall short") {
      // Bright golden threshold bar at y=92; flame leaps hard but peaks noticeably just BELOW the line!
      ctx.strokeStyle = "#fde047"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(180, 92); ctx.lineTo(420, 92); ctx.stroke(); ctx.setLineDash([]);
      const jump = Math.sin(eng.clamp01(p * 1.25) * Math.PI);
      const y = 172 - jump * 48; // Peaks at 124 — clearly short of y=92!
      eng.drawFlame(300, y, 0.94, 0.96, 1, { mood: p > 0.5 ? "sad" : "tense" });
    } else if (en === "miss") {
      // Golden arrow fires right at target bullseye but sails cleanly wide above it!
      eng.drawFlame(145, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: p > 0.5 ? "surprised" : "tense", lookX: 3 });
      [32, 20, 8].forEach((r, i) => {
        ctx.strokeStyle = i === 2 ? "#ef4444" : "#cbd5e1"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(445, 166, r, 0, Math.PI * 2); ctx.stroke();
      });
      const ax = 185 + prog * 360, ay = 160 - prog * 68;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(ax - 24, ay + 5); ctx.lineTo(ax, ay); ctx.stroke();
    } else if (en === "misfire") {
      // Rocket/cannon fuse sparks down -> instead of launch, just emits a sad tiny gray puff of smoke!
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(268, 146, 64, 58, 10); ctx.fill();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(268, 146); ctx.lineTo(300, 114); ctx.lineTo(332, 146); ctx.closePath(); ctx.fill();
      if (p < 0.38) {
        // Sizzling spark at base
        P.drawStar(ctx, 300, 206, 9, eng.t * 8, "#fde047", 1);
      } else {
        const sp = (p - 0.38) / 0.62;
        ctx.fillStyle = `rgba(148,163,184,${0.7 * (1 - sp)})`;
        ctx.beginPath(); ctx.arc(300 + Math.sin(sp * 6) * 8, 110 - sp * 35, 10 + sp * 12, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(210, 172, 0.85, 0.85, 1, { mood: "surprised", lookX: 3 });
      }
    } else if (en === "come to nothing") {
      // Glowing sandcastle tower crumbles away into drifting dust until completely empty!
      const crumble = p > 0.32 ? eng.easeOutCubic((p - 0.32) / 0.58) : 0;
      const h = Math.max(0, 74 * (1 - crumble));
      if (h > 2) {
        ctx.fillStyle = `rgba(251,191,36,${1 - crumble})`;
        ctx.beginPath(); ctx.roundRect(264, 204 - h, 72, h, 6); ctx.fill();
      }
      if (crumble > 0) {
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = `rgba(203,213,225,${1 - crumble})`;
          ctx.beginPath(); ctx.arc(265 + i * 10 + crumble * 45, 188 - i * 4 - crumble * 22, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
      eng.drawFlame(185, 170, 0.88, 0.88, 1, { mood: crumble > 0.4 ? "sad" : "happy", lookX: 3 });
    } else {
      // fall through — Two flames face a floating golden deal orb -> floor splits open -> orb drops into abyss!
      eng.drawFlame(175, 168, 0.88, 0.88, 1, { mood: p > 0.4 ? "surprised" : "happy", lookX: 2.5 });
      eng.drawFlame(425, 168, 0.88, 0.88, 1, { color: "blue", mood: p > 0.4 ? "surprised" : "happy", lookX: -2.5 });
      const drop = p > 0.36 ? Math.pow((p - 0.36) / 0.64, 1.8) : 0;
      if (p > 0.32) {
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.ellipse(300, 206, 46, 12, 0, 0, Math.PI * 2); ctx.fill();
      }
      P.drawStar(ctx, 300, 148 + drop * 118, 18, eng.t * 2, "#fde047", Math.max(0, 1 - drop));
    }
  };
})();
