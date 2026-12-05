// Zero-Text 3-Act Mime Scene: #16 组成 (Composition — 21/21 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["组成"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (en === "be formed of" || en === "be part of" || en === "pertain to") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 160, "#fde047", 18, 3.0);
      }, 950);
    } else if (en === "concern") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 3.5; eng.spawnParticles(405, 148, "#fbbf24", 14, 2.8); }
      }, 700);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 12, 2.2);
    }
  };

  window.SCENE_RENDERERS["组成"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 构成 (composition — 5 bespoke forms) ====================
    if (dir === "构成") {
      if (en === "consist of") {
        // Whole glowing shell opens cleanly to reveal all 3 indispensable core orbs inside
        const open = eng.easeInOutSine(eng.clamp01(p * 1.35));
        ctx.strokeStyle = "rgba(56,189,248,0.85)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 158, 62, Math.PI * 0.15 + open * 0.35, Math.PI * 1.85 - open * 0.35); ctx.stroke();
        const cols = ["#38bdf8", "#4ade80", "#fbbf24"];
        cols.forEach((c, i) => {
          const a = -Math.PI / 2 + i * (Math.PI * 2 / 3);
          const r = 10 + open * 24;
          ctx.fillStyle = c;
          ctx.beginPath(); ctx.arc(300 + Math.cos(a) * r, 158 + Math.sin(a) * r, 14, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "be composed of") {
        // Molecular / musical lattice: 5 ordered nodes connect into symmetric crystal structure
        const pts = [[300, 108], [242, 148], [358, 148], [262, 198], [338, 198]];
        ctx.strokeStyle = `rgba(167,139,250,${prog * 0.85})`; ctx.lineWidth = 2.5;
        pts.forEach(([x, y], i) => {
          const [nx, ny] = pts[(i + 1) % pts.length];
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (nx - x) * prog, y + (ny - y) * prog); ctx.stroke();
        });
        pts.forEach(([x, y], i) => {
          const s = eng.easeOutBack(eng.clamp01((p - i * 0.08) / 0.35));
          ctx.fillStyle = i % 2 === 0 ? "#a78bfa" : "#38bdf8";
          ctx.beginPath(); ctx.arc(x, y, 11 * s, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "be made up of") {
        // Proportional LEGO-style blocks fly in from left/right/top & snap into 1 colorful bar
        const d = (1 - prog) * 95;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(195 - d, 134, 82, 54, 8); ctx.fill();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(281, 134 - d * 0.7, 56, 54, 8); ctx.fill();
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(341 + d, 134, 64, 54, 8); ctx.fill();
        if (prog > 0.9) P.drawRipple(ctx, 300, 161, 45 + (p - 0.72) * 140, "253,224,71", 1 - prog * 0.5, 2);
      } else if (en === "be formed of") {
        // Raw glowing clay droplets drop into a vertical press mold and forge a solid golden emblem
        const press = eng.easeInOutSine(eng.clamp01((p - 0.15) / 0.45));
        const forged = p > 0.62;
        if (!forged) {
          for (let i = 0; i < 6; i++) {
            const dx = 270 + (i % 3) * 30, dy = 152 + Math.floor(i / 3) * 20;
            ctx.fillStyle = "#fb923c";
            ctx.beginPath(); ctx.arc(dx + (300 - dx) * press, dy + (162 - dy) * press, 11 - press * 2, 0, Math.PI * 2); ctx.fill();
          }
          // Upper & lower press plates
          ctx.fillStyle = "#64748b";
          ctx.fillRect(245, 92 + press * 34, 110, 12);
          ctx.fillRect(245, 206 - press * 22, 110, 12);
        } else {
          const pop = eng.easeOutBack(eng.clamp01((p - 0.62) / 0.3));
          P.drawStar(ctx, 300, 160, 34 * pop, eng.t * 0.8, "#fde047", 1);
          P.drawRipple(ctx, 300, 160, 30 + (p - 0.62) * 160, "253,224,71", 1 - (p - 0.62) * 2.4, 2.5);
        }
      } else {
        // comprise — Crisp formal golden frame closes smoothly around 4 distinct gems as one complete set
        const pad = 42 - prog * 26;
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.roundRect(216 - pad, 112 - pad * 0.6, 168 + pad * 2, 96 + pad * 1.2, 14); ctx.stroke();
        const cols = ["#38bdf8", "#4ade80", "#f472b6", "#a78bfa"];
        [248, 283, 317, 352].forEach((x, i) => {
          ctx.fillStyle = cols[i];
          ctx.beginPath(); ctx.roundRect(x - 12, 146, 24, 28, 6); ctx.fill();
        });
      }
      return;
    }

    // ==================== 2. 包含 (inclusion — 6 bespoke forms) ====================
    if (dir === "包含") {
      if (en === "include") {
        // Large circle already holds 2 items; 1 highlighted example item slides in (non-exhaustive)
        ctx.fillStyle = "rgba(34,197,94,0.1)"; ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(280, 160, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#64748b";
        ctx.beginPath(); ctx.arc(255, 148, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(265, 178, 10, 0, Math.PI * 2); ctx.fill();
        // Sliding spotlight example orb
        const nx = 440 - prog * 136;
        P.drawStar(ctx, nx, 156, 14, eng.t * 2, "#fde047", 1);
      } else if (en === "contain") {
        // Transparent glass beaker holding sloshing liquid + 3 floating bubbles inside
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(252, 98, 96, 106, [4, 4, 18, 18]); ctx.stroke();
        const level = 198 - prog * 68;
        ctx.fillStyle = "rgba(56,189,248,0.42)";
        ctx.beginPath(); ctx.moveTo(255, level);
        for (let x = 255; x <= 345; x += 10) ctx.lineTo(x, level + Math.sin(x * 0.1 + eng.t * 6) * 3.5);
        ctx.lineTo(345, 200); ctx.lineTo(255, 200); ctx.closePath(); ctx.fill();
        [278, 302, 324].forEach((bx, i) => {
          ctx.fillStyle = "#e0f2fe";
          ctx.beginPath(); ctx.arc(bx, 186 - ((eng.t * 26 + i * 22) % 45), 4.5, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "embrace") {
        // Two warm glowing curved arms sweep inward to warmly hug 3 varied orbs
        const hug = eng.easeInOutSine(eng.clamp01(p * 1.25));
        const spread = (1 - hug) * 58;
        [272, 300, 328].forEach((x, i) => {
          ctx.fillStyle = ["#fde047", "#f472b6", "#38bdf8"][i];
          ctx.beginPath(); ctx.arc(x, 160 + (i === 1 ? -10 : 8), 11, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(285 - spread, 160, 56, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
        ctx.beginPath(); ctx.arc(315 + spread, 160, 56, -Math.PI * 0.35, Math.PI * 0.35); ctx.stroke();
      } else if (en === "encompass") {
        // Panoramic radar ring expands 360° sweeping across 5 scattered landmarks
        const r = 18 + prog * 88;
        ctx.fillStyle = "rgba(16,185,129,0.1)"; ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(300, 158, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const dots = [[245, 118], [358, 124], [235, 182], [362, 184], [300, 102]];
        dots.forEach(([dx, dy]) => {
          const inside = Math.hypot(dx - 300, dy - 158) <= r;
          ctx.fillStyle = inside ? "#fde047" : "#475569";
          ctx.beginPath(); ctx.arc(dx, dy, inside ? 8 : 5.5, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "take in") {
        // Welcoming portal arch pulls 3 drifting outside orbs smoothly inside
        P.drawArchPortal(ctx, 260, 204, 58, eng.t, "56,189,248");
        [0, 1, 2].forEach((i) => {
          const ip = eng.easeInOutSine(eng.clamp01((p - i * 0.14) / 0.55));
          const ox = 465 - ip * 205;
          const oy = 132 + i * 26 + Math.sin(ip * Math.PI) * -18;
          ctx.fillStyle = ["#fde047", "#4ade80", "#f472b6"][i];
          ctx.beginPath(); ctx.arc(ox, oy, 9.5, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // incorporate — Rotating gear machine accepts a new glowing module & spins together as one
        const docked = p > 0.55;
        ctx.save(); ctx.translate(275, 158); ctx.rotate(eng.t * 1.4);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 34, Math.sin(a) * 34); ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); ctx.stroke();
        }
        ctx.restore();
        const mx = docked ? 334 : 460 - eng.easeOutCubic(p / 0.55) * 126;
        ctx.save(); ctx.translate(mx, 158); ctx.rotate(docked ? -eng.t * 2.1 : 0);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = i * Math.PI / 2;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18); ctx.lineTo(Math.cos(a) * 26, Math.sin(a) * 26); ctx.stroke();
        }
        ctx.restore();
      }
      return;
    }

    // ==================== 3. 属于 (membership — 4 bespoke forms) ====================
    if (dir === "属于") {
      if (en === "belong to") {
        // Ownership tether locks golden flame directly to matching golden crest host
        ctx.fillStyle = "rgba(251,191,36,0.14)"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(405, 158, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 405, 158, 22, eng.t * 0.8, "#fde047", 1);
        eng.drawFlame(195, 168 + bob, 0.88, 0.88, 1, { color: "gold", mood: "happy", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(230, 162); ctx.lineTo(230 + prog * 123, 162); ctx.stroke();
      } else if (en === "be part of") {
        // Large glowing pie missing a 90° wedge; flame-wedge slides snugly in to complete the whole
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.moveTo(300, 158); ctx.arc(300, 158, 56, Math.PI * 0.5, Math.PI * 2); ctx.closePath(); ctx.fill();
        const gap = (1 - prog) * 72;
        ctx.fillStyle = "#fb923c";
        ctx.beginPath(); ctx.moveTo(300 + gap, 158 + gap * 0.5); ctx.arc(300 + gap, 158 + gap * 0.5, 56, 0, Math.PI * 0.5); ctx.closePath(); ctx.fill();
        if (prog > 0.92) P.drawRipple(ctx, 300, 158, 60 + (p - 0.72) * 110, "253,224,71", 1 - (p - 0.72) * 3, 2.5);
      } else if (en === "be a member of") {
        // 2x2 club badge grid: 3 existing blue badges + flame enters slot #4 & lights up badge ring
        ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(216, 88, 168, 130, 16); ctx.stroke();
        [[258, 126], [342, 126], [258, 180]].forEach(([x, y]) => {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = "rgba(167,139,250,0.45)"; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.arc(342, 180, 18, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        const fx = 465 - prog * 123, fy = 180 - Math.sin(prog * Math.PI) * 36;
        eng.drawFlame(fx, fy + 6, 0.52, 0.52, 1, { mood: "happy", lookX: -2 });
      } else {
        // fall within — Two luminous boundary rails descend; flame lands squarely inside the green zone
        const railDrop = eng.easeOutCubic(eng.clamp01(p * 1.6));
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(210, 70); ctx.lineTo(210, 70 + railDrop * 136); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(390, 70); ctx.lineTo(390, 70 + railDrop * 136); ctx.stroke();
        ctx.fillStyle = "rgba(74,222,128,0.1)"; ctx.fillRect(210, 70, 180, railDrop * 136);
        const y = 70 + eng.easeOutBack(eng.clamp01((p - 0.15) / 0.55)) * 98;
        eng.drawFlame(300, y, 0.9, 0.9, 1, { mood: "happy" });
      }
      return;
    }

    // ==================== 4. 关涉 (concern — 6 bespoke forms) ====================
    if (en === "concern") {
      // Event pulse on left hits flame on right -> alert halo pops, flame turns sharply with care
      const hit = p > 0.38;
      P.drawStar(ctx, 185, 160, 18, eng.t * 2, "#f43f5e", 1);
      const rp = eng.clamp01(p * 1.6);
      P.drawRipple(ctx, 185, 160, 20 + rp * 210, "244,63,94", 1 - rp, 2.8);
      eng.drawFlame(405, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: hit ? "surprised" : "calm", lookX: hit ? -3.5 : 0 });
      if (hit) P.drawRipple(ctx, 405, 148, 22 + (p - 0.38) * 60, "251,191,36", 1 - (p - 0.38) * 1.4, 2.5);
    } else if (en === "relate to") {
      // Dual-way luminous bridge with glowing signal orbs shuttling back and forth between A & B
      eng.drawFlame(175, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(425, 168 + bob * 0.4, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2.5 });
      ctx.strokeStyle = "rgba(56,189,248,0.6)"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(212, 152); ctx.quadraticCurveTo(300, 114, 388, 152); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(388, 174); ctx.quadraticCurveTo(300, 206, 212, 174); ctx.stroke();
      const s = (eng.t * 0.9) % 1;
      const x1 = 212 + s * 176, y1 = 152 - Math.sin(s * Math.PI) * 20;
      const x2 = 388 - s * 176, y2 = 174 + Math.sin(s * Math.PI) * 16;
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x1, y1, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x2, y2, 5.5, 0, Math.PI * 2); ctx.fill();
    } else if (en === "be about") {
      // Open spotlight stage frame projecting the central subject flame directly in focus
      P.drawSpotlight(ctx, 300, 36, 170, 0.25 * prog, "253,224,71", eng.t);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(218, 86, 164, 120, 14); ctx.stroke();
      eng.drawFlame(300, 164 + bob, 0.98 * prog, 0.98 * prog, prog, { mood: "happy" });
    } else if (en === "involve") {
      // Two interlocking spinning gears pull a bystander flame right into the moving mechanism
      const pull = eng.easeInOutSine(eng.clamp01(p * 1.25));
      [230, 315].forEach((gx, idx) => {
        ctx.save(); ctx.translate(gx, 160); ctx.rotate(eng.t * (idx === 0 ? 1.8 : -1.8));
        ctx.strokeStyle = idx === 0 ? "#38bdf8" : "#a78bfa"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30); ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42); ctx.stroke();
        }
        ctx.restore();
      });
      eng.drawFlame(445 - pull * 130, 168 + Math.sin(eng.t * 8) * (pull * 4), 0.85, 0.85, 1, { mood: pull > 0.6 ? "surprised" : "normal", lookX: -2.5 });
    } else if (en === "have to do with") {
      // Casual subtle dashed thread connects two separate characters; tugging left gently nudges right
      const tug = Math.sin(p * Math.PI * 3) * 10;
      eng.drawFlame(185 + tug, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(415 + tug * 0.6, 168 + bob * 0.4, 0.88, 0.88, 1, { color: "blue", mood: "normal", lookX: -2.5 });
      ctx.strokeStyle = "rgba(253,224,71,0.75)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(222 + tug, 162); ctx.lineTo(378 + tug * 0.6, 162); ctx.stroke(); ctx.setLineDash([]);
    } else {
      // pertain to — Formal legal shield fires a crisp precision laser locking onto exact target bullseye
      ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#60a5fa"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(145, 126, 64, 68, 10); ctx.fill(); ctx.stroke();
      // Target bullseye on right
      [34, 22, 10].forEach((r, i) => {
        ctx.strokeStyle = i === 2 ? "#fde047" : "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(425, 160, r, 0, Math.PI * 2); ctx.stroke();
      });
      // Crisp straight laser beam locking onto bullseye
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(212, 160); ctx.lineTo(212 + prog * 213, 160); ctx.stroke();
      if (prog > 0.9) P.drawStar(ctx, 425, 160, 16, eng.t * 3, "#fde047", 1);
    }
  };
})();
