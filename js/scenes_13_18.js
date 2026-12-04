// Zero-Text 3-Act Mime Scenes: #13 生成, #14 毁损与修复, #15 领属, #16 组成, #17 授受, #18 交易
// Upgraded with per-form kinetics modulation & high-imagery predicate differentiation
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  // ==================== #13 生成 (Making — 5 directions) ====================
  window.SCENE_RENDERERS["生成"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, en = eng.fx.en;
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { speed: 1, force: 1, accentRgb: "253,224,71", variant: 0 };
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2 * K.speed));
    const bob = Math.sin(eng.t * 4 * K.speed) * 4;

    if (dir === "创造") {
      eng.drawFlame(195, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      if (en === "produce" || en === "generate") {
        // Continuous stream of crafted units / energy pulses
        for (let i = 0; i < 4; i++) {
          const ip = eng.clamp01((p * K.speed - i * 0.16) / 0.45);
          if (ip > 0) {
            const x = 250 + ip * 220;
            P.drawStar(ctx, x, 152 + Math.sin(i * 1.7) * 14, 14 * Math.min(1, ip * 2), eng.t * 2 + i, `rgb(${K.accentRgb})`, 1 - ip * 0.35);
          }
        }
      } else {
        const s = eng.easeOutBack(eng.clamp01((p * K.speed - 0.15) / 0.52));
        P.drawStar(ctx, 375, 152, 28 * s * K.force, eng.t * 1.4, `rgb(${K.accentRgb})`, s);
        P.drawRipple(ctx, 375, 152, 20 + prog * 64, K.accentRgb, 1 - prog, 2.2);
      }
    } else if (dir === "建造") {
      if (en === "erect") {
        // Tall vertical monument rising cleanly upward from ground
        const h = prog * 116;
        ctx.fillStyle = `rgb(${K.accentRgb})`;
        ctx.beginPath(); ctx.roundRect(276, 204 - h, 48, h, 6); ctx.fill();
        eng.drawFlame(175, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      } else if (en === "assemble" || en === "put together") {
        // Parts flying in from left, right, top to snap into one machine
        const d = (1 - prog) * 76;
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(262 - d, 150, 36, 48, 5); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(302 + d, 150, 36, 48, 5); ctx.fill();
        ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.roundRect(272, 122 - d * 0.7, 56, 24, 5); ctx.fill();
      } else {
        [0, 1, 2].forEach((i) => {
          const bp = eng.easeOutCubic(eng.clamp01((p * K.speed - i * 0.16) / 0.28));
          const ty = 178 - i * 28;
          if (bp > 0) {
            ctx.fillStyle = ["#3b82f6", "#38bdf8", `rgb(${K.accentRgb})`][i];
            ctx.beginPath(); ctx.roundRect(262, ty - (1 - bp) * 75, 76, 24, 5); ctx.fill();
          }
        });
        eng.drawFlame(175, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      }
    } else if (dir === "发明") {
      eng.drawFlame(300, 170 + bob * 0.4, 0.96, 0.96, 1, { mood: "happy" });
      const pop = eng.easeOutBack(eng.clamp01((p * K.speed - 0.12) / 0.38));
      if (pop > 0) {
        ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.arc(300, 92, 18 * pop * K.force, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, 300, 92, 20 + prog * 48, K.accentRgb, 1 - prog, 2);
        // Orbiting idea sparks differentiated by variant
        for (let i = 0; i < 3 + (K.variant % 3); i++) {
          const a = eng.t * 2.5 + i * (Math.PI * 2 / (3 + (K.variant % 3)));
          P.drawStar(ctx, 300 + Math.cos(a) * 38, 92 + Math.sin(a) * 16, 5 * pop, eng.t * 3, "#fde047", pop);
        }
      }
    } else if (dir === "连接") {
      const d = (1 - prog) * 75;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(212 - d, 144, 54, 54, 10); ctx.fill();
      ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.roundRect(334 + d, 144, 54, 54, 10); ctx.fill();
      if (prog > 0.72) {
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = en === "fasten" ? 7 : 4.5;
        ctx.beginPath(); ctx.moveTo(266, 171); ctx.lineTo(334, 171); ctx.stroke();
        if (en === "fasten") {
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 171, 8, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else {
      // 分割 division
      const pieces = en === "cut up" ? 4 : 2;
      if (pieces === 4) {
        const d = prog * 46;
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([ox, oy], i) => {
          ctx.fillStyle = ["#38bdf8", "#a78bfa", "#4ade80", `rgb(${K.accentRgb})`][i];
          ctx.beginPath(); ctx.roundRect(284 + ox * (18 + d), 156 + oy * (14 + d * 0.5), 30, 26, 5); ctx.fill();
        });
      } else {
        const d = prog * 74 * K.force;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(264 - d, 144, 36, 56, 8); ctx.fill();
        ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.roundRect(300 + d, 144, 36, 56, 8); ctx.fill();
      }
    }
  };

  // ==================== #14 毁损与修复 (Undoing & repair — 4 directions) ====================
  window.SCENE_TRIGGERS["毁损与修复"] = (eng, { dirZh, en }) => {
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { force: 1 };
    eng.fx.dur = 2.5;
    if (dirZh === "毁坏" || dirZh === "消灭") {
      setTimeout(() => {
        if (eng.fx.dirZh === dirZh) {
          eng.shake = 7 * K.force;
          eng.spawnParticles(300, 164, "#ef4444", Math.round(22 * K.force), 4.2 * K.force);
        }
      }, 480);
    }
  };

  window.SCENE_RENDERERS["毁损与修复"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, en = eng.fx.en;
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { speed: 1, force: 1, accentRgb: "239,68,68", variant: 0 };
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25 * K.speed));

    if (dir === "损坏") {
      ctx.fillStyle = en === "spoil" ? "#64748b" : "#38bdf8";
      ctx.beginPath(); ctx.roundRect(260, 132, 80, 72, 10); ctx.fill();
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = en === "scar" ? 4.5 : 2.8;
      ctx.beginPath();
      ctx.moveTo(298, 132);
      ctx.lineTo(286, 155);
      ctx.lineTo(312, 172);
      ctx.lineTo(296, 132 + prog * 70);
      ctx.stroke();
      if (en === "mar") {
        ctx.fillStyle = "rgba(15,23,42,0.7)"; ctx.beginPath(); ctx.arc(316, 152, 9 * prog, 0, Math.PI * 2); ctx.fill();
      }
    } else if (dir === "毁坏") {
      const hit = p >= 0.22;
      const sp = hit ? eng.easeOutCubic(eng.clamp01((p - 0.22) / 0.62 * K.speed)) : 0;
      if (en === "demolish") {
        // Heavy vertical smash flattening tower into rubble
        const h = Math.max(12, 76 * (1 - sp));
        ctx.fillStyle = "#64748b";
        ctx.beginPath(); ctx.roundRect(256 - sp * 28, 204 - h, 88 + sp * 56, h, 6); ctx.fill();
      } else if (en === "obliterate") {
        // Vaporizes completely with blinding white-red flash
        if (!hit) { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(264, 136, 72, 68, 10); ctx.fill(); }
        P.drawRipple(ctx, 300, 168, 12 + sp * 135, "248,113,113", 1 - sp, 4);
      } else {
        const offsets = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        offsets.forEach(([ox, oy], i) => {
          ctx.save();
          ctx.translate(300 + ox * (18 + sp * 68 * K.force), 166 + oy * (16 + sp * 34 * K.force));
          ctx.rotate(sp * (i % 2 ? 1.5 : -1.5));
          ctx.fillStyle = "#64748b";
          ctx.beginPath(); ctx.roundRect(-16, -14, 32, 28, 4); ctx.fill();
          ctx.restore();
        });
      }
    } else if (dir === "消灭") {
      if (p < 0.24) {
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(264, 136, 72, 68, 10); ctx.fill();
      } else {
        const rp = eng.easeOutCubic(eng.clamp01((p - 0.24) / 0.62 * K.speed));
        P.drawRipple(ctx, 300, 168, 16 + rp * 118 * K.force, "239,68,68", 1 - rp, 3.5);
        if (en === "wipe out") {
          // Sweeping horizontal beam clearing the whole stage
          ctx.fillStyle = `rgba(239,68,68,${0.4 * (1 - rp)})`;
          ctx.fillRect(60 + rp * 480, 90, 26, 116);
        }
      }
    } else {
      // 修复 restoration
      const fix = eng.easeOutCubic(eng.clamp01(p * 1.2 * K.speed));
      if (en === "patch up") {
        // Quick adhesive band-aid patch slapping across crack
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(262, 136, 76, 66, 8); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(300, 136); ctx.lineTo(295, 202); ctx.stroke();
        ctx.save(); ctx.translate(300, 168); ctx.rotate(-0.2);
        ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.roundRect(-24 * fix, -9, 48 * fix, 18, 6); ctx.fill();
        ctx.restore();
      } else {
        const gap = (1 - fix) * 46;
        ctx.fillStyle = fix > 0.85 ? "#4ade80" : "#38bdf8";
        ctx.beginPath(); ctx.roundRect(262 - gap, 136, 38, 66, 6); ctx.fill();
        ctx.beginPath(); ctx.roundRect(300 + gap, 136, 38, 66, 6); ctx.fill();
        if (fix > 0.85) P.drawStar(ctx, 300, 114, 15 * K.force, eng.t * 2, "#4ade80", 1);
      }
    }
  };

  // ==================== #15 领属 (Possession — 6 directions) ====================
  window.SCENE_RENDERERS["领属"] = (eng, p) => {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, en = eng.fx.en;
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { speed: 1, force: 1, accentRgb: "253,224,71", variant: 0 };
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.22 * K.speed));
    const bob = Math.sin(eng.t * 4 * K.speed) * 4;

    if (dir === "领有") {
      eng.drawFlame(270, 168 + bob, 0.96, 0.96, 1, { mood: "happy" });
      P.drawStar(ctx, 336, 156 + bob, 16 * K.force, eng.t * 1.5, `rgb(${K.accentRgb})`, 1);
      P.drawRipple(ctx, 300, 164, 60 + (K.variant % 3) * 6, K.accentRgb, 0.48, 2.2);
    } else if (dir === "获得") {
      eng.drawFlame(250, 168 + bob, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
      const gx = 455 - prog * 145;
      P.drawStar(ctx, gx, 152 - Math.sin(prog * Math.PI) * (36 * K.force), 16, eng.t * 2, `rgb(${K.accentRgb})`, 1);
    } else if (dir === "失去") {
      eng.drawFlame(250, 168, 0.95, 0.95, 1, { mood: "tense", lookX: 2.5 });
      const dropY = en === "be stripped of" ? 152 + prog * 35 : 152 - prog * 52;
      P.drawStar(ctx, 305 + prog * 185, dropY, 15, eng.t * 2 * K.speed, "#94a3b8", 1 - prog);
    } else if (dir === "缺少" || dir === "需要") {
      eng.drawFlame(250, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
      const pulse = dir === "需要" ? 1 + Math.sin(eng.t * 6 * K.speed) * 0.14 : 1;
      P.drawStar(ctx, 345, 156, 18 * pulse, eng.t, dir === "需要" ? `rgb(${K.accentRgb})` : "#94a3b8", 0.88, true);
    } else {
      P.drawRain(ctx, eng.t, 40, 560, 20, 200, "rgba(148,163,184,0.35)", 14, -18 * K.speed);
      eng.drawFlame(276, 168, 0.94, 0.94, 1, { mood: "happy" });
      P.drawStar(ctx, 326, 160, 15, eng.t, "#fde047", 1);
      ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 3 * K.force;
      ctx.beginPath(); ctx.arc(300, 164, 54, 0, Math.PI * 2); ctx.stroke();
    }
  };

  // ==================== #16 组成 (Composition — 4 directions) ====================
  window.SCENE_RENDERERS["组成"] = (eng, p) => {
    const ctx = eng.ctx, dir = eng.fx.dirZh, en = eng.fx.en;
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { speed: 1, force: 1, accentRgb: "167,139,250", variant: 0 };
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.22 * K.speed));

    if (dir === "构成") {
      const gap = (1 - prog) * 44;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(262 - gap, 126 - gap, 36, 36, 6); ctx.fill();
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(302 + gap, 126 - gap, 36, 36, 6); ctx.fill();
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(262 - gap, 166 + gap, 36, 36, 6); ctx.fill();
      ctx.fillStyle = `rgb(${K.accentRgb})`; ctx.beginPath(); ctx.roundRect(302 + gap, 166 + gap, 36, 36, 6); ctx.fill();
    } else if (dir === "包含") {
      ctx.fillStyle = `rgba(${K.accentRgb},0.14)`; ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(300, 160, 26 + prog * 50 * K.force, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      [272, 300, 328].forEach((x, i) => {
        ctx.fillStyle = ["#fde047", "#38bdf8", "#f472b6"][i];
        ctx.beginPath(); ctx.arc(x, 160 + (i === 1 ? -14 : 10), 9, 0, Math.PI * 2); ctx.fill();
      });
    } else if (dir === "属于") {
      ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(355, 160, 56, 0, Math.PI * 2); ctx.stroke();
      eng.drawFlame(180 + prog * 175, 166 - Math.sin(prog * Math.PI) * (32 * K.force), 0.78, 0.78, 1, { mood: "happy", lookX: 2.5 });
    } else {
      eng.drawFlame(195, 168, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(405, 168, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2.5 });
      ctx.strokeStyle = `rgb(${K.accentRgb})`; ctx.lineWidth = 2.6 * K.force;
      ctx.beginPath(); ctx.moveTo(232, 162); ctx.quadraticCurveTo(300, 114 - (K.variant % 3) * 8, 232 + prog * 136, 162); ctx.stroke();
    }
  };

  // ==================== #17 授受 & #18 交易 (Transfer & Exchange) ====================
  function drawTransferScene(eng, p) {
    const ctx = eng.ctx, P = window.StagePrimitives, dir = eng.fx.dirZh, en = eng.fx.en;
    const K = window.getFormKinetics ? window.getFormKinetics(en) : { speed: 1, force: 1, accentRgb: "253,224,71", variant: 0 };
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.18 * K.speed));
    const bob = Math.sin(eng.t * 4 * K.speed) * 4;

    const isHostile = dir === "夺取" || dir === "偷窃";
    eng.drawFlame(165, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: isHostile ? "tense" : "happy", lookX: 2.5 });
    eng.drawFlame(435, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: en === "rob" ? "surprised" : "happy", lookX: -2.5 });

    const isReverse = dir === "接受" || dir === "借入" || dir === "归还" || dir === "购买";
    const isMutual = dir === "交换" || dir === "购买" || dir === "出售";
    const isRoundTrip = dir === "借出" || dir === "借入" || dir === "租用";

    if (isMutual) {
      const gx1 = 195 + prog * 210, gy1 = 152 - Math.sin(prog * Math.PI) * (50 * K.force);
      const gx2 = 405 - prog * 210, gy2 = 166 + Math.sin(prog * Math.PI) * (34 * K.force);
      P.drawStar(ctx, gx1, gy1, 13, eng.t * 2, `rgb(${K.accentRgb})`, 1);
      ctx.fillStyle = en === "barter" ? "#38bdf8" : "#4ade80";
      ctx.beginPath(); ctx.roundRect(gx2 - 11, gy2 - 11, 22, 22, 5); ctx.fill();
    } else if (isRoundTrip) {
      const gx = (isReverse ? 405 - prog * 210 : 195 + prog * 210);
      const gy = 152 - Math.sin(prog * Math.PI) * 52;
      P.drawStar(ctx, gx, gy, 13, eng.t * 2, `rgb(${K.accentRgb})`, 1);
      ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(405, 178); ctx.quadraticCurveTo(300, 215, 195, 178); ctx.stroke(); ctx.setLineDash([]);
    } else if (isHostile) {
      const fast = eng.easeOutCubic(eng.clamp01(p * (en === "snatch" ? 2.4 : 1.7) * K.speed));
      const gx = 405 - fast * 210;
      const gy = en === "pilfer" ? 186 : 150;
      P.drawStar(ctx, gx, gy, en === "pilfer" ? 9 : 14, eng.t * 5, "#ef4444", 1);
      if (en === "rob" && fast < 0.7) {
        P.drawRipple(ctx, 435, 160, 18 + fast * 45, "239,68,68", 1 - fast, 2.5);
      }
    } else {
      const gx = isReverse ? 405 - prog * 210 : 195 + prog * 210;
      const gy = 152 - Math.sin(prog * Math.PI) * (54 * K.force);
      P.drawStar(ctx, gx, gy, 14, eng.t * 2, `rgb(${K.accentRgb})`, 1);
      if (en === "grant" || en === "present") {
        P.drawRipple(ctx, gx, gy, 22, K.accentRgb, 0.55, 2);
      }
    }
  }

  window.SCENE_RENDERERS["授受"] = drawTransferScene;
  window.SCENE_RENDERERS["交易"] = drawTransferScene;
})();
