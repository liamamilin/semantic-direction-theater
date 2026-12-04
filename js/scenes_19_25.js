// Round-2 Zero-Text 3-Act Mime Scenes: #19 使因 .. #25 指令 (Un-merged Speech Acts + Per-Form Kinetics)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  // ==================== #19 使因 (4 directions) ====================
  window.SCENE_RENDERERS["使因"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "源于") {
      P.drawStar(ctx, 155, 178, 16 * K.force, eng.t, "#a78bfa", 1);
      ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(175, 178); ctx.quadraticCurveTo(285, 118, 175 + prog * 215, 166); ctx.stroke();
      eng.drawFlame(420, 168 + bob, 0.94, 0.94, eng.clamp01(p * 1.4), { mood: "happy", lookX: -2.5 });
    } else if (dir === "使役") {
      eng.drawFlame(165, 168, 0.96 * K.force, 0.96 * K.force, 1, { mood: "tense", lookX: 3 });
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4 * K.force;
      ctx.beginPath(); ctx.moveTo(205, 162); ctx.lineTo(205 + prog * 140, 162); ctx.stroke();
      eng.drawFlame(365 + prog * 65, 168, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: 3 });
    } else if (dir === "促使") {
      eng.drawFlame(175, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      if (prog < 0.8) P.drawStar(ctx, 215 + prog * 115, 162, 10, eng.t * 4, "#fde047", 1);
      const jump = p > 0.4 ? Math.sin(eng.clamp01((p - 0.4) / 0.5) * Math.PI) * 32 : 0;
      eng.drawFlame(355 + Math.max(0, p - 0.4) * 110, 168 - jump, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 3 });
    } else {
      [150, 205, 260].forEach((dx, i) => {
        const f = eng.easeOutCubic(eng.clamp01((p * 2.2) - i * 0.22));
        P.drawDomino(ctx, dx, 204, f * 1.15, "#93c5fd");
      });
      eng.drawFlame(395, 168 + bob, 0.95, 0.95, p > 0.45 ? 1 : 0.35, { mood: "happy", color: p > 0.45 ? "gold" : "orange" });
    }
  };

  // ==================== #20 制约 (4 directions) ====================
  window.SCENE_RENDERERS["制约"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "阻止") {
      const wallH = eng.easeOutCubic(eng.clamp01(p * 2.2)) * 112;
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(318, 206 - wallH, 16 * K.force, wallH, 5); ctx.fill();
      const x = Math.min(278, 145 + prog * 175);
      eng.drawFlame(x, 168, 0.94, 0.94, 1, { mood: x >= 275 ? "surprised" : "normal", lookX: 3 });
    } else if (dir === "听任") {
      const open = eng.easeOutCubic(eng.clamp01(p * 1.8));
      ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(296, 100 - open * 76, 12, 104, 4); ctx.fill();
      eng.drawFlame(145 + prog * 300, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
    } else if (dir === "影响") {
      eng.drawFlame(185, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      for (let k = 0; k < 3; k++) {
        const rp = eng.clamp01((p - k * 0.16) / 0.65);
        P.drawRipple(ctx, 215 + rp * 165, 162, 10 + rp * 28, K.accentRgb, 1 - rp, 2.2);
      }
      eng.drawFlame(415 + Math.sin(p * 10) * 8, 168 + bob, 0.94, 0.94, 1, { color: p > 0.55 ? "gold" : "blue", mood: "happy", lookX: -2.5 });
    } else {
      ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(205, 146, 36, 60, 6); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(223, 146); ctx.lineTo(395, 146); ctx.stroke();
      eng.drawFlame(365, 118 + bob * 0.3, 0.88, 0.88, 1, { mood: "calm", lookX: -2.5 });
    }
  };

  // ==================== #21 比较 & #22 度量 ====================
  window.SCENE_RENDERERS["比较"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "相似") {
      eng.drawFlame(220, 168 + bob, 0.92, 0.92, 1, { mood: "happy" });
      eng.drawFlame(380, 168 + bob, 0.88, 0.88, 1, { color: "gold", mood: "happy" });
      ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(276, 162); ctx.quadraticCurveTo(288, 152, 300, 162); ctx.quadraticCurveTo(312, 172, 324, 162); ctx.stroke();
    } else if (dir === "相异") {
      eng.drawFlame(210, 168 + bob, 0.94, 0.94, 1, { mood: "happy" });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(355, 136, 64, 64, 8); ctx.fill();
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(285, 152); ctx.lineTo(315, 182); ctx.moveTo(315, 152); ctx.lineTo(285, 182); ctx.stroke();
    } else if (dir === "相等") {
      const h = 88 * prog;
      ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(195, 206 - h, 56, h, 8); ctx.fill();
      ctx.beginPath(); ctx.roundRect(349, 206 - h, 56, h, 8); ctx.fill();
      ctx.fillStyle = "#fde047"; ctx.fillRect(282, 154, 36, 5); ctx.fillRect(282, 166, 36, 5);
    } else if (dir === "超过") {
      const h1 = 128 * prog, h2 = 72 * prog;
      ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(195, 206 - h1, 56, h1, 8); ctx.fill();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(349, 206 - h2, 56, h2, 8); ctx.fill();
      if (prog > 0.7) P.drawStar(ctx, 223, 62, 13 * K.force, eng.t * 2, "#fde047", 1);
    } else if (dir === "不及") {
      const h1 = 54 * prog, h2 = 126 * prog;
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(195, 206 - h1, 56, h1, 8); ctx.fill();
      ctx.fillStyle = "#60a5fa"; ctx.beginPath(); ctx.roundRect(349, 206 - h2, 56, h2, 8); ctx.fill();
    } else {
      ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(360, 164, 34, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = prog > 0.9 ? "#4ade80" : "#fbbf24";
      ctx.beginPath(); ctx.arc(195 + prog * 165, 164, 29, 0, Math.PI * 2); ctx.fill();
    }
  };

  window.SCENE_RENDERERS["度量"] = (eng, rawP) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));

    if (dir === "价值") {
      P.drawStar(ctx, 225, 154, 24, eng.t, "#38bdf8", 1);
      [0, 1, 2, 3].forEach((i) => {
        if (prog > i * 0.2) {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.ellipse(375, 194 - i * 16, 28, 8, 0, 0, Math.PI * 2); ctx.fill();
        }
      });
    } else if (dir === "重量") {
      const tilt = prog * 0.34;
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 122); ctx.stroke();
      ctx.save(); ctx.translate(300, 124); ctx.rotate(tilt);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(100, 0); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(72, 10, 44, 36, 6); ctx.fill();
      ctx.restore();
    } else if (dir === "尺度") {
      const w = 40 + prog * 340;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(300 - w / 2, 152, w, 20, 4); ctx.fill();
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
      for (let x = 300 - w / 2 + 16; x < 300 + w / 2 - 8; x += 20) { ctx.beginPath(); ctx.moveTo(x, 152); ctx.lineTo(x, 162); ctx.stroke(); }
    } else if (dir === "数量") {
      const count = Math.max(1, Math.floor(prog * 7));
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(150 + i * 50, 162, 14, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      P.drawClock(ctx, 300, 118, 38, prog * Math.PI * 4, true);
      P.drawTimeline(ctx, 224, prog, null, 0);
    }
  };

  // ==================== #23 陈说, #24 问答, #25 指令 (Un-merged Speech Acts!) ====================
  function drawSpeechScene(eng, rawP) {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh;
    const K = window.getFormKinetics(eng.fx.en);
    const p = eng.clamp01(rawP * K.speed);
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    const isReply = dir === "应答";
    const isStrong = ["断言", "指令", "警告", "否认", "宣告"].includes(dir);

    eng.drawFlame(175, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: isStrong ? "tense" : "happy", lookX: 3 });
    eng.drawFlame(425, 168 + bob * 0.4, 0.94, 0.94, 1, { color: "blue", mood: dir === "警告" ? "surprised" : "happy", lookX: -3 });

    // Distinct visual metaphor per speech direction (0 text!)
    if (dir === "描述") {
      // Speaker paints a glowing starry picture frame in mid-air
      ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(262, 86, 76, 56, 8); ctx.stroke();
      P.drawStar(ctx, 300, 114, 15 * prog, eng.t, "#fde047", prog);
    } else if (dir === "解释") {
      // Tangled dark knot above listener untangles into crisp golden star!
      if (prog < 0.5) {
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(425, 96, 16, 0, Math.PI * 1.6); ctx.stroke();
      } else {
        P.drawStar(ctx, 425, 96, 18 * ((prog - 0.5) * 2), eng.t * 2, "#fde047", 1);
      }
    } else if (dir === "命名") {
      // Golden name-tag medal glides from speaker onto listener's chest
      const tx = 215 + prog * 185;
      ctx.fillStyle = "#a78bfa"; ctx.beginPath(); ctx.roundRect(tx - 16, 148, 32, 16, 6); ctx.fill();
    } else if (dir === "否认") {
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(284, 92); ctx.lineTo(316, 124); ctx.moveTo(316, 92); ctx.lineTo(284, 124); ctx.stroke();
    } else if (dir === "宣告") {
      P.drawSpotlight(ctx, 175, 42, 135, 0.25 * prog, "253,224,71", eng.t);
      P.drawRipple(ctx, 175, 148, 22 + prog * 110, "253,224,71", 1 - prog, 2.5);
    } else if (dir === "教授") {
      // Knowledge orb streams from teacher to student, growing student's glow
      const ox = 215 + prog * 175;
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(ox, 128 - Math.sin(prog * Math.PI) * 24, 9, 0, Math.PI * 2); ctx.fill();
      if (prog > 0.75) P.drawStar(ctx, 425, 96, 15, eng.t * 2, "#fde047", 1);
    } else if (dir === "询问") {
      // Blue rising wave arc curving upward like a question intonation
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(215, 160); ctx.quadraticCurveTo(300, 145, 215 + prog * 165, 160 - prog * 55); ctx.stroke();
    } else if (dir === "警告") {
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(300, 74); ctx.lineTo(324, 116); ctx.lineTo(276, 116); ctx.closePath(); ctx.stroke();
    } else if (dir === "邀请") {
      // Warm golden carpet unrolling from speaker toward listener
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(210, 198, prog * 185, 8);
    } else if (dir === "抱怨") {
      P.drawCloud(ctx, 175, 78, 0.95, "rgba(100,116,139,0.8)");
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(215, 154); ctx.lineTo(215 + prog * 140, 154 + Math.sin(eng.t * 16) * 8); ctx.stroke();
    } else {
      // 陈述 / 断言 / 告知 / 应答 / 指令 / 请求 / 建议 — modulated directional wave arcs
      for (let k = 0; k < 3; k++) {
        const rp = eng.clamp01((p * 1.3 - k * 0.16));
        if (rp > 0 && rp < 1) {
          const wx = isReply ? 385 - rp * 170 : 215 + rp * 170;
          ctx.strokeStyle = `rgba(${K.accentRgb},${1 - rp})`;
          ctx.lineWidth = isStrong ? 4.2 * K.force : 2.5;
          ctx.beginPath();
          ctx.arc(wx, 152, 12 + rp * 22, isReply ? Math.PI - 0.7 : -0.7, isReply ? Math.PI + 0.7 : 0.7);
          ctx.stroke();
        }
      }
    }
  }

  window.SCENE_RENDERERS["陈说"] = drawSpeechScene;
  window.SCENE_RENDERERS["问答"] = drawSpeechScene;
  window.SCENE_RENDERERS["指令"] = drawSpeechScene;
})();
