// Zero-Text 3-Act Mime Scene: #06 变化 (Change — 34/34 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["变化"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (en === "break out of" || en === "snap out of" || en === "transform") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(300, 160, "#fde047", 22, 3.6); }
      }, 650);
    } else if (en === "fall" || en === "fall into") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(300, 198, "#f97316", 16, 3.0); }
      }, 950);
    } else if (en === "shake off") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 160, "#94a3b8", 20, 4.2);
      }, 700);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 12, 2.2);
    }
  };

  window.SCENE_RENDERERS["变化"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 转变 (transformation — 6) ====================
    if (dir === "转变") {
      if (en === "change") {
        // Passes smoothly through a luminous vertical curtain -> shifts from orange to blue
        ctx.fillStyle = "rgba(56,189,248,0.22)"; ctx.fillRect(294, 72, 12, 134);
        const x = 145 + prog * 310;
        const col = x > 300 ? "blue" : "orange";
        eng.drawFlame(x, 168 + bob, 0.95, 0.95, 1, { color: col, mood: "happy", lookX: 2.5 });
      } else if (en === "alter") {
        // Core body stays intact; precision caliper tweaks just the top crest / small accent gem
        eng.drawFlame(300, 170, 0.96, 0.96, 1, { mood: "calm" });
        const tweak = eng.easeInOutSine(eng.clamp01(p * 1.4));
        // Precision caliper arm approaching top-right edge
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(410 - tweak * 78, 126); ctx.lineTo(445 - tweak * 78, 126); ctx.stroke();
        // Tweaked small accent star on flame's side changes shape/color slightly
        P.drawStar(ctx, 324, 132, 8 + tweak * 5, tweak * 2, tweak > 0.5 ? "#4ade80" : "#fbbf24", 1);
      } else if (en === "shift") {
        // 3-notch gear track at bottom; flame crisply slides from left notch to right notch
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(155, 200); ctx.lineTo(445, 200); ctx.stroke();
        [155, 300, 445].forEach((nx, i) => {
          ctx.fillStyle = i === 2 && prog > 0.85 ? "#4ade80" : "#94a3b8";
          ctx.beginPath(); ctx.arc(nx, 200, 7, 0, Math.PI * 2); ctx.fill();
        });
        const x = 155 + eng.easeInOutSine(eng.clamp01(p * 1.3)) * 290;
        eng.drawFlame(x, 166, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "convert (into)") {
        // Square blue block enters central converter box -> exits as glowing golden bulb/star
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#60a5fa"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(262, 126, 76, 76, 12); ctx.fill(); ctx.stroke();
        if (p < 0.45) {
          const inP = eng.easeInOutSine(p / 0.45);
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.roundRect(120 + inP * 155, 146, 36, 36, 6); ctx.fill();
        } else {
          const outP = eng.easeOutBack(eng.clamp01((p - 0.45) / 0.45));
          P.drawStar(ctx, 315 + outP * 130, 164, 22, eng.t * 2, "#fde047", 1);
          P.drawRipple(ctx, 300, 164, 42 + (p - 0.45) * 60, "253,224,71", 1 - (p - 0.45) * 1.6, 2);
        }
      } else if (en === "transform") {
        // Radiant cocoon spins tightly -> bursts open into magnificent winged golden flame
        if (p < 0.4) {
          const sp = p / 0.4;
          ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.ellipse(300, 164, 34 - sp * 12, 50, Math.sin(eng.t * 16) * 0.2, 0, Math.PI * 2); ctx.stroke();
          eng.drawFlame(300, 168, 0.85, 0.85, 0.75, { mood: "calm" });
        } else {
          const bp = eng.easeOutBack(eng.clamp01((p - 0.4) / 0.45));
          // Luminous wings
          ctx.fillStyle = "rgba(253,224,71,0.35)";
          ctx.beginPath(); ctx.ellipse(258, 152, 34 * bp, 16 * bp, -0.45, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(342, 152, 34 * bp, 16 * bp, 0.45, 0, Math.PI * 2); ctx.fill();
          eng.drawFlame(300, 162 + bob, 1.15 * bp, 1.15 * bp, 1, { color: "gold", mood: "happy" });
        }
      } else {
        // turn into — Gray pebble tapped by magic sparkle instantly poofs into bouncing orange flame
        if (p < 0.36) {
          ctx.fillStyle = "#64748b";
          ctx.beginPath(); ctx.ellipse(300, 186, 28, 18, 0, 0, Math.PI * 2); ctx.fill();
          if (p > 0.18) P.drawStar(ctx, 300, 146 + (p - 0.18) * 140, 12, eng.t * 4, "#fde047", 1);
        } else {
          const pop = eng.easeOutBack(eng.clamp01((p - 0.36) / 0.42));
          eng.drawFlame(300, 168 + bob, pop, pop, 1, { mood: "happy" });
          P.drawRipple(ctx, 300, 168, 18 + (p - 0.36) * 90, "251,146,60", 1 - (p - 0.36) * 1.4, 2.5);
        }
      }
      return;
    }

    // ==================== 2. 成为 (becoming — 6) ====================
    if (dir === "成为") {
      if (en === "become") {
        // Smooth continuous gradient transition from gray -> warm gold
        const t = eng.easeInOutSine(eng.clamp01(p * 1.25));
        eng.drawFlame(300, 168 + bob, 0.9 + t * 0.14, 0.9 + t * 0.14, 1, { color: t > 0.5 ? "gold" : "gray", mood: t > 0.5 ? "happy" : "calm" });
        P.drawTimeline(ctx, 232, t, 300, t > 0.5 ? 1 : 0);
      } else if (en === "get (adj)") {
        // Thermometer rises rapidly on right; flame heats up, swells & emits lively steam bubbles
        const heat = eng.easeOutCubic(eng.clamp01(p * 1.3));
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(426, 92, 18, 108, 9); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(429, 196 - heat * 92, 12, heat * 92, 6); ctx.fill();
        ctx.beginPath(); ctx.arc(435, 196, 13, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(285, 168, 0.9 + heat * 0.18, 0.9 + heat * 0.18, 1, { mood: heat > 0.55 ? "surprised" : "normal" });
        if (heat > 0.5) {
          for (let i = 0; i < 3; i++) {
            ctx.strokeStyle = "rgba(251,146,60,0.7)"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(265 + i * 20, 122 - ((eng.t * 36 + i * 16) % 36), 5, 0, Math.PI * 2); ctx.stroke();
          }
        }
      } else if (en === "grow (adj)") {
        // Slow spinning clock + concentric growth rings as tiny flame matures tall & bright
        P.drawClock(ctx, 472, 74, 22, p * Math.PI * 5, false);
        const sc = 0.55 + prog * 0.65;
        P.drawRipple(ctx, 300, 176, 30 + prog * 45, "253,224,71", 0.4, 2);
        eng.drawFlame(300, 182 - prog * 18, sc, sc, 1, { color: prog > 0.7 ? "gold" : "orange", mood: "happy" });
      } else if (en === "turn (adj)") {
        // Sudden frost flash sweeps across -> flame abruptly turns icy blue
        const snap = p > 0.38;
        if (p > 0.34 && p < 0.5) {
          ctx.fillStyle = "rgba(186,230,253,0.28)"; ctx.fillRect(0, 0, 600, 206);
        }
        eng.drawFlame(300, 168 + bob * 0.4, 0.98, 0.98, 1, { color: snap ? "blue" : "orange", mood: snap ? "surprised" : "happy" });
        if (snap) P.drawRipple(ctx, 300, 164, 24 + (p - 0.38) * 90, "56,189,248", 1 - (p - 0.38) * 1.5, 2.5);
      } else if (en === "come to be") {
        // 4 drifting stars spiral naturally together to evolve into a warm flame
        const g = eng.easeInOutSine(eng.clamp01(p * 1.2));
        for (let i = 0; i < 4; i++) {
          const a = i * (Math.PI / 2) + g * Math.PI * 1.5;
          const r = (1 - g) * 95;
          if (g < 0.92) P.drawStar(ctx, 300 + Math.cos(a) * r, 164 + Math.sin(a) * r * 0.65, 10, eng.t * 2, "#fde047", 1 - g * 0.3);
        }
        if (g > 0.35) eng.drawFlame(300, 168 + bob, g, g, g, { color: "gold", mood: "happy" });
      } else {
        // end up — Aims for top green star, bounces off angled bumper, unexpectedly lands beside golden star
        P.drawStar(ctx, 300, 74, 14, eng.t, "#4ade80", 0.55, true);
        // Angled bumper at (300, 118)
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(278, 128); ctx.lineTo(324, 108); ctx.stroke();
        P.drawStar(ctx, 445, 178, 18, eng.t * 1.5, "#fde047", 1);
        let fx, fy;
        if (p < 0.42) {
          const u = p / 0.42;
          fx = 155 + u * 145; fy = 172 - Math.sin(u * Math.PI * 0.5) * 52;
        } else {
          const u = eng.easeOutCubic((p - 0.42) / 0.58);
          fx = 300 + u * 115; fy = 120 + u * u * 52;
        }
        eng.drawFlame(fx, fy, 0.88, 0.88, 1, { mood: p > 0.42 ? "surprised" : "happy", lookX: 2.5 });
      }
      return;
    }

    // ==================== 3. 增加 (increase — 6) ====================
    if (dir === "增加") {
      if (en === "increase") {
        // 3 green bars step upward cleanly with rising arrow
        [0, 1, 2].forEach((i) => {
          const h = (32 + i * 28) * eng.clamp01(prog * 1.4 - i * 0.15) + 12;
          ctx.fillStyle = ["#4ade80", "#22c55e", "#16a34a"][i];
          ctx.beginPath(); ctx.roundRect(205 + i * 68, 206 - h, 46, h, 6); ctx.fill();
        });
      } else if (en === "rise") {
        // Horizontal platform steadily elevates flame straight upward
        const lift = prog * 76;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(240, 196 - lift, 120, 10, 5); ctx.fill();
        eng.drawFlame(300, 168 - lift, 0.94, 0.94, 1, { mood: "happy" });
      } else if (en === "grow") {
        // Organic sprouting plant + flame growing organically larger together
        const sc = 0.55 + prog * 0.65;
        ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(200, 206); ctx.quadraticCurveTo(196, 206 - prog * 55, 206, 206 - prog * 88); ctx.stroke();
        ctx.fillStyle = "#4ade80";
        ctx.beginPath(); ctx.ellipse(216, 206 - prog * 68, 14 * prog, 7 * prog, -0.4, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(345, 182 - prog * 18, sc, sc, 1, { mood: "happy" });
      } else if (en === "expand") {
        // Concentric boundary expands outward in all 4 directions with 4 radial arrows
        const r = 24 + prog * 68;
        ctx.fillStyle = "rgba(56,189,248,0.14)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 152, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
          const x1 = 300 + Math.cos(a) * (r - 12), y1 = 152 + Math.sin(a) * (r - 12);
          const x2 = 300 + Math.cos(a) * (r + 12), y2 = 152 + Math.sin(a) * (r + 12);
          ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        });
        eng.drawFlame(300, 158, 0.72, 0.72, 1, { mood: "happy" });
      } else if (en === "mount") {
        // Heavy crimson/amber slabs pile up one by one into a tense towering stack
        for (let i = 0; i < 5; i++) {
          const bp = eng.easeOutCubic(eng.clamp01((p - i * 0.14) / 0.22));
          if (bp > 0) {
            const ty = 186 - i * 22;
            ctx.fillStyle = i >= 3 ? "#ef4444" : "#f59e0b";
            ctx.beginPath(); ctx.roundRect(245, ty - (1 - bp) * 65, 110, 18, 4); ctx.fill();
          }
        }
      } else {
        // go up — Stepped zigzag line chart climbing cheerfully upward
        const pts = [[120, 192], [210, 166], [300, 174], [390, 126], [480, 90]];
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
        const seg = prog * (pts.length - 1);
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          if (seg >= i) ctx.lineTo(pts[i][0], pts[i][1]);
          else if (seg > i - 1) {
            const f = seg - (i - 1);
            ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f);
          }
        }
        ctx.stroke();
      }
      return;
    }

    // ==================== 4. 减少 (decrease — 6) ====================
    if (dir === "减少") {
      if (en === "decrease") {
        [0, 1, 2].forEach((i) => {
          const h = Math.max(14, (118 - i * 20) * (1 - prog * 0.72));
          ctx.fillStyle = "#f97316";
          ctx.beginPath(); ctx.roundRect(205 + i * 68, 206 - h, 46, h, 6); ctx.fill();
        });
      } else if (en === "fall") {
        // Abrupt steep vertical plunge from high ledge to floor
        const drop = Math.pow(eng.clamp01(p * 1.45), 2);
        const y = 74 + drop * 116;
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(272, y - 16, 56, 32, 8); ctx.fill();
        if (drop >= 0.98) P.drawRipple(ctx, 300, 198, 18 + (p - 0.65) * 140, "239,68,68", 1 - (p - 0.65) * 2.5, 2.5);
      } else if (en === "decline (in amount)") {
        // Gentle long downward slope; orb rolls steadily downhill
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(115, 96); ctx.lineTo(485, 198); ctx.stroke();
        const x = 125 + prog * 345, y = 94 + prog * 96;
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(x, y - 12, 14, 0, Math.PI * 2); ctx.fill();
      } else if (en === "shrink") {
        // Inward-squeezing dashed compression frame shrinks box & flame down tiny
        const sc = 1.18 - prog * 0.68;
        const box = 110 * sc;
        ctx.strokeStyle = "#a78bfa"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
        ctx.strokeRect(300 - box / 2, 162 - box / 2, box, box); ctx.setLineDash([]);
        eng.drawFlame(300, 168 + prog * 10, sc, sc, 1, { mood: "tense" });
      } else if (en === "diminish") {
        // Outer golden radiance rings fade & narrow one by one as flame dims softly
        const glow = Math.max(0.18, 1 - prog * 0.78);
        P.drawRipple(ctx, 300, 164, 24 + glow * 62, "253,224,71", glow * 0.75, 2.5);
        eng.drawFlame(300, 168, 0.95, 0.95, glow, { color: "gold", mood: "calm" });
      } else {
        // go down — Descending 4-step staircase with flame hopping downward
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = "#475569"; ctx.fillRect(145 + i * 82, 108 + i * 24, 78, 10);
        }
        const x = 184 + prog * 246;
        const stepY = 84 + Math.floor(prog * 3.99) * 24 - Math.abs(Math.sin(prog * Math.PI * 4)) * 16;
        eng.drawFlame(x, stepY, 0.76, 0.76, 1, { mood: "normal", lookX: 2.5 });
      }
      return;
    }

    // ==================== 5. 陷入 (entry into a state — 5) ====================
    if (dir === "陷入") {
      if (en === "fall into") {
        // Walking on ground -> suddenly drops straight into dark purple pit trap
        ctx.fillStyle = "#581c87"; ctx.beginPath(); ctx.ellipse(340, 204, 56, 14, 0, 0, Math.PI * 2); ctx.fill();
        if (p < 0.38) {
          const w = p / 0.38;
          eng.drawFlame(160 + w * 175, 168 + bob * 0.5, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        } else {
          const d = eng.easeOutCubic((p - 0.38) / 0.45);
          eng.drawFlame(340, 168 + d * 42, 0.88, 0.88, Math.max(0.4, 1 - d * 0.5), { mood: "surprised" });
        }
      } else if (en === "lapse into") {
        // Slides helplessly down a dim gray ramp from bright clarity into foggy gray zone
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(155, 118); ctx.lineTo(395, 198); ctx.stroke();
        ctx.fillStyle = "rgba(100,116,139,0.28)"; ctx.beginPath(); ctx.arc(415, 178, 56, 0, Math.PI * 2); ctx.fill();
        const u = eng.easeInOutSine(eng.clamp01(p * 1.15));
        eng.drawFlame(165 + u * 235, 104 + u * 72, 0.88, 0.88, 1, { color: u > 0.55 ? "gray" : "orange", mood: "calm" });
      } else if (en === "sink into") {
        // Heavy slow vertical sinking into thick swirling purple quicksand
        const sink = eng.easeInOutSine(eng.clamp01((p - 0.08) / 0.75));
        eng.drawFlame(300, 148 + sink * 54, 0.94, 0.94, 1, { mood: "tense" });
        ctx.fillStyle = "rgba(88,28,135,0.78)";
        ctx.beginPath(); ctx.ellipse(300, 202, 92, 20, 0, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, 300, 202, 42 + ((eng.t * 28) % 45), "167,139,250", 0.55, 2);
      } else if (en === "get into") {
        // Walks straight into a swirling tangled red knot vortex
        const enter = eng.easeOutCubic(eng.clamp01(p * 1.25));
        eng.drawFlame(165 + enter * 155, 168, 0.9, 0.9, 1, { mood: enter > 0.6 ? "surprised" : "normal", lookX: 2.5 });
        ctx.save(); ctx.translate(335, 166); ctx.rotate(eng.t * 3);
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.6;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath(); ctx.ellipse(0, 0, 48, 22, i * (Math.PI / 3), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      } else {
        // settle into — Hops cozily into a plush curved teal nest/cushion & smiles calmly
        ctx.fillStyle = "#0d9488";
        ctx.beginPath(); ctx.arc(300, 186, 52, 0, Math.PI); ctx.closePath(); ctx.fill();
        const hop = eng.easeOutCubic(eng.clamp01(p * 1.4));
        const x = 165 + hop * 135;
        const y = 168 - Math.sin(hop * Math.PI) * 44 + (hop > 0.9 ? 8 : 0);
        eng.drawFlame(x, y, 0.94, 0.9, 1, { mood: hop > 0.85 ? "calm" : "happy", lookX: hop > 0.85 ? 0 : 2.5 });
      }
      return;
    }

    // ==================== 6. 摆脱 (exit from a state — 5) ====================
    if (en === "snap out of") {
      // Gray sluggish flame -> sudden golden star-flash snap -> jumps awake radiant orange!
      const awake = p > 0.3;
      if (!awake) {
        eng.drawFlame(300, 174, 0.92, 0.84, 0.65, { color: "gray", mood: "calm" });
      } else {
        const bp = eng.clamp01((p - 0.3) / 0.5);
        const jump = Math.sin(bp * Math.PI) * 38;
        eng.drawFlame(300, 168 - jump, 1, 1, 1, { color: "gold", mood: "happy" });
        P.drawStar(ctx, 300, 108, 16 * (1 - bp * 0.4), eng.t * 4, "#fde047", 1 - bp * 0.5);
        P.drawRipple(ctx, 300, 162, 20 + bp * 85, "253,224,71", 1 - bp, 2.8);
      }
    } else if (en === "break out of") {
      // Purple cage bars shatter outward in 4 flying pieces as flame bursts free
      const free = p > 0.3;
      const sp = free ? eng.easeOutCubic((p - 0.3) / 0.55) : 0;
      if (!free) {
        ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 4;
        ctx.strokeRect(256, 114, 88, 90);
        eng.drawFlame(300 + Math.sin(eng.t * 36) * 2, 168, 0.94, 0.94, 1, { mood: "tense" });
      } else {
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([ox, oy]) => {
          ctx.strokeStyle = `rgba(167,139,250,${1 - sp})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(300 + ox * (34 + sp * 75), 160 + oy * (24 + sp * 45));
          ctx.lineTo(300 + ox * (52 + sp * 88), 160 + oy * (36 + sp * 55)); ctx.stroke();
        });
        eng.drawFlame(300, 168 - sp * 18, 1.05, 1.05, 1, { color: "gold", mood: "happy" });
      }
    } else if (en === "emerge from") {
      // Dark shadow wall on left; flame walks steadily out of shadow into bright golden sunlight
      ctx.fillStyle = "rgba(15,23,42,0.85)"; ctx.fillRect(40, 60, 220, 146);
      P.drawSpotlight(ctx, 410, 52, 175, 0.22 * prog, "253,224,71", eng.t);
      const x = 175 + prog * 235;
      eng.drawFlame(x, 168 + bob * 0.5, 0.95, 0.95, 1, { color: x > 265 ? "gold" : "gray", mood: x > 265 ? "happy" : "calm", lookX: 2.5 });
    } else if (en === "grow out of") {
      // Small fixed confining ring stays same size while flame outgrows it & ring drops cleanly off
      const sc = 0.62 + prog * 0.55;
      eng.drawFlame(300, 174 - prog * 14, sc, sc, 1, { mood: "happy" });
      const drop = p > 0.55 ? eng.easeOutCubic((p - 0.55) / 0.4) * 34 : 0;
      ctx.strokeStyle = `rgba(148,163,184,${1 - drop / 45})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(300, 170 + drop, 28, 10, 0, 0, Math.PI * 2); ctx.stroke();
    } else {
      // shake off — Clinging dark droplets flung violently outward as flame shakes side to side
      const shake = p < 0.5 ? Math.sin(p * Math.PI * 10) * 14 : 0;
      const fling = p > 0.28 ? eng.easeOutCubic((p - 0.28) / 0.6) : 0;
      eng.drawFlame(300 + shake, 168, 0.96, 0.96, 1, { mood: p > 0.55 ? "happy" : "tense" });
      [-1.1, -0.4, 0.5, 1.2].forEach((ang, i) => {
        const dist = 26 + fling * 135;
        ctx.fillStyle = `rgba(100,116,139,${1 - fling})`;
        ctx.beginPath(); ctx.arc(300 + Math.cos(ang * 2.2) * dist, 156 + Math.sin(ang * 2.2) * dist * 0.6, 6.5, 0, Math.PI * 2); ctx.fill();
      });
    }
  };
})();
