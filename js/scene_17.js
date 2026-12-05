// Zero-Text 3-Act Mime Scene: #17 授受 (Transfer — 26/26 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["授受"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (dirZh === "夺取") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(300, 158, "#ef4444", 18, 3.6); }
      }, 650);
    } else if (en === "present" || en === "grant" || en === "accept") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(365, 148, "#fde047", 18, 2.8);
      }, 1150);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["授受"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 给予 (giving — 7) ====================
    if (dir === "给予") {
      if (en === "give") {
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        P.drawStar(ctx, 200 + prog * 200, 152 - Math.sin(prog * Math.PI) * 52, 15, eng.t * 2, "#fde047", 1);
      } else if (en === "grant") {
        // Authority on high golden dais bestows a glowing permit seal down to recipient below
        ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.roundRect(105, 134, 110, 72, 6); ctx.fill();
        eng.drawFlame(160, 108, 0.88, 0.88, 1, { color: "gold", mood: "calm", lookX: 2.5 });
        eng.drawFlame(430, 170 + bob * 0.3, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        const sx = 200 + prog * 195, sy = 104 + prog * 54;
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, sx, sy, 22, "74,222,128", 0.65, 2);
      } else if (en === "present") {
        // Ceremonial spotlight: presenter offers a ribboned trophy gift box solemnly to recipient
        P.drawSpotlight(ctx, 300, 42, 185, 0.22, "253,224,71", eng.t);
        eng.drawFlame(185, 168, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 168, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        const bx = 230 + prog * 145;
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.roundRect(bx - 16, 148, 32, 30, 5); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.fillRect(bx - 3, 148, 6, 30); ctx.fillRect(bx - 16, 160, 32, 6);
      } else if (en === "deliver") {
        // Little courier van drives right up to blue flame's house & drops parcel with green ping!
        eng.drawFlame(455, 168 + bob * 0.3, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        const vx = 105 + eng.easeOutCubic(eng.clamp01(p * 1.4)) * 245;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(vx - 38, 152, 76, 38, 8); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(vx - 20, 194, 9, 0, Math.PI * 2); ctx.arc(vx + 20, 194, 9, 0, Math.PI * 2); ctx.fill();
        if (p > 0.68) {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(402, 174, 24, 24, 4); ctx.fill();
          P.drawRipple(ctx, 414, 186, 14 + (p - 0.68) * 75, "74,222,128", 1 - (p - 0.68) * 3, 2);
        }
      } else if (en === "hand over") {
        // Direct horizontal handoff of a large golden key from hand to hand
        eng.drawFlame(205, 168, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(395, 168, 0.92, 0.92, 1, { color: "blue", mood: "calm", lookX: -3 });
        const kx = 242 + prog * 116;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(kx, 162, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(kx + 8, 159, 28, 6); ctx.fillRect(kx + 28, 165, 5, 7);
      } else if (en === "turn over") {
        // Case file box moves upward from regular desk to higher supervisor platform on right
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(380, 134, 115, 72, 6); ctx.fill();
        eng.drawFlame(165, 170, 0.88, 0.88, 1, { mood: "calm", lookX: 2.5 });
        eng.drawFlame(435, 108, 0.88, 0.88, 1, { color: "blue", mood: "calm", lookX: -2.5 });
        const bx = 205 + prog * 185, by = 166 - prog * 54;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx - 16, by - 14, 32, 28, 4); ctx.fill();
      } else {
        // pass on — 3-stage relay chain (orange -> gold -> blue) passing a glowing baton sequentially!
        eng.drawFlame(135, 168 + bob * 0.3, 0.82, 0.82, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(300, 168 + bob * 0.3, 0.82, 0.82, 1, { color: "gold", mood: "happy", lookX: p < 0.5 ? -2 : 2.5 });
        eng.drawFlame(465, 168 + bob * 0.3, 0.82, 0.82, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        const sx = 155 + prog * 290;
        const sy = 152 - Math.abs(Math.sin(prog * Math.PI * 2)) * 42;
        P.drawStar(ctx, sx, sy, 13, eng.t * 3, "#fde047", 1);
      }
      return;
    }

    // ==================== 2. 接受 (receiving — 5) ====================
    if (dir === "接受") {
      if (en === "receive") {
        // Neutral arrival: parcel lands cleanly beside calm flame without overt gesture
        eng.drawFlame(185, 168, 0.92, 0.92, 1, { mood: "calm", lookX: 2.5 });
        const px = 455 - prog * 205, py = 168 - Math.sin(prog * Math.PI) * 38;
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(px - 16, py - 14, 32, 28, 5); ctx.fill();
      } else if (en === "accept") {
        // Warm willing embrace: flame steps eagerly forward to hug incoming pink gift + green approval halo!
        const meet = prog;
        eng.drawFlame(165 + meet * 85, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 435 - meet * 155, 158, 17, eng.t * 2, "#f472b6", 1);
        if (meet > 0.85) P.drawRipple(ctx, 265, 160, 26 + (p - 0.7) * 95, "74,222,128", 1 - (p - 0.7) * 3, 2.5);
      } else if (en === "take (from)") {
        // Active reach: orange flame strides over to blue flame, takes blue gem directly & brings it back!
        eng.drawFlame(425, 168, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -2.5 });
        const out = p < 0.45;
        const fx = out ? 175 + (p / 0.45) * 195 : 370 - ((p - 0.45) / 0.55) * 195;
        eng.drawFlame(fx, 168, 0.92, 0.92, 1, { mood: "happy", lookX: out ? 3 : -2.5 });
        const gx = out ? 395 : fx - 24;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(gx, 158, 12, 0, Math.PI * 2); ctx.fill();
      } else if (en === "be given") {
        // Flame sits passively while a gleaming golden star-crown descends gently onto its head
        eng.drawFlame(300, 170 + bob * 0.4, 0.95, 0.95, 1, { mood: "happy" });
        const drop = eng.easeOutBack(eng.clamp01(p * 1.4));
        P.drawStar(ctx, 300, 48 + drop * 66, 18, eng.t * 1.5, "#fde047", 1);
      } else {
        // take delivery of — Cargo crates unloaded at dock; flame scans them with green confirmation beam!
        ctx.fillStyle = "#334155"; ctx.fillRect(105, 192, 130, 14);
        eng.drawFlame(165, 168, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        const cx = 445 - eng.easeOutCubic(eng.clamp01(p * 1.5)) * 155;
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(cx, 152, 44, 48, 5); ctx.fill();
        if (p > 0.65) {
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(205, 162); ctx.lineTo(cx, 172); ctx.stroke();
          P.drawRipple(ctx, cx + 22, 176, 18 + (p - 0.65) * 75, "74,222,128", 1 - (p - 0.65) * 2.5, 2.2);
        }
      }
      return;
    }

    // ==================== 3. 夺取 (seizure — 6) ====================
    if (dir === "夺取") {
      if (en === "seize") {
        // Decisive crimson-gold charge captures tower gem on right & plants orange territory ring
        const x = 135 + eng.easeOutCubic(eng.clamp01(p * 1.45)) * 245;
        eng.drawFlame(x, 168, 0.98, 0.94, 1, { mood: "tense", lookX: 3.5 });
        P.drawStar(ctx, 415, 142, 18, eng.t * 2, "#fde047", 1);
        if (x > 345) P.drawRipple(ctx, 415, 142, 24 + (p - 0.5) * 85, "251,146,60", 1 - (p - 0.5) * 1.8, 3);
      } else if (en === "grab") {
        // Rough abrupt curved claw lunges right and yanks blue block back toward orange flame
        eng.drawFlame(165, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        const back = p > 0.36;
        const bx = back ? 385 - eng.easeOutCubic((p - 0.36) / 0.5) * 165 : 385;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx, 148, 42, 48, 6); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(195, 166); ctx.lineTo(back ? bx : 195 + (p / 0.36) * 190, 166); ctx.stroke();
      } else if (en === "snatch") {
        // Distracted blue flame looking away -> ultra-fast orange blur zips past & snatches star!
        const hit = p > 0.38;
        eng.drawFlame(345, 168, 0.9, 0.9, 1, { color: "blue", mood: hit ? "surprised" : "calm", lookX: hit ? -3.5 : 3 });
        const fast = eng.clamp01(p * 1.6);
        const fx = 550 - fast * 465;
        eng.drawFlame(fx, 152, 1.08, 0.82, 1, { mood: "tense", lookX: -3.5 });
        P.drawStar(ctx, hit ? fx - 24 : 345, hit ? 148 : 138, 13, eng.t * 5, "#fde047", 1);
      } else if (en === "wrest") {
        // Intense 3-cycle tug-of-war over central star until orange finally wrenches it free!
        const won = p > 0.68;
        const tug = won ? -95 * eng.easeOutCubic((p - 0.68) / 0.3) : Math.sin(p * Math.PI * 6) * 28;
        eng.drawFlame(175 + tug * 0.25, 168, 0.94, 0.92, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(425 + tug * 0.25, 168, 0.94, 0.92, 1, { color: "blue", mood: "tense", lookX: -3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(205, 162); ctx.lineTo(300 + tug, 162); ctx.lineTo(395, 162); ctx.stroke();
        P.drawStar(ctx, 300 + tug, 162, 16, eng.t * 3, "#fde047", 1);
      } else if (en === "confiscate") {
        // Authority badge frame drops red lock-box over flame's item and lifts it straight into official vault!
        eng.drawFlame(195, 168, 0.9, 0.9, 1, { mood: "sad", lookX: 3 });
        eng.drawFlame(425, 168, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -3 });
        const lift = p > 0.35 ? eng.easeOutCubic((p - 0.35) / 0.55) * 90 : 0;
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
        ctx.strokeRect(272, 146 - lift, 56, 52);
        P.drawStar(ctx, 300, 172 - lift, 14, eng.t, "#fde047", 1);
      } else {
        // take away — Straight mechanical retracting arm removes companion orb horizontally away from flame
        eng.drawFlame(185, 168, 0.92, 0.92, 1, { mood: "sad", lookX: 3 });
        const ox = 250 + prog * 265;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(600, 164); ctx.lineTo(ox + 16, 164); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(ox, 164, 15, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 4. 借出 (lending — 4) ====================
    if (dir === "借出") {
      if (en === "lend") {
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        P.drawStar(ctx, 200 + prog * 200, 148 - Math.sin(prog * Math.PI) * 48, 14, eng.t * 2, "#fbbf24", 1);
        ctx.strokeStyle = "rgba(148,163,184,0.55)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(405, 184); ctx.quadraticCurveTo(300, 224, 195, 184); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "loan") {
        // Classical columned bank building on left issues green money stack + ticking interest clock
        ctx.fillStyle = "#334155"; ctx.fillRect(105, 126, 96, 80);
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.moveTo(95, 126); ctx.lineTo(153, 92); ctx.lineTo(211, 126); ctx.closePath(); ctx.fill();
        eng.drawFlame(445, 168 + bob * 0.3, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(215 + prog * 175, 152, 36, 22, 4); ctx.fill();
        P.drawClock(ctx, 300, 82, 20, p * Math.PI * 4, false);
      } else if (en === "advance") {
        // Vertical payday deadline line at x=340; orange advances golden funds BEFORE reaching that mark!
        ctx.strokeStyle = "#f43f5e"; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(340, 86); ctx.lineTo(340, 206); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(145, 168, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(455, 168, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(185 + prog * 215, 146 - Math.sin(prog * Math.PI) * 44, 28, 22, 4); ctx.fill();
      } else {
        // lend out — Library shelf on left sends 3 blue books flying out to 3 different right-side readers!
        ctx.fillStyle = "#475569"; ctx.fillRect(110, 104, 62, 102);
        [0, 1, 2].forEach((i) => {
          const bp = eng.easeOutCubic(eng.clamp01((p - i * 0.16) / 0.5));
          ctx.fillStyle = ["#38bdf8", "#4ade80", "#f472b6"][i];
          ctx.beginPath(); ctx.roundRect(145 + bp * 265, 118 + i * 28, 26, 18, 3); ctx.fill();
        });
      }
      return;
    }

    // ==================== 5. 借入 (borrowing — 4) ====================
    if (en === "borrow") {
      eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
      P.drawStar(ctx, 400 - prog * 200, 148 - Math.sin(prog * Math.PI) * 48, 14, eng.t * 2, "#fbbf24", 1);
      ctx.strokeStyle = "rgba(148,163,184,0.55)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(195, 184); ctx.quadraticCurveTo(300, 224, 405, 184); ctx.stroke(); ctx.setLineDash([]);
    } else if (en === "take out a loan") {
      // Bank on right issues large green-gold loan bundle to flame on left + repayment progress bar
      ctx.fillStyle = "#334155"; ctx.fillRect(405, 126, 96, 80);
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.moveTo(395, 126); ctx.lineTo(453, 92); ctx.lineTo(511, 126); ctx.closePath(); ctx.fill();
      eng.drawFlame(155, 168 + bob * 0.3, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(385 - prog * 185, 152, 42, 26, 6); ctx.fill();
      P.drawTimeline(ctx, 232, prog, null, 0);
    } else if (en === "borrow from") {
      // 3 distinct lenders on right (blue, gold, gray); bright arc specifically draws star from center gold lender!
      eng.drawFlame(145, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(365, 118, 0.65, 0.65, 0.45, { color: "blue" });
      eng.drawFlame(445, 168, 0.85, 0.85, 1, { color: "gold", mood: "happy", lookX: -2.5 });
      eng.drawFlame(365, 198, 0.65, 0.65, 0.45, { color: "gray" });
      P.drawStar(ctx, 415 - prog * 225, 158 - Math.sin(prog * Math.PI) * 34, 14, eng.t * 2, "#fde047", 1);
    } else {
      // take a loan — Direct solid gold bar slides cleanly from bank vault to flame beside ticking clock
      ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(410, 134, 82, 72, 10); ctx.fill();
      eng.drawFlame(155, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(390 - prog * 195, 162, 46, 22, 4); ctx.fill();
      P.drawClock(ctx, 300, 86, 20, p * Math.PI * 3, false);
    }
  };
})();
