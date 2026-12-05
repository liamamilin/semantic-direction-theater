// Zero-Text 3-Act Mime Scene: #22 度量 (Measurement — 24/24 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["度量"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "tip the scales at") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 6; eng.spawnParticles(200, 175, "#f59e0b", 18, 3.4); }
      }, 650);
    } else if (en === "fetch" || en === "be worth" || en === "total") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 128, "#fde047", 20, 3.2);
      }, 1150);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["度量"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 价值 (cost — 6) ====================
    if (dir === "价值") {
      if (en === "cost") {
        // Gift box on left -> 3 golden coins pop out sequentially on right showing its price
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(165, 134, 68, 68, 10); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.fillRect(195, 134, 8, 68); ctx.fillRect(165, 164, 68, 8);
        for (let i = 0; i < 3; i++) {
          const cp = eng.easeOutBack(eng.clamp01((p - i * 0.16) / 0.35));
          if (cp > 0) {
            ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(320 + i * 42, 168, 15 * cp, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (en === "be worth") {
        // Level golden balance: radiant cyan gem on left equals 3 gleaming gold bars on right!
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 124); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(175, 124); ctx.lineTo(425, 124); ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.moveTo(190, 134); ctx.lineTo(210, 154); ctx.lineTo(190, 174); ctx.lineTo(170, 154); ctx.closePath(); ctx.fill();
        [0, 1, 2].forEach((i) => {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(386, 164 - i * 14, 44, 11, 3); ctx.fill();
        });
      } else if (en === "sell for") {
        // Market stall transfers blue crate left while emerald price bar climbs to market value
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(145 + prog * 115, 152, 46, 46, 7); ctx.fill();
        const h = 24 + prog * 82;
        ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(375, 204 - h, 52, h, 6); ctx.fill();
      } else if (en === "be priced at") {
        // Official crimson price tag drops cleanly above item and illuminates 3 fixed price dots
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(256, 146, 88, 58, 8); ctx.fill();
        const drop = eng.easeOutBack(eng.clamp01(p * 1.5));
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(264, 82 - (1 - drop) * 40, 72, 34, 8); ctx.fill();
        [282, 300, 318].forEach((dx) => {
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(dx, 99 - (1 - drop) * 40, 5, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "fetch") {
        // Spotlight on framed painting -> gold auction column surges surprisingly high with celebratory star!
        P.drawSpotlight(ctx, 210, 42, 130, 0.2, "253,224,71", eng.t);
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4; ctx.strokeRect(172, 118, 76, 84);
        const h = 18 + Math.pow(prog, 0.85) * 118;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(360, 204 - h, 52, h, 6); ctx.fill();
        if (prog > 0.8) P.drawStar(ctx, 386, 66, 18, eng.t * 2.5, "#fde047", 1);
      } else {
        // go for — Casual secondhand market crate with 2 lively bouncing coins beside it
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.roundRect(195, 148, 66, 56, 6); ctx.fill();
        [0, 1].forEach((i) => {
          const hop = Math.abs(Math.sin(eng.t * 5 + i * 1.6)) * 16;
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(335 + i * 44, 182 - hop, 14, 0, Math.PI * 2); ctx.fill();
        });
      }
      return;
    }

    // ==================== 2. 重量 (weight — 4) ====================
    if (dir === "重量") {
      if (en === "weigh") {
        // Blue cube sits on round dial scale; dial needle swings smoothly to mid-reading
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(300, 174, 34, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3; ctx.stroke();
        const ang = -Math.PI * 0.7 + prog * Math.PI * 0.9;
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 174); ctx.lineTo(300 + Math.cos(ang) * 24, 174 + Math.sin(ang) * 24); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(274, 96, 52, 42, 6); ctx.fill();
      } else if (en === "tip the scales at") {
        // Massive crimson iron weight slams onto left pan, tipping scale beam heavily downward!
        const drop = eng.clamp01(p * 2.2);
        const tilt = drop > 0.7 ? -eng.easeOutCubic((drop - 0.7) / 0.3) * 0.42 : 0;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 128); ctx.stroke();
        ctx.save(); ctx.translate(300, 132); ctx.rotate(tilt);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(110, 0); ctx.stroke();
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(-124, -36 - (1 - drop) * 60, 52, 36, 6); ctx.fill();
        ctx.restore();
      } else if (en === "weigh in at") {
        // Spotlight on digital sports weigh-in platform; flame steps on & 3 emerald readout bars lock!
        P.drawSpotlight(ctx, 300, 38, 155, 0.2, "74,222,128", eng.t);
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(235, 190, 130, 16, 5); ctx.fill();
        eng.drawFlame(300, 162, 0.92, 0.92, 1, { mood: "happy" });
        [258, 300, 342].forEach((bx, i) => {
          const lit = p > 0.25 + i * 0.2;
          ctx.fillStyle = lit ? "#4ade80" : "#334155";
          ctx.beginPath(); ctx.roundRect(bx - 14, 72, 28, 18, 4); ctx.fill();
        });
      } else {
        // have a weight of — Technical blueprint grid + silver cylinder + twin calibration weights
        ctx.strokeStyle = "rgba(56,189,248,0.22)"; ctx.lineWidth = 1;
        for (let x = 120; x <= 480; x += 40) { ctx.beginPath(); ctx.moveTo(x, 70); ctx.lineTo(x, 206); ctx.stroke(); }
        ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.roundRect(256, 114, 88, 62, 8); ctx.fill();
        [278, 322].forEach((wx) => {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(wx, 194, 10, 0, Math.PI * 2); ctx.fill();
        });
      }
      return;
    }

    // ==================== 3. 尺度 (extent — 5) ====================
    if (dir === "尺度") {
      if (en === "measure") {
        // Bright yellow tape measure unrolls cleanly along blue block with crisp tick marks
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(160, 120, 280, 56, 8); ctx.fill();
        const w = prog * 280;
        ctx.fillStyle = "#facc15"; ctx.fillRect(160, 186, w, 16);
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.5;
        for (let x = 175; x < 160 + w; x += 20) { ctx.beginPath(); ctx.moveTo(x, 186); ctx.lineTo(x, 196); ctx.stroke(); }
      } else if (en === "span") {
        // Deep cyan canyon with left & right cliffs; golden arch bridge spans smoothly from bank to bank!
        ctx.fillStyle = "#334155"; ctx.fillRect(60, 152, 95, 54); ctx.fillRect(445, 152, 95, 54);
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(155, 154); ctx.quadraticCurveTo(300, 88, 155 + prog * 290, 154); ctx.stroke();
      } else if (en === "stretch") {
        // Lush undulating emerald coastline ribbon stretches effortlessly across the entire horizon
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 6; ctx.lineCap = "round";
        ctx.beginPath();
        const endX = 80 + prog * 440;
        for (let x = 80; x <= endX; x += 8) {
          const y = 166 + Math.sin(x * 0.035) * 18;
          if (x === 80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (en === "extend") {
        // Base blue bar stays anchored on left while bright cyan extension segment telescopes out far right!
        ctx.fillStyle = "#1d4ed8"; ctx.beginPath(); ctx.roundRect(120, 148, 140, 28, 6); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(260, 152, prog * 210, 20, 5); ctx.fill();
      } else {
        // run to — Unfurling scroll/pages roll out impressively far right with amazed golden star at tip!
        ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.roundRect(110, 128, 40 + prog * 340, 58, 6); ctx.fill();
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.roundRect(102, 120, 14, 74, 5); ctx.fill();
        ctx.beginPath(); ctx.roundRect(142 + prog * 340, 120, 14, 74, 5); ctx.fill();
        if (prog > 0.85) P.drawStar(ctx, 496, 102, 14, eng.t * 2, "#fde047", 1);
      }
      return;
    }

    // ==================== 4. 数量 (quantity — 4) ====================
    if (dir === "数量") {
      if (en === "number") {
        // 6 neat blue orbs arranged in a row light up with counting halos one by one
        for (let i = 0; i < 6; i++) {
          const lit = p > i * 0.14;
          const x = 125 + i * 70;
          ctx.fillStyle = lit ? "#38bdf8" : "#334155";
          ctx.beginPath(); ctx.arc(x, 160, 16, 0, Math.PI * 2); ctx.fill();
          if (lit) P.drawRipple(ctx, x, 160, 22, "56,189,248", 0.5, 2);
        }
      } else if (en === "total") {
        // 3 separate small colored stacks merge into one tall radiant golden total column!
        const merge = prog;
        if (merge < 0.72) {
          const d = (1 - merge / 0.72) * 125;
          ctx.fillStyle = "#38bdf8"; ctx.fillRect(284 - d, 166, 32, 38);
          ctx.fillStyle = "#4ade80"; ctx.fillRect(284, 154, 32, 50);
          ctx.fillStyle = "#f472b6"; ctx.fillRect(284 + d, 174, 32, 30);
        } else {
          const pop = eng.easeOutBack((merge - 0.72) / 0.28);
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(272, 204 - pop * 122, 56, pop * 122, 8); ctx.fill();
        }
      } else if (en === "add up to") {
        // 4 individual colored balls drop one-by-one into a transparent beaker, raising the level to the top line!
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(262, 96, 76, 108, [4, 4, 12, 12]); ctx.stroke();
        const filled = Math.min(4, Math.floor(p * 4.6));
        const fh = filled * 24;
        if (fh > 0) { ctx.fillStyle = "#4ade80"; ctx.fillRect(266, 200 - fh, 68, fh); }
        const cur = p * 4.6 - filled;
        if (filled < 4) {
          ctx.fillStyle = ["#38bdf8", "#fbbf24", "#f472b6", "#4ade80"][filled];
          ctx.beginPath(); ctx.arc(300, 48 + cur * 130, 10, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // come to — Crisp white checkout receipt prints out with glowing golden total bar at the bottom!
        const h = 28 + prog * 102;
        ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(256, 82, 88, h, 4); ctx.fill();
        ctx.fillStyle = "#94a3b8";
        if (h > 45) ctx.fillRect(268, 96, 52, 6);
        if (h > 68) ctx.fillRect(268, 114, 64, 6);
        if (h > 92) ctx.fillRect(268, 132, 44, 6);
        if (h > 115) { ctx.fillStyle = "#f59e0b"; ctx.fillRect(268, 158, 64, 14); }
      }
      return;
    }

    // ==================== 5. 耗时 (time taken — 5) ====================
    if (en === "take (time)") {
      // Analog clock sweeps a glowing amber elapsed wedge while flame completes task below
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(300, 112, 42, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(251,191,36,0.5)";
      ctx.beginPath(); ctx.moveTo(300, 112); ctx.arc(300, 112, 38, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 1.4); ctx.closePath(); ctx.fill();
      P.drawTimeline(ctx, 198, prog, null, 0);
    } else if (en === "last") {
      // Glowing green battery steadily endures across a long timeline before gently draining
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(235, 118, 124, 52, 8); ctx.stroke();
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(360, 132, 10, 24);
      const rem = Math.max(0.12, 1 - prog * 0.85);
      ctx.fillStyle = rem > 0.3 ? "#4ade80" : "#f59e0b";
      ctx.beginPath(); ctx.roundRect(241, 124, 112 * rem, 40, 4); ctx.fill();
      P.drawTimeline(ctx, 212, prog, null, 0);
    } else if (en === "run (for)") {
      // Theater stage curtains open while 4 consecutive show-run marquee bulbs light up across top!
      P.drawCurtains(ctx, 0.85);
      [210, 270, 330, 390].forEach((bx, i) => {
        const lit = p > i * 0.2;
        ctx.fillStyle = lit ? "#fde047" : "#334155";
        ctx.beginPath(); ctx.arc(bx, 76, 10, 0, Math.PI * 2); ctx.fill();
      });
      eng.drawFlame(300, 168 + bob, 0.94, 0.94, 1, { color: "gold", mood: "happy" });
    } else if (en === "go on for") {
      // Endless blue ribbon stretches on and on while clock hand spins multiple laps!
      P.drawClock(ctx, 475, 76, 22, p * Math.PI * 10, false);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
      ctx.beginPath();
      const endX = 95 + prog * 425;
      for (let x = 95; x <= endX; x += 8) {
        const y = 166 + Math.sin(x * 0.06 + eng.t * 4) * 14;
        if (x === 95) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else {
      // take up — 4-slot schedule grid gets almost completely filled up by one giant orange block!
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.5;
        ctx.strokeRect(140 + i * 82, 124, 76, 72);
      }
      const w = prog * 240;
      ctx.fillStyle = "rgba(251,146,60,0.85)";
      ctx.beginPath(); ctx.roundRect(142, 126, w, 68, 6); ctx.fill();
    }
  };
})();
