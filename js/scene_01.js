// #01 存在状况 (Ontological status — 35 Zero-Text 3-Act Mime Animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["存在状况"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (dirZh === "出生") {
      eng.onto = { exists: true, alive: true, visible: true, deathMode: null };
      if (en === "be born") {
        setTimeout(() => {
          if (eng.fx.en === "be born") {
            eng.shake = 5;
            eng.spawnParticles(300, 174, "#fde047", 20, 3.4);
          }
        }, 720);
      } else if (en === "come into being") {
        setTimeout(() => {
          if (eng.fx.en === "come into being") eng.spawnParticles(300, 166, "#4ade80", 22, 3.2);
        }, 1250);
      }
    } else if (dirZh === "存在") {
      if (!eng.onto.exists) eng.onto = { exists: true, alive: true, visible: true, deathMode: null };
      if (en.startsWith("obtain")) {
        setTimeout(() => {
          if (eng.fx.en === en) eng.shake = 5;
        }, 420);
      }
    } else if (dirZh === "出现") {
      eng.onto = { exists: true, alive: true, visible: true, deathMode: null };
      eng.spawnParticles(300, 168, "#fbbf24", 16, 2.6);
    } else if (dirZh === "消失") {
      if (!eng.onto.exists) eng.onto = { exists: true, alive: true, visible: true, deathMode: null };
      if (en === "cease to exist") {
        eng.onto = { exists: false, alive: false, visible: false, deathMode: null };
        eng.spawnParticles(300, 166, "#94a3b8", 30, 3.8);
      } else {
        eng.onto.visible = false;
        if (en === "vanish") {
          setTimeout(() => {
            if (eng.fx.en === "vanish") eng.spawnParticles(300, 166, "#d8b4fe", 26, 4.2);
          }, 360);
        }
      }
    } else if (dirZh === "生存") {
      eng.onto = { exists: true, alive: true, visible: true, deathMode: null };
    } else if (dirZh === "死亡") {
      eng.onto = { exists: true, alive: false, visible: true, deathMode: "natural" };
      if (en === "lose one's life") {
        setTimeout(() => {
          if (eng.fx.en === "lose one's life") {
            eng.shake = 5;
            eng.spawnParticles(300, 108, "#ef4444", 18, 3.2);
          }
        }, 800);
      }
    } else if (dirZh === "杀死") {
      eng.onto = { exists: true, alive: false, visible: true, deathMode: "killed" };
      const delay = en === "murder" ? 950 : en === "put to death" ? 780 : 480;
      setTimeout(() => {
        if (eng.fx.en === en) {
          eng.shake = 9;
          eng.spawnParticles(300, 168, "#ef4444", 26, 4.4);
        }
      }, delay);
    }
  };

  // Helper: draw clean candle with zero text
  function drawCandle(ctx, x, y, smokeP = 0, frost = false, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = frost ? "#94a3b8" : "#64748b";
    ctx.beginPath(); ctx.roundRect(-13, 4, 26, 28, 4); ctx.fill();
    ctx.fillStyle = frost ? "#e0f2fe" : "#475569";
    ctx.fillRect(-13, 4, 26, 6);
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, -6); ctx.stroke();

    if (smokeP > 0) {
      ctx.strokeStyle = `rgba(203,213,225,${0.6 * (1 - smokeP * 0.6)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let sy = 0; sy < 56 * smokeP; sy += 3) {
        const sx = Math.sin(sy * 0.16 + t * 3.5) * 6;
        if (sy === 0) ctx.moveTo(sx, -8 - sy); else ctx.lineTo(sx, -8 - sy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Helper: draw heart (whole or split)
  function drawHeart(ctx, x, y, s = 1, split = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ef4444";
    // Left half
    ctx.save();
    ctx.translate(x - split * 14, y + split * 10);
    ctx.rotate(-split * 0.45);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, 12); ctx.bezierCurveTo(-18, 0, -18, -14, -7, -14); ctx.bezierCurveTo(-2, -14, 0, -9, 0, -6);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    // Right half
    ctx.save();
    ctx.translate(x + split * 14, y + split * 10);
    ctx.rotate(split * 0.45);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, 12); ctx.bezierCurveTo(18, 0, 18, -14, 7, -14); ctx.bezierCurveTo(2, -14, 0, -9, 0, -6);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  window.SCENE_RENDERERS["存在状况"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const fx = eng.fx.en;
    const dir = eng.fx.dirZh;
    const bob = Math.sin(eng.t * 4) * 4;

    // Ground contact shadow when alive/present
    if (eng.onto.exists && eng.onto.visible && dir !== "消失") {
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath(); ctx.ellipse(300, 208, 28, 6, 0, 0, Math.PI * 2); ctx.fill();
    }

    // ==================== 1. 存在 (existence — 7) ====================
    if (dir === "存在") {
      if (fx === "there be") {
        // Location pin drops cleanly onto center, confirming presence
        P.drawSpotlight(ctx, 300, 48, 150, 0.16, "56,189,248", eng.t);
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "happy" });
        const drop = eng.easeOutBack(eng.clamp01(p * 2.2));
        ctx.save(); ctx.translate(300, 26 + drop * 66);
        ctx.fillStyle = "#3b82f6";
        ctx.beginPath(); ctx.arc(0, -14, 13, Math.PI, 0); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, -14, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (fx === "exist") {
        // Sonar rings scan & confirm existence (even when hidden!)
        for (let k = 0; k < 3; k++) {
          const rp = eng.clamp01((p - k * 0.22) / 0.72);
          if (rp > 0) P.drawRipple(ctx, 300, 166, 20 + eng.easeOutCubic(rp) * 145, "96,165,250", 1 - rp, 2.5);
        }
        if (eng.onto.visible) {
          eng.drawFlame(300, 168 + bob, 1, 1, 1, { mood: "calm" });
        } else {
          eng.drawFlame(300, 168 + bob, 1, 1, 0.85, { wireframe: true });
        }
      } else if (fx === "occur") {
        // Natural phenomena glowing in 3 distinct spots in nature
        const spots = [{ x: 175, y: 120, s: 0.05 }, { x: 300, y: 158, s: 0.28 }, { x: 425, y: 112, s: 0.5 }];
        spots.forEach((sp, i) => {
          const lp = eng.clamp01((p - sp.s) / 0.45);
          if (lp > 0) {
            P.drawRipple(ctx, sp.x, sp.y, 10 + lp * 48, "251,191,36", 1 - lp, 2);
            P.drawStar(ctx, sp.x, sp.y, 16 * eng.easeOutBack(eng.clamp01(lp * 1.5)), eng.t * (i + 1), "#fde047", 1);
          }
        });
      } else if (fx === "there exist") {
        // Precision coordinate grid + animated crosshair locking onto flame
        const a = Math.sin(p * Math.PI) * 0.4;
        ctx.strokeStyle = `rgba(96,165,250,${a})`; ctx.lineWidth = 1;
        for (let gx = 60; gx < 600; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 206); ctx.stroke(); }
        for (let gy = 40; gy < 206; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(600, gy); ctx.stroke(); }
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "calm" });
        const lock = eng.easeOutBack(eng.clamp01(p * 1.8));
        const r = 68 - lock * 22;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 164, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(300 - r - 10, 164); ctx.lineTo(300 - r + 6, 164);
        ctx.moveTo(300 + r - 6, 164); ctx.lineTo(300 + r + 10, 164);
        ctx.moveTo(300, 164 - r - 10); ctx.lineTo(300, 164 - r + 6);
        ctx.moveTo(300, 164 + r - 6); ctx.lineTo(300, 164 + r + 10);
        ctx.stroke();
      } else if (fx === "be in existence") {
        // Ongoing timeline + enduring golden aura ring
        P.drawTimeline(ctx, 232, eng.easeOutCubic(eng.clamp01(p * 1.15)), 300, 1);
        P.drawRipple(ctx, 300, 166, 42 + Math.sin(eng.t * 3) * 3, "56,189,248", 0.65, 2.5);
        eng.drawFlame(300, 168 + bob * 0.5, 1, 1, 1, { mood: "calm" });
      } else if (fx === "obtain (of a state)") {
        // Golden law-seal descending & stamping onto stage, radiating rings
        eng.drawFlame(300, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: "calm" });
        const stamp = eng.easeOutCubic(eng.clamp01(p / 0.3));
        const sc = 2.2 - stamp * 1.2;
        ctx.save(); ctx.translate(430, 118); ctx.scale(sc, sc);
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
        P.drawStar(ctx, 0, 0, 11, 0, "#fde047", 1);
        ctx.restore();
        if (p > 0.3) {
          const rp = (p - 0.3) / 0.7;
          P.drawRipple(ctx, 430, 118, 26 + rp * 55, "251,191,36", 1 - rp, 2.2);
        }
      } else {
        // prevail — wind blows across while a whole chorus of flames rises & thrives
        ctx.strokeStyle = "rgba(148,163,184,0.28)"; ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const wx = ((eng.t * 220 + i * 110) % 660) - 30;
          ctx.beginPath(); ctx.moveTo(wx, 70 + i * 20); ctx.lineTo(wx + 55, 70 + i * 20); ctx.stroke();
        }
        [95, 160, 230, 300, 370, 440, 505].forEach((px, idx) => {
          const rp = eng.easeOutBack(eng.clamp01(p * 1.8 - Math.abs(idx - 3) * 0.1));
          const sz = idx === 3 ? 0.98 : 0.58;
          if (rp > 0) eng.drawFlame(px, 184 - (idx === 3 ? 16 : 0) + Math.sin(eng.t * 4 + idx) * 3, sz * rp, sz * rp, 0.95, { mood: "happy" });
        });
      }
      return;
    }

    // ==================== 2. 出现 (appearance — 5) ====================
    if (dir === "出现") {
      if (fx === "appear") {
        // Dark -> Spotlight snaps on -> Flame smiles in center
        const on = p > 0.16 ? eng.easeOutCubic(eng.clamp01((p - 0.16) / 0.3)) : 0;
        P.drawSpotlight(ctx, 300, 52, 185, 0.25 * on, "253,224,71", eng.t);
        if (on > 0) eng.drawFlame(300, 168 + bob, 0.95 + (1 - on) * 0.15, 0.95 + (1 - on) * 0.15, on, { mood: "happy" });
      } else if (fx === "emerge") {
        // Rising smoothly out of wavy blue water
        const rise = eng.easeOutCubic(eng.clamp01((p - 0.1) / 0.65));
        const y = 228 - rise * 60;
        eng.drawFlame(300, y + (rise >= 1 ? bob * 0.5 : 0), 0.96, 0.96, 1, { mood: rise > 0.7 ? "happy" : "calm" });
        ctx.fillStyle = "rgba(56,189,248,0.34)";
        ctx.beginPath(); ctx.moveTo(155, 194);
        for (let wx = 155; wx <= 445; wx += 20) ctx.lineTo(wx, 194 + Math.sin(wx * 0.08 + eng.t * 6) * 4);
        ctx.lineTo(445, 224); ctx.lineTo(155, 224); ctx.closePath(); ctx.fill();
      } else if (fx === "arise") {
        // Warm crack in floor -> Flame & upward sparks shoot up
        const pop = eng.easeOutBack(eng.clamp01((p - 0.15) / 0.45));
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(265, 206); ctx.lineTo(335, 206); ctx.stroke();
        if (pop > 0) {
          eng.drawFlame(300, 214 - pop * 48, 0.95, 0.95, eng.clamp01(pop), { mood: "surprised" });
          P.drawRipple(ctx, 300, 206, 14 + eng.clamp01((p - 0.15) / 0.6) * 65, "251,191,36", 1 - eng.clamp01((p - 0.15) / 0.6), 2);
        }
      } else if (fx === "turn up") {
        // Casual bouncy walk-in from far left edge
        const walk = eng.easeOutCubic(eng.clamp01(p / 0.72));
        const x = 30 + walk * 270;
        const hop = Math.abs(Math.sin(walk * Math.PI * 5));
        eng.drawFlame(x, 168 - hop * 18, 0.94 + hop * 0.07, 0.94 - hop * 0.07, 1, { mood: "happy", lookX: walk < 0.95 ? 3 : 0 });
      } else {
        // materialize — Holographic wireframe scanned top-to-bottom into solid flame
        const scan = eng.clamp01((p - 0.1) / 0.7);
        eng.drawFlame(300, 168 + bob * 0.4, 1, 1, 0.9, { wireframe: true });
        if (scan > 0) {
          ctx.save();
          ctx.beginPath(); ctx.rect(240, 112, 120, scan * 96); ctx.clip();
          eng.drawFlame(300, 168 + bob * 0.4, 1, 1, 1, { mood: "happy" });
          ctx.restore();
          if (scan < 1) {
            const sy = 112 + scan * 96;
            ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(250, sy); ctx.lineTo(350, sy); ctx.stroke();
          }
        }
      }
      return;
    }

    // ==================== 3. 消失 (disappearance — 6) ====================
    if (dir === "消失") {
      if (fx === "disappear") {
        // Curtains slide shut hiding the flame behind them
        const close = eng.easeInOutSine(eng.clamp01((p - 0.12) / 0.55));
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "calm" });
        P.drawCurtains(ctx, 1 - close * 0.96);
      } else if (fx === "vanish") {
        // Instant magic poof at p=0.18 -> Smoke ring & stars expand, nothing left!
        if (p < 0.18) {
          eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "happy" });
        } else {
          const rp = eng.easeOutCubic(eng.clamp01((p - 0.18) / 0.65));
          P.drawRipple(ctx, 300, 164, 16 + rp * 88, "216,180,254", 1 - rp, 3);
          for (let i = 0; i < 6; i++) {
            const a = i * (Math.PI / 3) + rp;
            P.drawStar(ctx, 300 + Math.cos(a) * rp * 62, 164 + Math.sin(a) * rp * 62, 7 * (1 - rp), eng.t * 3, "#e9d5ff", 1 - rp);
          }
        }
      } else if (fx === "cease to exist") {
        // Flame + its existence ring shatter into dust leaving total emptiness
        if (p < 0.25) {
          P.drawRipple(ctx, 300, 166, 38, "96,165,250", 0.7, 2);
          eng.drawFlame(300, 168, 0.96, 0.96, 1, { mood: "calm" });
        } else {
          const dp = eng.clamp01((p - 0.25) / 0.55);
          if (dp < 0.5) eng.drawFlame(300, 168, 1 - dp * 2, 1 - dp * 2, 1 - dp * 2, { wireframe: true });
        }
      } else if (fx === "fade away") {
        // Slow gentle opacity fade while drifting upward with soft ripples
        const fp = eng.easeInOutSine(eng.clamp01((p - 0.1) / 0.8));
        eng.drawFlame(300, 168 - fp * 54, 0.96, 0.96, Math.max(0, 1 - fp), { mood: "calm" });
        P.drawRipple(ctx, 300, 168 - fp * 54, 24 + fp * 56, "167,139,250", (1 - fp) * 0.5, 1.8);
      } else if (fx === "die out") {
        // 5 flames extinguishing one by one left-to-right, leaving rising smoke
        [150, 225, 300, 375, 450].forEach((px, idx) => {
          const start = 0.08 + idx * 0.15;
          const lp = eng.clamp01((p - start) / 0.24);
          if (lp < 1) {
            eng.drawFlame(px, 182, 0.55 * (1 - lp), 0.55 * (1 - lp), 1 - lp);
          } else {
            drawCandle(ctx, px, 180, eng.clamp01((p - start - 0.24) / 0.4), false, eng.t);
          }
        });
      } else {
        // pass out of existence — Drifting smoothly toward far horizon, shrinking & fading
        const dp = eng.easeInOutSine(eng.clamp01((p - 0.08) / 0.85));
        eng.drawFlame(300 + dp * 245, 168 - dp * 24, 0.96 * (1 - dp * 0.65), 0.96 * (1 - dp * 0.65), Math.max(0, 1 - dp), { mood: "calm", lookX: 2.5 });
      }
      return;
    }

    // ==================== 4. 生存 (survival — 4) ====================
    if (dir === "生存") {
      if (fx === "live") {
        // Warm sunbeam + green sprout blooming into a flower
        P.drawSpotlight(ctx, 270, 90, 240, 0.14, "253,224,71", eng.t);
        const g = eng.easeOutBack(eng.clamp01(p * 1.6));
        ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(232, 206); ctx.quadraticCurveTo(228, 184, 218, 174); ctx.stroke();
        ctx.fillStyle = "#4ade80";
        ctx.beginPath(); ctx.ellipse(215, 174, 8 * g, 4.5 * g, -0.4, 0, Math.PI * 2); ctx.fill();
        P.drawStar(ctx, 218, 168, 7 * g, eng.t, "#f472b6", g);
        eng.drawFlame(300, 168 + bob, 1.02, 1.02, 1, { mood: "happy" });
      } else if (fx === "survive") {
        // Fierce rainstorm pounds shield dome -> Storm clears -> Flame smiles
        const storm = p < 0.72;
        if (storm) {
          P.drawRain(ctx, eng.t, 40, 560, 0, 202, "rgba(125,211,252,0.58)", 24, -10);
          ctx.strokeStyle = "rgba(45,212,191,0.92)"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(300, 168, 50, Math.PI * 0.92, Math.PI * 2.08); ctx.stroke();
          P.drawRipple(ctx, 300, 168, 50 + ((eng.t * 35) % 14), "45,212,191", 0.35, 1.5);
        }
        eng.drawFlame(300, 168 + bob * 0.6, 0.96, 0.96, 1, { mood: storm ? "tense" : "happy" });
      } else if (fx === "subsist") {
        // Tiny shivering flame catching sparse falling golden sparks just to keep going
        const dropP = (p * 2.5) % 1;
        const dropY = 60 + dropP * 102;
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath(); ctx.arc(300, dropY, 4, 0, Math.PI * 2); ctx.fill();
        const boost = dropP > 0.85 ? 0.12 : 0;
        eng.drawFlame(300 + Math.sin(eng.t * 28) * 1.8, 178, 0.62 + boost, 0.62 + boost, 0.92, { mood: "tense" });
      } else {
        // stay alive — Live emerald ECG heartbeat waveform + steady flame pulse
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let ex = 95; ex <= 505; ex += 5) {
          const ph = ((ex - eng.t * 150) % 90 + 90) % 90;
          const ey = ph > 30 && ph < 37 ? 64 : ph >= 37 && ph < 44 ? 106 : ph >= 44 && ph < 51 ? 78 : 88;
          if (ex === 95) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
        }
        ctx.stroke();
        const beat = 1 + Math.max(0, Math.sin(eng.t * 9)) * 0.08;
        eng.drawFlame(300, 168 + bob * 0.4, 0.95 * beat, 0.95 * beat, 1, { mood: "tense" });
      }
      return;
    }

    // ==================== 5. 出生 (birth — 4) ====================
    if (dir === "出生") {
      if (fx === "be born") {
        // Egg wobbles -> Cracks open -> Baby flame pops out smiling
        if (p < 0.28) {
          ctx.save(); ctx.translate(300, 180); ctx.rotate(Math.sin(p * 48) * 0.16);
          ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.ellipse(0, 0, 22, 28, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-12, -3); ctx.lineTo(-3, 4); ctx.lineTo(5, -5); ctx.lineTo(13, 3); ctx.stroke();
          ctx.restore();
        } else {
          const hp = eng.clamp01((p - 0.28) / 0.42);
          const pop = eng.easeOutBack(hp);
          eng.drawFlame(300, 168 + (hp >= 1 ? bob : 0), 0.85 + 0.15 * pop, pop, 1, { mood: "happy" });
          const split = eng.easeOutCubic(hp) * 62;
          ctx.save(); ctx.globalAlpha = 1 - hp; ctx.fillStyle = "#fef3c7";
          ctx.beginPath(); ctx.arc(284 - split, 186, 15, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
          ctx.beginPath(); ctx.arc(316 + split, 186, 15, -Math.PI * 0.5, Math.PI * 0.5); ctx.fill();
          ctx.restore();
        }
      } else if (fx === "come into the world") {
        // Parachuting softly from starry sky down to earth
        const desc = eng.easeOutCubic(eng.clamp01(p / 0.72));
        const x = 300 + Math.sin(p * 9) * (1 - desc) * 24;
        const y = 26 + desc * 142;
        if (desc < 0.96) {
          ctx.save(); ctx.globalAlpha = 1 - Math.max(0, (desc - 0.8) * 5);
          ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.arc(x, y - 48, 28, Math.PI, 0); ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(x - 26, y - 48); ctx.lineTo(x - 6, y - 12);
          ctx.moveTo(x + 26, y - 48); ctx.lineTo(x + 6, y - 12); ctx.stroke();
          ctx.restore();
        }
        eng.drawFlame(x, y + (desc >= 1 ? bob : 0), 0.94, 0.94, 1, { mood: "happy" });
      } else if (fx === "be delivered") {
        // Golden light beam + cradle descending gently to floor
        const desc = eng.easeInOutSine(eng.clamp01(p / 0.7));
        const y = 32 + desc * 134;
        P.drawSpotlight(ctx, 300, 62, 110, 0.2 * (1 - p * 0.5), "253,224,71", eng.t);
        eng.drawFlame(300, y, 0.88, 0.88, 1, { mood: "happy" });
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.roundRect(272, y + 18, 56, 15, 7); ctx.fill();
      } else {
        // come into being — 18 cosmic particles spiral inward and coalesce into life
        const g = eng.easeOutCubic(eng.clamp01(p / 0.65));
        for (let i = 0; i < 18; i++) {
          const a = i * (Math.PI * 2 / 18) + p * 7;
          const r = (1 - g) * 115;
          if (g < 0.96) {
            ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#4ade80";
            ctx.beginPath(); ctx.arc(300 + Math.cos(a) * r, 166 + Math.sin(a) * r, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        }
        if (g > 0.25) eng.drawFlame(300, 168 + (g >= 1 ? bob : 0), g, g, g, { mood: "happy" });
      }
      return;
    }

    // ==================== 6. 死亡 (death — 5) ====================
    if (dir === "死亡") {
      if (fx === "die") {
        // 3-Act: Flame flickers weakly 3 times -> Snuffs out -> Candle + gentle smoke
        if (p < 0.42) {
          const dim = 1 - p / 0.42;
          const flick = Math.abs(Math.sin(p * 28)) * 0.35 + 0.65;
          eng.drawFlame(300, 170 + (1 - dim) * 10, 0.95 * dim * flick, 0.95 * dim * flick, dim, { mood: "calm" });
        } else {
          drawCandle(ctx, 300, 174, eng.clamp01((p - 0.42) / 0.58), false, eng.t);
        }
      } else if (fx === "pass away") {
        // Flame snuffs softly -> Luminous golden spirit orb floats serenely up to stars
        drawCandle(ctx, 300, 174, eng.clamp01(p * 1.2), false, eng.t);
        const rise = eng.easeInOutSine(p);
        const ox = 300 + Math.sin(p * Math.PI * 2.5) * 20;
        const oy = 158 - rise * 128;
        ctx.save(); ctx.globalAlpha = 1 - rise * 0.85;
        const og = ctx.createRadialGradient(ox, oy, 2, ox, oy, 22);
        og.addColorStop(0, "#fff"); og.addColorStop(0.5, "#fef08a"); og.addColorStop(1, "rgba(254,240,138,0)");
        ctx.fillStyle = og; ctx.beginPath(); ctx.arc(ox, oy, 22, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (fx === "perish") {
        // Blinding blizzard sweeps across -> Flame extinguished & frosted over
        P.drawRain(ctx, eng.t * 1.6, 0, 600, 0, 206, "rgba(226,232,240,0.68)", 32, -26);
        if (p < 0.35) {
          eng.drawFlame(300 + Math.sin(eng.t * 45) * 4, 172, 0.85 * (1 - p), 0.85 * (1 - p), 1 - p * 2, { mood: "tense" });
        } else {
          drawCandle(ctx, 300, 174, 0, true, eng.t);
        }
      } else if (fx === "expire") {
        // Minimalist hourglass drains last grains -> Flame snuffs out at exact zero
        const empty = eng.clamp01(p / 0.58);
        ctx.save(); ctx.translate(415, 118);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-16, -24); ctx.lineTo(16, -24); ctx.lineTo(-16, 24); ctx.lineTo(16, 24); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = "#fbbf24";
        // Top sand shrinking
        ctx.fillRect(-10 * (1 - empty), -20 + empty * 16, 20 * (1 - empty), (1 - empty) * 16);
        // Bottom sand piling up
        ctx.fillRect(-11, 22 - empty * 16, 22, empty * 16);
        ctx.restore();
        if (empty < 1) {
          eng.drawFlame(300, 170, 0.92 - empty * 0.4, 0.92 - empty * 0.4, 1, { mood: "calm" });
        } else {
          drawCandle(ctx, 300, 174, eng.clamp01((p - 0.58) / 0.42), false, eng.t);
        }
      } else {
        // lose one's life — Floating heart cracks in two -> Flame extinguishes
        const hit = p >= 0.32;
        if (!hit) {
          eng.drawFlame(300, 168 + bob, 0.95, 0.95, 1, { mood: "happy" });
          drawHeart(ctx, 300, 96, 1, 0, 1);
        } else {
          const sp = eng.easeOutCubic(eng.clamp01((p - 0.32) / 0.55));
          drawHeart(ctx, 300, 96, 1, sp, 1 - sp);
          drawCandle(ctx, 300, 174, sp, false, eng.t);
        }
      }
      return;
    }

    // ==================== 7. 杀死 (killing — 4) ====================
    if (fx === "kill") {
      // Storm cloud -> Forked lightning strikes flame -> Instant candle
      P.drawCloud(ctx, 300, 38, 1.3, "rgba(51,65,85,0.92)");
      if (p < 0.2) {
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "surprised" });
      } else {
        if (p < 0.42) {
          ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(326, 42); ctx.lineTo(286, 98); ctx.lineTo(314, 112); ctx.lineTo(298, 174); ctx.stroke();
        }
        drawCandle(ctx, 300, 174, eng.clamp01((p - 0.2) / 0.7), false, eng.t);
      }
    } else if (fx === "slay") {
      // Dramatic silver sword slash diagonally across stage
      if (p < 0.22) {
        eng.drawFlame(300, 168 + bob, 0.96, 0.96, 1, { mood: "tense" });
      } else {
        const sp = eng.clamp01((p - 0.22) / 0.45);
        const slash = eng.easeOutCubic(eng.clamp01(sp * 2.4));
        drawCandle(ctx, 300, 174, sp, false, eng.t);
        ctx.save();
        ctx.strokeStyle = `rgba(241,245,249,${1 - sp})`; ctx.lineWidth = 7; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(395, 76); ctx.lineTo(395 - 190 * slash, 76 + 128 * slash); ctx.stroke();
        ctx.restore();
      }
    } else if (fx === "murder") {
      // Dark shadow sneaks up behind flame -> Crimson blade glint -> Shadow retreats
      const sneak = eng.easeOutCubic(eng.clamp01(p / 0.38));
      const retreat = eng.easeInOutSine(eng.clamp01((p - 0.52) / 0.35));
      const sx = 120 + sneak * 145 - retreat * 150;
      const struck = p >= 0.38;

      if (!struck) eng.drawFlame(300, 168 + bob, 0.94, 0.94, 1, { mood: "calm", lookX: 2.5 });
      else drawCandle(ctx, 300, 174, eng.clamp01((p - 0.38) / 0.6), false, eng.t);

      // Hooded shadow silhouette
      ctx.save(); ctx.globalAlpha = 1 - retreat * 0.9;
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(sx, 164, 20, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sx - 22, 206); ctx.lineTo(sx, 152); ctx.lineTo(sx + 22, 206); ctx.closePath(); ctx.fill();
      if (p > 0.3 && p < 0.55) {
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sx + 16, 166); ctx.lineTo(sx + 44, 156); ctx.stroke();
      }
      ctx.restore();
    } else {
      // put to death — Cold spotlights lock -> Heavy execution block hovers then slams down
      P.drawSpotlight(ctx, 300, 44, 140, 0.2, "226,232,240", eng.t);
      const drop = eng.easeOutCubic(eng.clamp01((p - 0.28) / 0.16));
      const hit = p >= 0.38;
      if (!hit) eng.drawFlame(300, 168, 0.92, 0.92, 1, { mood: "tense" });
      else drawCandle(ctx, 300, 174, eng.clamp01((p - 0.38) / 0.6), false, eng.t);

      const blockY = 34 + drop * 116;
      ctx.fillStyle = "#475569";
      ctx.beginPath(); ctx.roundRect(260, blockY, 80, 22, 4); ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(260, blockY + 18, 80, 4);
    }
  };
})();
