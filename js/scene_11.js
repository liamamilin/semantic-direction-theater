// Zero-Text 3-Act Mime Scene: #11 作用于物 (Acting on a thing — 33/33 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["作用于物"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (en === "strike" || en === "punch" || en === "chop" || en === "shut" || en === "break") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 7; eng.spawnParticles(320, 162, "#fde047", 24, 4.2); }
      }, 650);
    } else if (en === "kick" || en === "hit" || en === "slap" || en === "crack") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(330, 166, "#fb923c", 18, 3.4); }
      }, 600);
    } else if (en === "unlock" || en === "seal") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 155, "#4ade80", 16, 2.8);
      }, 1100);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["作用于物"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 打击 (striking — 6) ====================
    if (dir === "打击") {
      if (en === "hit") {
        const hit = p > 0.34;
        const lunge = hit ? 0 : Math.sin((p / 0.34) * Math.PI * 0.5) * 65;
        eng.drawFlame(195 + lunge, 168, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
        const push = hit ? eng.easeOutCubic((p - 0.34) / 0.5) * 85 : 0;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(310 + push, 138, 56, 66, 8); ctx.fill();
        if (hit && p < 0.65) P.drawRipple(ctx, 310 + push, 168, 12 + (p - 0.34) * 95, "253,224,71", 1 - (p - 0.34) * 3, 2.5);
      } else if (en === "strike") {
        // Heavy vertical silver hammer/bolt slams straight down onto glowing anvil
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(245, 164, 110, 40, 8); ctx.fill();
        const drop = p < 0.32 ? Math.pow(p / 0.32, 2) : 1;
        ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.roundRect(274, 34 + drop * 102, 52, 28, 6); ctx.fill();
        if (p >= 0.32) {
          const rp = eng.clamp01((p - 0.32) / 0.55);
          P.drawRipple(ctx, 300, 164, 20 + rp * 125, "253,224,71", 1 - rp, 3.5);
        }
      } else if (en === "beat") {
        // Rhythmic 4-beat drumming on a central drum, emitting 4 pulsing sound rings
        eng.drawFlame(175, 168, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        const beatPh = (p * 4) % 1;
        const hitPulse = beatPh < 0.25 ? 1 - beatPh * 4 : 0;
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.roundRect(285, 136 + hitPulse * 6, 84, 68 - hitPulse * 6, 12); ctx.fill();
        ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.ellipse(327, 136 + hitPulse * 6, 42, 10, 0, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, 327, 136, 20 + beatPh * 75, "251,191,36", 1 - beatPh, 2.2);
      } else if (en === "kick") {
        // Low sweeping leg arc launches ball soaring across a high right parabola!
        const kicked = p > 0.28;
        eng.drawFlame(185, 168, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
        if (!kicked) {
          ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(275, 186, 16, 0, Math.PI * 2); ctx.fill();
        } else {
          const fp = eng.clamp01((p - 0.28) / 0.65);
          const bx = 275 + fp * 270, by = 186 - Math.sin(fp * Math.PI * 0.85) * 125;
          ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(bx, by, 16, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `rgba(253,224,71,${1 - fp})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(215, 182, 52, -0.5, 0.4); ctx.stroke();
        }
      } else if (en === "punch") {
        // Wind-up back then explosive straight golden fist rockets into crimson punching bag
        const hit = p > 0.34;
        const fx = hit ? 205 : 205 - Math.sin((p / 0.34) * Math.PI) * 28;
        eng.drawFlame(fx, 168, 0.96, 0.96, 1, { mood: "tense", lookX: 3.5 });
        const fistX = hit ? 240 + eng.easeOutCubic(eng.clamp01((p - 0.34) / 0.2)) * 96 : 230;
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(fistX, 162, 16, 0, Math.PI * 2); ctx.fill();
        const sway = hit ? Math.sin(eng.clamp01((p - 0.34) / 0.6) * Math.PI) * 58 : 0;
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(352 + sway, 118, 48, 84, 14); ctx.fill();
      } else {
        // slap — Flat wide palm sweeps in a crisp side arc slapping target with bright pink ripple
        const hit = p > 0.32;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(320, 134, 54, 70, 10); ctx.fill();
        const arc = eng.easeOutCubic(eng.clamp01(p * 2.2));
        ctx.save(); ctx.translate(250, 164); ctx.rotate(-1.2 + arc * 1.4);
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.roundRect(18, -22, 14, 44, 6); ctx.fill();
        ctx.restore();
        if (hit) P.drawRipple(ctx, 320, 166, 14 + (p - 0.32) * 105, "244,114,182", 1 - (p - 0.32) * 1.6, 2.6);
      }
      return;
    }

    // ==================== 2. 推拉 (push and pull — 6) ====================
    if (dir === "推拉") {
      if (en === "push") {
        const slide = prog * 175;
        eng.drawFlame(175 + slide, 168, 1.0, 0.92, 1, { mood: "tense", lookX: 3.5 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(210 + slide, 134, 66, 70, 8); ctx.fill();
      } else if (en === "pull") {
        const pull = prog * 155;
        const fx = 235 - pull * 0.45, bx = 385 - pull;
        eng.drawFlame(fx, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(fx + 24, 166); ctx.lineTo(bx, 166); ctx.stroke();
        ctx.fillStyle = "#a78bfa"; ctx.beginPath(); ctx.roundRect(bx, 138, 64, 66, 8); ctx.fill();
      } else if (en === "press") {
        // Large red button on floor pressed straight down from above until it clicks bright green!
        const down = eng.easeInOutSine(eng.clamp01(p * 1.4));
        const btnH = 26 - down * 18;
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(240, 192, 120, 14, 5); ctx.fill();
        ctx.fillStyle = down > 0.8 ? "#4ade80" : "#ef4444";
        ctx.beginPath(); ctx.roundRect(262, 192 - btnH, 76, btnH, [10, 10, 2, 2]); ctx.fill();
        eng.drawFlame(300, 136 + down * 18, 0.96, 0.92, 1, { mood: down > 0.8 ? "happy" : "tense" });
      } else if (en === "lift") {
        // Flame hoists a heavy golden crate straight upward overhead!
        const lift = eng.easeOutCubic(eng.clamp01(p * 1.25)) * 78;
        eng.drawFlame(300, 174, 1.0, 0.94, 1, { mood: lift > 55 ? "happy" : "tense" });
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(256, 134 - lift, 88, 44, 8); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.strokeRect(256, 134 - lift, 88, 44);
      } else if (en === "drag") {
        // Heavy rough gray boulder scraped sluggishly along floor behind leaning flame, kicking up dust
        const slow = eng.clamp01(p * 0.95);
        const fx = 245 + slow * 175, rx = fx - 120;
        eng.drawFlame(fx, 172, 1.05, 0.86, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(fx - 22, 180); ctx.lineTo(rx + 28, 186); ctx.stroke();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(rx - 28, 156, 56, 48, 12); ctx.fill();
        // Friction sparks under boulder
        ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(rx - 24, 202, 4 + Math.sin(eng.t * 20) * 2, 0, Math.PI * 2); ctx.fill();
      } else {
        // draw — Smooth graceful red stage curtain glides wide open horizontally revealing starry gold
        const open = eng.easeInOutSine(eng.clamp01(p * 1.25));
        P.drawStar(ctx, 300, 146, 28, eng.t * 1.2, "#fde047", open);
        ctx.fillStyle = "#991b1b";
        ctx.fillRect(90, 62, (1 - open) * 210 + 18, 144);
        ctx.fillRect(510 - ((1 - open) * 210 + 18), 62, (1 - open) * 210 + 18, 144);
      }
      return;
    }

    // ==================== 3. 持握 (grip — 5) ====================
    if (dir === "持握") {
      if (en === "hold (in the hand)") {
        eng.drawFlame(272, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(328, 162 + bob, 16, 0, Math.PI * 2); ctx.fill();
      } else if (en === "grip") {
        // Twin steel-blue curved jaws clamp tightly onto a central silver rod without slipping
        const clamp = eng.easeOutCubic(eng.clamp01(p * 1.6));
        const d = (1 - clamp) * 42;
        ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.roundRect(288, 96, 24, 108, 8); ctx.fill();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 7; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(286 - d, 152, 34, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
        ctx.beginPath(); ctx.arc(314 + d, 152, 34, -Math.PI * 0.35, Math.PI * 0.35); ctx.stroke();
      } else if (en === "grasp (in the hand)") {
        // 4 open radiating pincer petals snap swiftly shut around a passing golden star
        const close = eng.easeOutBack(eng.clamp01(p * 1.5));
        P.drawStar(ctx, 300, 156, 18, eng.t * 2, "#fde047", 1);
        for (let i = 0; i < 4; i++) {
          const a = i * (Math.PI / 2) + Math.PI / 4;
          const r = 68 - close * 38;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(300 + Math.cos(a) * r, 156 + Math.sin(a) * r, 10, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "clutch") {
        // Stormy wind lashes across; trembling flame clutches bright crimson gem tightly against chest
        P.drawRain(ctx, eng.t, 40, 560, 10, 202, "rgba(148,163,184,0.45)", 18, -22);
        const shiv = Math.sin(eng.t * 32) * 2;
        eng.drawFlame(300 + shiv, 170, 0.95, 0.95, 1, { mood: "tense" });
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath(); ctx.moveTo(300 + shiv, 154); ctx.lineTo(314 + shiv, 168); ctx.lineTo(300 + shiv, 182); ctx.lineTo(286 + shiv, 168); ctx.closePath(); ctx.fill();
      } else {
        // seize hold of — Fast fleeing red orb darting right gets abruptly intercepted & locked by lunging flame!
        const caught = p > 0.42;
        const ox = caught ? 360 : 180 + (p / 0.42) * 180;
        const fx = caught ? 335 : 135 + eng.easeOutCubic(p / 0.42) * 200;
        eng.drawFlame(fx, 168, 0.96, 0.92, 1, { mood: "tense", lookX: 3.5 });
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(ox, 164, 14, 0, Math.PI * 2); ctx.fill();
        if (caught) P.drawRipple(ctx, 360, 164, 18 + (p - 0.42) * 75, "253,224,71", 1 - (p - 0.42) * 1.6, 2.5);
      }
      return;
    }

    // ==================== 4. 切断 (severing — 6) ====================
    if (dir === "切断") {
      if (en === "cut") {
        // Crisp silver blade glides smoothly across dividing a blue bar cleanly in two
        const cut = p > 0.45;
        const sep = cut ? eng.easeOutCubic((p - 0.45) / 0.45) * 34 : 0;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.roundRect(232 - sep, 150, 68, 40, 6); ctx.fill();
        ctx.beginPath(); ctx.roundRect(300 + sep, 150, 68, 40, 6); ctx.fill();
        if (p < 0.55) {
          ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(300, 96 + p * 195); ctx.lineTo(300, 128 + p * 195); ctx.stroke();
        }
      } else if (en === "break") {
        // Rigid brown wooden rod bends under pressure then snaps sharply into 2 angled halves!
        const snapped = p > 0.42;
        if (!snapped) {
          const bend = (p / 0.42) * 24;
          ctx.strokeStyle = "#d97706"; ctx.lineWidth = 10; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(190, 168); ctx.quadraticCurveTo(300, 168 - bend, 410, 168); ctx.stroke();
        } else {
          const sp = eng.easeOutCubic((p - 0.42) / 0.5);
          ctx.strokeStyle = "#d97706"; ctx.lineWidth = 10; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(185 - sp * 20, 174); ctx.lineTo(290 - sp * 14, 150 - sp * 18); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(415 + sp * 20, 174); ctx.lineTo(310 + sp * 14, 150 - sp * 18); ctx.stroke();
        }
      } else if (en === "tear") {
        // White paper sheet rips apart along a jagged fibrous center seam
        const rip = eng.easeOutCubic(eng.clamp01(p * 1.35)) * 46;
        ctx.fillStyle = "#f1f5f9";
        // Left jagged sheet
        ctx.beginPath();
        ctx.moveTo(235 - rip, 118); ctx.lineTo(300 - rip, 118); ctx.lineTo(294 - rip, 144); ctx.lineTo(304 - rip, 168); ctx.lineTo(295 - rip, 198); ctx.lineTo(235 - rip, 198);
        ctx.closePath(); ctx.fill();
        // Right jagged sheet
        ctx.beginPath();
        ctx.moveTo(365 + rip, 118); ctx.lineTo(304 + rip, 118); ctx.lineTo(298 + rip, 144); ctx.lineTo(308 + rip, 168); ctx.lineTo(299 + rip, 198); ctx.lineTo(365 + rip, 198);
        ctx.closePath(); ctx.fill();
      } else if (en === "split") {
        // Wedge drops into vertical grain of a log, splitting it symmetrically left & right
        const wedge = eng.easeOutCubic(eng.clamp01(p * 1.4));
        const sep = wedge * 44;
        ctx.fillStyle = "#92400e";
        ctx.beginPath(); ctx.roundRect(262 - sep, 128, 38, 76, 6); ctx.fill();
        ctx.beginPath(); ctx.roundRect(300 + sep, 128, 38, 76, 6); ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath(); ctx.moveTo(286, 72 + wedge * 64); ctx.lineTo(314, 72 + wedge * 64); ctx.lineTo(300, 108 + wedge * 64); ctx.closePath(); ctx.fill();
      } else if (en === "crack") {
        // Solid cyan tile stays whole in place while a sharp crimson jagged fracture spreads down it
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(245, 116, 110, 88, 10); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(302, 116);
        if (prog > 0.25) ctx.lineTo(290, 142);
        if (prog > 0.5) ctx.lineTo(314, 166);
        if (prog > 0.75) ctx.lineTo(296, 202);
        ctx.stroke();
      } else {
        // chop — Heavy silver axe swings vertically downward chopping block cleanly in half!
        const hit = p > 0.34;
        const rot = hit ? 0 : -1.1 + (p / 0.34) * 1.1;
        const sep = hit ? eng.easeOutCubic((p - 0.34) / 0.5) * 42 : 0;
        ctx.fillStyle = "#fb923c";
        ctx.beginPath(); ctx.roundRect(258 - sep, 152, 42, 50, 6); ctx.fill();
        ctx.beginPath(); ctx.roundRect(300 + sep, 152, 42, 50, 6); ctx.fill();
        ctx.save(); ctx.translate(385, 170); ctx.rotate(rot);
        ctx.fillStyle = "#92400e"; ctx.fillRect(-85, -5, 85, 10);
        ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.roundRect(-98, -22, 26, 44, 5); ctx.fill();
        ctx.restore();
      }
      return;
    }

    // ==================== 5. 开合 (opening and closing — 5) ====================
    if (dir === "开合") {
      if (en === "open") {
        // Double doors glide smoothly wide open revealing radiant golden chamber
        const gap = prog * 74;
        P.drawSpotlight(ctx, 300, 60, 160, 0.22 * prog, "253,224,71", eng.t);
        eng.drawFlame(300, 168 + bob * 0.4, 0.9, 0.9, prog, { color: "gold", mood: "happy" });
        ctx.fillStyle = "#3b82f6";
        ctx.fillRect(226 - gap, 96, 74, 110);
        ctx.fillRect(300 + gap, 96, 74, 110);
      } else if (en === "close") {
        // Smooth gentle closing of double doors from open to neatly shut
        const gap = (1 - prog) * 74;
        ctx.fillStyle = "#3b82f6";
        ctx.fillRect(226 - gap, 96, 74, 110);
        ctx.fillRect(300 + gap, 96, 74, 110);
      } else if (en === "shut") {
        // Fast forceful slam of heavy dark-iron doors with shockwave on impact!
        const slam = eng.easeOutCubic(eng.clamp01(p * 2.4));
        const gap = (1 - slam) * 86;
        ctx.fillStyle = "#475569";
        ctx.fillRect(214 - gap, 92, 86, 114);
        ctx.fillRect(300 + gap, 92, 86, 114);
        if (slam >= 0.98) P.drawRipple(ctx, 300, 150, 16 + (p - 0.42) * 140, "239,68,68", 1 - (p - 0.42) * 1.7, 3);
      } else if (en === "seal") {
        // Closed seam gets stamped with a gleaming golden wax seal locking it airtight
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(216, 102, 168, 102, 10); ctx.fill();
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(300, 102); ctx.lineTo(300, 204); ctx.stroke();
        const stamp = eng.easeOutBack(eng.clamp01((p - 0.2) / 0.45));
        if (stamp > 0) {
          ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(300, 152, 22 * stamp, 0, Math.PI * 2); ctx.fill();
          P.drawStar(ctx, 300, 152, 11 * stamp, 0, "#fde047", 1);
        }
      } else {
        // unlock — Golden key slides into padlock -> shackle pops cleanly upward & turns bright green!
        const open = p > 0.45;
        const lift = open ? eng.easeOutBack((p - 0.45) / 0.3) * 18 : 0;
        ctx.strokeStyle = open ? "#4ade80" : "#94a3b8"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(300, 134 - lift, 22, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = open ? "#22c55e" : "#475569";
        ctx.beginPath(); ctx.roundRect(266, 134, 68, 62, 10); ctx.fill();
        // Key entering from left
        const kx = 145 + eng.easeOutCubic(eng.clamp01(p * 2.2)) * 130;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(kx, 166, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(kx + 8, 163, 28, 6);
      }
      return;
    }

    // ==================== 6. 摄入 (ingestion — 5) ====================
    if (en === "eat") {
      // 3-bite snack bar shrinks bite-by-bite as happy flame munches and grows plumper
      const bites = Math.min(3, Math.floor(p * 3.4));
      eng.drawFlame(240, 168 + bob * 0.4, 0.92 + bites * 0.06, 0.92 + bites * 0.04, 1, { mood: "happy", lookX: 3 });
      for (let i = bites; i < 3; i++) {
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(310 + i * 26, 156, 22, 22, 5); ctx.fill();
      }
    } else if (en === "drink") {
      // Clear glass cup with blue liquid & straw; liquid level drains steadily downward!
      eng.drawFlame(215, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      const level = Math.max(4, 72 * (1 - prog * 0.92));
      ctx.fillStyle = "rgba(56,189,248,0.65)";
      ctx.fillRect(324, 198 - level, 56, level);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(320, 118, 64, 84, [4, 4, 12, 12]); ctx.stroke();
      // Straw bending to flame
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(352, 192); ctx.lineTo(352, 106); ctx.lineTo(255, 146); ctx.stroke();
    } else if (en === "consume") {
      // Formal fuel gauge on left drains 3 energy cells while flame's power halo charges full
      for (let i = 0; i < 3; i++) {
        const spent = p > 0.2 + i * 0.22;
        ctx.fillStyle = spent ? "#334155" : "#38bdf8";
        ctx.beginPath(); ctx.roundRect(130, 114 + i * 28, 52, 20, 4); ctx.fill();
      }
      eng.drawFlame(345, 168 + bob * 0.4, 0.95, 0.95, 1, { color: prog > 0.65 ? "gold" : "orange", mood: "happy" });
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(345, 164, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog); ctx.stroke();
    } else if (en === "swallow") {
      // Whole glowing pearl drops smoothly down a vertical gullet arc right into flame's belly!
      eng.drawFlame(300, 170, 0.98, 0.98, 1, { mood: p < 0.4 ? "surprised" : "happy" });
      const py = 74 + prog * 102;
      if (prog < 0.92) {
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, py, 11, 0, Math.PI * 2); ctx.fill();
      } else {
        P.drawRipple(ctx, 300, 176, 18 + (p - 0.72) * 75, "253,224,71", 1 - (p - 0.72) * 3, 2);
      }
    } else {
      // devour — Vortex suction pulls an entire pile of 5 morsels straight into wide-mouthed hungry flame!
      const eaten = Math.min(5, Math.floor(p * 6.5));
      eng.drawFlame(225, 168, 1.0 + eaten * 0.05, 1.0 + eaten * 0.04, 1, { mood: "surprised", lookX: 3.5 });
      for (let i = eaten; i < 5; i++) {
        const pull = eng.clamp01(p * 2.5 - i * 0.25);
        const mx = 365 + (i % 3) * 28 - pull * 125;
        const my = 180 - Math.floor(i / 3) * 24 - Math.sin(pull * Math.PI) * 18;
        ctx.fillStyle = ["#fbbf24", "#fb923c", "#4ade80", "#f472b6", "#38bdf8"][i];
        ctx.beginPath(); ctx.arc(mx, my, 10, 0, Math.PI * 2); ctx.fill();
      }
    }
  };
})();
