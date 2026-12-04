// Zero-Text 3-Act Mime Scene: #02 发生与遭遇 (Occurrence — 10 bespoke predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["发生与遭遇"] = (eng, { en }) => {
    if (en === "befall") {
      eng.fx.dur = 2.6;
      setTimeout(() => {
        if (eng.fx.en === "befall") {
          eng.shake = 10;
          eng.spawnParticles(300, 170, "#ef4444", 26, 4.5);
        }
      }, 950);
    } else if (en === "happen") {
      eng.fx.dur = 2.6;
      setTimeout(() => {
        if (eng.fx.en === "happen") {
          eng.shake = 4;
          eng.spawnParticles(350, 172, "#fde047", 20, 3.6);
        }
      }, 720);
    } else if (en === "come about") {
      eng.fx.dur = 2.8;
      setTimeout(() => {
        if (eng.fx.en === "come about") eng.spawnParticles(400, 186, "#4ade80", 22, 3.2);
      }, 1550);
    } else if (en === "take place") {
      eng.fx.dur = 2.8;
    } else {
      eng.fx.dur = 2.6;
    }
  };

  window.SCENE_RENDERERS["发生与遭遇"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const fx = eng.fx.en;
    const bob = Math.sin(eng.t * 4) * 4;

    if (eng.fx.dirZh === "发生") {
      if (fx === "happen") {
        if (p < 0.28) {
          eng.drawFlame(190, 168 + bob, 0.94, 0.94, 1, { mood: "calm" });
        } else {
          const bp = eng.clamp01((p - 0.28) / 0.32);
          const after = eng.clamp01((p - 0.6) / 0.4);
          const jump = Math.sin(bp * Math.PI) * 34;
          const fxX = 190 + eng.easeOutCubic(after) * 52;
          eng.drawFlame(fxX, 168 - jump + (after > 0 ? bob * 0.5 : 0), 0.94 + Math.sin(bp * Math.PI) * 0.08, 0.94 - Math.sin(bp * Math.PI) * 0.08, 1, {
            mood: bp < 0.9 ? "surprised" : "happy",
            lookX: 3
          });
          const starScale = eng.easeOutBack(bp);
          P.drawRipple(ctx, 355, 174, 14 + bp * 76, "251,191,36", 1 - bp, 2.8);
          P.drawStar(ctx, 355, 174, 22 * starScale, eng.t * 1.4, "#fde047", 1);
          P.drawStar(ctx, 355, 174, 11 * starScale, -eng.t * 2.2, "#fff", 0.9);
        }
      } else if (fx === "take place") {
        const open = eng.easeInOutSine(eng.clamp01(p / 0.36));
        const podium = eng.easeOutCubic(eng.clamp01((p - 0.15) / 0.3));
        const enter = eng.easeOutBack(eng.clamp01((p - 0.38) / 0.34));
        P.drawSpotlight(ctx, 300, 56, 190, 0.24 * open, "56,189,248", eng.t);
        if (podium > 0) {
          const h = podium * 32;
          ctx.fillStyle = "#1e3a8a";
          ctx.beginPath(); ctx.roundRect(232, 206 - h, 136, h, 8); ctx.fill();
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(232, 206 - h, 136, 4);
        }
        if (enter > 0) {
          const bow = p > 0.72 ? Math.sin(eng.clamp01((p - 0.72) / 0.28) * Math.PI) * 0.12 : 0;
          eng.drawFlame(300, 174 - podium * 32 + bob * 0.4, 0.92 + bow, 0.92 - bow, enter, { mood: "happy" });
        }
        P.drawCurtains(ctx, open);
      } else if (fx === "come about") {
        const nudge = eng.clamp01(p / 0.22);
        const fxX = 118 + Math.sin(nudge * Math.PI) * 24;
        eng.drawFlame(fxX, 168 + bob * 0.5, 0.88, 0.88, 1, { mood: p > 0.65 ? "happy" : "normal", lookX: 3 });
        const xs = [175, 225, 275, 325];
        xs.forEach((dx, idx) => {
          const start = 0.12 + idx * 0.12;
          const fall = eng.easeOutCubic(eng.clamp01((p - start) / 0.18));
          P.drawDomino(ctx, dx, 204, fall * 1.15, idx === 3 ? "#93c5fd" : "#cbd5e1");
        });
        const lit = eng.clamp01((p - 0.56) / 0.24);
        ctx.fillStyle = lit > 0 ? "#22c55e" : "#334155";
        ctx.beginPath(); ctx.arc(395, 186, 16 + eng.easeOutBack(lit) * 5, 0, Math.PI * 2); ctx.fill();
        if (lit > 0) {
          P.drawRipple(ctx, 395, 186, 20 + lit * 62, "74,222,128", 1 - lit, 2.5);
          P.drawStar(ctx, 395, 186, 12 * lit, eng.t * 2, "#dcfce7", lit);
        }
      } else if (fx === "come to pass") {
        P.drawStar(ctx, 145, 58, 18, eng.t * 0.6, "rgba(253,224,71,0.55)", 1, true);
        eng.drawFlame(425, 168 + bob * 0.5, 0.88, 0.88, 1, { mood: p > 0.7 ? "happy" : "calm", lookX: -2.5 });
        ctx.save();
        ctx.strokeStyle = "rgba(253,224,71,0.28)"; ctx.setLineDash([4, 5]); ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(145, 58); ctx.quadraticCurveTo(255, 62, 300, 182); ctx.stroke();
        ctx.restore();
        const arc = eng.easeInOutSine(eng.clamp01((p - 0.15) / 0.55));
        const sx = (1 - arc) * (1 - arc) * 145 + 2 * (1 - arc) * arc * 255 + arc * arc * 300;
        const sy = (1 - arc) * (1 - arc) * 58 + 2 * (1 - arc) * arc * 62 + arc * arc * 182;
        if (p >= 0.15) {
          const solid = arc > 0.92;
          P.drawStar(ctx, sx, sy, solid ? 24 : 14, eng.t * 1.6, "#fde047", 1, false);
          if (solid) {
            const rp = eng.clamp01((p - 0.7) / 0.3);
            P.drawRipple(ctx, 300, 182, 22 + rp * 72, "253,224,71", 1 - rp, 2.5);
          }
        }
      } else if (fx === "transpire") {
        const clear = eng.easeInOutSine(eng.clamp01((p - 0.18) / 0.55));
        eng.drawFlame(165, 168 + bob * 0.5, 0.9, 0.9, 1, { mood: clear > 0.75 ? "surprised" : "calm", lookX: 3 });
        ctx.save();
        ctx.translate(335, 152);
        const cg = ctx.createRadialGradient(0, 0, 4, 0, 0, 46 * (0.4 + clear * 0.8));
        cg.addColorStop(0, `rgba(253,224,71,${0.35 + clear * 0.65})`);
        cg.addColorStop(1, "rgba(253,224,71,0)");
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(18, 0); ctx.lineTo(0, 24); ctx.lineTo(-18, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
        const lift = clear * 92;
        const fogAlpha = Math.max(0, 0.92 * (1 - clear));
        if (fogAlpha > 0.02) {
          P.drawCloud(ctx, 315, 146 - lift, 1.35, `rgba(148,163,184,${fogAlpha})`);
          P.drawCloud(ctx, 365, 156 - lift * 0.8, 1.15, `rgba(100,116,139,${fogAlpha})`);
          P.drawCloud(ctx, 338, 130 - lift * 1.2, 1.0, `rgba(203,213,225,${fogAlpha * 0.85})`);
        }
      } else {
        const scan = eng.clamp01(p * 1.05);
        const hit = p >= 0.46;
        const spikeP = hit ? eng.clamp01((p - 0.46) / 0.25) : 0;
        P.drawClock(ctx, 300, 68, 24, scan * Math.PI * 2, hit);
        P.drawTimeline(ctx, 192, scan, 300, hit ? 1 : 0);
        if (hit) {
          const h = Math.sin(spikeP * Math.PI) * 72;
          ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(270, 192);
          ctx.quadraticCurveTo(292, 192, 300, 192 - h);
          ctx.quadraticCurveTo(308, 192, 330, 192);
          ctx.stroke();
          P.drawRipple(ctx, 300, 192, 8 + eng.clamp01((p - 0.46) / 0.54) * 55, "251,191,36", 1 - eng.clamp01((p - 0.46) / 0.54), 2);
        }
      }
    } else {
      if (fx === "undergo") {
        P.drawArchPortal(ctx, 300, 206, 68, eng.t, "56,189,248");
        const move = eng.easeInOutSine(eng.clamp01((p - 0.14) / 0.64));
        const x = 138 + move * 324;
        const inPortal = x > 245 && x < 355;
        const passed = x >= 355;
        const shiver = inPortal ? Math.sin(eng.t * 42) * 2.2 : 0;
        eng.drawFlame(x + shiver, 168 + bob * 0.5, 0.94, 0.94, 1, {
          mood: passed ? "happy" : "tense",
          color: passed ? "gold" : "orange",
          lookX: passed ? -1.5 : 3
        });
        if (inPortal) P.drawRipple(ctx, 300, 168, 24 + ((eng.t * 60) % 45), "125,211,252", 0.65, 2);
      } else if (fx === "experience") {
        const look = Math.sin(p * Math.PI * 3) * 2.8;
        eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "happy", lookX: look });
        ["251,191,36", "56,189,248", "52,211,153"].forEach((rgb, idx) => {
          const rp = eng.clamp01((p - idx * 0.16) / 0.78);
          if (rp > 0) P.drawRipple(ctx, 300, 164, 24 + eng.easeOutCubic(rp) * 95, rgb, (1 - rp) * 0.9, 2.8);
        });
      } else if (fx === "suffer") {
        const cloudY = 26 + eng.easeOutCubic(eng.clamp01(p / 0.25)) * 44;
        P.drawCloud(ctx, 300, cloudY, 1.35, "rgba(71,85,105,0.92)");
        P.drawCloud(ctx, 255, cloudY + 8, 0.95, "rgba(51,65,85,0.9)");
        P.drawCloud(ctx, 348, cloudY + 8, 0.95, "rgba(51,65,85,0.9)");
        if (p > 0.18) P.drawRain(ctx, eng.t, 215, 385, cloudY + 22, 202, "rgba(239,68,68,0.72)", 16, -5);
        const shrink = eng.clamp01((p - 0.18) / 0.5);
        const shiver = p > 0.18 ? Math.sin(eng.t * 36) * 2.4 : 0;
        eng.drawFlame(300 + shiver, 172 + shrink * 8, 0.92 - shrink * 0.12, 0.92 - shrink * 0.18, 1, { mood: "tense" });
      } else {
        const drop = eng.clamp01((p - 0.22) / 0.22);
        const hit = p >= 0.44;
        if (!hit) {
          eng.drawFlame(300, 168 + bob, 0.95, 0.95, 1, { mood: drop > 0.35 ? "surprised" : "happy" });
          if (p >= 0.22) P.drawMeteor(ctx, 300, -10 + drop * drop * 155, 15);
        } else {
          const ap = eng.clamp01((p - 0.44) / 0.56);
          const squash = Math.sin(eng.clamp01(ap * 3) * Math.PI) * 0.28;
          eng.drawFlame(300, 174 + squash * 16, 0.96 + squash, 0.96 - squash, 1, { mood: "surprised" });
          P.drawRipple(ctx, 300, 176, 18 + eng.easeOutCubic(ap) * 95, "239,68,68", 1 - ap, 3.2);
          for (let i = 0; i < 3; i++) {
            const a = eng.t * 5 + i * (Math.PI * 2 / 3);
            P.drawStar(ctx, 300 + Math.cos(a) * 26, 118 + Math.sin(a) * 7, 5.5, eng.t * 3, "#fde047", 1 - ap * 0.4);
          }
        }
      }
    }
  };
})();
