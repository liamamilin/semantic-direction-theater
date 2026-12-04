// Round-2 Zero-Text 3-Act Mime Scenes: #08 路径 .. #12 成否 (Per-Form Kinetics & Verb Variants)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  // ==================== #08 路径 (8 directions + per-form speed/rhythm) ====================
  window.SCENE_RENDERERS["路径"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.15));
    const hop = Math.abs(Math.sin(p * Math.PI * (K.isFast ? 9 : 6))) * (K.isFast ? 16 : 10);

    ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(75, 198); ctx.lineTo(525, 198); ctx.stroke(); ctx.setLineDash([]);

    if (dir === "前往") {
      P.drawStar(ctx, 495, 155, 18, eng.t, "#fde047", 0.9);
      eng.drawFlame(110 + prog * 280, 168 - hop, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
    } else if (dir === "来到") {
      P.drawRipple(ctx, 210, 198, 22, K.accentRgb, 0.7, 2);
      eng.drawFlame(490 - prog * 275, 168 - hop, 0.92, 0.92, 1, { mood: "happy", lookX: -3 });
    } else if (dir === "离开") {
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(120, 206, 44, Math.PI, 0); ctx.stroke();
      eng.drawFlame(120 + prog * 365, 168 - hop, 0.92 * (1 - prog * 0.35), 0.92 * (1 - prog * 0.35), 1 - prog * 0.5, { mood: "calm", lookX: 3 });
    } else if (dir === "到达") {
      const x = 135 + eng.easeOutCubic(eng.clamp01(p * 1.3)) * 320;
      const arrived = x > 445;
      ctx.fillStyle = arrived ? "#4ade80" : "#64748b";
      ctx.beginPath(); ctx.arc(455, 198, 10, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(x, 168 - (arrived ? 0 : hop), 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
      if (arrived) P.drawRipple(ctx, 455, 198, 14 + (p - 0.6) * 80, "74,222,128", 1 - (p - 0.6) * 2, 2.5);
    } else if (dir === "经过") {
      P.drawArchPortal(ctx, 300, 206, 58, eng.t, K.accentRgb);
      eng.drawFlame(85 + prog * 430, 168 - hop * 0.7, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
    } else if (dir === "返回") {
      const out = p < 0.45;
      const x = out ? 150 + (p / 0.45) * 270 : 420 - eng.easeInOutSine((p - 0.45) / 0.55) * 270;
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(150, 206, 36, Math.PI, 0); ctx.stroke();
      eng.drawFlame(x, 168 - hop * 0.7, 0.92, 0.92, 1, { mood: "happy", lookX: out ? 3 : -3 });
    } else if (dir === "进入") {
      ctx.fillStyle = "rgba(56,189,248,0.1)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(295, 106, 175, 100, 12); ctx.fill(); ctx.stroke();
      eng.drawFlame(135 + prog * 245, 168 - hop * 0.6, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
    } else {
      P.drawRipple(ctx, 115, 166, 20 + ((eng.t * 80) % 65), "239,68,68", 0.7, 2.5);
      const x = 165 + eng.easeOutCubic(eng.clamp01(p * 1.4)) * 340;
      eng.drawFlame(x, 166 - hop * 1.3, 1.06, 0.86, 1, { mood: "surprised", lookX: 3.5 });
      ctx.strokeStyle = "rgba(253,224,71,0.5)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - 36, 154); ctx.lineTo(x - 75, 154); ctx.moveTo(x - 36, 172); ctx.lineTo(x - 68, 172); ctx.stroke();
    }
  };

  // ==================== #09 移行 (walk / run / fly / drive distinct!) ====================
  window.SCENE_RENDERERS["移行"] = (eng, rawP) => {
    const ctx = eng.ctx, dir = eng.fx.dirZh, fx = eng.fx.en;
    const K = window.getFormKinetics(fx);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.15));

    if (dir === "移动") {
      const x = 95 + prog * 410;
      if (fx === "fly") {
        const y = 92 + Math.sin(p * Math.PI * 3) * 18;
        ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 30, y + 6); ctx.lineTo(x - 95, y + 6); ctx.stroke();
        eng.drawFlame(x, y, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (fx === "drive") {
        // Sleek wheeled cart carrying flame smoothly
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(x - 28, 178, 56, 18, 6); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(x - 16, 198, 7, 0, Math.PI * 2); ctx.arc(x + 16, 198, 7, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(x, 156, 0.85, 0.85, 1, { mood: "happy", lookX: 3 });
      } else {
        const isRun = fx === "run";
        const hop = Math.abs(Math.sin(p * Math.PI * (isRun ? 10 : 5))) * (isRun ? 18 : 7);
        eng.drawFlame(x, 168 - hop, isRun ? 1.06 : 0.94, isRun ? 0.88 : 0.94, 1, { mood: "happy", lookX: 3 });
      }
    } else if (dir === "运送") {
      const x = 115 + prog * 360;
      eng.drawFlame(x, 168 - Math.abs(Math.sin(p * Math.PI * 5)) * 7, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      ctx.fillStyle = "#fbbf24"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x + 20, 146, 28, 28, 5); ctx.fill(); ctx.stroke();
    } else if (dir === "放置") {
      const drop = eng.easeOutCubic(eng.clamp01(p * 1.5));
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(285, 194, 90, 12, 4); ctx.fill();
      eng.drawFlame(225, 168, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(312, 92 + drop * 74, 36, 30, 6); ctx.fill();
    } else {
      const leadX = 185 + prog * 310, folX = 105 + prog * 305;
      const hop = Math.abs(Math.sin(p * Math.PI * 7)) * 10;
      eng.drawFlame(leadX, 168 - hop, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(folX, 168 - hop * 0.8, 0.86, 0.86, 1, { color: "blue", mood: "tense", lookX: 3 });
    }
  };

  // ==================== #10 施为 ====================
  window.SCENE_RENDERERS["施为"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "施行" || dir === "从事") {
      eng.drawFlame(225, 168 - Math.abs(Math.sin(eng.t * 8)) * 6, 0.96, 0.96, 1, { mood: "happy", lookX: 3 });
      ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.roundRect(295, 152, 165, 20, 10); ctx.fill();
      ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.roundRect(295, 152, 165 * prog, 20, 10); ctx.fill();
    } else if (dir === "使用") {
      eng.drawFlame(225, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
      ctx.save(); ctx.translate(268, 162); ctx.rotate(Math.sin(p * Math.PI * 4) * 0.35);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(52, -24); ctx.stroke();
      P.drawStar(ctx, 56, -26, 9, eng.t * 4, "#fde047", 1); ctx.restore();
      P.drawStar(ctx, 395, 152, 18 * prog, eng.t, "#38bdf8", 1);
    } else if (dir === "等待") {
      P.drawClock(ctx, 300, 74, 24, p * Math.PI * 4, false);
      eng.drawFlame(300, 170, 0.94, 0.94, 1, { mood: "calm", lookX: Math.sin(p * 6) * 2 });
    } else if (dir === "寻找") {
      const sweepX = 160 + (Math.sin(p * Math.PI * 2.5 - 1.2) * 0.5 + 0.5) * 280;
      P.drawSpotlight(ctx, sweepX, 34, 115, 0.24, "253,224,71", eng.t);
      eng.drawFlame(140, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "normal", lookX: 3 });
      if (Math.abs(sweepX - 420) < 55) P.drawStar(ctx, 420, 176, 15, eng.t * 3, "#fde047", 1);
    } else if (dir === "准备") {
      const charge = eng.clamp01(p * 1.2);
      eng.drawFlame(300, 172 + charge * 8, 1 + charge * 0.16, 1 - charge * 0.2, 1, { mood: "tense" });
      P.drawRipple(ctx, 300, 172, 68 - charge * 36, "74,222,128", charge, 2.5);
    } else {
      eng.drawFlame(300, 168 + bob * 0.5, 0.95, 0.95, 1, { mood: "happy" });
      [0, 1, 2].forEach((i) => {
        const a = eng.t * 3.2 + i * (Math.PI * 2 / 3);
        ctx.fillStyle = ["#38bdf8", "#fbbf24", "#4ade80"][i];
        ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 68, 146 + Math.sin(a) * 34, 9, 0, Math.PI * 2); ctx.fill();
      });
    }
  };

  // ==================== #11 作用于物 (Per-Verb Striking/Cutting/Ingestion!) ====================
  window.SCENE_TRIGGERS["作用于物"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.4;
    if (dirZh === "打击" || dirZh === "切断") {
      setTimeout(() => { if (eng.fx.en === en) { eng.shake = 7; eng.spawnParticles(345, 162, "#fbbf24", 18, 4); } }, 450);
    }
  };

  window.SCENE_RENDERERS["作用于物"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, fx = eng.fx.en;
    const K = window.getFormKinetics(fx);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.3));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "打击") {
      const hit = p >= 0.28;
      const lunge = !hit ? (p / 0.28) * 72 : Math.max(0, 72 - (p - 0.28) * 180);
      const recoil = hit ? eng.easeOutCubic(eng.clamp01((p - 0.28) / 0.4)) * (fx === "kick" ? 115 : 75) : 0;
      const yLift = fx === "kick" && hit ? -Math.sin(eng.clamp01((p - 0.28) / 0.4) * Math.PI) * 52 : 0;
      eng.drawFlame(200 + lunge, 168, 1 * K.force, 1, 1, { mood: "tense", lookX: 3 });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(330 + recoil, 144 + yLift, 52, 58, 8); ctx.fill();
      if (hit) P.drawRipple(ctx, 330, 168, 14 + (p - 0.28) * 78, K.accentRgb, 1 - (p - 0.28) * 1.4, 3);
    } else if (dir === "推拉") {
      const isPull = fx === "pull" || fx === "drag" || fx === "draw";
      const isLift = fx === "lift";
      if (isLift) {
        eng.drawFlame(240, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(310, 156 - prog * 68, 48, 48, 8); ctx.fill();
      } else {
        const dx = isPull ? -prog * 110 : prog * 125;
        eng.drawFlame(230 + dx, 168, 0.95, 0.95, 1, { mood: "tense", lookX: isPull ? -2.5 : 3 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(295 + dx, 152, 50, 52, 8); ctx.fill();
      }
    } else if (dir === "持握") {
      eng.drawFlame(255, 168 + bob * 0.3, 0.95, 0.95, 1, { mood: "tense", lookX: 3 });
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(335, 166, 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4 * K.force;
      ctx.beginPath(); ctx.arc(335, 166, 22, -1.2, 1.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(335, 166, 22, Math.PI - 1.2, Math.PI + 1.2); ctx.stroke();
    } else if (dir === "切断") {
      const cut = p >= 0.26;
      const sep = cut ? eng.easeOutCubic(eng.clamp01((p - 0.26) / 0.5)) * (fx === "crack" ? 10 : 44) : 0;
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath(); ctx.roundRect(264 - sep, 136, 34, 64, 6); ctx.fill();
      ctx.beginPath(); ctx.roundRect(302 + sep, 136, 34, 64, 6); ctx.fill();
      if (p > 0.16 && p < 0.45) {
        ctx.strokeStyle = "#fff"; ctx.lineWidth = fx === "chop" ? 6 : 3.5;
        ctx.beginPath(); ctx.moveTo(300, 96); ctx.lineTo(300, 206); ctx.stroke();
      }
    } else if (dir === "开合") {
      const isClose = fx === "close" || fx === "shut" || fx === "seal";
      const gap = isClose ? (1 - prog) * 65 : prog * 65;
      ctx.fillStyle = "#475569";
      ctx.fillRect(210, 102, 90 - gap, 104);
      ctx.fillRect(300 + gap, 102, 90 - gap, 104);
      if (fx === "seal" && prog > 0.8) P.drawStar(ctx, 300, 154, 14, 0, "#fbbf24", 1);
      if (!isClose) P.drawSpotlight(ctx, 300, 30, 120, 0.2 * prog, "253,224,71", eng.t);
    } else {
      // 摄入 ingestion — devour gulps huge orb rapidly; drink pulls blue droplets
      const col = fx === "drink" ? "#38bdf8" : "#4ade80";
      eng.drawFlame(240, 168 + bob * 0.4, 0.94 + prog * 0.18 * K.force, 0.94 + prog * 0.18 * K.force, 1, { mood: "happy", lookX: 3 });
      const ox = 410 - prog * 155;
      if (prog < 0.92) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ox, 164 - Math.sin(prog * Math.PI) * 28, (fx === "devour" ? 18 : 12) * (1 - prog * 0.5), 0, Math.PI * 2); ctx.fill();
      }
    }
  };

  // ==================== #12 成否 ====================
  window.SCENE_RENDERERS["成否"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2));

    P.drawStar(ctx, 390, 94, 18, eng.t * 1.2, "#fde047", 1);

    if (dir === "尝试") {
      const leap = Math.sin(p * Math.PI * 2) * 0.5 + 0.5;
      eng.drawFlame(220 + leap * 95, 174 - leap * 52, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
    } else if (dir === "达成") {
      const x = 185 + prog * 205, y = 176 - Math.sin(prog * Math.PI * 0.5) * 82;
      eng.drawFlame(x, y, 0.96, 0.96, 1, { mood: "happy", color: prog > 0.78 ? "gold" : "orange", lookX: 2.5 });
      if (prog > 0.78) P.drawRipple(ctx, 390, 94, 16 + (p - 0.65) * 95, "253,224,71", 1 - (p - 0.65) * 2.4, 3);
    } else {
      const jump = eng.clamp01(p / 0.45), fall = eng.clamp01((p - 0.45) / 0.35);
      const x = 185 + jump * 110;
      const y = p < 0.45 ? 176 - Math.sin(jump * Math.PI * 0.5) * 48 : 128 + fall * fall * 50;
      eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: p > 0.45 ? "tense" : "normal", lookX: 2.5 });
      if (p > 0.78) P.drawRipple(ctx, x, 198, 12 + (p - 0.78) * 60, "239,68,68", 1 - (p - 0.78) * 4, 2);
    }
  };
})();
