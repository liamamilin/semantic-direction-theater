// Zero-Text 3-Act Mime Scene: #07 相位 (Phase — 37/37 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["相位"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "start" || en === "conclude (an event)" || en === "interrupt") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(300, 150, "#fde047", 18, 3.2); }
      }, 600);
    } else if (en === "finish" || en === "round off" || en === "complete") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(385, 140, "#4ade80", 22, 3.4);
      }, 1300);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["相位"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 开始 (inception — 5) ====================
    if (dir === "开始") {
      if (en === "begin") {
        // Warm dawn glow rises at left horizon; flame takes a calm first step along golden path
        const glow = eng.easeOutCubic(eng.clamp01(p * 1.5));
        const g = ctx.createRadialGradient(120, 206, 8, 120, 206, 150 * glow);
        g.addColorStop(0, "rgba(253,224,71,0.35)"); g.addColorStop(1, "rgba(253,224,71,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 60, 320, 146);
        P.drawTimeline(ctx, 232, prog * 0.65, 120, 1);
        eng.drawFlame(125 + prog * 185, 168 + bob * 0.5, 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
      } else if (en === "start") {
        // Traffic light snaps red -> green; flame rockets off the starting line!
        const go = p > 0.24;
        ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(110, 52, 26, 56, 8); ctx.fill();
        ctx.fillStyle = go ? "#334155" : "#ef4444"; ctx.beginPath(); ctx.arc(123, 68, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = go ? "#4ade80" : "#334155"; ctx.beginPath(); ctx.arc(123, 92, 7, 0, Math.PI * 2); ctx.fill();
        const sprint = go ? eng.easeOutCubic((p - 0.24) / 0.7) : 0;
        const x = 135 + sprint * 305;
        eng.drawFlame(x, 168 - (go ? Math.abs(Math.sin(sprint * Math.PI * 4)) * 12 : 0), 0.96, 0.92, 1, { mood: go ? "happy" : "tense", lookX: 3 });
      } else if (en === "commence") {
        // Formal theater curtains part grandly with ceremonial spotlight & golden stars
        const open = eng.easeInOutSine(eng.clamp01(p * 1.35));
        P.drawSpotlight(ctx, 300, 48, 180, 0.24 * open, "253,224,71", eng.t);
        eng.drawFlame(300, 168 + bob * 0.4, 0.96, 0.96, 1, { color: "gold", mood: "happy" });
        if (open > 0.5) {
          P.drawStar(ctx, 215, 110, 12 * open, eng.t * 2, "#fde047", open);
          P.drawStar(ctx, 385, 110, 12 * open, -eng.t * 2, "#fde047", open);
        }
        P.drawCurtains(ctx, open);
      } else if (en === "set about") {
        // Pile of blue work blocks on right; flame rolls up & sparks fly as it gets to work
        const x = 155 + eng.easeOutCubic(eng.clamp01(p * 1.8)) * 115;
        eng.drawFlame(x, 168 + bob * 0.5, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(320, 174, 42, 30, 5); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(366, 174, 42, 30, 5); ctx.fill();
        const lift = p > 0.45 ? eng.easeOutCubic((p - 0.45) / 0.45) : 0;
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(342, 174 - lift * 34, 42, 30, 5); ctx.fill();
      } else {
        // get under way — Sailboat raises anchor & glides smoothly across blue waves
        const sail = eng.easeInOutSine(eng.clamp01((p - 0.15) / 0.8));
        const bx = 135 + sail * 295;
        // Water surface
        ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.fillRect(0, 192, 600, 16);
        // Boat hull + sail
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.moveTo(bx - 42, 186); ctx.lineTo(bx + 42, 186); ctx.lineTo(bx + 28, 202); ctx.lineTo(bx - 28, 202); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath(); ctx.moveTo(bx, 120); ctx.lineTo(bx + 32, 174); ctx.lineTo(bx, 174); ctx.closePath(); ctx.fill();
        eng.drawFlame(bx - 12, 168, 0.72, 0.72, 1, { mood: "happy", lookX: 2.5 });
      }
      return;
    }

    // ==================== 2. 延续 (continuation — 5) ====================
    if (dir === "延续") {
      if (en === "continue") {
        P.drawTimeline(ctx, 232, 0.18 + prog * 0.78, null, 0);
        eng.drawFlame(130 + prog * 330, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
      } else if (en === "go on") {
        // Endless scrolling road dashes rushing beneath steady walking flame
        ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3;
        for (let i = 0; i < 8; i++) {
          const rx = 600 - (((eng.t * 190 + i * 85) % 660));
          ctx.beginPath(); ctx.moveTo(rx, 224); ctx.lineTo(rx + 36, 224); ctx.stroke();
        }
        const hop = Math.abs(Math.sin(eng.t * 7)) * 8;
        eng.drawFlame(290, 168 - hop, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "carry on") {
        // Rain showers down while flame keeps a calm teal aura and marches unfazed
        P.drawRain(ctx, eng.t, 40, 560, 0, 204, "rgba(148,163,184,0.48)", 20, -10);
        const x = 145 + prog * 290;
        P.drawRipple(ctx, x, 164, 42, "45,212,191", 0.55, 2.2);
        eng.drawFlame(x, 168 + bob * 0.3, 0.94, 0.94, 1, { mood: "calm", lookX: 2.5 });
      } else if (en === "keep on") {
        // Repetitive energetic bouncing beats hitting 5 rhythm nodes in a row
        const x = 110 + prog * 370;
        [150, 225, 300, 375, 450].forEach((nx) => {
          ctx.fillStyle = x >= nx ? "#fde047" : "#475569";
          ctx.beginPath(); ctx.arc(nx, 200, 6, 0, Math.PI * 2); ctx.fill();
        });
        const hop = Math.abs(Math.sin(prog * Math.PI * 5)) * 24;
        eng.drawFlame(x, 168 - hop, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else {
        // press on — Leaning hard uphill against fierce wind streaks, pushing steadily forward
        P.drawRain(ctx, eng.t, 40, 560, 20, 200, "rgba(125,211,252,0.45)", 18, -28);
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(90, 204); ctx.lineTo(510, 148); ctx.stroke();
        const x = 140 + prog * 290, y = 180 - prog * 38;
        eng.drawFlame(x, y, 0.96, 0.94, 1, { mood: "tense", lookX: 3 });
      }
      return;
    }

    // ==================== 3. 停止 (cessation — 6) ====================
    if (dir === "停止") {
      if (en === "stop (doing)") {
        const stop = eng.clamp01(p / 0.42);
        const x = 125 + eng.easeOutCubic(stop) * 165;
        // Bold red stop barrier
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(334, 114, 14, 92, 5); ctx.fill();
        eng.drawFlame(x, 168, 0.94, 0.94, 1, { mood: stop >= 1 ? "surprised" : "normal", lookX: 2.5 });
      } else if (en === "cease") {
        // Pulsing wave & glowing orbit ring completely flatten & go dark into total stillness
        const fade = Math.max(0, 1 - eng.clamp01(p * 1.65));
        ctx.strokeStyle = `rgba(56,189,248,${0.3 + fade * 0.7})`; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 90; x <= 510; x += 6) {
          const y = 166 + Math.sin(x * 0.08 + eng.t * 10) * 34 * fade;
          if (x === 90) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        if (fade <= 0.01) {
          ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(300, 166, 7, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "quit") {
        // Flame drops yellow hard-hat onto desk & walks briskly away to the right exit
        ctx.fillStyle = "#334155"; ctx.fillRect(150, 194, 110, 12);
        const walk = p > 0.32 ? eng.easeOutCubic((p - 0.32) / 0.62) : 0;
        // Hat left behind on desk
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(205, p > 0.32 ? 192 : 124, 16, Math.PI, 0); ctx.fill();
        eng.drawFlame(205 + walk * 255, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "discontinue") {
        // Conveyor belt halts; red gate drops cutting off product line, downstream slots dim gray
        ctx.fillStyle = "#334155"; ctx.fillRect(85, 196, 430, 10);
        const cut = p > 0.38;
        [140, 210].forEach((bx) => { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx, 166, 36, 28, 5); ctx.fill(); });
        [345, 420].forEach((bx) => { ctx.fillStyle = cut ? "#334155" : "#38bdf8"; ctx.beginPath(); ctx.roundRect(bx, 166, 36, 28, 5); ctx.fill(); });
        const gateY = cut ? 116 : 62;
        ctx.fillStyle = "#ef4444"; ctx.fillRect(294, gateY, 12, 80);
      } else if (en === "leave off") {
        // Plants a blue bookmark flag halfway along timeline, then steps casually aside
        const x = 135 + eng.easeOutCubic(eng.clamp01(p / 0.45)) * 165;
        P.drawTimeline(ctx, 232, eng.clamp01(p / 0.45) * 0.5, 300, p > 0.45 ? 1 : 0);
        if (p > 0.45) {
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(300, 206); ctx.lineTo(300, 134); ctx.stroke();
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.moveTo(300, 134); ctx.lineTo(334, 146); ctx.lineTo(300, 158); ctx.closePath(); ctx.fill();
        }
        const aside = p > 0.55 ? eng.easeOutCubic((p - 0.55) / 0.4) * 75 : 0;
        eng.drawFlame(x - aside, 168 + bob * 0.3, 0.92, 0.92, 1, { mood: "calm", lookX: aside > 0 ? 2 : 0 });
      } else {
        // knock off — Clock hits 5:00 -> lamp clicks off -> flame hops cheerfully off duty!
        const off = p > 0.4;
        P.drawClock(ctx, 160, 76, 22, eng.clamp01(p / 0.4) * Math.PI * 2, off);
        if (!off) P.drawSpotlight(ctx, 290, 40, 160, 0.18, "253,224,71", eng.t);
        const hop = off ? eng.easeOutCubic((p - 0.4) / 0.55) : 0;
        eng.drawFlame(290 + hop * 165, 168 - Math.abs(Math.sin(hop * Math.PI * 3)) * 16, 0.95, 0.95, 1, { mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 4. 完成 (completion — 6) ====================
    if (dir === "完成") {
      if (en === "finish") {
        // Bursts through checkered golden finish ribbon
        const x = 135 + prog * 280;
        const crossed = x > 355;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(355, 100); ctx.lineTo(355, crossed ? 142 : 206); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(x, 168 + bob * 0.4, 0.95, 0.95, 1, { color: crossed ? "gold" : "orange", mood: "happy", lookX: 2.5 });
        if (crossed) P.drawStar(ctx, 415, 114, 16, eng.t * 2.5, "#fde047", 1);
      } else if (en === "complete") {
        // 4-piece circular dial: 3 lit green wedges + final 4th wedge flies in to lock 100% ring!
        ctx.fillStyle = "#22c55e";
        ctx.beginPath(); ctx.moveTo(300, 158); ctx.arc(300, 158, 54, Math.PI * 0.5, Math.PI * 2); ctx.closePath(); ctx.fill();
        const gap = (1 - prog) * 76;
        ctx.fillStyle = "#4ade80";
        ctx.beginPath(); ctx.moveTo(300 + gap, 158 + gap * 0.5); ctx.arc(300 + gap, 158 + gap * 0.5, 54, 0, Math.PI * 0.5); ctx.closePath(); ctx.fill();
        if (prog > 0.9) P.drawRipple(ctx, 300, 158, 58 + (p - 0.72) * 110, "74,222,128", 1 - (p - 0.72) * 3, 2.5);
      } else if (en === "end") {
        // Curtains smoothly close from both edges & timeline dot dims at exact right endpoint
        eng.drawFlame(300, 168, 0.94, 0.94, 1 - prog * 0.5, { mood: "calm" });
        P.drawCurtains(ctx, 1 - prog * 0.92);
        P.drawTimeline(ctx, 232, prog, 535, prog > 0.9 ? 1 : 0);
      } else if (en === "conclude (an event)") {
        // Ceremonial gavel swings down & strikes sounding block with golden ring
        const swing = p < 0.42 ? -0.6 + (p / 0.42) * 0.6 : 0;
        ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.roundRect(262, 186, 76, 16, 4); ctx.fill();
        ctx.save(); ctx.translate(348, 178); ctx.rotate(swing);
        ctx.fillStyle = "#d97706"; ctx.fillRect(-58, -6, 62, 10);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(-72, -18, 28, 34, 5); ctx.fill();
        ctx.restore();
        if (p >= 0.42) P.drawRipple(ctx, 300, 186, 16 + (p - 0.42) * 140, "253,224,71", 1 - (p - 0.42) * 1.7, 2.8);
      } else if (en === "wrap up") {
        // 3 scattered items pull neatly into center & get tied with a golden gift ribbon
        const pull = eng.easeInOutSine(eng.clamp01(p * 1.4));
        const d = (1 - pull) * 85;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(272 - d, 144, 24, 24, 5); ctx.fill();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(304 + d, 144, 24, 24, 5); ctx.fill();
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.roundRect(288, 144 - d * 0.6, 24, 24, 5); ctx.fill();
        if (pull > 0.85) {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(268, 134, 64, 62, 10); ctx.fill();
          ctx.fillStyle = "#ef4444"; ctx.fillRect(296, 134, 8, 62); ctx.fillRect(268, 161, 64, 8);
        }
      } else {
        // round off — Smooth rising arc culminates in a festive starburst finale at the tip
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(120, 196); ctx.quadraticCurveTo(260, 182, 120 + prog * 310, 196 - prog * 96); ctx.stroke();
        if (prog > 0.82) {
          const fp = (prog - 0.82) / 0.18;
          P.drawStar(ctx, 430, 100, 24 * fp, eng.t * 2, "#fde047", 1);
          P.drawRipple(ctx, 430, 100, 20 + fp * 55, "253,224,71", 1 - fp * 0.6, 2.2);
        }
      }
      return;
    }

    // ==================== 5. 暂停 (suspension — 5) ====================
    if (dir === "暂停") {
      if (en === "pause") {
        const frozen = p > 0.34;
        const x = frozen ? 295 : 140 + (p / 0.34) * 155;
        eng.drawFlame(x, 168, 0.95, 0.95, 1, { mood: "calm", lookX: 2 });
        if (frozen) {
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath(); ctx.roundRect(283, 72, 11, 34, 4); ctx.fill();
          ctx.beginPath(); ctx.roundRect(306, 72, 11, 34, 4); ctx.fill();
        }
      } else if (en === "suspend") {
        // Twin silver cables lower from ceiling & lift flame + platform cleanly off the ground
        const lift = eng.easeInOutSine(eng.clamp01(p * 1.4)) * 52;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(262, 0); ctx.lineTo(262, 186 - lift); ctx.moveTo(338, 0); ctx.lineTo(338, 186 - lift); ctx.stroke();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(250, 186 - lift, 100, 10, 4); ctx.fill();
        eng.drawFlame(300, 160 - lift, 0.9, 0.9, 1, { mood: "calm" });
      } else if (en === "break off") {
        // Connected bridge between two flames snaps sharply in half & recoils
        eng.drawFlame(175, 168, 0.88, 0.88, 1, { mood: p > 0.38 ? "tense" : "happy", lookX: 2.5 });
        eng.drawFlame(425, 168, 0.88, 0.88, 1, { color: "blue", mood: p > 0.38 ? "tense" : "happy", lookX: -2.5 });
        const snap = p > 0.38 ? eng.easeOutCubic((p - 0.38) / 0.4) * 58 : 0;
        ctx.strokeStyle = p > 0.38 ? "#ef4444" : "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(212, 162); ctx.lineTo(300 - snap, 162); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(388, 162); ctx.lineTo(300 + snap, 162); ctx.stroke();
      } else if (en === "interrupt") {
        // Flame moving smoothly when a sharp red lightning wedge slams down mid-path
        const hit = p > 0.36;
        const x = hit ? 245 : 130 + (p / 0.36) * 115;
        eng.drawFlame(x, 168, 0.94, 0.94, 1, { mood: hit ? "surprised" : "happy", lookX: 3 });
        if (hit) {
          const drop = eng.easeOutBack(eng.clamp01((p - 0.36) / 0.25));
          ctx.fillStyle = "#ef4444";
          ctx.beginPath(); ctx.moveTo(310, 42 + drop * 66); ctx.lineTo(334, 42 + drop * 66); ctx.lineTo(304, 118 + drop * 84); ctx.closePath(); ctx.fill();
        }
      } else {
        // hold off — Storm clouds rumble ahead on right; flame holds shield behind yellow line waiting patiently
        P.drawCloud(ctx, 435, 62, 1.25, "rgba(71,85,105,0.92)");
        P.drawRain(ctx, eng.t, 365, 510, 82, 202, "rgba(125,211,252,0.48)", 12, -8);
        ctx.strokeStyle = "#fbbf24"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(295, 108); ctx.lineTo(295, 206); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(225, 168 + bob * 0.3, 0.94, 0.94, 1, { mood: "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 6. 恢复 (resumption — 4) ====================
    if (dir === "恢复") {
      if (en === "resume") {
        const go = p > 0.32;
        const x = go ? 235 + eng.easeOutCubic((p - 0.32) / 0.65) * 195 : 235;
        if (p > 0.2 && p < 0.55) {
          ctx.fillStyle = "#4ade80";
          ctx.beginPath(); ctx.moveTo(286, 74); ctx.lineTo(286, 106); ctx.lineTo(318, 90); ctx.closePath(); ctx.fill();
        }
        eng.drawFlame(x, 168 + (go ? bob : 0), 0.95, 0.95, 1, { mood: go ? "happy" : "calm", lookX: 2.5 });
      } else if (en === "restart") {
        // Snap-rewind to far left x=110 with spinning refresh arc -> launches fresh from 0
        const fresh = p > 0.34;
        ctx.save(); ctx.translate(300, 82); ctx.rotate(eng.t * 4);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 1.5); ctx.stroke();
        ctx.restore();
        const x = fresh ? 115 + eng.easeOutCubic((p - 0.34) / 0.62) * 305 : 320 - (p / 0.34) * 205;
        eng.drawFlame(x, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: fresh ? "happy" : "calm", lookX: fresh ? 3 : -3 });
      } else if (en === "renew") {
        // Dim gray flame enveloped in swirling emerald/gold halo -> rejuvenates bright radiant gold
        const rev = eng.easeInOutSine(eng.clamp01(p * 1.25));
        P.drawRipple(ctx, 300, 164, 24 + rev * 56, "74,222,128", 1 - rev * 0.4, 2.5);
        eng.drawFlame(300, 168 + bob, 0.84 + rev * 0.22, 0.84 + rev * 0.22, 1, { color: rev > 0.48 ? "gold" : "gray", mood: rev > 0.48 ? "happy" : "calm" });
      } else {
        // return to — Flame loops smoothly back from an upper detour track onto the main horizontal rail
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(95, 198); ctx.lineTo(505, 198); ctx.stroke();
        const u = eng.easeInOutSine(eng.clamp01(p * 1.25));
        const x = 195 + u * 210;
        const y = 92 + u * 78;
        eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: "happy", lookX: 2.5 });
      }
      return;
    }

    // ==================== 7. 平息 (subsidence — 6) ====================
    if (en === "subside") {
      // Wild blue waves gradually flatten into a serene glassy horizontal mirror
      const amp = 48 * (1 - prog);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 70; x <= 530; x += 6) {
        const y = 186 + Math.sin(x * 0.055 + eng.t * 8) * amp;
        if (x === 70) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      eng.drawFlame(300, 148 + Math.sin(eng.t * 8) * amp * 0.25, 0.9, 0.9, 1, { mood: prog > 0.65 ? "calm" : "tense" });
    } else if (en === "die down") {
      // Roaring oversized blaze gradually calms & shrinks down into a gentle peaceful ember
      const sc = 1.48 - prog * 0.68;
      eng.drawFlame(300, 152 + prog * 26, sc, sc, 1, { mood: prog > 0.6 ? "calm" : "surprised" });
      if (prog < 0.7) P.drawRipple(ctx, 300, 152, 48 + (1 - prog) * 45, "251,146,60", (1 - prog) * 0.6, 2);
    } else if (en === "peter out") {
      // Shrinking hops along the floor losing momentum until tiny spark fizzles out
      const hops = 5;
      for (let i = 0; i < hops; i++) {
        const hp = eng.clamp01((p - i * 0.16) / 0.25);
        if (hp > 0) {
          const r = Math.max(2, (12 - i * 2.2) * (1 - hp * 0.4));
          ctx.fillStyle = `rgba(251,191,36,${Math.max(0.1, 1 - i * 0.2)})`;
          ctx.beginPath(); ctx.arc(130 + i * 82, 194 - (1 - i * 0.2) * 32 * Math.sin(hp * Math.PI), r, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (en === "ebb away") {
      // Pale blue ocean tide layers retreat steadily off toward the right edge
      const tideX = 95 + prog * 460;
      ctx.fillStyle = "rgba(56,189,248,0.28)";
      ctx.beginPath(); ctx.moveTo(tideX, 178); ctx.lineTo(600, 178); ctx.lineTo(600, 206); ctx.lineTo(tideX, 206); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tideX, 178); ctx.lineTo(tideX, 206); ctx.stroke();
      eng.drawFlame(185, 168, 0.92, 0.92, 1, { mood: "calm", lookX: 2.5 });
    } else if (en === "blow over") {
      // Dark storm cloud blown briskly off stage right, leaving clear starry sky & smiling flame
      const cx = 290 + prog * 340;
      P.drawCloud(ctx, cx, 66, 1.35, `rgba(71,85,105,${Math.max(0.05, 0.95 - prog * 0.85)})`);
      if (prog < 0.7) P.drawRain(ctx, eng.t, cx - 50, cx + 50, 86, 200, "rgba(148,163,184,0.45)", 10, 14);
      eng.drawFlame(270, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: prog > 0.55 ? "happy" : "tense" });
    } else {
      // let up — Heavy dense rain gradually eases to sparse gentle drops; flame relaxes with relief
      const count = Math.max(3, Math.round(28 * (1 - prog * 0.85)));
      P.drawRain(ctx, eng.t * (1 - prog * 0.45), 60, 540, 10, 202, `rgba(125,211,252,${0.65 - prog * 0.35})`, count, -8);
      eng.drawFlame(300, 168 + bob * 0.4, 0.95, 0.95, 1, { mood: prog > 0.55 ? "happy" : "tense" });
    }
  };
})();
