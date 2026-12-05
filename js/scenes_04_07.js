// Zero-Text 3-Act Mime Scenes: #04 样态, #05 状态, #06 变化, #07 相位
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  // ==================== #04 样态 (12 forms, 0 text) ====================
  window.SCENE_TRIGGERS["样态"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "stay put") {
      setTimeout(() => { if (eng.fx.en === "stay put") { eng.shake = 5; eng.spawnParticles(300, 198, "#fbbf24", 18, 2.8); } }, 450);
    }
  };

  window.SCENE_RENDERERS["样态"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, fx = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (eng.fx.dirZh === "表象") {
      if (fx === "seem") {
        // Frosted veil drifts across flame, making outline hazy
        eng.drawFlame(300, 168 + bob, 1, 1, 0.72, { mood: "calm" });
        const veilX = 180 + eng.easeInOutSine(eng.clamp01(p * 1.4)) * 120;
        ctx.fillStyle = "rgba(226,232,240,0.22)";
        ctx.beginPath(); ctx.roundRect(veilX - 75, 102, 150, 102, 22); ctx.fill();
        P.drawCloud(ctx, veilX, 118, 0.85, "rgba(226,232,240,0.18)");
      } else if (fx === "appear (adj)") {
        // Blue glass lens slides in front of orange flame -> appears blue
        const lx = 135 + prog * 165;
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { color: lx > 265 ? "blue" : "orange", mood: "calm" });
        ctx.fillStyle = "rgba(56,189,248,0.2)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(lx, 164, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (fx === "look") {
        // Twin binocular circles zoom & lock onto flame
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "happy" });
        const r = 92 - prog * 36;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(282, 162, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(318, 162, r, 0, Math.PI * 2); ctx.stroke();
      } else if (fx === "feel (adj)") {
        // Gentle probe dot touches flame -> warm tactile waves radiate
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "calm" });
        const touch = eng.easeOutCubic(eng.clamp01(p * 2));
        ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.arc(200 + touch * 68, 166, 6, 0, Math.PI * 2); ctx.fill();
        if (p > 0.35) {
          for (let k = 0; k < 3; k++) {
            const rp = eng.clamp01((p - 0.35 - k * 0.14) / 0.55);
            if (rp > 0) P.drawRipple(ctx, 300, 164, 24 + rp * 72, "251,146,60", 1 - rp, 2.2);
          }
        }
      } else if (fx === "smell (adj)") {
        eng.drawFlame(300, 170 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy" });
        [-24, 0, 24].forEach((ox, idx) => {
          ctx.strokeStyle = `rgba(192,132,252,${0.8 * (1 - p * 0.25)})`; ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let y = 0; y < 82 * prog; y += 4) {
            const x = 300 + ox + Math.sin(y * 0.14 + eng.t * 4.5 + idx) * 7;
            if (y === 0) ctx.moveTo(x, 122 - y); else ctx.lineTo(x, 122 - y);
          }
          ctx.stroke();
        });
      } else if (fx === "taste (adj)") {
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "happy" });
        for (let i = 0; i < 8; i++) {
          const a = i * (Math.PI / 4) + p * 1.4, r = 30 + prog * 44;
          P.drawStar(ctx, 300 + Math.cos(a) * r, 158 + Math.sin(a) * r, 6 * (1 - p * 0.35), eng.t * 2, i % 2 ? "#f472b6" : "#fde047", 1 - p * 0.3);
        }
      } else {
        // pass for — Orange flame wears blue disguise mask & smoothly passes green gate
        const x = 145 + prog * 290;
        const passed = x > 345;
        ctx.strokeStyle = passed ? "#4ade80" : "#64748b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(345, 96); ctx.lineTo(345, 206); ctx.stroke();
        ctx.fillStyle = passed ? "#4ade80" : "#f59e0b";
        ctx.beginPath(); ctx.arc(345, 92, 8, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(x, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 2.5 });
      }
    } else {
      // 保持 persistence
      if (fx === "remain") {
        // Rapidly changing clouds & wind rushing past while center flame stays rock solid
        P.drawCloud(ctx, 640 - ((eng.t * 140) % 720), 62, 0.9, "rgba(148,163,184,0.45)");
        P.drawRain(ctx, eng.t, 0, 600, 30, 204, "rgba(148,163,184,0.32)", 16, -24);
        eng.drawFlame(300, 168, 1, 1, 1, { mood: "calm" });
      } else if (fx === "stay") {
        // Cozy glowing hearth mat underfoot; a beckoning dotted path fades on the right as flame happily settles in & stays
        ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.roundRect(242, 194, 116, 14, 7); ctx.fill();
        P.drawRipple(ctx, 300, 172, 42 + Math.sin(eng.t * 3) * 4, "45,212,191", 0.45, 2);
        const fade = Math.max(0.15, 1 - prog * 0.8);
        ctx.strokeStyle = `rgba(148,163,184,${fade})`; ctx.setLineDash([4, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(390, 166); ctx.lineTo(468, 166); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(458, 158); ctx.lineTo(468, 166); ctx.lineTo(458, 174); ctx.stroke();
        eng.drawFlame(300, 166 + bob * 0.35, 1.02, 0.96, 1, { mood: "happy", lookX: p < 0.4 ? 2.5 : 0 });
      } else if (fx === "keep (adj)") {
        // Protective thermal glass dome repels cold wind streaks
        P.drawRain(ctx, eng.t, 40, 560, 0, 202, "rgba(125,211,252,0.35)", 14, -14);
        eng.drawFlame(300, 170 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy" });
        ctx.strokeStyle = "rgba(56,189,248,0.88)"; ctx.lineWidth = 3;
        ctx.fillStyle = "rgba(56,189,248,0.1)";
        ctx.beginPath(); ctx.arc(300, 206, 68, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (fx === "continue to be") {
        P.drawTimeline(ctx, 232, eng.easeOutCubic(eng.clamp01(p * 1.1)), 300, 1);
        P.drawClock(ctx, 465, 76, 22, p * Math.PI * 4, false);
        eng.drawFlame(300, 168 + bob * 0.5, 1, 1, 1, { mood: "happy" });
      } else {
        // stay put — Two golden anchor bolts slam down locking flame to floor
        eng.drawFlame(300, 168, 1, 1, 1, { mood: "tense" });
        const lock = eng.easeOutBack(eng.clamp01(p * 2.1));
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath(); ctx.roundRect(266, 190 - (1 - lock) * 42, 12, 20, 3); ctx.fill();
        ctx.beginPath(); ctx.roundRect(322, 190 - (1 - lock) * 42, 12, 20, 3); ctx.fill();
      }
    }
  };

  // ==================== #05 状态 (处于 4, 持续 6) ====================
  window.SCENE_RENDERERS["状态"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, fx = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (eng.fx.dirZh === "处于") {
      // Flame enclosed in a distinct environmental state bubble
      const col = fx === "end up in" ? "244,63,94" : fx === "find oneself" ? "251,191,36" : "56,189,248";
      if (fx === "find oneself") {
        // Suddenly wakes up inside a glowing bubble, surprised
        const open = eng.easeOutCubic(eng.clamp01(p * 1.6));
        ctx.fillStyle = `rgba(${col},${0.12 * open})`; ctx.strokeStyle = `rgba(${col},0.85)`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 164, 58 * open, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "surprised", lookX: Math.sin(p * 10) * 3 });
      } else if (fx === "end up in") {
        // Winding dashed path lands inside red state zone
        const x = 110 + prog * 190;
        const y = 168 - Math.sin(prog * Math.PI * 2) * 26;
        ctx.fillStyle = "rgba(244,63,94,0.14)"; ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 166, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        eng.drawFlame(x, y, 0.9, 0.9, 1, { mood: prog > 0.8 ? "tense" : "normal", lookX: 2.5 });
      } else {
        // be in a state/condition of — steady luminous state chamber
        ctx.fillStyle = `rgba(${col},0.12)`; ctx.strokeStyle = `rgba(${col},0.85)`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(225, 102, 150, 104, 24); ctx.fill(); ctx.stroke();
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "calm" });
      }
    } else {
      // 持续 lasting — Clock spins fast while flame endures
      const speed = fx === "drag on" ? 0.55 : fx === "linger" ? 0.8 : 1.4;
      P.drawClock(ctx, 470, 74, 24, p * Math.PI * 6 * speed, false);
      P.drawTimeline(ctx, 232, eng.clamp01(p * speed), null, 0);
      if (fx === "persist" || fx === "endure") {
        // Pushing against steady headwind
        P.drawRain(ctx, eng.t, 40, 560, 20, 202, "rgba(148,163,184,0.45)", 18, -18);
        eng.drawFlame(300, 168, 0.98, 0.98, 1, { mood: "tense" });
      } else if (fx === "linger") {
        // Gently oscillating translucent afterglow that refuses to leave
        const a = 0.55 + Math.sin(eng.t * 4) * 0.25;
        P.drawRipple(ctx, 300, 164, 42 + Math.sin(eng.t * 3) * 12, "167,139,250", a, 2);
        eng.drawFlame(300 + Math.sin(eng.t * 2) * 10, 168 + bob, 0.92, 0.92, a + 0.2, { mood: "calm" });
      } else if (fx === "drag on") {
        // Heavy slow stretched rubber bar pulling forward sluggishly
        ctx.fillStyle = "rgba(148,163,184,0.3)";
        ctx.beginPath(); ctx.roundRect(140, 186, 160 + prog * 160, 12, 6); ctx.fill();
        eng.drawFlame(220 + prog * 140, 168, 1.05, 0.85, 1, { mood: "tense", lookX: 2 });
      } else {
        // abide / last on
        P.drawRipple(ctx, 300, 166, 48, "56,189,248", 0.5, 2);
        eng.drawFlame(300, 168 + bob * 0.4, 1, 1, 1, { mood: "calm" });
      }
    }
  };

  // ==================== #06 变化 (转变/成为/增加/减少/陷入/摆脱) ====================
  window.SCENE_RENDERERS["变化"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, fx = eng.fx.en;
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 4;

    if (dir === "转变" || dir === "成为") {
      // Morphing through luminous swirl from orange -> blue/gold
      const switched = p > 0.48;
      const spin = p > 0.25 && p < 0.72 ? Math.sin(((p - 0.25) / 0.47) * Math.PI) : 0;
      const col = dir === "转变" ? (switched ? "blue" : "orange") : (switched ? "gold" : "orange");
      if (fx === "shift") {
        // Sliding cleanly from left state to right state
        const x = 185 + prog * 230;
        eng.drawFlame(x, 168 + bob, 0.96, 0.96, 1, { color: col, mood: "happy", lookX: 2.5 });
      } else {
        eng.drawFlame(300, 168 + bob, 1 - spin * 0.45, 1 + spin * 0.2, 1, { color: col, mood: switched ? "happy" : "normal" });
        if (spin > 0.05) P.drawRipple(ctx, 300, 164, 24 + spin * 65, "56,189,248", spin, 3);
      }
    } else if (dir === "增加") {
      // Rising bar chart + growing flame scale
      const h = 28 + prog * 110;
      ctx.fillStyle = "rgba(34,197,94,0.22)";
      ctx.beginPath(); ctx.roundRect(140, 206 - h * 0.5, 36, h * 0.5, 6); ctx.fill();
      ctx.beginPath(); ctx.roundRect(186, 206 - h * 0.75, 36, h * 0.75, 6); ctx.fill();
      ctx.fillStyle = "#22c55e";
      ctx.beginPath(); ctx.roundRect(232, 206 - h, 36, h, 6); ctx.fill();
      const sc = 0.65 + prog * 0.6;
      eng.drawFlame(370, 180 - prog * 24, sc, sc, 1, { mood: "happy" });
    } else if (dir === "减少") {
      const h = 135 - prog * 105;
      ctx.fillStyle = "#f97316";
      ctx.beginPath(); ctx.roundRect(180, 206 - h, 42, h, 6); ctx.fill();
      const sc = 1.2 - prog * 0.62;
      eng.drawFlame(360, 158 + prog * 26, sc, sc, 1, { mood: "tense" });
    } else if (dir === "陷入") {
      // Sinking down into swirling purple pit
      const sink = eng.easeInOutSine(eng.clamp01((p - 0.1) / 0.7));
      eng.drawFlame(300, 152 + sink * 48, 0.94, 0.94, 1, { mood: "tense" });
      ctx.fillStyle = "rgba(109,40,217,0.68)";
      ctx.beginPath(); ctx.ellipse(300, 204, 88, 18, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      // 摆脱 — Bursting upward out of purple ring with liberating sparks
      const burst = eng.easeOutBack(eng.clamp01((p - 0.2) / 0.5));
      ctx.strokeStyle = `rgba(124,58,237,${1 - burst * 0.7})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(300, 202, 74 + burst * 20, 14, 0, 0, Math.PI * 2); ctx.stroke();
      eng.drawFlame(300, 198 - burst * 54, 0.96, 0.96, 1, { mood: "happy", color: burst > 0.6 ? "gold" : "orange" });
    }
  };

  // ==================== #07 相位 (开始/延续/停止/完成/暂停/恢复/平息) ====================
  window.SCENE_RENDERERS["相位"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, en = eng.fx.en;
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { speed: 1, force: 1, accentRgb: "253,224,71", variant: 0 };
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2 * K.speed));
    const bob = Math.sin(eng.t * 4 * K.speed) * 4;

    if (dir === "开始") {
      ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 4 * K.force;
      ctx.beginPath(); ctx.moveTo(125, 110); ctx.lineTo(125, 206); ctx.stroke();
      const x = 125 + prog * 235;
      eng.drawFlame(x, 168 - Math.abs(Math.sin(p * 10 * K.speed)) * 10, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
      P.drawTimeline(ctx, 232, prog * 0.55, 125, 1);
    } else if (dir === "延续") {
      P.drawTimeline(ctx, 232, 0.2 + eng.clamp01(p * K.speed) * 0.75, null, 0);
      const x = 140 + eng.clamp01(p * K.speed) * 320;
      eng.drawFlame(x, 168 + bob * 0.5, 0.95, 0.95, 1, { mood: en === "press on" ? "tense" : "happy", lookX: 3 });
    } else if (dir === "停止") {
      const stop = eng.clamp01((p * K.speed) / 0.45);
      const x = 130 + eng.easeOutCubic(stop) * 165;
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(336, 118, 12 * K.force, 88, 4); ctx.fill();
      eng.drawFlame(x, 168, 0.94, 0.94, 1, { mood: stop >= 1 ? "surprised" : "normal", lookX: 2.5 });
      P.drawTimeline(ctx, 232, stop * 0.5, 300, stop >= 1 ? 1 : 0);
    } else if (dir === "完成") {
      const x = 145 + prog * 260;
      ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 4; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(360, 100); ctx.lineTo(360, 206); ctx.stroke(); ctx.setLineDash([]);
      eng.drawFlame(x, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: "happy", color: x > 360 ? "gold" : "orange", lookX: 2.5 });
      if (x > 360) P.drawStar(ctx, 405, 112, 16 * K.force, eng.t * 2.5, `rgb(${K.accentRgb})`, 1);
      P.drawTimeline(ctx, 232, eng.clamp01(prog * 1.15), 535, prog > 0.85 ? 1 : 0);
    } else if (dir === "暂停") {
      const cut = 0.35 / Math.max(0.7, K.speed);
      const frozen = p > cut;
      const x = frozen ? 290 : 140 + (p / cut) * 150;
      eng.drawFlame(x, 168, 0.95, 0.95, 1, { mood: "calm", lookX: 2 });
      if (frozen) {
        ctx.fillStyle = `rgb(${K.accentRgb})`;
        ctx.beginPath(); ctx.roundRect(284, 72, 10, 34, 4); ctx.fill();
        ctx.beginPath(); ctx.roundRect(306, 72, 10, 34, 4); ctx.fill();
      }
    } else if (dir === "恢复") {
      const go = p > 0.32;
      const x = go ? 220 + eng.easeOutCubic(eng.clamp01((p - 0.32) / 0.65 * K.speed)) * 200 : 220;
      if (p > 0.22 && p < 0.55) {
        ctx.fillStyle = `rgb(${K.accentRgb})`;
        ctx.beginPath(); ctx.moveTo(286, 74); ctx.lineTo(286, 106); ctx.lineTo(316, 90); ctx.closePath(); ctx.fill();
      }
      eng.drawFlame(x, 168 + (go ? bob : 0), 0.95, 0.95, 1, { mood: go ? "happy" : "calm", lookX: 2.5 });
    } else {
      const amp = 46 * (1 - prog) * K.force;
      ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 70; x <= 530; x += 6) {
        const y = 185 + Math.sin(x * 0.05 + eng.t * 8 * K.speed) * amp;
        if (x === 70) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      eng.drawFlame(300, 148 + Math.sin(eng.t * 8) * amp * 0.3, 0.92, 0.92, 1, { mood: prog > 0.65 ? "calm" : "tense" });
    }
  };
})();
