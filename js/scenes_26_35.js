// Round-2 Zero-Text 3-Act Mime Scenes: #26 承诺与表态 .. #35 关系 (100% Un-merged Directions + Per-Form Kinetics)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  function drawHeart(ctx, x, y, s = 1, color = "#f43f5e", alpha = 1) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 10); ctx.bezierCurveTo(-15, 0, -15, -12, -6, -12);
    ctx.bezierCurveTo(-2, -12, 0, -8, 0, -5); ctx.bezierCurveTo(0, -8, 2, -12, 6, -12);
    ctx.bezierCurveTo(15, -12, 15, 0, 0, 10); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // ==================== #26 承诺与表态 ====================
  window.SCENE_RENDERERS["承诺与表态"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "承诺") {
      // Flame places golden seal ring onto future timeline point
      P.drawTimeline(ctx, 224, prog, 440, prog > 0.6 ? 1 : 0);
      eng.drawFlame(190, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      const arc = eng.easeInOutSine(prog);
      const sx = 225 + arc * 215, sy = 154 - Math.sin(arc * Math.PI) * 58;
      P.drawStar(ctx, sx, sy, 13 * K.force, eng.t * 2, "#fde047", 1);
      if (prog > 0.85) P.drawRipple(ctx, 440, 224, 16 + (p - 0.8) * 80, "253,224,71", 1 - (p - 0.8) * 3, 2.5);
    } else if (dir === "同意") {
      eng.drawFlame(200 + prog * 42, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(400 - prog * 42, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -3 });
      if (prog > 0.55) {
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(286, 108); ctx.lineTo(297, 120); ctx.lineTo(318, 96); ctx.stroke();
      }
    } else if (dir === "反对") {
      eng.drawFlame(235 - prog * 52, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(365 + prog * 52, 168, 0.94, 0.94, 1, { color: "blue", mood: "tense", lookX: -3 });
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4 * K.force;
      ctx.beginPath(); ctx.moveTo(300, 102); ctx.lineTo(300, 198); ctx.stroke();
    } else {
      // 讨论 — Alternating dialogue orbs bouncing back & forth
      eng.drawFlame(170, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(430, 168 + bob, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -3 });
      const bx = 215 + (Math.sin(p * Math.PI * 3.5) * 0.5 + 0.5) * 170;
      ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.arc(bx, 134 - Math.abs(Math.cos(p * Math.PI * 3.5)) * 24, 9, 0, Math.PI * 2); ctx.fill();
    }
  };

  // ==================== #27 评说 ====================
  window.SCENE_RENDERERS["评说"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    eng.drawFlame(185, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: dir === "责备" ? "tense" : "happy", lookX: 3 });
    eng.drawFlame(415, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: dir === "责备" ? "tense" : "happy", lookX: -3 });

    if (dir === "称赞") {
      [0, 1, 2].forEach((i) => P.drawStar(ctx, 385 + i * 30, 112 - prog * 24, 11 * K.force * prog, eng.t * 2 + i, "#fde047", 1));
    } else if (dir === "责备") {
      P.drawCloud(ctx, 415, 74, 1.0 * K.force, "rgba(239,68,68,0.72)");
      P.drawRain(ctx, eng.t, 375, 455, 92, 198, "rgba(239,68,68,0.65)", 10, -4);
    } else {
      // 致意 — Graceful golden arc & warm bow
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(215, 138); ctx.quadraticCurveTo(300, 78, 215 + prog * 170, 138); ctx.stroke();
      drawHeart(ctx, 300, 104, 0.95 * prog, "#f472b6", prog);
    }
  };

  // ==================== #28 感知 (7 directions + per-form speed/focus) ====================
  window.SCENE_RENDERERS["感知"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, fx = eng.fx.en;
    const K = window.getFormKinetics(fx);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    eng.drawFlame(190, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });

    if (dir === "看见") {
      // glimpse = brief flash; spot = sniper lock; behold = grand spotlight
      const alpha = fx === "glimpse" ? Math.sin(eng.clamp01(p * 2.2) * Math.PI) : prog;
      ctx.fillStyle = `rgba(253,224,71,${0.18 * alpha})`;
      ctx.beginPath(); ctx.moveTo(215, 162); ctx.lineTo(440, 102); ctx.lineTo(440, 206); ctx.closePath(); ctx.fill();
      P.drawStar(ctx, 405, 158, 20 * K.force, eng.t * 1.4, "#fde047", alpha);
      if (fx === "spot") P.drawRipple(ctx, 405, 158, 44 - prog * 18, "239,68,68", 0.85, 2.5);
    } else if (dir === "观看") {
      // Sustained gaze tracking a moving glowing orb
      const oy = 148 + Math.sin(eng.t * 2.6) * 28;
      ctx.fillStyle = `rgba(56,189,248,0.16)`;
      ctx.beginPath(); ctx.moveTo(215, 162); ctx.lineTo(415, oy - 36); ctx.lineTo(415, oy + 36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(405, oy, 14, 0, Math.PI * 2); ctx.fill();
    } else if (dir === "听见") {
      const isOverhear = fx === "overhear";
      if (isOverhear) {
        // Wall between source and flame — waves sneak over wall!
        ctx.fillStyle = "#475569"; ctx.fillRect(300, 128, 12, 78);
      }
      for (let k = 0; k < 3; k++) {
        const rp = eng.clamp01((p - k * 0.16) / 0.65);
        P.drawRipple(ctx, 420 - rp * 185, isOverhear ? 120 : 160, 10 + rp * 26, K.accentRgb, 1 - rp, 2.5);
      }
    } else if (dir === "察觉") {
      // Faint hidden spark flickers inside mist -> radar locks on
      P.drawCloud(ctx, 405, 158, 1.1, `rgba(100,116,139,${0.65 * (1 - prog * 0.6)})`);
      P.drawStar(ctx, 405, 158, 13, eng.t * 3, "#a78bfa", 0.35 + 0.65 * prog);
      P.drawRipple(ctx, 405, 158, 12 + prog * 48, "167,139,250", 1 - prog, 2.2);
    } else if (dir === "嗅闻") {
      [-12, 0, 12].forEach((oy, i) => {
        ctx.strokeStyle = "rgba(192,132,252,0.8)"; ctx.lineWidth = 2;
        ctx.beginPath();
        for (let dx = 0; dx < 175 * prog; dx += 6) {
          const x = 415 - dx, y = 158 + oy + Math.sin(dx * 0.1 + eng.t * 5 + i) * 6;
          if (dx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    } else if (dir === "品尝") {
      P.drawStar(ctx, 315, 156, 17 * K.force * prog, eng.t * 2, "#f472b6", 1);
      P.drawRipple(ctx, 315, 156, 14 + prog * 45, "244,114,182", 1 - prog, 2);
    } else {
      // 触摸 touch — Gentle lean & contact ripple
      const x = 190 + prog * 115;
      eng.drawFlame(x, 168, 0.95, 0.95, 1, { mood: "calm", lookX: 3 });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(365, 166, 20, 0, Math.PI * 2); ctx.fill();
      if (prog > 0.68) P.drawRipple(ctx, 365, 166, 22 + (p - 0.55) * 60, "56,189,248", 1 - (p - 0.55) * 2, 2.2);
    }
  };

  // ==================== #29 认知 (ALL 14 directions un-merged!) ====================
  window.SCENE_RENDERERS["认知"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    eng.drawFlame(220, 170 + bob * 0.4, 0.94, 0.94, 1, { mood: dir === "怀疑" || dir === "遗忘" ? "tense" : "happy", lookX: 2.5 });

    // Thought bubble at (370, 108)
    ctx.fillStyle = "rgba(56,189,248,0.1)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(370, 108, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.arc(298, 136, 5, 0, Math.PI * 2); ctx.arc(278, 150, 3.5, 0, Math.PI * 2); ctx.fill();

    if (dir === "知道") {
      // Steady bright crystal securely lit inside bubble
      P.drawStar(ctx, 370, 108, 20, 0, "#fde047", 1);
    } else if (dir === "认为") {
      // Warm personal lens glowing over bubble
      ctx.fillStyle = "rgba(251,146,60,0.28)"; ctx.beginPath(); ctx.arc(370, 108, 30 * prog, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(370, 108, 12, 0, Math.PI * 2); ctx.fill();
    } else if (dir === "理解") {
      // Two interlocking puzzle pieces clicking cleanly together inside bubble
      const g = (1 - prog) * 14;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(348 - g, 96, 20, 24, 4); ctx.fill();
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(372 + g, 96, 20, 24, 4); ctx.fill();
      if (prog > 0.85) P.drawRipple(ctx, 370, 108, 42 + (p - 0.7) * 45, "74,222,128", 1 - (p - 0.7) * 3, 2.5);
    } else if (dir === "记忆") {
      // Vault ring rotating & pulling past star from left back into bubble
      const x = 280 + prog * 90;
      P.drawStar(ctx, x, 108, 15, eng.t * 1.8, "#2dd4bf", prog);
    } else if (dir === "遗忘") {
      // Star dissolving into fading dust
      P.drawStar(ctx, 370, 108, 18, eng.t, "#94a3b8", Math.max(0, 1 - prog));
    } else if (dir === "得知") {
      // Sudden lightning-bright eureka burst!
      const pop = eng.easeOutBack(eng.clamp01((p - 0.18) / 0.4));
      P.drawStar(ctx, 370, 108, 24 * pop, eng.t * 2.4, "#fde047", 1);
      if (p > 0.18) P.drawRipple(ctx, 370, 108, 42 + (p - 0.18) * 55, "253,224,71", 1 - (p - 0.18), 2.5);
    } else if (dir === "推断") {
      // 3 clue dots connect into a crisp deductive arrow -> star
      const pts = [[348, 122], [370, 88], [392, 122]];
      ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath(); ctx.stroke();
      pts.forEach(([x, y]) => { ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (dir === "想象") {
      // Swirling pastel nebula clouds & floating mini-stars inside bubble
      P.drawCloud(ctx, 370, 112, 0.7, "rgba(244,114,182,0.5)");
      P.drawStar(ctx, 354, 96, 8, eng.t * 2, "#fde047", 1);
      P.drawStar(ctx, 386, 98, 6, -eng.t * 3, "#38bdf8", 1);
    } else if (dir === "怀疑") {
      // Unsettled amber pendulum swinging back and forth
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.arc(370 + Math.sin(eng.t * 10) * 18, 108, 9, 0, Math.PI * 2); ctx.fill();
    } else if (dir === "预期") {
      // Telescope beam projecting dashed future star ahead
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(352, 108); ctx.lineTo(418, 108); ctx.stroke();
      P.drawStar(ctx, 452, 108, 16 * prog, eng.t, "#4ade80", prog, true);
    } else if (dir === "思考") {
      // Two slow interlocking gears turning thoughtfully inside bubble
      [0, 1, 2, 3].forEach((i) => {
        const a = eng.t * 2 + i * (Math.PI / 2);
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(370 + Math.cos(a) * 18, 108 + Math.sin(a) * 18, 5, 0, Math.PI * 2); ctx.fill();
      });
    } else if (dir === "辨识") {
      // Magnifying scanner ring picks out 1 glowing gold dot among 4 gray dots
      [352, 364, 376, 388].forEach((dx, i) => {
        ctx.fillStyle = i === 2 && prog > 0.5 ? "#fde047" : "#64748b";
        ctx.beginPath(); ctx.arc(dx, 108, i === 2 ? 7 : 5, 0, Math.PI * 2); ctx.fill();
      });
    } else if (dir === "学习") {
      // Rising knowledge bars filling upward inside bubble
      [0, 1, 2].forEach((i) => {
        const bh = 10 + (i + 1) * 9 * prog;
        ctx.fillStyle = "#4ade80"; ctx.fillRect(350 + i * 15, 128 - bh, 10, bh);
      });
    } else {
      // 评价 assessment — 3 rating stars lighting up sequentially inside bubble
      [0, 1, 2].forEach((i) => {
        const on = prog > i * 0.28;
        P.drawStar(ctx, 348 + i * 22, 108, 8, 0, on ? "#fde047" : "#475569", 1);
      });
    }
  };

  // ==================== #30 情感 & #31 态度 (ALL 18 directions distinct!) ====================
  function drawEmotionScene(eng, rawP) {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "喜爱") {
      eng.drawFlame(300, 168 + bob, 1.02, 1.02, 1, { mood: "happy" });
      [0, 1, 2].forEach((i) => drawHeart(ctx, 270 + i * 30, 118 - prog * 36 - i * 8, 0.8 * K.force, "#f43f5e", 1 - prog * 0.3));
    } else if (dir === "厌恶") {
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(385, 174, 18, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(270 - prog * 75, 168, 0.92, 0.92, 1, { mood: "tense", lookX: -3 });
    } else if (dir === "恐惧") {
      const sh = Math.sin(eng.t * 38) * 3.5 * K.force;
      eng.drawFlame(300 + sh, 174, 0.85, 0.92, 1, { mood: "surprised" });
      P.drawCloud(ctx, 300, 56, 1.4, "rgba(15,23,42,0.92)");
    } else if (dir === "喜悦") {
      const jump = Math.abs(Math.sin(p * Math.PI * 4)) * 28 * K.force;
      eng.drawFlame(300, 168 - jump, 1.04, 1.04, 1, { mood: "happy", color: "gold" });
      [0, 1, 2, 3].forEach((i) => {
        const a = i * (Math.PI / 2) + eng.t * 2.5;
        P.drawStar(ctx, 300 + Math.cos(a) * 68, 138 + Math.sin(a) * 36, 10, eng.t * 3, "#fde047", 1);
      });
    } else if (dir === "悲伤" || dir === "失望") {
      P.drawCloud(ctx, 300, 62, 1.2, "rgba(71,85,105,0.9)");
      P.drawRain(ctx, eng.t, 240, 360, 84, 200, "rgba(148,163,184,0.68)", 14, -3);
      eng.drawFlame(300, 178, 0.82, 0.76, 0.85, { mood: "tense", color: "gray" });
    } else if (dir === "愤怒") {
      eng.drawFlame(300 + Math.sin(eng.t * 42) * 3.5 * K.force, 164, 1.12 * K.force, 1.12 * K.force, 1, { mood: "tense" });
      P.drawRipple(ctx, 300, 160, 34 + ((eng.t * 85) % 68), "239,68,68", 0.82, 3.5);
    } else if (dir === "希望") {
      P.drawStar(ctx, 395, 76, 20, eng.t * 1.4, "#fde047", 1);
      P.drawSpotlight(ctx, 340, 40, 190, 0.18 * prog, "253,224,71", eng.t);
      eng.drawFlame(260, 168 + bob, 0.98, 0.98, 1, { mood: "happy", lookX: 3 });
    } else if (dir === "惊讶") {
      const hop = Math.sin(eng.clamp01(p * 2.8) * Math.PI) * 34;
      eng.drawFlame(300, 168 - hop, 0.96, 1.08, 1, { mood: "surprised" });
      P.drawRipple(ctx, 300, 162, 24 + prog * 72, "251,191,36", 1 - prog, 2.8);
    } else if (dir === "担忧") {
      P.drawCloud(ctx, 300, 74, 1.0, "rgba(148,163,184,0.72)");
      eng.drawFlame(300 + Math.sin(eng.t * 5) * 28, 170, 0.92, 0.92, 1, { mood: "tense", lookX: Math.cos(eng.t * 5) * 3 });
    } else if (dir === "后悔") {
      // Looking backward toward faded broken star behind
      P.drawStar(ctx, 185, 162, 16, 0, "#64748b", 0.55, true);
      eng.drawFlame(345, 170, 0.92, 0.92, 1, { mood: "tense", lookX: -3.5 });
    } else if (dir === "嫉妒") {
      // Staring sideways at giant golden star flame
      eng.drawFlame(395, 158 + bob, 1.18, 1.18, 1, { color: "gold", mood: "happy" });
      eng.drawFlame(205, 172, 0.86, 0.86, 1, { mood: "tense", lookX: 3.5 });
    } else if (dir === "信任") {
      // Leaning back peacefully onto supportive blue flame
      eng.drawFlame(280, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "calm" });
      eng.drawFlame(335, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -2 });
      P.drawRipple(ctx, 308, 166, 52, "56,189,248", 0.5, 2);
    } else if (dir === "感激") {
      eng.drawFlame(220, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(380, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -3 });
      drawHeart(ctx, 250 + prog * 100, 132 - Math.sin(prog * Math.PI) * 26, 1.0, "#4ade80", 1);
    } else if (dir === "满意") {
      P.drawSpotlight(ctx, 300, 56, 170, 0.16, "45,212,191", eng.t);
      eng.drawFlame(300, 168 + bob * 0.4, 1.04, 1.04, 1, { mood: "happy" });
    } else if (dir === "敬重") {
      // Looking up admiringly at elevated golden figure on pedestal
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(355, 168, 72, 38, 6); ctx.fill();
      eng.drawFlame(391, 138 + bob * 0.3, 0.96, 0.96, 1, { color: "gold", mood: "happy" });
      eng.drawFlame(215, 172, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
    } else if (dir === "轻视") {
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(175, 168, 72, 38, 6); ctx.fill();
      eng.drawFlame(211, 138, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(395, 178, 0.72, 0.72, 0.8, { color: "blue", mood: "calm" });
    } else {
      // 在乎 care — Holding protective glowing heart aura around small blue flame
      eng.drawFlame(272, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(334, 174 + bob * 0.4, 0.72, 0.72, 1, { color: "blue", mood: "happy" });
      drawHeart(ctx, 305, 112, 1.05 * prog, "#fbbf24", 0.95);
    }
  }

  window.SCENE_RENDERERS["情感"] = drawEmotionScene;
  window.SCENE_RENDERERS["态度"] = drawEmotionScene;

  // ==================== #32 意愿 & #33 抉择 ====================
  function drawVolitionScene(eng, rawP) {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "选择" || dir === "偏好" || dir === "决定") {
      P.drawStar(ctx, 435, 98, 18 * K.force, eng.t * 1.5, "#fde047", 1);
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(435, 192, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(215, 162); ctx.lineTo(215 + prog * 195, 162 - prog * 58); ctx.stroke();
      eng.drawFlame(180 + prog * 95, 168 - prog * 28, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
    } else if (dir === "拒绝") {
      ctx.fillStyle = "#ef4444"; ctx.fillRect(318, 122, 10, 82);
      eng.drawFlame(245, 168, 0.95, 0.95, 1, { mood: "tense", lookX: 3 });
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(365 + prog * 85, 162, 14, 0, Math.PI * 2); ctx.fill();
    } else if (dir === "回避") {
      // Curving smoothly up and around an obstacle
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(300, 178, 22, 0, Math.PI * 2); ctx.fill();
      const x = 140 + prog * 320, y = 168 - Math.sin(prog * Math.PI) * 76;
      eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
    } else if (dir === "放弃") {
      eng.drawFlame(260 - prog * 90, 170, 0.9, 0.9, 1, { mood: "tense", lookX: -2.5 });
      P.drawStar(ctx, 350, 118 + prog * 76, 15, eng.t, "#94a3b8", 1 - prog * 0.6);
    } else if (dir === "坚持") {
      P.drawRain(ctx, eng.t, 40, 560, 20, 200, "rgba(148,163,184,0.5)", 22, -22);
      eng.drawFlame(230 + prog * 115, 168, 0.98 * K.force, 0.98 * K.force, 1, { mood: "tense", lookX: 3 });
    } else {
      // 想要 / 打算 / 愿意 / 渴望
      P.drawStar(ctx, 415, 108, 20 * K.force, eng.t * 2, "#fde047", 1);
      eng.drawFlame(180 + prog * 100, 168 - prog * 18, 0.96, 0.96, 1, { mood: "happy", lookX: 3 });
      P.drawRipple(ctx, 415, 108, 18 + ((eng.t * 55) % 48), K.accentRgb, 0.65, 2);
    }
  }

  window.SCENE_RENDERERS["意愿"] = drawVolitionScene;
  window.SCENE_RENDERERS["抉择"] = drawVolitionScene;

  // ==================== #34 协作与冲突 & #35 关系 (ALL 17 directions un-merged!) ====================
  function drawSocialScene(eng, rawP) {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, fx = eng.fx.en;
    const K = window.getFormKinetics(fx);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "帮助") {
      // Orange flame lifts blue flame up onto higher ledge
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(355, 154, 120, 52, 6); ctx.fill();
      eng.drawFlame(265, 168, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(315 + prog * 90, 174 - prog * 48, 0.85, 0.85, 1, { color: "blue", mood: "happy" });
    } else if (dir === "合作") {
      // Both flames push a heavy golden star crate together smoothly
      const dx = prog * 150;
      eng.drawFlame(145 + dx, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(195 + dx, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: 3 });
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(235 + dx, 146, 54, 54, 8); ctx.fill();
    } else if (dir === "对抗" || dir === "攻击") {
      const hit = p > 0.34;
      const d = hit ? Math.max(26, 120 - (p - 0.34) * 40) : 120 - (p / 0.34) * 94;
      eng.drawFlame(300 - d, 168, 0.98 * K.force, 0.98 * K.force, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(300 + d, 168, 0.94, 0.94, 1, { color: "blue", mood: "tense", lookX: -3 });
      if (hit) P.drawRipple(ctx, 300, 162, 12 + (p - 0.34) * 95, "239,68,68", 1 - (p - 0.34) * 1.4, 3);
    } else if (dir === "竞争") {
      P.drawStar(ctx, 515, 162, 16, eng.t * 2, "#fde047", 1);
      eng.drawFlame(105 + prog * 345, 150 - Math.abs(Math.sin(p * 16)) * 8, 0.84, 0.84, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(105 + prog * 332, 184 - Math.abs(Math.sin(p * 16 + 1)) * 8, 0.84, 0.84, 1, { color: "blue", mood: "tense", lookX: 3 });
    } else if (dir === "支配") {
      // Towering golden flame on dais casting downward control arcs over blue flame
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(170, 158, 86, 48, 6); ctx.fill();
      eng.drawFlame(213, 128, 1.05, 1.05, 1, { color: "gold", mood: "tense", lookX: 3 });
      eng.drawFlame(395, 178, 0.8, 0.8, 1, { color: "blue", mood: "calm", lookX: -2 });
      ctx.strokeStyle = "rgba(251,191,36,0.5)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(245, 132); ctx.lineTo(380, 170); ctx.stroke(); ctx.setLineDash([]);
    } else if (dir === "奖励") {
      eng.drawFlame(210, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(390, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -3 });
      P.drawStar(ctx, 390, 62 + prog * 54, 18, eng.t * 2, "#fde047", 1);
    } else if (dir === "惩罚") {
      eng.drawFlame(200, 168, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(400, 174, 0.84, 0.84, 1, { color: "blue", mood: "tense" });
      P.drawCloud(ctx, 400, 74, 1.0, "rgba(239,68,68,0.75)");
    } else if (dir === "欺骗") {
      // Orange flame hides dark mask behind smile while fooling blue flame
      eng.drawFlame(215, 168, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(172, 162, 14, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(395, 168, 0.92, 0.92, 1, { color: "blue", mood: "surprised", lookX: -3 });
    } else if (dir === "遇见") {
      // Accidental bounce-into meeting at center with surprised spark!
      const d = (1 - prog) * 140 + 30;
      eng.drawFlame(300 - d, 168 - Math.abs(Math.sin(p * 10)) * 8, 0.94, 0.94, 1, { mood: prog > 0.75 ? "surprised" : "happy", lookX: 3 });
      eng.drawFlame(300 + d, 168 - Math.abs(Math.sin(p * 10)) * 8, 0.94, 0.94, 1, { color: "blue", mood: prog > 0.75 ? "surprised" : "happy", lookX: -3 });
      if (prog > 0.75) P.drawStar(ctx, 300, 114, 14, eng.t * 3, "#fde047", 1);
    } else if (dir === "带领" || dir === "服从") {
      const x = 155 + prog * 265;
      eng.drawFlame(x + 48, 168 + bob * 0.4, 0.96, 0.96, 1, { mood: "happy", color: "gold", lookX: 3 });
      eng.drawFlame(x - 32, 172 + bob * 0.4, 0.84, 0.84, 1, { color: "blue", mood: "calm", lookX: 3 });
    } else if (dir === "保护") {
      P.drawRain(ctx, eng.t, 40, 560, 0, 200, "rgba(239,68,68,0.52)", 16, -10);
      eng.drawFlame(330, 174, 0.78, 0.78, 1, { color: "blue", mood: "calm" });
      eng.drawFlame(272, 168, 1.0, 1.0, 1, { mood: "tense" });
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(302, 198, 72, Math.PI, 0); ctx.stroke();
    } else if (dir === "结合") {
      // Interlocking twin golden rings above two flames uniting!
      const d = (1 - prog) * 110 + 26;
      eng.drawFlame(300 - d, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(300 + d, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: "happy", lookX: -3 });
      if (prog > 0.65) {
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(288, 102, 15, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(312, 102, 15, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (dir === "分离") {
      const d = 28 + prog * 160;
      eng.drawFlame(300 - d, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "tense", lookX: -3 });
      eng.drawFlame(300 + d, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "tense", lookX: 3 });
    } else if (dir === "交往") {
      // Orbiting happily together in shared warm circle
      const a = eng.t * 2.2;
      eng.drawFlame(300 + Math.cos(a) * 58, 168 + Math.sin(a) * 16, 0.9, 0.9, 1, { mood: "happy" });
      eng.drawFlame(300 - Math.cos(a) * 58, 168 - Math.sin(a) * 16, 0.9, 0.9, 1, { color: "blue", mood: "happy" });
    } else {
      // 拜访 visit — Walking up to right cozy house arch & ringing warm welcome chime
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(415, 206, 56, Math.PI, 0); ctx.stroke();
      eng.drawFlame(415, 170 + bob * 0.3, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
      eng.drawFlame(140 + prog * 195, 168 - Math.abs(Math.sin(p * 10)) * 10, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
    }
  }

  window.SCENE_RENDERERS["协作与冲突"] = drawSocialScene;
  window.SCENE_RENDERERS["关系"] = drawSocialScene;
})();
