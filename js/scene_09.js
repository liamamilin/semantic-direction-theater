// Zero-Text 3-Act Mime Scene: #09 移行 (Locomotion — 22/22 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["移行"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "position" || en === "place") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 178, "#4ade80", 16, 2.6);
      }, 1300);
    } else if (en === "run" || en === "chase") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(280, 198, "#fbbf24", 16, 3.2);
      }, 700);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["移行"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 移动 (locomotion — 6) ====================
    if (dir === "移动") {
      if (en === "move") {
        // Pure neutral displacement from A marker to B marker
        ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(130, 196); ctx.lineTo(470, 196); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(130, 196, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(470, 196, 6, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(130 + prog * 340, 168, 0.94, 0.94, 1, { mood: "calm", lookX: 2.5 });
      } else if (en === "walk") {
        // Alternating footprints appear behind flame as it takes steady walking strides
        const x = 110 + prog * 370;
        for (let i = 0; i < 7; i++) {
          const fx = 125 + i * 52;
          if (x > fx) {
            ctx.fillStyle = "rgba(253,224,71,0.45)";
            ctx.beginPath(); ctx.ellipse(fx, 204 + (i % 2 ? 4 : -2), 7, 3, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
        const stride = Math.abs(Math.sin(prog * Math.PI * 6)) * 9;
        eng.drawFlame(x, 168 - stride, 0.92, 0.94, 1, { mood: "happy", lookX: 2.5 });
      } else if (en === "run") {
        // Forward-leaning sprint with 3 blazing speed streaks & high-cadence airborne strides
        const fast = eng.easeOutCubic(eng.clamp01(p * 1.4));
        const x = 95 + fast * 405;
        const hop = Math.abs(Math.sin(fast * Math.PI * 9)) * 22;
        ctx.strokeStyle = "rgba(251,146,60,0.65)"; ctx.lineWidth = 2.5;
        [-14, 0, 14].forEach((oy, i) => {
          ctx.beginPath(); ctx.moveTo(x - 36 - i * 14, 164 - hop + oy); ctx.lineTo(x - 18, 164 - hop + oy); ctx.stroke();
        });
        eng.drawFlame(x, 168 - hop, 1.05, 0.88, 1, { mood: "tense", lookX: 3.5 });
      } else if (en === "travel") {
        // Curved planetary horizon arc with 3 distant city beacons; flame journeys across globe
        ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 420, 260, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke();
        [-0.38, 0, 0.38].forEach((ang) => {
          const bx = 300 + Math.sin(ang) * 260, by = 420 - Math.cos(ang) * 260;
          P.drawStar(ctx, bx, by - 12, 8, eng.t, "#fde047", 0.85);
        });
        const a = -0.45 + prog * 0.9;
        const fx = 300 + Math.sin(a) * 276, fy = 420 - Math.cos(a) * 276;
        eng.drawFlame(fx, fy, 0.8, 0.8, 1, { mood: "happy", lookX: 2.5 });
      } else if (en === "fly") {
        // Radiant wings flapping smoothly between clouds high above the ground
        P.drawCloud(ctx, 180, 138, 0.85, "rgba(226,232,240,0.22)");
        P.drawCloud(ctx, 430, 118, 0.95, "rgba(226,232,240,0.22)");
        const x = 95 + prog * 410;
        const y = 96 + Math.sin(p * Math.PI * 4) * 18;
        const flap = Math.sin(eng.t * 16) * 0.45;
        ctx.fillStyle = "rgba(253,224,71,0.75)";
        ctx.save(); ctx.translate(x - 16, y - 6); ctx.rotate(-0.4 + flap);
        ctx.beginPath(); ctx.ellipse(-10, 0, 18, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        ctx.save(); ctx.translate(x + 16, y - 6); ctx.rotate(0.4 - flap);
        ctx.beginPath(); ctx.ellipse(10, 0, 18, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        eng.drawFlame(x, y, 0.84, 0.84, 1, { color: "gold", mood: "happy", lookX: 3 });
      } else {
        // drive — Sleek convertible car cruising smoothly with spinning wheels & headlight beam
        const x = 105 + prog * 380;
        // Headlight cone
        ctx.fillStyle = "rgba(253,224,71,0.2)";
        ctx.beginPath(); ctx.moveTo(x + 44, 178); ctx.lineTo(x + 115, 160); ctx.lineTo(x + 115, 200); ctx.closePath(); ctx.fill();
        eng.drawFlame(x - 4, 152, 0.68, 0.68, 1, { mood: "happy", lookX: 2.5 });
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(x - 44, 164, 88, 28, 10); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(x - 24, 194, 11, 0, Math.PI * 2); ctx.arc(x + 24, 194, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(x - 24, 194, 4, 0, Math.PI * 2); ctx.arc(x + 24, 194, 4, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 2. 运送 (transport — 7) ====================
    if (dir === "运送") {
      if (en === "carry") {
        // Flame physically shoulders a heavy golden crate overhead, wobbling slightly with effort
        const x = 120 + prog * 350;
        const step = Math.abs(Math.sin(prog * Math.PI * 6)) * 6;
        eng.drawFlame(x, 174 - step, 0.96, 0.88, 1, { mood: "tense", lookX: 2.5 });
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(x - 20, 116 - step, 40, 26, 5); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.strokeRect(x - 20, 116 - step, 40, 26);
      } else if (en === "transport") {
        // Heavy cargo truck hauling 3 stacked blue containers across the highway
        const x = 110 + prog * 375;
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(x - 62, 134, 88, 56, 6); ctx.fill();
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(x - 56, 142, 22, 40); ctx.fillRect(x - 28, 142, 22, 40); ctx.fillRect(x, 142, 20, 40);
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.roundRect(x + 28, 152, 34, 38, [6, 12, 4, 4]); ctx.fill();
        ctx.fillStyle = "#0f172a";
        [x - 40, x + 4, x + 44].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, 194, 10, 0, Math.PI * 2); ctx.fill(); });
      } else if (en === "bring") {
        // Blue flame waits on left; orange flame walks from right bringing a glowing star to it
        eng.drawFlame(145, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: 2.5 });
        const x = 465 - prog * 265;
        eng.drawFlame(x, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: -2.5 });
        P.drawStar(ctx, x - 28, 154, 13, eng.t * 2, "#fde047", 1);
      } else if (en === "take (along)") {
        // Orange flame leaves blue host on left, taking a little glowing star companion along to right
        eng.drawFlame(135, 168 + bob * 0.4, 0.88, 0.88, 1, { color: "blue", mood: "calm", lookX: 2.5 });
        const x = 195 + prog * 265;
        eng.drawFlame(x, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, x + 32, 158 + bob, 11, eng.t * 2, "#4ade80", 1);
      } else if (en === "send") {
        // Sender stays on left; glowing envelope launches across high postal arc to receiver on right
        eng.drawFlame(135, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(465, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        const t = eng.easeInOutSine(eng.clamp01(p * 1.25));
        const px = 170 + t * 260, py = 152 - Math.sin(t * Math.PI) * 78;
        ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.roundRect(px - 16, py - 11, 32, 22, 4); ctx.fill();
        ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px - 15, py - 9); ctx.lineTo(px, py + 2); ctx.lineTo(px + 15, py - 9); ctx.stroke();
      } else if (en === "ship") {
        // Ocean cargo freighter carrying colorful containers smoothly across wavy blue sea
        const bx = 115 + prog * 365;
        ctx.fillStyle = "rgba(56,189,248,0.32)"; ctx.fillRect(0, 188, 600, 22);
        // Hull
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.moveTo(bx - 56, 174); ctx.lineTo(bx + 56, 174); ctx.lineTo(bx + 42, 196); ctx.lineTo(bx - 42, 196); ctx.closePath(); ctx.fill();
        // Stacked shipping containers
        ctx.fillStyle = "#ef4444"; ctx.fillRect(bx - 38, 150, 24, 22);
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(bx - 12, 150, 24, 22);
        ctx.fillStyle = "#4ade80"; ctx.fillRect(bx + 14, 150, 24, 22);
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(bx - 24, 128, 36, 20);
      } else {
        // convey — Luminous precision conveyor channel glides a radiant diamond smoothly from A to B
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(100, 182); ctx.lineTo(500, 182); ctx.stroke();
        [140, 220, 300, 380, 460].forEach((rx) => {
          ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(rx, 192, 6, 0, Math.PI * 2); ctx.fill();
        });
        const dx = 130 + prog * 340;
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(dx, 134); ctx.lineTo(dx + 18, 156); ctx.lineTo(dx, 178); ctx.lineTo(dx - 18, 156); ctx.closePath(); ctx.fill();
      }
      return;
    }

    // ==================== 3. 放置 (placement — 5) ====================
    if (dir === "放置") {
      if (en === "put") {
        // Casual quick drop of a blue cube onto the floor
        eng.drawFlame(215, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        const drop = eng.easeOutCubic(eng.clamp01(p * 1.5));
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(290, 112 + drop * 62, 42, 32, 6); ctx.fill();
      } else if (en === "place") {
        // Gentle careful lowering of a glowing crystal orb onto a cushioned golden pedestal
        ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.roundRect(262, 192, 76, 14, 6); ctx.fill();
        const lower = eng.easeInOutSine(eng.clamp01(p * 1.2));
        const oy = 96 + lower * 76;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, oy, 18, 0, Math.PI * 2); ctx.fill();
        if (lower > 0.92) P.drawRipple(ctx, 300, 172, 24 + (p - 0.75) * 90, "253,224,71", 1 - (p - 0.75) * 3, 2);
      } else if (en === "set") {
        // Upright trophy/pillar tilted slightly then straightened cleanly vertical & locked upright
        const straight = eng.easeOutBack(eng.clamp01(p * 1.35));
        ctx.save(); ctx.translate(300, 204); ctx.rotate((1 - straight) * 0.45);
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(-14, -76, 28, 76, 6); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(-24, -10, 48, 10, 4); ctx.fill();
        ctx.restore();
      } else if (en === "lay") {
        // Long glowing plank/mat gently pivots from angled down completely flat & horizontal on ground
        const flat = eng.easeInOutSine(eng.clamp01(p * 1.25));
        ctx.save(); ctx.translate(225, 198); ctx.rotate(-(1 - flat) * 0.85);
        ctx.fillStyle = "#a78bfa"; ctx.beginPath(); ctx.roundRect(0, -14, 150, 14, 6); ctx.fill();
        ctx.restore();
      } else {
        // position — Precision crosshairs & laser guides lock a glowing token onto exact strategic intersection
        ctx.strokeStyle = "rgba(74,222,128,0.4)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(300, 62); ctx.lineTo(300, 206); ctx.moveTo(180, 158); ctx.lineTo(420, 158); ctx.stroke(); ctx.setLineDash([]);
        const x = 180 + prog * 120, y = 110 + prog * 48;
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.9) {
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(300, 158, 26, 0, Math.PI * 2); ctx.stroke();
        }
      }
      return;
    }

    // ==================== 4. 跟随 (following — 4) ====================
    if (en === "follow") {
      // Calm leader blue flame & steady orange follower keeping even friendly spacing
      const x = 210 + prog * 260;
      eng.drawFlame(x, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 2.5 });
      eng.drawFlame(x - 95, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
    } else if (en === "chase") {
      // High-speed frantic pursuit: blue flame flees with tense face while orange flame sprints hard behind
      const fast = eng.easeOutCubic(eng.clamp01(p * 1.35));
      const x = 235 + fast * 255;
      const hop1 = Math.abs(Math.sin(fast * Math.PI * 8)) * 16;
      const hop2 = Math.abs(Math.sin(fast * Math.PI * 8 + 1)) * 18;
      eng.drawFlame(x, 168 - hop1, 0.92, 0.88, 1, { color: "blue", mood: "surprised", lookX: 3.5 });
      eng.drawFlame(x - 95 + fast * 26, 168 - hop2, 1.0, 0.86, 1, { mood: "tense", lookX: 3.5 });
    } else if (en === "pursue") {
      // Relentless pursuit of a soaring golden star across an obstacle hump
      const x = 120 + prog * 310;
      const sx = 230 + prog * 250, sy = 104 + Math.sin(p * Math.PI * 3) * 18;
      P.drawStar(ctx, sx, sy, 16, eng.t * 2.5, "#fde047", 1);
      ctx.strokeStyle = "rgba(253,224,71,0.35)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 22, 156); ctx.lineTo(sx - 18, sy + 6); ctx.stroke(); ctx.setLineDash([]);
      eng.drawFlame(x, 168 - Math.abs(Math.sin(prog * Math.PI * 5)) * 12, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
    } else {
      // trail — Stealthy semi-transparent detective flame quietly shadowing footprints far behind leader
      const x = 250 + prog * 235;
      eng.drawFlame(x, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "calm", lookX: 2.5 });
      // Subtle footprints between them
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = "rgba(148,163,184,0.4)";
        ctx.beginPath(); ctx.arc(x - 35 - i * 32, 202, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      eng.drawFlame(x - 165, 174, 0.82, 0.78, 0.65, { color: "gray", mood: "tense", lookX: 3 });
    }
  };
})();
