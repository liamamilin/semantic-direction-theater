// Zero-Text 3-Act Mime Scene: #23 陈说 (Statement — 48/48 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["陈说"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "assert" || en === "refute" || en === "pronounce" || en === "christen") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(320, 155, "#fde047", 20, 3.4); }
      }, 850);
    } else if (en === "proclaim" || en === "affirm" || en === "elucidate") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 130, "#4ade80", 20, 3.0);
      }, 1000);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["陈说"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 陈述 (statement — 5) ====================
    if (dir === "陈述") {
      if (en === "say") {
        eng.drawFlame(215, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        for (let k = 0; k < 3; k++) {
          const rp = ((eng.t * 1.0 + k * 0.33) % 1);
          ctx.strokeStyle = `rgba(253,224,71,${1 - rp})`; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(255 + rp * 125, 148, 10 + rp * 18, -0.7, 0.7); ctx.stroke();
        }
      } else if (en === "state") {
        // Formal podium + crisp gold-trimmed official statement plaque sliding forth
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(145, 174, 86, 32, 6); ctx.fill();
        eng.drawFlame(188, 146, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        const px = 265 + prog * 95;
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(px, 118, 92, 56, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.fillRect(px + 16, 136, 60, 5); ctx.fillRect(px + 16, 150, 44, 5);
      } else if (en === "tell") {
        // Direct speaker-to-listener stream of warm golden story orbs entering listener's ear
        eng.drawFlame(165, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        for (let i = 0; i < 3; i++) {
          const sp = eng.clamp01((p - i * 0.16) / 0.55);
          if (sp > 0 && sp < 1) {
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(205 + sp * 195, 146 - Math.sin(sp * Math.PI) * 24, 7, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (en === "remark") {
        // Passing flame glances at a blue star exhibit & pops a light casual pink thought-dot
        P.drawStar(ctx, 300, 152, 18, eng.t, "#38bdf8", 1);
        const x = 135 + prog * 280;
        eng.drawFlame(x, 172, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
        if (p > 0.35 && p < 0.85) {
          ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(x + 24, 114, 12, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // note — 3 lines on a document; golden highlighter specifically spotlights & rings line #2!
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(215, 92, 170, 112, 10); ctx.fill(); ctx.stroke();
        [118, 148, 178].forEach((y, i) => {
          ctx.fillStyle = i === 1 ? "#fde047" : "#64748b";
          ctx.fillRect(240, y, i === 1 ? prog * 120 : 110, 8);
        });
        if (prog > 0.7) P.drawStar(ctx, 392, 152, 11, eng.t * 2, "#fde047", 1);
      }
      return;
    }

    // ==================== 2. 断言 (assertion — 6) ====================
    if (dir === "断言") {
      if (en === "claim") {
        // Plants a dashed purple flag toward a glowing star, surrounded by an unverified dotted ring
        eng.drawFlame(175, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(320, 204); ctx.lineTo(320, 104); ctx.stroke();
        ctx.fillStyle = "rgba(167,139,250,0.65)";
        ctx.beginPath(); ctx.moveTo(320, 104); ctx.lineTo(372, 120); ctx.lineTo(320, 136); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fbbf24"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(345, 120, 34 * prog, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "assert") {
        // Slams a heavy solid golden truth block firmly onto stage sending confident shockwave!
        const slam = eng.easeOutCubic(eng.clamp01(p * 2.1));
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(256, 62 + slam * 92, 88, 50, 8); ctx.fill();
        if (slam > 0.95) P.drawRipple(ctx, 300, 198, 22 + (p - 0.48) * 130, "253,224,71", 1 - (p - 0.48) * 1.8, 3);
      } else if (en === "maintain") {
        // Winds of doubt blow from right while flame steadily holds up its blue stance shield unmoved
        P.drawRain(ctx, eng.t, 280, 560, 40, 200, "rgba(148,163,184,0.5)", 16, -24);
        eng.drawFlame(225, 168, 0.94, 0.94, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(245, 164, 46, -0.75, 0.75); ctx.stroke();
      } else if (en === "contend") {
        // Two debaters clash head-on with golden & cyan argument beams colliding mid-stage!
        eng.drawFlame(160, 168, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(440, 168, 0.92, 0.92, 1, { color: "blue", mood: "tense", lookX: -3 });
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(195, 158); ctx.lineTo(195 + prog * 105, 158); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(405, 158); ctx.lineTo(405 - prog * 105, 158); ctx.stroke();
        if (prog > 0.85) P.drawStar(ctx, 300, 158, 16, eng.t * 5, "#fde047", 1);
      } else if (en === "allege") {
        // Dotted accusation beam points to suspect orb inside dashed legal shield under amber balance
        ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(175, 160); ctx.lineTo(175 + prog * 195, 160); ctx.stroke();
        ctx.beginPath(); ctx.arc(415, 160, 36, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(415, 160, 18, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(145, 168, 0.88, 0.88, 1, { mood: "tense", lookX: 3 });
      } else {
        // affirm — Under warm spotlight, flame lifts bright green oath-star with twin confirmation rings
        P.drawSpotlight(ctx, 300, 38, 165, 0.22, "74,222,128", eng.t);
        eng.drawFlame(300, 174, 0.94, 0.94, 1, { mood: "happy" });
        P.drawStar(ctx, 300, 102, 20 * prog, eng.t * 1.4, "#4ade80", 1);
        P.drawRipple(ctx, 300, 102, 24 + prog * 36, "74,222,128", 1 - prog * 0.5, 2.2);
      }
      return;
    }

    // ==================== 3. 描述 (description — 6) ====================
    if (dir === "描述") {
      if (en === "describe") {
        // Colorful light beam paints a blooming 5-petal blue flower on right canvas
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        for (let i = 0; i < 5; i++) {
          const a = i * (Math.PI * 2 / 5) + eng.t * 0.4;
          const r = 20 * prog;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(385 + Math.cos(a) * r, 152 + Math.sin(a) * r, 11 * prog, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(385, 152, 9 * prog, 0, Math.PI * 2); ctx.fill();
      } else if (en === "portray") {
        // Framed golden artist easel gradually reveals a luminous character portrait inside!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(236, 86, 128, 116, 8); ctx.stroke();
        eng.drawFlame(300, 162, 0.82 * prog, 0.82 * prog, prog, { color: "gold", mood: "happy" });
      } else if (en === "depict") {
        // Wide landscape canvas unveils mountains, golden sun, and blue river from left to right
        ctx.save(); ctx.beginPath(); ctx.rect(140, 88, prog * 320, 116); ctx.clip();
        ctx.fillStyle = "#1e293b"; ctx.fillRect(140, 88, 320, 116);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(410, 118, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.moveTo(140, 204); ctx.lineTo(235, 122); ctx.lineTo(320, 204); ctx.lineTo(385, 136); ctx.lineTo(460, 204); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(140, 188, 320, 16);
        ctx.restore();
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5; ctx.strokeRect(140, 88, 320, 116);
      } else if (en === "characterize") {
        // Central core ringed by 3 distinct colored defining trait nodes locking on
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(300, 156, 30, 0, Math.PI * 2); ctx.fill();
        ["#fb923c", "#38bdf8", "#4ade80"].forEach((col, i) => {
          const a = -Math.PI / 2 + i * (Math.PI * 2 / 3);
          const r = 82 - prog * 26;
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(300 + Math.cos(a) * r, 156 + Math.sin(a) * r, 12, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "outline") {
        // Clean crisp dashed hollow house silhouette ONLY (pure skeleton, no interior fill!)
        ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([7, 5]); ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(230, 202); ctx.lineTo(230, 134); ctx.lineTo(300, 88); ctx.lineTo(370, 134); ctx.lineTo(370, 202); ctx.closePath();
        ctx.stroke(); ctx.setLineDash([]);
      } else {
        // sketch — Rapid expressive diagonal pencil strokes quickly roughing out a dynamic star
        const strokes = Math.min(5, Math.ceil(prog * 5));
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.5; ctx.lineCap = "round";
        const pts = [[300, 96], [336, 188], [248, 130], [352, 130], [264, 188], [300, 96]];
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i <= strokes; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.stroke();
      }
      return;
    }

    // ==================== 4. 解释 (explanation — 6) ====================
    if (dir === "解释") {
      if (en === "explain") {
        // Tangled squiggly knot unravels smoothly into a clean straight glowing golden line!
        const amp = 32 * (1 - prog);
        ctx.strokeStyle = prog > 0.7 ? "#4ade80" : "#fbbf24"; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 140; x <= 460; x += 6) {
          const y = 160 + Math.sin(x * 0.1) * amp;
          if (x === 140) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (en === "clarify") {
        // Cloudy gray glass jar clears progressively into sparkling crystal-clear cyan water!
        ctx.fillStyle = `rgba(100,116,139,${0.7 * (1 - prog)})`; ctx.fillRect(256, 114, 88, 86);
        ctx.fillStyle = `rgba(56,189,248,${0.45 * prog})`; ctx.fillRect(256, 114, 88, 86);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(252, 108, 96, 96, 10); ctx.stroke();
        if (prog > 0.75) P.drawStar(ctx, 300, 156, 15, eng.t * 2, "#fff", 1);
      } else if (en === "spell out") {
        // One dense block unpacks into 4 wide-spaced crystal-clear numbered step blocks!
        for (let i = 0; i < 4; i++) {
          const bx = 300 + (i - 1.5) * (20 + prog * 68);
          ctx.fillStyle = ["#38bdf8", "#4ade80", "#fbbf24", "#f472b6"][i];
          ctx.beginPath(); ctx.roundRect(bx - 20, 138, 40, 44, 7); ctx.fill();
        }
      } else if (en === "account for") {
        // Pie chart missing a 90° mystery slice -> golden causal slice slides smoothly in completing 100%!
        ctx.fillStyle = "#3b82f6";
        ctx.beginPath(); ctx.moveTo(300, 158); ctx.arc(300, 158, 52, Math.PI * 0.5, Math.PI * 2); ctx.closePath(); ctx.fill();
        const gap = (1 - prog) * 68;
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(300 + gap, 158 + gap * 0.5); ctx.arc(300 + gap, 158 + gap * 0.5, 52, 0, Math.PI * 0.5); ctx.closePath(); ctx.fill();
      } else if (en === "elucidate") {
        // Beam of white light passes through crystal prism, fanning out into 3 crystal-clear rainbow rays!
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(115, 160); ctx.lineTo(275, 160); ctx.stroke();
        ctx.fillStyle = "rgba(56,189,248,0.35)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(300, 114); ctx.lineTo(334, 186); ctx.lineTo(266, 186); ctx.closePath(); ctx.fill(); ctx.stroke();
        ["#ef4444", "#4ade80", "#38bdf8"].forEach((col, i) => {
          ctx.strokeStyle = col; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(318, 158); ctx.lineTo(318 + prog * 155, 120 + i * 38); ctx.stroke();
        });
      } else {
        // make clear — Frosted glass veil slides completely off stage exposing sharp green/red stance icons!
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(255, 158, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(322, 136, 44, 44, 6); ctx.fill();
        ctx.fillStyle = "rgba(226,232,240,0.45)";
        ctx.fillRect(205 + prog * 280, 108, 190, 96);
      }
      return;
    }

    // ==================== 5. 告知 (informing — 6) ====================
    if (dir === "告知") {
      if (en === "inform") {
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: prog > 0.8 ? "happy" : "calm", lookX: -3 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(205 + prog * 185, 146, 30, 22, 4); ctx.fill();
      } else if (en === "notify") {
        // Golden alert bell rings vigorously with crimson badge ping over recipient!
        eng.drawFlame(300, 174, 0.92, 0.92, 1, { color: "blue", mood: "surprised" });
        const swing = Math.sin(eng.t * 22) * 0.28 * (1 - prog * 0.4);
        ctx.save(); ctx.translate(300, 88); ctx.rotate(swing);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(0, 0, 18, Math.PI, 0); ctx.lineTo(22, 14); ctx.lineTo(-22, 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(16, -12, 7, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (en === "let know") {
        // Light casual yellow bubble floats playfully over to friend
        eng.drawFlame(175, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(215 + prog * 175, 148 - Math.sin(prog * Math.PI) * 32, 11, 0, Math.PI * 2); ctx.fill();
      } else if (en === "apprise") {
        // Messenger delivers formal golden intelligence star up to executive commander on high dais
        ctx.fillStyle = "#334155"; ctx.fillRect(380, 134, 110, 72);
        eng.drawFlame(435, 108, 0.88, 0.88, 1, { color: "blue", mood: "calm", lookX: -3 });
        eng.drawFlame(165, 170, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        P.drawStar(ctx, 200 + prog * 195, 162 - prog * 54, 14, eng.t * 1.5, "#fde047", 1);
      } else if (en === "fill in") {
        // 4-bar memory strip missing middle 2 bars; orange flame drops the 2 missing cyan pieces right in!
        [0, 1, 2, 3].forEach((i) => {
          const isGap = i === 1 || i === 2;
          const filled = !isGap || prog > 0.65;
          const drop = isGap ? (1 - prog) * 58 : 0;
          ctx.fillStyle = filled ? "#38bdf8" : "#334155";
          ctx.beginPath(); ctx.roundRect(188 + i * 58, 144 - drop, 46, 46, 7); ctx.fill();
        });
      } else {
        // brief — Rapid-fire burst of 3 concise golden key-point orbs zips into blue flame ready for mission!
        eng.drawFlame(155, 168, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(445, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        [0, 1, 2].forEach((i) => {
          const bp = eng.clamp01((p * 1.5 - i * 0.2));
          if (bp > 0 && bp < 1) {
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(195 + bp * 215, 144 + (i - 1) * 16, 7, 0, Math.PI * 2); ctx.fill();
          }
        });
      }
      return;
    }

    // ==================== 6. 命名 (naming — 6) ====================
    if (dir === "命名") {
      if (en === "name") {
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300, 170, 28, 0, Math.PI * 2); ctx.fill();
        const drop = eng.easeOutBack(eng.clamp01(p * 1.5));
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(256, 68 + drop * 44, 88, 22, 6); ctx.fill();
      } else if (en === "call") {
        eng.drawFlame(175, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        P.drawRipple(ctx, 225, 152, 18 + prog * 135, "253,224,71", 1 - prog, 2.2);
        eng.drawFlame(425, 168 - (prog > 0.5 ? Math.sin((prog - 0.5) * Math.PI * 2) * 12 : 0), 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
      } else if (en === "term") {
        // Technical bracket frame [ ● ] snaps neatly around phenomenon orb
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300, 158, 22, 0, Math.PI * 2); ctx.fill();
        const d = (1 - prog) * 48;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(256 - d, 124); ctx.lineTo(242 - d, 124); ctx.lineTo(242 - d, 192); ctx.lineTo(256 - d, 192); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(344 + d, 124); ctx.lineTo(358 + d, 124); ctx.lineTo(358 + d, 192); ctx.lineTo(344 + d, 192); ctx.stroke();
      } else if (en === "dub") {
        // Ceremonial silver sword taps flame's shoulder -> flashy purple-gold nickname crown pops on head!
        eng.drawFlame(300, 174, 0.94, 0.94, 1, { mood: "happy" });
        const tap = Math.sin(eng.clamp01(p * 1.8) * Math.PI);
        ctx.save(); ctx.translate(395, 152); ctx.rotate(-0.6 + tap * 0.55);
        ctx.fillStyle = "#e2e8f0"; ctx.fillRect(-72, -3, 72, 6); ctx.restore();
        if (p > 0.52) P.drawStar(ctx, 300, 114, 16 * eng.easeOutBack((p - 0.52) / 0.3), eng.t * 2, "#c084fc", 1);
      } else if (en === "label") {
        // Bold crimson sticker tag stamps directly onto flame's side
        eng.drawFlame(300, 168, 0.94, 0.94, 1, { mood: "surprised" });
        const slap = eng.easeOutBack(eng.clamp01(p * 1.6));
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(310 + (1 - slap) * 75, 146, 48, 24, 5); ctx.fill();
      } else {
        // christen — Brand-new blue ship hull; golden champagne bottle swings & bursts into celebration bubbles!
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.moveTo(230, 162); ctx.lineTo(370, 162); ctx.lineTo(348, 202); ctx.lineTo(252, 202); ctx.closePath(); ctx.fill();
        if (p < 0.42) {
          const swing = p / 0.42;
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(145 + swing * 85, 128 + swing * 24, 24, 12, 4); ctx.fill();
        } else {
          const bp = (p - 0.42) / 0.58;
          P.drawRipple(ctx, 240, 162, 16 + bp * 75, "253,224,71", 1 - bp, 2.5);
          P.drawStar(ctx, 240, 134 - bp * 32, 14, eng.t * 3, "#fde047", 1 - bp * 0.4);
        }
      }
      return;
    }

    // ==================== 7. 否认 (denial — 5) ====================
    if (dir === "否认") {
      if (en === "deny") {
        // Crimson claim orb flies in -> flame pushes up crisp red X barrier blocking & bouncing it back
        eng.drawFlame(185, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        const hit = p > 0.42;
        const ox = hit ? 285 + (p - 0.42) * 180 : 445 - (p / 0.42) * 160;
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(ox, 160, 15, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(255, 140); ctx.lineTo(285, 180); ctx.moveTo(285, 140); ctx.lineTo(255, 180); ctx.stroke();
      } else if (en === "refute") {
        // Golden proof-laser shatters red argument block cleanly into tumbling debris!
        const hit = p > 0.42;
        eng.drawFlame(155, 168, 0.92, 0.92, 1, { color: "gold", mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(195, 160); ctx.lineTo(195 + eng.clamp01(p * 2.4) * 205, 160); ctx.stroke();
        if (!hit) { ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(385, 130, 56, 62, 8); ctx.fill(); }
        else {
          const sp = eng.easeOutCubic((p - 0.42) / 0.5) * 58;
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(385 + sp, 130 - sp * 0.4, 24, 24); ctx.fillRect(415 + sp, 168 + sp * 0.3, 24, 24);
        }
      } else if (en === "contradict") {
        // Two opposing arrows (blue right, red left) collide dead center sparking brightly
        const col = eng.easeOutCubic(eng.clamp01(p * 1.8));
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(120 + col * 135, 148, 42, 24, 5); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(438 - col * 135, 148, 42, 24, 5); ctx.fill();
        if (col > 0.9) P.drawStar(ctx, 300, 160, 18, eng.t * 6, "#fde047", 1);
      } else if (en === "gainsay") {
        // Unshakeable golden monument stands firm while weak gray wave fizzles harmlessly against it
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(268, 102, 64, 102, 8); ctx.fill();
        const wx = 480 - prog * 145;
        ctx.strokeStyle = `rgba(148,163,184,${1 - prog * 0.8})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(wx, 158, 22, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
      } else {
        // rebut — 3 red claims fire sequentially from right; 3 crisp blue counters intercept every single one!
        [0, 1, 2].forEach((i) => {
          const rp = eng.clamp01((p - i * 0.22) / 0.42);
          if (rp > 0) {
            const y = 114 + i * 36;
            const meet = Math.min(0.5, rp) * 2;
            ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(465 - meet * 165, y, 8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(135 + meet * 165, y, 8, 0, Math.PI * 2); ctx.fill();
            if (rp > 0.5) P.drawRipple(ctx, 300, y, 10 + (rp - 0.5) * 40, "56,189,248", 1 - (rp - 0.5) * 2, 2);
          }
        });
      }
      return;
    }

    // ==================== 8. 宣告 (announcement — 4) ====================
    if (dir === "宣告") {
      if (en === "announce") {
        // Golden megaphone broadcasts 4 crisp public sound rings across stage
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath(); ctx.moveTo(185, 160); ctx.lineTo(245, 134); ctx.lineTo(245, 186); ctx.closePath(); ctx.fill();
        for (let k = 0; k < 4; k++) {
          const rp = ((eng.t * 1.0 + k * 0.25) % 1);
          ctx.strokeStyle = `rgba(253,224,71,${1 - rp})`; ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.arc(255 + rp * 185, 160, 18 + rp * 42, -0.75, 0.75); ctx.stroke();
        }
      } else if (en === "declare") {
        // Solemn crimson-gold banner unfurls tall with vertical spotlight beam
        P.drawSpotlight(ctx, 300, 24, 155, 0.22 * prog, "253,224,71", eng.t);
        ctx.fillStyle = "#cbd5e1"; ctx.fillRect(260, 76, 6, 130);
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(266, 80, prog * 96, 52, 4); ctx.fill();
        if (prog > 0.6) P.drawStar(ctx, 314, 106, 14, 0, "#fde047", 1);
      } else if (en === "proclaim") {
        // Twin royal golden trumpets fanfare from left & right showering celebratory stars!
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(125, 148); ctx.lineTo(185, 128); ctx.lineTo(185, 168); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(475, 148); ctx.lineTo(415, 128); ctx.lineTo(415, 168); ctx.closePath(); ctx.fill();
        [235, 300, 365].forEach((sx, i) => P.drawStar(ctx, sx, 114 - prog * 28 + (i === 1 ? -16 : 0), 15 * prog, eng.t * 2 + i, "#fde047", 1));
      } else {
        // pronounce — Heavy judicial gavel strikes block, locking an official crimson-gold verdict seal!
        const hit = p > 0.42;
        ctx.save(); ctx.translate(345, 166); ctx.rotate(hit ? 0 : -0.65);
        ctx.fillStyle = "#d97706"; ctx.fillRect(-58, -5, 58, 10);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(-72, -16, 26, 32, 4); ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#78350f"; ctx.fillRect(262, 186, 76, 18);
        if (hit) P.drawRipple(ctx, 300, 186, 20 + (p - 0.42) * 130, "239,68,68", 1 - (p - 0.42) * 1.7, 3);
      }
      return;
    }

    // ==================== 9. 教授 (teaching — 4) ====================
    if (en === "teach") {
      // Classroom chalkboard on left; mentor flame transmits glowing knowledge sparks to little blue student
      ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 4;
      ctx.fillRect(95, 96, 105, 76); ctx.strokeRect(95, 96, 105, 76);
      eng.drawFlame(235, 168 + bob * 0.4, 0.96, 0.96, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(425, 174 + bob * 0.4, 0.74, 0.74, 1, { color: "blue", mood: "happy", lookX: -3 });
      P.drawStar(ctx, 270 + prog * 125, 148 - Math.sin(prog * Math.PI) * 32, 12, eng.t * 2, "#fde047", 1);
    } else if (en === "train") {
      // Practical drill hurdle: little blue trainee repeatedly leaps over bar getting higher each rep!
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(300, 158, 10, 48);
      const rep = (p * 3) % 1;
      const x = 185 + rep * 230, y = 172 - Math.sin(rep * Math.PI) * 68;
      eng.drawFlame(x, y, 0.82, 0.82, 1, { color: "blue", mood: "tense", lookX: 3 });
    } else if (en === "tutor") {
      // Cozy desk lamp spotlight illuminating close 1-on-1 mentoring; student's lightbulb lights right up!
      P.drawSpotlight(ctx, 300, 38, 185, 0.2, "253,224,71", eng.t);
      eng.drawFlame(255, 168 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(345, 174 + bob * 0.3, 0.74, 0.74, 1, { color: "blue", mood: "happy", lookX: -2.5 });
      if (prog > 0.5) P.drawStar(ctx, 345, 118, 14 * ((prog - 0.5) * 2), eng.t * 2, "#fde047", 1);
    } else {
      // educate — Long-term nurturing sunlight grows a small sprout & young flame tall and radiant!
      P.drawSpotlight(ctx, 300, 28, 220, 0.18, "253,224,71", eng.t);
      const sc = 0.56 + prog * 0.62;
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(215, 206); ctx.lineTo(215, 206 - prog * 92); ctx.stroke();
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(215, 206 - prog * 96, 18 * prog, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(345, 182 - prog * 18, sc, sc, 1, { color: prog > 0.7 ? "gold" : "blue", mood: "happy" });
    }
  };
})();
