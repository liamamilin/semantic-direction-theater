// Zero-Text 3-Act Mime Scene: #10 施为 (Performance — 36/36 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["施为"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "tackle" || en === "work at" || en === "gear up") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(330, 160, "#fde047", 20, 3.5); }
      }, 900);
    } else if (en === "perform" || en === "practice") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(340, 145, "#4ade80", 18, 3.0);
      }, 1300);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["施为"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 施行 (performance — 5) ====================
    if (dir === "施行") {
      if (en === "do") {
        // Direct golden action pulse flips a blue task tile to green done
        eng.drawFlame(210, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        const done = p > 0.48;
        ctx.fillStyle = done ? "#22c55e" : "#38bdf8";
        ctx.beginPath(); ctx.roundRect(330, 138, 64, 64, 10); ctx.fill();
        if (done) P.drawStar(ctx, 362, 170, 16, eng.t * 2, "#fde047", 1);
      } else if (en === "perform") {
        // Center spotlight podium; flame leaps gracefully on stage as 3 festive stars bloom
        P.drawSpotlight(ctx, 300, 36, 175, 0.25, "253,224,71", eng.t);
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(225, 192, 150, 14, 6); ctx.fill();
        const leap = Math.abs(Math.sin(p * Math.PI * 2.5)) * 28;
        eng.drawFlame(300, 164 - leap, 0.96, 0.96, 1, { color: "gold", mood: "happy" });
        if (p > 0.45) {
          [190, 300, 410].forEach((sx, i) => P.drawStar(ctx, sx, 92 + (i === 1 ? -14 : 6), 11, eng.t * 2 + i, "#f472b6", 0.9));
        }
      } else if (en === "carry out") {
        // Left blueprint card (3 slots) translates step-by-step into 3 solid built blocks on right
        ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2;
        ctx.strokeRect(110, 114, 64, 86); ctx.setLineDash([]);
        for (let i = 0; i < 3; i++) {
          const built = p > 0.2 + i * 0.22;
          ctx.fillStyle = built ? "#4ade80" : "#334155";
          ctx.fillRect(122, 126 + i * 24, 40, 14);
          if (built) {
            ctx.fillStyle = "#4ade80";
            ctx.beginPath(); ctx.roundRect(345 + i * 44, 156, 36, 48, 6); ctx.fill();
          }
        }
        eng.drawFlame(255, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      } else if (en === "execute") {
        // Crisp green command beam fires into gear mechanism, spinning it instantly with precision
        const fired = p > 0.3;
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(115, 136, 62, 56, 8); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(180, 164); ctx.lineTo(180 + eng.clamp01(p * 2.5) * 165, 164); ctx.stroke();
        ctx.save(); ctx.translate(390, 164); ctx.rotate(fired ? eng.t * 4.5 : 0);
        ctx.strokeStyle = fired ? "#4ade80" : "#64748b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 28, Math.sin(a) * 28); ctx.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); ctx.stroke();
        }
        ctx.restore();
      } else {
        // conduct — Flame on conductor's stand waves luminous baton; 4 harmonic bars rise & fall in sync
        eng.drawFlame(185, 168 + bob * 0.3, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        const wave = Math.sin(eng.t * 6) * 0.45;
        ctx.save(); ctx.translate(215, 152); ctx.rotate(wave);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(42, -24); ctx.stroke();
        ctx.restore();
        [0, 1, 2, 3].forEach((i) => {
          const h = 36 + Math.abs(Math.sin(eng.t * 4 + i * 0.9)) * 68;
          ctx.fillStyle = ["#38bdf8", "#4ade80", "#fbbf24", "#a78bfa"][i];
          ctx.beginPath(); ctx.roundRect(305 + i * 44, 204 - h, 28, h, 6); ctx.fill();
        });
      }
      return;
    }

    // ==================== 2. 从事 (engagement — 6) ====================
    if (dir === "从事") {
      if (en === "engage in") {
        // Flame steps right into the glowing center of an active spinning ring workshop
        ctx.save(); ctx.translate(345, 158); ctx.rotate(eng.t * 1.5);
        ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([12, 8]); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
        eng.drawFlame(165 + prog * 180, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      } else if (en === "take part in") {
        // 3 blue flames form an open circle; orange flame hops joyfully into the 4th spot
        [[300, 108], [238, 174], [362, 174]].forEach(([x, y]) => {
          eng.drawFlame(x, y + bob * 0.3, 0.65, 0.65, 1, { color: "blue", mood: "happy" });
        });
        const x = 115 + prog * 185, y = 188 - Math.sin(prog * Math.PI) * 32;
        eng.drawFlame(x, y, 0.68, 0.68, 1, { mood: "happy", lookX: 2.5 });
      } else if (en === "go in for") {
        // Enthusiastic dive straight through a bright festive contest hoop
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.ellipse(345, 156, 18, 48, 0, 0, Math.PI * 2); ctx.stroke();
        const x = 135 + prog * 285;
        const y = 166 - Math.sin(prog * Math.PI) * 36;
        eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "practice") {
        // Throws 3 practice orbs at right bullseye: 1st misses low, 2nd closer, 3rd hits dead center!
        eng.drawFlame(155, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        [34, 22, 10].forEach((r, i) => {
          ctx.strokeStyle = i === 2 ? "#ef4444" : "#cbd5e1"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(440, 156, r, 0, Math.PI * 2); ctx.stroke();
        });
        const shots = [{ s: 0.0, ty: 192 }, { s: 0.32, ty: 170 }, { s: 0.64, ty: 156 }];
        shots.forEach((sh, i) => {
          const sp = eng.clamp01((p - sh.s) / 0.3);
          if (sp > 0) {
            const ox = 185 + sp * 255, oy = 158 + (sh.ty - 158) * sp - Math.sin(sp * Math.PI) * 28;
            ctx.fillStyle = i === 2 ? "#4ade80" : "#fbbf24";
            ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2); ctx.fill();
          }
        });
      } else if (en === "pursue (an activity)") {
        // Long starry ascending staircase toward a glowing golden ideal star
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = "#334155"; ctx.fillRect(150 + i * 76, 188 - i * 24, 68, 10);
        }
        P.drawStar(ctx, 455, 86, 18, eng.t * 1.5, "#fde047", 1);
        const x = 175 + prog * 230, y = 166 - prog * 74;
        eng.drawFlame(x, y, 0.82, 0.82, 1, { mood: "happy", lookX: 2.5 });
      } else {
        // work at — Hammering rough gray stone repeatedly until it gleams into a faceted diamond!
        eng.drawFlame(205, 168, 0.92, 0.92, 1, { mood: p > 0.7 ? "happy" : "tense", lookX: 3 });
        if (p < 0.7) {
          const wob = Math.sin(eng.t * 28) * 3;
          ctx.fillStyle = "#64748b";
          ctx.beginPath(); ctx.roundRect(335 + wob, 138, 62, 64, 14); ctx.fill();
        } else {
          const s = eng.easeOutBack(eng.clamp01((p - 0.7) / 0.25));
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.moveTo(366, 130); ctx.lineTo(366 + 30 * s, 164); ctx.lineTo(366, 198); ctx.lineTo(366 - 30 * s, 164); ctx.closePath(); ctx.fill();
          P.drawStar(ctx, 366, 120, 12 * s, eng.t * 3, "#fde047", 1);
        }
      }
      return;
    }

    // ==================== 3. 使用 (use — 6) ====================
    if (dir === "使用") {
      if (en === "use") {
        // Flame turns a glowing wrench on a bolt until it clicks bright green
        eng.drawFlame(215, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        ctx.save(); ctx.translate(355, 164); ctx.rotate(Math.sin(p * Math.PI * 3) * 0.6);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(14, 0); ctx.stroke();
        ctx.fillStyle = prog > 0.8 ? "#4ade80" : "#38bdf8";
        ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (en === "employ") {
        // 3 formal silver method modules on shelf; flame selects #2 and slots it into engine
        [155, 225, 295].forEach((sx, i) => {
          if (i !== 1) { ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(sx - 18, 86, 36, 26, 5); ctx.fill(); }
        });
        const mx = 225 + prog * 165, my = 99 + prog * 62;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(mx - 18, my - 13, 36, 26, 5); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(365, 138, 50, 46, 8); ctx.stroke();
      } else if (en === "apply") {
        // Golden brush sweeps smoothly across a blue surface, turning it glowing emerald where applied
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(175, 168, 250, 34, 8); ctx.fill();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(175, 168, prog * 250, 34, 8); ctx.fill();
        const bx = 175 + prog * 250;
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(bx - 8, 128, 16, 42, 4); ctx.fill();
      } else if (en === "make use of") {
        // Idle spare gray plank on ground gets lifted into place across a gap so flame walks over it!
        ctx.fillStyle = "#334155"; ctx.fillRect(60, 198, 170, 10); ctx.fillRect(370, 198, 170, 10);
        const place = eng.easeOutCubic(eng.clamp01(p * 2.2));
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(230, 198 - (1 - place) * 58, 140, 10, 4); ctx.fill();
        const walk = p > 0.42 ? eng.easeOutCubic((p - 0.42) / 0.55) : 0;
        eng.drawFlame(145 + walk * 305, 168 + bob * 0.3, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "draw on") {
        // Deep starry reservoir tank on left streams glowing golden energy directly into flame on right
        ctx.fillStyle = "rgba(99,102,241,0.22)"; ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(105, 104, 96, 100, 16); ctx.fill(); ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const sp = ((eng.t * 0.9 + i * 0.25) % 1);
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.arc(204 + sp * 155, 158 - Math.sin(sp * Math.PI) * 18, 5, 0, Math.PI * 2); ctx.fill();
        }
        eng.drawFlame(395, 168 + bob, 0.85 + prog * 0.25, 0.85 + prog * 0.25, 1, { color: "gold", mood: "happy", lookX: -2.5 });
      } else {
        // avail oneself of — Brief golden opportunity window opens; flame briskly reaches in & claims gold star
        const open = Math.sin(eng.clamp01(p * 1.15) * Math.PI);
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(355, 118, 86, 84, 12); ctx.stroke();
        const grab = eng.easeInOutSine(eng.clamp01(p * 1.3));
        eng.drawFlame(185 + grab * 110, 168, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 398 - Math.max(0, grab - 0.5) * 180, 158, 16, eng.t * 2, "#fde047", 0.5 + open * 0.5);
      }
      return;
    }

    // ==================== 4. 等待 (waiting — 5) ====================
    if (dir === "等待") {
      if (en === "wait") {
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(245, 192, 110, 12, 4); ctx.fill();
        P.drawClock(ctx, 300, 82, 24, p * Math.PI * 4, false);
        eng.drawFlame(300, 166 + bob * 0.3, 0.94, 0.94, 1, { mood: "calm" });
      } else if (en === "await") {
        // Solemn anticipation beneath an arch as a radiant golden orb descends slowly from sky
        P.drawArchPortal(ctx, 300, 206, 68, eng.t, "253,224,71");
        P.drawStar(ctx, 300, 42 + prog * 56, 16, eng.t, "#fde047", 0.5 + prog * 0.5);
        eng.drawFlame(300, 172, 0.92, 0.92, 1, { mood: "happy" });
      } else if (en === "stand by") {
        // Ready-alert blue ring + pulsing amber standby beacon beside poised flame
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 164, 54, 0, Math.PI * 2); ctx.stroke();
        const blink = Math.sin(eng.t * 10) > 0;
        ctx.fillStyle = blink ? "#fbbf24" : "#475569";
        ctx.beginPath(); ctx.arc(300, 96, 9, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 168, 0.95, 0.95, 1, { mood: "tense", lookX: 2.5 });
      } else if (en === "hang on") {
        // Flame gripping tightly onto a suspended glowing lifeline swinging gently in mid-air
        const sway = Math.sin(eng.t * 4) * 14;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 0); ctx.lineTo(300 + sway, 140); ctx.stroke();
        eng.drawFlame(300 + sway, 158, 0.92, 0.92, 1, { mood: "tense" });
      } else {
        // hold on — Glowing amber pause-ring floats up in front, gently holding flame steady
        eng.drawFlame(245, 168 + bob * 0.3, 0.94, 0.94, 1, { mood: "calm", lookX: 2.5 });
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(355, 160, 26, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(346, 148, 6, 24); ctx.fillRect(358, 148, 6, 24);
      }
      return;
    }

    // ==================== 5. 寻找 (search — 5) ====================
    if (dir === "寻找") {
      if (en === "look for") {
        // Flame moves side to side with a roving magnifying glass scanning the floor
        const sx = 300 + Math.sin(p * Math.PI * 2.5) * 115;
        eng.drawFlame(sx - 55, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "normal", lookX: Math.cos(p * Math.PI * 2.5) * 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(sx, 160, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx + 16, 176); ctx.lineTo(sx + 32, 192); ctx.stroke();
      } else if (en === "search") {
        // Systematic vertical blue radar scan beam sweeps full width left-to-right & reveals hidden star
        const scanX = 80 + prog * 440;
        ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.fillRect(scanX - 24, 60, 48, 146);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(scanX, 60); ctx.lineTo(scanX, 206); ctx.stroke();
        if (scanX > 410) P.drawStar(ctx, 410, 152, 16, eng.t * 2, "#fde047", 1);
      } else if (en === "seek") {
        // Walking steadily into dark starry night holding a warm lantern toward a distant bright star
        const x = 135 + prog * 235;
        P.drawSpotlight(ctx, x + 36, 148, 110, 0.2, "253,224,71", eng.t);
        eng.drawFlame(x, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        P.drawStar(ctx, 485, 96, 18, eng.t * 1.2, "#fef08a", 0.95);
      } else if (en === "hunt for") {
        // Agile crimson crosshairs dart around then snap-lock onto a rare ruby gem in corner
        const locked = p > 0.62;
        const cx = locked ? 425 : 220 + Math.sin(p * 16) * 140;
        const cy = locked ? 156 : 138 + Math.cos(p * 12) * 38;
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath(); ctx.moveTo(425, 138); ctx.lineTo(440, 156); ctx.lineTo(425, 174); ctx.lineTo(410, 156); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = locked ? "#4ade80" : "#ef4444"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 32, cy); ctx.lineTo(cx + 32, cy); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx, cy + 32); ctx.stroke();
      } else {
        // look up — Row of 7 index cards/book spines flips rapidly & pops the exact golden entry upward!
        const activeIdx = Math.min(4, Math.floor(prog * 5));
        for (let i = 0; i < 7; i++) {
          const hit = prog > 0.75 && i === 4;
          const lift = hit ? 24 : (i === activeIdx && prog <= 0.75 ? 10 : 0);
          ctx.fillStyle = hit ? "#fde047" : "#3b82f6";
          ctx.beginPath(); ctx.roundRect(145 + i * 46, 128 - lift, 34, 76, 5); ctx.fill();
        }
      }
      return;
    }

    // ==================== 6. 准备 (preparation — 4) ====================
    if (dir === "准备") {
      if (en === "prepare") {
        // 3 essential items (orb, star, shield) slide neatly into a lined-up checklist tray
        [0, 1, 2].forEach((i) => {
          const ip = eng.easeOutBack(eng.clamp01((p - i * 0.18) / 0.3));
          const x = 205 + i * 95;
          ctx.strokeStyle = "#475569"; ctx.lineWidth = 2; ctx.strokeRect(x - 24, 134, 48, 48);
          if (ip > 0) {
            ctx.fillStyle = ["#38bdf8", "#fde047", "#4ade80"][i];
            ctx.beginPath(); ctx.arc(x, 158, 14 * ip, 0, Math.PI * 2); ctx.fill();
          }
        });
      } else if (en === "get ready") {
        // Flame puts on a jaunty cap, puffs up with a deep breath, and smiles ready to head out
        const capDrop = eng.easeOutBack(eng.clamp01(p * 1.6));
        const breath = 1 + Math.sin(eng.clamp01(p * 1.5) * Math.PI) * 0.1;
        eng.drawFlame(300, 168, breath, breath, 1, { mood: "happy" });
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(300, 72 + capDrop * 54, 18, Math.PI, 0); ctx.fill();
        ctx.fillRect(280, 70 + capDrop * 54, 44, 5);
      } else if (en === "make ready") {
        // Vessel deck: white sail hoists crisply upward & 3 deck lanterns blink on ready to depart
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(210, 178, 180, 26, 8); ctx.fill();
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(300, 178); ctx.lineTo(300, 82); ctx.stroke();
        const hoist = prog * 78;
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath(); ctx.moveTo(302, 168 - hoist); ctx.lineTo(356, 168); ctx.lineTo(302, 168); ctx.closePath(); ctx.fill();
        [240, 300, 360].forEach((lx, i) => {
          ctx.fillStyle = prog > 0.3 + i * 0.2 ? "#fde047" : "#334155";
          ctx.beginPath(); ctx.arc(lx, 191, 5, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // gear up — Golden armor plates + glowing energy shield snap onto flame from above & sides!
        const snap = eng.easeOutBack(eng.clamp01(p * 1.4));
        const d = (1 - snap) * 75;
        eng.drawFlame(300, 168, 0.96, 0.96, 1, { color: snap > 0.8 ? "gold" : "orange", mood: "tense" });
        // Left & right energy shields snapping in
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300 - d, 164, 46, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke();
        ctx.beginPath(); ctx.arc(300 + d, 164, 46, -Math.PI * 0.3, Math.PI * 0.3); ctx.stroke();
        // Top visor crest
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(284, 114 - d, 32, 10, 4); ctx.fill();
      }
      return;
    }

    // ==================== 7. 处理 (handling — 5) ====================
    if (en === "handle (a task)") {
      // Flame effortlessly juggles 3 colorful task orbs in a smooth circular arc with a calm smile
      eng.drawFlame(300, 172 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy" });
      ["#38bdf8", "#4ade80", "#fbbf24"].forEach((col, i) => {
        const a = eng.t * 3.2 + i * (Math.PI * 2 / 3);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 68, 126 + Math.sin(a) * 34, 10, 0, Math.PI * 2); ctx.fill();
      });
    } else if (en === "deal with") {
      // Spiky red problem orb rolls in from right; flame calmly smooths it into a calm blue sphere
      eng.drawFlame(215, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "calm", lookX: 3 });
      const calm = p > 0.55;
      const ox = 435 - eng.easeOutCubic(eng.clamp01(p * 1.4)) * 115;
      if (!calm) P.drawStar(ctx, ox, 166, 22, eng.t * 3, "#f43f5e", 1);
      else { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(ox, 166, 18, 0, Math.PI * 2); ctx.fill(); }
    } else if (en === "cope with") {
      // Heavy gray pressure blocks press down overhead while flame braces hard and holds steady
      const press = Math.sin(eng.t * 8) * 3;
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(235, 96 + press, 130, 26, 6); ctx.fill();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(250, 68 + press, 100, 24, 6); ctx.fill();
      eng.drawFlame(300 + Math.sin(eng.t * 28) * 1.6, 174, 1.06, 0.86, 1, { mood: "tense" });
    } else if (en === "tackle") {
      // Flame charges straight into a huge crimson boulder & splits it cleanly in two!
      const hit = p > 0.42;
      const charge = eng.easeOutCubic(eng.clamp01(p / 0.42));
      const x = hit ? 305 + (p - 0.42) * 85 : 125 + charge * 180;
      eng.drawFlame(x, 168, 1.02, 0.9, 1, { mood: hit ? "happy" : "tense", lookX: 3.5 });
      if (!hit) {
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(330, 126, 68, 78, 14); ctx.fill();
      } else {
        const sp = eng.easeOutCubic((p - 0.42) / 0.55) * 62;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.roundRect(330 + sp, 126 - sp * 0.4, 34, 40, 8); ctx.fill();
        ctx.beginPath(); ctx.roundRect(364 + sp * 1.2, 164 + sp * 0.2, 34, 40, 8); ctx.fill();
      }
    } else {
      // see to — Blue flame points to blinking red box on right; orange flame trots over & turns it green!
      eng.drawFlame(135, 168 + bob * 0.4, 0.86, 0.86, 1, { color: "blue", mood: "calm", lookX: 2.5 });
      const fixed = p > 0.65;
      const fx = 210 + eng.easeOutCubic(eng.clamp01(p * 1.4)) * 145;
      eng.drawFlame(fx, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(410, 146, 54, 56, 8); ctx.fill();
      ctx.fillStyle = fixed ? "#4ade80" : (Math.sin(eng.t * 14) > 0 ? "#ef4444" : "#7f1d1d");
      ctx.beginPath(); ctx.arc(437, 174, 11, 0, Math.PI * 2); ctx.fill();
    }
  };
})();
