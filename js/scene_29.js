// Zero-Text 3-Act Mime Scene: #29 认知 (Cognition — 74/74 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["认知"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "discover" || en === "realize" || en === "see (= understand)" || en === "conclude (that)" || en === "rate") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(310, 130, "#fde047", 20, 3.1);
      }, 850);
    } else if (en === "grasp" || en === "comprehend" || en === "ascertain" || en === "identify") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 145, "#4ade80", 16, 2.8);
      }, 820);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["认知"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 知道 (knowledge — 4) ====================
    if (dir === "知道") {
      if (en === "know") {
        eng.drawFlame(300, 174 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy" });
        ctx.fillStyle = `rgba(253,224,71,${0.25 * prog})`; ctx.beginPath(); ctx.arc(300, 114, 34 * prog, 0, Math.PI * 2); ctx.fill();
        P.drawStar(ctx, 300, 114, 18 * prog, eng.t * 1.2, "#fde047", 1);
      } else if (en === "be aware of") {
        eng.drawFlame(185, 172, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(430, 154, 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(251,191,36,${0.7 * prog})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(185, 162, 65 + prog * 175, -0.45, 0.35); ctx.stroke();
      } else if (en === "be conscious of") {
        eng.drawFlame(300, 174, 0.92, 0.92, 1, { mood: "calm" });
        [0, 1, 2].forEach((i) => {
          ctx.strokeStyle = `rgba(167,139,250,${0.75 - i * 0.2})`; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(300, 164, 32 + i * 20 + prog * 14, 0, Math.PI * 2); ctx.stroke();
        });
      } else {
        // know of — Distant dim silhouette linked by thin dotted line
        eng.drawFlame(155, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "rgba(148,163,184,0.6)"; ctx.setLineDash([4, 6]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(195, 154); ctx.lineTo(195 + prog * 235, 134); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(148,163,184,0.35)"; ctx.beginPath(); ctx.arc(455, 134, 20, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 2. 认为 (belief — 6) ====================
    if (dir === "认为") {
      if (en === "think") {
        eng.drawFlame(220, 176 + bob * 0.3, 0.92, 0.92, 1, { mood: "calm", lookX: 2 });
        ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(350, 118, 36 * prog, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 350, 118, 13 * prog, eng.t * 2, "#fde047", 1);
      } else if (en === "believe") {
        eng.drawFlame(300, 174, 0.94, 0.94, 1, { color: "gold", mood: "happy" });
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 164, 48 * prog, 0, Math.PI * 2); ctx.stroke();
        P.drawStar(ctx, 300, 102, 16 * prog, 0, "#fde047", 1);
      } else if (en === "hold (that)") {
        // Formal thesis plaque planted firmly on pedestal
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(262, 176, 76, 30);
        eng.drawFlame(185, 174, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(245, 112 + (1 - prog) * 35, 110, 58, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(265, 136 + (1 - prog) * 35, 70, 7);
      } else if (en === "suppose") {
        // Tentative dotted hypothesis bubble gently bobbing
        eng.drawFlame(200, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 2 });
        ctx.strokeStyle = "#a78bfa"; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(365, 126 + Math.sin(eng.t * 3) * 8, 34 * prog, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "reckon") {
        // Quick 3-bead abacus flicking into an approximate amber bar
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(165, 148); ctx.lineTo(435, 148); ctx.stroke();
        [0, 1, 2].forEach((i) => {
          const bx = 200 + i * 28 + prog * 125;
          ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(bx, 148, 12, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#fde047"; ctx.fillRect(240, 178, prog * 120, 10);
      } else {
        // figure — Two puzzle blocks snap together producing green conclusion dot
        const gap = (1 - prog) * 75;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(245 - gap, 132, 48, 48, 7); ctx.fill();
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.roundRect(307 + gap, 132, 48, 48, 7); ctx.fill();
        if (prog > 0.85) P.drawStar(ctx, 300, 104, 14, eng.t * 2, "#4ade80", 1);
      }
      return;
    }

    // ==================== 3. 理解 (comprehension — 5) ====================
    if (dir === "理解") {
      if (en === "understand") {
        // Tangled wave transforms smoothly into clean emerald line entering happy flame
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 115; x <= 290; x += 6) {
          const y = 156 + Math.sin(x * 0.14) * 20;
          if (x === 115) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(290, 156); ctx.lineTo(290 + prog * 125, 156); ctx.stroke();
        eng.drawFlame(440, 172, 0.92, 0.92, 1, { mood: prog > 0.7 ? "happy" : "calm", lookX: -3 });
      } else if (en === "grasp") {
        // Twin curved clamp-arcs decisively grip glowing core orb!
        P.drawStar(ctx, 300, 152, 18, eng.t * 1.5, "#fde047", 1);
        const d = 58 - prog * 30;
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(300 - d, 152, 26, -0.9, 0.9); ctx.stroke();
        ctx.beginPath(); ctx.arc(300 + d, 152, 26, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke();
      } else if (en === "comprehend") {
        // Panoramic dome lights up 4 interconnected cyan network nodes simultaneously!
        const pts = [[220, 128], [380, 128], [240, 184], [360, 184]];
        ctx.strokeStyle = `rgba(56,189,248,${0.8 * prog})`; ctx.lineWidth = 2.5;
        pts.forEach(([x1, y1], i) => pts.slice(i + 1).forEach(([x2, y2]) => {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }));
        pts.forEach(([x, y]) => {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, y, 10 * prog, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 156, 98 * prog, 0, Math.PI * 2); ctx.stroke();
      } else if (en === "follow (= understand)") {
        // Blue guide orb weaves across stage; orange dot tracks smoothly right behind!
        const x1 = 165 + prog * 285, y1 = 152 + Math.sin(prog * Math.PI * 3) * 32;
        const p2 = Math.max(0, prog - 0.14);
        const x2 = 165 + p2 * 285, y2 = 152 + Math.sin(p2 * Math.PI * 3) * 32;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x1, y1, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(x2, y2, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x1, y1); ctx.stroke();
      } else {
        // see (= understand) — Sudden bright aha-flash sunburst right above happy flame!
        eng.drawFlame(300, 178, 0.94, 0.94, 1, { mood: p > 0.35 ? "happy" : "calm" });
        if (p > 0.35) {
          const ap = eng.easeOutBack(eng.clamp01((p - 0.35) / 0.45));
          P.drawStar(ctx, 300, 102, 24 * ap, eng.t * 3, "#fde047", 1);
          P.drawRipple(ctx, 300, 102, 18 + ap * 65, "253,224,71", 1 - ap * 0.6, 3);
        }
      }
      return;
    }

    // ==================== 4. 记忆 (memory — 6) ====================
    if (dir === "记忆") {
      if (en === "remember") {
        // Golden memory crystal safely glowing inside translucent blue mind-vault
        ctx.fillStyle = "rgba(56,189,248,0.16)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 152, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 300, 152, 20 + Math.sin(eng.t * 4) * 3, eng.t, "#fde047", 1);
      } else if (en === "recall") {
        // Memory star rises briskly straight up from deep blue archive drawer into spotlight!
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(235, 166, 130, 38, 6); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, 300, 184 - prog * 86, 18, eng.t * 1.8, "#fde047", 1);
      } else if (en === "recollect") {
        // 3 scattered memory shards drift back together from corners forming one golden star
        const d = (1 - prog) * 115;
        [[300 - d, 118], [300 + d, 118], [300, 188 + d * 0.4]].forEach(([x, y]) => {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
        });
        if (prog > 0.78) P.drawStar(ctx, 300, 152, 20 * ((prog - 0.78) / 0.22), eng.t * 2, "#fde047", 1);
      } else if (en === "bear in mind") {
        // Flame walks steadily right while keeping a bright cyan reminder-ring orbiting its crown!
        const fx = 165 + prog * 265;
        eng.drawFlame(fx, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(fx, 124, 24, 9, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (en === "call to mind") {
        // Passing pink trigger-orb taps flame -> dormant golden scene-bubble blooms brightly overhead!
        const tx = 130 + Math.min(1, p * 2.2) * 140;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(tx, 168, 9, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 176, 0.92, 0.92, 1, { mood: p > 0.45 ? "happy" : "calm" });
        if (p > 0.45) {
          const bp = eng.easeOutBack((p - 0.45) / 0.55);
          ctx.fillStyle = "rgba(253,224,71,0.22)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(385, 108, 34 * bp, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          P.drawStar(ctx, 385, 108, 14 * bp, eng.t * 2, "#fde047", 1);
        }
      } else {
        // think back — Curved rewind arc sweeping left illuminating a warm past pastel star!
        eng.drawFlame(420, 174, 0.9, 0.9, 1, { mood: "calm", lookX: -3 });
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(385, 146); ctx.quadraticCurveTo(285, 86, 385 - prog * 215, 136); ctx.stroke();
        P.drawStar(ctx, 165, 136, 18 * prog, eng.t, "#f472b6", prog);
      }
      return;
    }

    // ==================== 5. 遗忘 (forgetting — 5) ====================
    if (dir === "遗忘") {
      if (en === "forget") {
        eng.drawFlame(300, 176, 0.92, 0.92, 1, { mood: "calm" });
        ctx.globalAlpha = Math.max(0.05, 1 - prog);
        P.drawStar(ctx, 300 + prog * 45, 128 - prog * 68, 16, eng.t, "#fde047", 1);
        ctx.globalAlpha = 1;
      } else if (en === "lose track of") {
        // Spinning clock & drifting target wander off-screen while flame looks around lost
        const a = eng.t * 6;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(175, 118, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(175, 118); ctx.lineTo(175 + Math.cos(a) * 16, 118 + Math.sin(a) * 16); ctx.stroke();
        eng.drawFlame(300, 174, 0.9, 0.9, 1, { mood: "surprised", lookX: Math.sin(eng.t * 5) * 3 });
        ctx.fillStyle = `rgba(56,189,248,${1 - prog * 0.8})`;
        ctx.beginPath(); ctx.arc(370 + prog * 150, 140 - prog * 35, 10, 0, Math.PI * 2); ctx.fill();
      } else if (en === "let slip") {
        // Golden marble slips through a bottom gap in cyan cup & drops away
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 132, 34, 0.25, Math.PI * 0.42); ctx.stroke();
        ctx.beginPath(); ctx.arc(300, 132, 34, Math.PI * 0.58, Math.PI - 0.25); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 134 + prog * 95, 10, 0, Math.PI * 2); ctx.fill();
      } else if (en === "draw a blank") {
        // Empty white dashed frame overhead — hollow ripple inside, nothing there!
        eng.drawFlame(300, 178, 0.9, 0.9, 1, { mood: "surprised" });
        ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(245, 78, 110, 56, 10); ctx.stroke(); ctx.setLineDash([]);
        P.drawRipple(ctx, 300, 106, 8 + prog * 28, "148,163,184", 1 - prog, 2);
      } else {
        // fail to recall — Retrieval hook dips into dark archive box and comes back up empty!
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
        ctx.fillRect(245, 166, 110, 38); ctx.strokeRect(245, 166, 110, 38);
        const hy = 98 + Math.sin(prog * Math.PI) * 76;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 74); ctx.lineTo(300, hy); ctx.arc(292, hy, 8, 0, Math.PI); ctx.stroke();
      }
      return;
    }

    // ==================== 6. 得知 (discovery — 7) ====================
    if (dir === "得知") {
      if (en === "learn (that)") {
        // Fresh cyan news-orb glides in from right lighting up flame!
        eng.drawFlame(185, 172, 0.92, 0.92, 1, { mood: prog > 0.7 ? "happy" : "calm", lookX: 3 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(465 - prog * 245, 148, 12, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.75) P.drawStar(ctx, 185, 118, 14, eng.t * 2, "#fde047", 1);
      } else if (en === "find out") {
        // Dark curtain slides back revealing glowing emerald truth orb!
        P.drawStar(ctx, 300, 152, 22, eng.t * 1.5, "#4ade80", 1);
        ctx.fillStyle = "#1e293b"; ctx.fillRect(220 + prog * 175, 104, 160, 96);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(245 + prog * 105, 152, 22, 0, Math.PI * 2); ctx.stroke();
      } else if (en === "discover") {
        // Explorer spotlight sweeps dark void unveiling sparkling golden diamond island!
        P.drawSpotlight(ctx, 180 + prog * 170, 30, 150, 0.25, "56,189,248", eng.t);
        if (prog > 0.45) {
          const dp = (prog - 0.45) / 0.55;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.moveTo(370, 120); ctx.lineTo(404, 156); ctx.lineTo(370, 192); ctx.lineTo(336, 156); ctx.closePath(); ctx.fill();
          P.drawStar(ctx, 370, 114, 14 * dp, eng.t * 3, "#fde047", 1);
        }
      } else if (en === "come to know") {
        // Gradual sunrise clarity: hazy dark circle warms & sharpens into luminous gold crystal!
        ctx.fillStyle = `rgba(100,116,139,${0.6 * (1 - prog)})`; ctx.beginPath(); ctx.arc(300, 152, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(253,224,71,${prog})`; ctx.beginPath(); ctx.arc(300, 152, 28 * prog, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(165, 174, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      } else if (en === "hear of") {
        // Faint distant blue ripples carry a tiny rumor-orb from far right edge to flame
        eng.drawFlame(165, 172, 0.9, 0.9, 1, { mood: "surprised", lookX: 3 });
        for (let k = 0; k < 3; k++) {
          const rp = (eng.t * 0.8 + k * 0.33) % 1;
          ctx.strokeStyle = `rgba(125,211,252,${0.7 * (1 - rp)})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(470 - rp * 255, 148, 10 + rp * 18, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
        }
      } else if (en === "ascertain") {
        // Precision laser caliper scans block -> locks crisp emerald verification ring!
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(256, 124, 88, 60, 8); ctx.fill();
        const sx = 256 + prog * 88;
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sx, 114); ctx.lineTo(sx, 194); ctx.stroke();
        if (prog > 0.82) P.drawRipple(ctx, 300, 154, 24 + (prog - 0.82) * 140, "74,222,128", 1 - (prog - 0.82) * 4.5, 3);
      } else {
        // realize — Star was sitting right beside flame; spotlight clicks on & flame jumps in sudden realization!
        P.drawStar(ctx, 375, 166, 18, eng.t * 1.5, "#fde047", 1);
        const lit = p > 0.4;
        if (lit) P.drawSpotlight(ctx, 330, 26, 170, 0.28, "253,224,71", eng.t);
        const jump = lit ? Math.sin(eng.clamp01((p - 0.4) / 0.4) * Math.PI) * 28 : 0;
        eng.drawFlame(255, 174 - jump, 0.92, 0.92, 1, { mood: lit ? "surprised" : "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 7. 推断 (inference — 6) ====================
    if (dir === "推断") {
      if (en === "infer") {
        // 2 subtle clue dots project dotted violet rays converging onto hidden star behind screen!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(155, 124, 9, 0, Math.PI * 2); ctx.arc(155, 184, 9, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#c084fc"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(165, 124); ctx.lineTo(165 + prog * 235, 124 + prog * 30); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(165, 184); ctx.lineTo(165 + prog * 235, 184 - prog * 30); ctx.stroke(); ctx.setLineDash([]);
        if (prog > 0.78) P.drawStar(ctx, 410, 154, 18, eng.t * 2, "#fde047", 1);
      } else if (en === "conclude (that)") {
        // 3 evidence bars funnel downward locking a solid gold conclusion diamond!
        [220, 300, 380].forEach((x) => {
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x, 96); ctx.lineTo(x + (300 - x) * prog, 96 + prog * 68); ctx.stroke();
        });
        if (prog > 0.72) {
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath(); ctx.moveTo(300, 144); ctx.lineTo(330, 172); ctx.lineTo(300, 200); ctx.lineTo(270, 172); ctx.closePath(); ctx.fill();
        }
      } else if (en === "deduce") {
        // Strict top-down logic tree: 1 axiom -> 2 clean rails -> 1 crisp emerald gem
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 94, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
        const p1 = eng.clamp01(p * 2.2);
        ctx.beginPath(); ctx.moveTo(300, 106); ctx.lineTo(300 - p1 * 65, 106 + p1 * 42); ctx.moveTo(300, 106); ctx.lineTo(300 + p1 * 65, 106 + p1 * 42); ctx.stroke();
        if (p > 0.45) {
          const p2 = eng.clamp01((p - 0.45) * 2.2);
          ctx.beginPath(); ctx.moveTo(235, 148); ctx.lineTo(235 + p2 * 65, 148 + p2 * 40); ctx.moveTo(365, 148); ctx.lineTo(365 - p2 * 65, 148 + p2 * 40); ctx.stroke();
          if (p2 > 0.85) P.drawStar(ctx, 300, 188, 15, eng.t * 2, "#4ade80", 1);
        }
      } else if (en === "reason") {
        // 3 interlocked gears turning smoothly left-to-right transferring golden logic pulse
        [[215, 154, 24, 1], [275, 154, 24, -1], [335, 154, 24, 1]].forEach(([gx, gy, r, dirS]) => {
          ctx.save(); ctx.translate(gx, gy); ctx.rotate(eng.t * 2.2 * dirS);
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          ctx.restore();
        });
        P.drawStar(ctx, 415, 154, 16 * prog, eng.t * 2, "#fde047", 1);
      } else if (en === "work out") {
        // 4 scrambled colored tiles slide neatly into a crisp 2x2 glowing square!
        const off = (1 - prog) * 46;
        const cols = ["#38bdf8", "#4ade80", "#fbbf24", "#f472b6"];
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy], i) => {
          ctx.fillStyle = cols[i];
          ctx.beginPath(); ctx.roundRect(300 + dx * (22 + off) - 18, 152 + dy * (22 + off) - 18, 36, 36, 6); ctx.fill();
        });
      } else {
        // gather — 4 scattered tiny blue clue-dots drift inward into a soft loose amber cloud
        [[145, 108], [455, 108], [165, 194], [435, 194]].forEach(([sx, sy]) => {
          const x = sx + (300 - sx) * prog, y = sy + (152 - sy) * prog;
          ctx.fillStyle = "#7dd3fc"; ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = `rgba(251,191,36,${0.28 * prog})`; ctx.beginPath(); ctx.arc(300, 152, 36 * prog, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 8. 想象 (imagination — 6) ====================
    if (dir === "想象") {
      if (en === "imagine") {
        eng.drawFlame(205, 176 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2 });
        ["#f472b6", "#38bdf8", "#fde047", "#4ade80"].forEach((col, i) => {
          const a = eng.t * 1.4 + i * (Math.PI / 2);
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(365 + Math.cos(a) * 34 * prog, 124 + Math.sin(a) * 24 * prog, 11 * prog, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "picture") {
        // Glowing cinema frame paints a vivid mini mountain + sun scene
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(215, 88, 170, 108, 10); ctx.fill(); ctx.stroke();
        ctx.globalAlpha = prog;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(345, 116, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.moveTo(225, 190); ctx.lineTo(280, 132); ctx.lineTo(335, 190); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      } else if (en === "envision") {
        // Futuristic glowing cyan-gold skyline rises on right horizon!
        eng.drawFlame(140, 176, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        [270, 315, 365, 415, 460].forEach((bx, i) => {
          const h = (38 + (i % 3) * 28) * prog;
          ctx.fillStyle = i % 2 === 0 ? "#38bdf8" : "#fbbf24";
          ctx.fillRect(bx, 202 - h, 28, h);
        });
      } else if (en === "conceive") {
        // Cosmic violet spark spirals outward birthing a crisp hexagonal blueprint!
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const a = i * (Math.PI / 3) + eng.t * 0.8;
          const r = 46 * prog;
          const x = 300 + Math.cos(a) * r, y = 150 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        P.drawStar(ctx, 300, 150, 14, eng.t * 2, "#fde047", 1);
      } else if (en === "fancy") {
        // Whimsical pink-gold bubble dancing in a playful figure-eight loop!
        eng.drawFlame(175, 176, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        const t = eng.t * 2.2;
        const fx = 365 + Math.sin(t) * 65, fy = 128 + Math.sin(t * 2) * 24;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(fx, fy, 13, 0, Math.PI * 2); ctx.fill();
        P.drawStar(ctx, fx, fy - 18, 9, eng.t * 3, "#fde047", 1);
      } else {
        // dream — Crescent moon + pastel cloud bed where sleeping flame floats amid starlight!
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(435, 96, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#171d2b"; ctx.beginPath(); ctx.arc(443, 91, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(192,132,252,0.35)"; ctx.beginPath(); ctx.ellipse(300, 188, 86, 16, 0, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 162 - prog * 18, 0.9, 0.9, 0.92, { mood: "happy" });
        [235, 365].forEach((sx, i) => P.drawStar(ctx, sx, 118 - prog * 16, 10, eng.t * 1.5 + i, "#e0f2fe", 1));
      }
      return;
    }

    // ==================== 9. 怀疑 (doubt — 5) ====================
    if (dir === "怀疑") {
      if (en === "doubt") {
        // Dimming golden claim-orb beside purple question-hook
        eng.drawFlame(185, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.fillStyle = `rgba(253,224,71,${1 - prog * 0.65})`; ctx.beginPath(); ctx.arc(400, 156, 22, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(305, 128, 16, Math.PI * 1.1, Math.PI * 1.1 + prog * Math.PI * 1.3); ctx.stroke();
      } else if (en === "question (= doubt)") {
        // Challenging amber beams probing a tall blue authority pillar
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(380, 96, 56, 108);
        eng.drawFlame(165, 174, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        [-16, 16].forEach((dy) => {
          ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(205, 152); ctx.lineTo(205 + prog * 172, 152 + dy); ctx.stroke();
        });
      } else if (en === "suspect") {
        // Narrow beam locks onto shadowy orb lurking behind half-wall with pulsing crimson dot!
        ctx.fillStyle = "#334155"; ctx.fillRect(365, 144, 18, 60);
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(415, 166, 20, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(165, 174, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(205, 156); ctx.lineTo(205 + prog * 205, 166); ctx.stroke(); ctx.setLineDash([]);
        if (prog > 0.7) P.drawRipple(ctx, 415, 166, 16 + (prog - 0.7) * 90, "239,68,68", 1 - (prog - 0.7) * 3, 2.5);
      } else if (en === "be skeptical of") {
        // Flame holds a cool cyan glass shield inspecting a flashy spinning orb warily from afar
        eng.drawFlame(175, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(245, 118); ctx.lineTo(245, 198); ctx.stroke();
        P.drawStar(ctx, 415, 156, 22, eng.t * 4, "#f472b6", 1);
      } else {
        // have doubts about — Hesitating before a wobbly dashed bridge plank!
        eng.drawFlame(155, 172, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        ctx.save(); ctx.translate(330, 184); ctx.rotate(Math.sin(eng.t * 6) * 0.14);
        ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([8, 6]); ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-95, 0); ctx.lineTo(95, 0); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
      }
      return;
    }

    // ==================== 10. 预期 (expectation — 6) ====================
    if (dir === "预期") {
      if (en === "expect") {
        // Steady stepping dots march right; flame waits calmly at the exact next dotted slot!
        [150, 225, 300].forEach((x) => { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, 162, 10, 0, Math.PI * 2); ctx.fill(); });
        ctx.strokeStyle = "#fde047"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(375, 162, 13, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300 + prog * 75, 162, 10, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(445, 172, 0.88, 0.88, 1, { mood: "calm", lookX: -3 });
      } else if (en === "anticipate") {
        // Proactive catch-net already positioned ahead of incoming golden orb!
        const ox = 125 + prog * 235, oy = 112 + prog * 48;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ox, oy, 11, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(415, 174, 0.9, 0.9, 1, { mood: "happy", lookX: -3 });
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(365, 160, 24, Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
      } else if (en === "foresee") {
        // High gaze piercing past two hills to spot distant rising sun!
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(210, 206); ctx.lineTo(285, 146); ctx.lineTo(355, 206); ctx.lineTo(410, 152); ctx.lineTo(475, 206); ctx.closePath(); ctx.fill();
        eng.drawFlame(145, 168, 0.9, 0.9, 1, { color: "gold", mood: "calm", lookX: 3 });
        ctx.strokeStyle = "rgba(253,224,71,0.65)"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(182, 148); ctx.lineTo(182 + prog * 285, 148 - prog * 36); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(475, 112, 18 * prog, 0, Math.PI * 2); ctx.fill();
      } else if (en === "predict") {
        // 3 solid cyan data points extend smoothly into a dashed golden forecast curve!
        const pts = [[145, 186], [220, 168], [295, 146]];
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5;
        ctx.beginPath(); pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)); ctx.stroke();
        pts.forEach(([x, y]) => { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill(); });
        ctx.strokeStyle = "#fde047"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(295, 146); ctx.lineTo(295 + prog * 155, 146 - prog * 48); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "reckon on") {
        // Little house rests directly on a scheduled blue support block sliding cleanly underneath!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(140 + prog * 120, 176, 80, 26, 5); ctx.fill();
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(272, 128, 56, 46, 6); ctx.fill();
      } else {
        // look ahead to — Forward road leading eagerly to bright golden arch ahead!
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(110, 204); ctx.lineTo(475, 152); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(455, 156, 36 * prog, Math.PI, 0); ctx.stroke();
        eng.drawFlame(175 + prog * 65, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 11. 思考 (thought — 6) ====================
    if (dir === "思考") {
      if (en === "consider") {
        // Rotating cyan option-cube inspected thoughtfully by flame
        eng.drawFlame(185, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        ctx.save(); ctx.translate(365, 148); ctx.rotate(eng.t * 1.4);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5; ctx.strokeRect(-24, -24, 48, 48);
        ctx.restore();
      } else if (en === "think about") {
        // 3 pastel idea-beads orbiting gently inside casual cloud above flame
        eng.drawFlame(300, 178, 0.9, 0.9, 1, { mood: "calm" });
        ["#fde047", "#7dd3fc", "#f472b6"].forEach((col, i) => {
          const a = eng.t * 1.8 + i * (Math.PI * 2 / 3);
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 38, 108 + Math.sin(a) * 16, 8, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "ponder") {
        // Deep calm indigo aura with slow meditative violet ripples
        ctx.fillStyle = "rgba(30,27,75,0.55)"; ctx.fillRect(100, 80, 400, 128);
        eng.drawFlame(300, 174, 0.92, 0.92, 1, { mood: "calm" });
        P.drawRipple(ctx, 300, 154, 24 + prog * 88, "167,139,250", 1 - prog * 0.4, 2.5);
      } else if (en === "reflect on") {
        // Mirror water pool below reflects a past golden memory orb back up to flame!
        ctx.fillStyle = "rgba(56,189,248,0.22)"; ctx.fillRect(140, 184, 320, 22);
        eng.drawFlame(225, 166, 0.88, 0.88, 1, { mood: "calm", lookX: 2 });
        P.drawStar(ctx, 365, 134, 15, eng.t, "#fde047", 0.9);
        P.drawStar(ctx, 365, 196, 12, -eng.t, "#fde047", 0.4 * prog);
      } else if (en === "contemplate") {
        // Serene flame gazing steadily at a slow-spinning sacred golden ring under starry dome
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 112, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300 + Math.cos(eng.t) * 34, 112 + Math.sin(eng.t) * 34, 6, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 182, 0.84, 0.84, 1, { mood: "calm" });
      } else {
        // weigh up — Classic balance beam rocking smoothly comparing orange block vs blue sphere!
        const tilt = Math.sin(eng.t * 3.5) * 0.2;
        ctx.fillStyle = "#64748b"; ctx.fillRect(296, 152, 8, 52);
        ctx.save(); ctx.translate(300, 152); ctx.rotate(tilt);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-95, 0); ctx.lineTo(95, 0); ctx.stroke();
        ctx.fillStyle = "#fb923c"; ctx.fillRect(-110, -24, 28, 24);
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(95, -14, 14, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      return;
    }

    // ==================== 12. 辨识 (recognition — 4) ====================
    if (dir === "辨识") {
      if (en === "recognize") {
        // Blue silhouette emerges from mist -> warm golden recognition ring snaps around it!
        eng.drawFlame(165, 174, 0.9, 0.9, 1, { mood: prog > 0.6 ? "happy" : "calm", lookX: 3 });
        eng.drawFlame(445 - prog * 55, 174, 0.9, 0.9, 0.35 + prog * 0.65, { color: "blue", mood: "happy", lookX: -3 });
        if (prog > 0.6) P.drawRipple(ctx, 390, 160, 22 + (prog - 0.6) * 90, "253,224,71", 1 - (prog - 0.6) * 2.2, 3);
      } else if (en === "identify") {
        // Laser scanner sweeps 4 orbs locking crisp emerald ID-box onto #3!
        [185, 260, 335, 410].forEach((x, i) => {
          ctx.fillStyle = i === 2 && prog > 0.7 ? "#4ade80" : "#475569";
          ctx.beginPath(); ctx.arc(x, 156, 15, 0, Math.PI * 2); ctx.fill();
        });
        const sx = 165 + prog * 170;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.strokeRect(sx - 22, 130, 44, 52);
      } else if (en === "distinguish") {
        // Overlapping orange circle & cyan square cleanly parted by crisp white dividing line!
        const sep = prog * 54;
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(290 - sep, 156, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(288 + sep, 132, 46, 46);
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 102); ctx.lineTo(300, 102 + prog * 104); ctx.stroke();
      } else {
        // tell apart — Twin blue flames; magnifying glass reveals tiny golden dot on right twin!
        eng.drawFlame(235, 174, 0.88, 0.88, 1, { color: "blue", mood: "happy" });
        eng.drawFlame(365, 174, 0.88, 0.88, 1, { color: "blue", mood: "happy" });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(365, 140, 6 * prog, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(365, 140, 24 * prog, 0, Math.PI * 2); ctx.stroke();
      }
      return;
    }

    // ==================== 13. 学习 (study — 4) ====================
    if (dir === "学习") {
      if (en === "study") {
        // Open glowing book sending steady cyan knowledge-dots upward into attentive flame!
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(245, 184, 110, 18);
        ctx.fillStyle = "#f8fafc"; ctx.fillRect(252, 178, 44, 10); ctx.fillRect(304, 178, 44, 10);
        eng.drawFlame(300, 132, 0.88, 0.88, 1, { mood: "calm" });
        [0, 1, 2].forEach((i) => {
          const kp = (p * 1.6 + i * 0.33) % 1;
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(280 + i * 20, 176 - kp * 42, 4.5, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "learn (a subject)") {
        // 4-bar mastery meter fills progressively green -> gold graduation star crowns flame!
        eng.drawFlame(185, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        [0, 1, 2, 3].forEach((i) => {
          const filled = prog > i * 0.22 + 0.1;
          ctx.fillStyle = filled ? "#4ade80" : "#334155";
          ctx.fillRect(290 + i * 38, 188 - (i + 1) * 20, 26, (i + 1) * 20);
        });
        if (prog > 0.82) P.drawStar(ctx, 185, 116, 15, eng.t * 2, "#fde047", 1);
      } else if (en === "train in") {
        // 3 practice target rings hit cleanly in sequence by moving blue trainee!
        [220, 310, 400].forEach((rx, i) => {
          const hit = prog > (i + 1) * 0.28;
          ctx.strokeStyle = hit ? "#4ade80" : "#f59e0b"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(rx, 138, 18, 0, Math.PI * 2); ctx.stroke();
        });
        eng.drawFlame(165 + prog * 265, 178 - Math.abs(Math.sin(prog * Math.PI * 3)) * 34, 0.82, 0.82, 1, { color: "blue", mood: "tense", lookX: 3 });
      } else {
        // read up on — 3 rapid reference cards fan open shooting bursts of yellow fact-sparks into flame!
        [0, 1, 2].forEach((i) => {
          ctx.save(); ctx.translate(185, 178); ctx.rotate(-0.4 + i * 0.35 * prog);
          ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
          ctx.fillRect(-16, -42, 32, 42); ctx.strokeRect(-16, -42, 32, 42);
          ctx.restore();
        });
        eng.drawFlame(405, 172, 0.9, 0.9, 1, { mood: "happy", lookX: -3 });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(215 + prog * 155, 146, 8, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 14. 评价 (assessment — 4) ====================
    if (en === "regard as") {
      // Flame projects a purple-gold role frame right onto neutral blue orb
      eng.drawFlame(165, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(400, 162, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.roundRect(362, 124, 76 * prog, 76, 10); ctx.stroke();
    } else if (en === "rate") {
      // 5 star slots light up crisply 1 -> 4 gold stars!
      [170, 235, 300, 365, 430].forEach((sx, i) => {
        const lit = i < 4 && prog > i * 0.2;
        P.drawStar(ctx, sx, 148, 18, 0, lit ? "#fde047" : "#334155", 1);
      });
    } else if (en === "deem") {
      // Formal judicial seal descends stamping emerald verdict ring
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(225, 128, 150, 68, 8); ctx.fill(); ctx.stroke();
      const drop = eng.easeOutCubic(eng.clamp01(p * 1.7));
      ctx.fillStyle = "#b45309"; ctx.fillRect(282, 62 + drop * 64, 36, 22);
      if (p > 0.55) {
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 162, 18, 0, Math.PI * 2); ctx.stroke();
      }
    } else {
      // appraise — Jeweler's loupe inspects cyan gem while golden value-bar rises accurately beside it!
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath(); ctx.moveTo(260, 128); ctx.lineTo(290, 158); ctx.lineTo(260, 188); ctx.lineTo(230, 158); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(260, 158, 36, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.fillRect(360, 108, 28, 88);
      ctx.fillStyle = "#fde047"; ctx.fillRect(360, 196 - prog * 74, 28, prog * 74);
    }
  };
})();
