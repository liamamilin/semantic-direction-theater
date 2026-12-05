// Zero-Text 3-Act Mime Scene: #21 比较 (Comparison — 33/33 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["比较"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "exceed" || en === "top" || en === "go beyond" || en === "fit") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(320, 130, "#fde047", 20, 3.2);
      }, 1050);
    } else if (en === "tally with" || en === "square with" || en === "suit") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 155, "#4ade80", 18, 2.8);
      }, 1150);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["比较"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 相似 (resemblance — 6) ====================
    if (dir === "相似") {
      if (en === "resemble") {
        // Two closely resembling flames with a glowing golden wavy ~ symbol between them
        eng.drawFlame(195, 168 + bob, 0.94, 0.94, 1, { mood: "happy" });
        eng.drawFlame(405, 168 + bob, 0.92, 0.92, 1, { color: "gold", mood: "happy" });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.lineCap = "round";
        [152, 168].forEach((y) => {
          ctx.beginPath(); ctx.moveTo(276, y); ctx.quadraticCurveTo(288, y - 9, 300, y); ctx.quadraticCurveTo(312, y + 9, 324, y); ctx.stroke();
        });
      } else if (en === "be like") {
        // Casual visual simile: flame linked via bright dotted arc to a beaming little sun
        eng.drawFlame(195, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
        P.drawStar(ctx, 410, 152, 26, eng.t * 1.2, "#fbbf24", 1);
        ctx.strokeStyle = "rgba(253,224,71,0.6)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(232, 156); ctx.quadraticCurveTo(300, 108, 376, 152); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "be similar to") {
        // Overlapping blue & gold Venn circles sharing a large bright common zone
        const overlap = prog * 36;
        ctx.fillStyle = "rgba(56,189,248,0.32)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(255 + overlap, 158, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(251,191,36,0.32)"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(345 - overlap, 158, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (en === "take after") {
        // Tall parent gold flame + mini child flame wearing the exact same tiny star crest & hopping in sync!
        const hop = Math.abs(Math.sin(eng.t * 3.5)) * 12;
        eng.drawFlame(220, 158 - hop, 1.15, 1.15, 1, { color: "gold", mood: "happy" });
        P.drawStar(ctx, 220, 96 - hop, 11, eng.t, "#fde047", 1);
        eng.drawFlame(365, 178 - hop * 0.7, 0.65, 0.65, 1, { color: "gold", mood: "happy" });
        P.drawStar(ctx, 365, 138 - hop * 0.7, 7, eng.t, "#fde047", 1);
      } else if (en === "look like") {
        // Giant observing eye icon at top; below, two shapes share identical visual silhouettes
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(300, 74, 38, 18, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300, 74, 9, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(205, 174, 0.9, 0.9, 1, { mood: "happy" });
        eng.drawFlame(395, 174, 0.9, 0.9, 1, { color: "blue", mood: "happy" });
      } else {
        // smack of — Suspicious purple-green aroma wisps drift from right orb; flame sniffs warily!
        eng.drawFlame(195, 168, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        ctx.fillStyle = "#6b21a8"; ctx.beginPath(); ctx.arc(415, 166, 26, 0, Math.PI * 2); ctx.fill();
        [-14, 0, 14].forEach((oy, i) => {
          ctx.strokeStyle = "rgba(163,230,53,0.75)"; ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let x = 0; x < 145 * prog; x += 6) {
            const y = 160 + oy + Math.sin(x * 0.1 + eng.t * 6 + i) * 6;
            if (x === 0) ctx.moveTo(385 - x, y); else ctx.lineTo(385 - x, y);
          }
          ctx.stroke();
        });
      }
      return;
    }

    // ==================== 2. 相异 (difference — 5) ====================
    if (dir === "相异") {
      if (en === "differ from") {
        // Blue circle vs orange square separated by bold crimson ≠ symbol
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(185, 160, 32, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.roundRect(383, 128, 64, 64, 8); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(278, 152); ctx.lineTo(322, 152); ctx.moveTo(278, 168); ctx.lineTo(322, 168); ctx.moveTo(312, 136); ctx.lineTo(288, 184); ctx.stroke();
      } else if (en === "vary") {
        // 5 colorful bars oscillating at completely different heights & rhythms
        [0, 1, 2, 3, 4].forEach((i) => {
          const h = 34 + Math.abs(Math.sin(eng.t * (1.8 + i * 0.45) + i * 1.4)) * 96;
          ctx.fillStyle = ["#38bdf8", "#4ade80", "#fbbf24", "#f472b6", "#a78bfa"][i];
          ctx.beginPath(); ctx.roundRect(145 + i * 68, 206 - h, 42, h, 6); ctx.fill();
        });
      } else if (en === "diverge") {
        // Single path splits into upper-right & lower-right branches; two flames drift farther apart!
        ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(100, 156); ctx.lineTo(220, 156); ctx.lineTo(485, 76); ctx.moveTo(220, 156); ctx.lineTo(485, 206); ctx.stroke();
        const x = 140 + prog * 310;
        const spread = Math.max(0, (x - 220) / 265);
        eng.drawFlame(x, 156 - spread * 72, 0.78, 0.78, 1, { mood: "calm", lookX: 2.5 });
        eng.drawFlame(x, 156 + spread * 42, 0.78, 0.78, 1, { color: "blue", mood: "calm", lookX: 2.5 });
      } else if (en === "contrast with") {
        // Dramatic split screen: dark obsidian left half with bright white moon vs warm gold right half with dark star
        ctx.fillStyle = "#090d16"; ctx.fillRect(90, 74, 210, 132);
        ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(195, 140, 28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(300, 74, 210, 132);
        P.drawStar(ctx, 405, 140, 28, eng.t * 0.8, "#0f172a", 1);
      } else {
        // be unlike — Soft round blue waterdrop & sharp jagged crimson star turned back-to-back
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(195, 162, 30, 0, Math.PI * 2); ctx.fill();
        P.drawStar(ctx, 405, 162, 32, eng.t * 2, "#ef4444", 1);
        ctx.strokeStyle = "#64748b"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(300, 96); ctx.lineTo(300, 206); ctx.stroke(); ctx.setLineDash([]);
      }
      return;
    }

    // ==================== 3. 相等 (equality — 6) ====================
    if (dir === "相等") {
      if (en === "equal") {
        const h = 18 + prog * 82;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(165, 206 - h, 68, h, 6); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(367, 206 - h, 68, h, 6); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.fillRect(276, 148, 48, 7); ctx.fillRect(276, 166, 48, 7);
      } else if (en === "be equal to") {
        // Flame grows tall & radiant matching the stature of a heavy challenge monolith on right
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(375, 114, 62, 92, 8); ctx.fill();
        const sc = 0.72 + prog * 0.44;
        eng.drawFlame(215, 176 - prog * 18, sc, sc, 1, { color: prog > 0.75 ? "gold" : "orange", mood: "happy", lookX: 3 });
      } else if (en === "match") {
        // Complementary color rings glide neatly together & burst with a harmonious emerald star!
        const gap = (1 - prog) * 72;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(272 - gap, 158, 32, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(328 + gap, 158, 32, 0, Math.PI * 2); ctx.stroke();
        if (prog > 0.88) P.drawStar(ctx, 300, 158, 16, eng.t * 2, "#fde047", 1);
      } else if (en === "be equivalent to") {
        // Level golden balance scale: 1 big gold bar on left === 3 small silver coins on right!
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 128); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(175, 128); ctx.lineTo(425, 128); ctx.stroke();
        // 1 big gold bar left
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(162, 138, 48, 24, 5); ctx.fill();
        // 3 small silver coins right
        [385, 408, 431].forEach((cx) => { ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(cx, 150, 9, 0, Math.PI * 2); ctx.fill(); });
      } else if (en === "tally with") {
        // Two vertical ledger columns; 4 rows connect horizontally one-by-one turning bright green!
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
        ctx.strokeRect(150, 86, 62, 118); ctx.strokeRect(388, 86, 62, 118);
        for (let i = 0; i < 4; i++) {
          const hit = p > 0.12 + i * 0.18;
          const y = 104 + i * 26;
          ctx.fillStyle = hit ? "#4ade80" : "#64748b";
          ctx.beginPath(); ctx.arc(181, y, 6, 0, Math.PI * 2); ctx.arc(419, y, 6, 0, Math.PI * 2); ctx.fill();
          if (hit) { ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(192, y); ctx.lineTo(408, y); ctx.stroke(); }
        }
      } else {
        // square with — Blue square slides smoothly into matching dashed fact-square & snaps flush green!
        ctx.strokeStyle = "#4ade80"; ctx.setLineDash([5, 4]); ctx.lineWidth = 3;
        ctx.strokeRect(262, 116, 76, 76); ctx.setLineDash([]);
        const sx = 120 + prog * 142;
        ctx.fillStyle = prog > 0.9 ? "rgba(74,222,128,0.45)" : "rgba(56,189,248,0.5)";
        ctx.fillRect(sx, 116, 76, 76);
      }
      return;
    }

    // ==================== 4. 超过 (excess — 6) ====================
    if (dir === "超过") {
      if (en === "exceed") {
        // Red ceiling limit line at y=126; green bar surges straight PAST the ceiling!
        const h = 24 + prog * 136;
        ctx.fillStyle = h > 80 ? "#4ade80" : "#38bdf8";
        ctx.beginPath(); ctx.roundRect(264, 206 - h, 72, h, 6); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(160, 126); ctx.lineTo(440, 126); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "surpass") {
        // Towering blue peak in center; golden flame arcs majestically high OVER its summit!
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.moveTo(215, 206); ctx.lineTo(300, 118); ctx.lineTo(385, 206); ctx.closePath(); ctx.fill();
        const x = 135 + prog * 330, y = 172 - Math.sin(prog * Math.PI) * 112;
        eng.drawFlame(x, y, 0.94, 0.94, 1, { color: "gold", mood: "happy", lookX: 3 });
      } else if (en === "outdo") {
        // Blue flame shows medium star; orange flame proudly conjures a MASSIVE gleaming star twice the size!
        eng.drawFlame(185, 170, 0.88, 0.88, 1, { color: "blue", mood: "normal", lookX: 2.5 });
        P.drawStar(ctx, 185, 108, 12, eng.t, "#38bdf8", 1);
        eng.drawFlame(405, 170, 0.94, 0.94, 1, { mood: "happy", lookX: -2.5 });
        P.drawStar(ctx, 405, 96, 28 * prog, eng.t * 2, "#fde047", 1);
      } else if (en === "outstrip") {
        // Blue flame jogs steadily while blazing orange flame rockets far ahead leaving it in the dust!
        const bx = 120 + prog * 135;
        const ox = 120 + Math.pow(prog, 0.85) * 375;
        eng.drawFlame(bx, 174, 0.84, 0.84, 0.8, { color: "blue", mood: "tense", lookX: 3 });
        ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox - 68, 162); ctx.lineTo(ox - 24, 162); ctx.stroke();
        eng.drawFlame(ox, 166, 0.98, 0.92, 1, { color: "gold", mood: "happy", lookX: 3.5 });
      } else if (en === "go beyond") {
        // Blue circular boundary line encloses stage; flame boldly breaks straight past the perimeter!
        ctx.strokeStyle = "#38bdf8"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(245, 160, 82, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(225 + prog * 235, 164 - prog * 18, 0.94, 0.94, 1, { color: prog > 0.45 ? "gold" : "orange", mood: "happy", lookX: 3 });
      } else {
        // top — 3-step leaderboard bars; flame leaps right onto the #1 highest golden peak!
        ctx.fillStyle = "#334155"; ctx.fillRect(185, 152, 54, 54); ctx.fillRect(361, 166, 54, 40);
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(273, 122, 54, 84);
        const y = 168 - Math.sin(prog * Math.PI) * 48 - prog * 76;
        eng.drawFlame(185 + prog * 115, y, 0.9, 0.9, 1, { color: "gold", mood: "happy" });
      }
      return;
    }

    // ==================== 5. 不及 (shortfall — 5) ====================
    if (dir === "不及") {
      if (en === "fall short of") {
        // Green standard line at y=98; orange bar rises hard but stalls noticeably below it
        ctx.strokeStyle = "#4ade80"; ctx.setLineDash([6, 5]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(175, 98); ctx.lineTo(425, 98); ctx.stroke(); ctx.setLineDash([]);
        const h = prog * 72;
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.roundRect(268, 206 - h, 64, h, 6); ctx.fill();
      } else if (en === "lag behind") {
        // Pack of 3 fast blue flames sprints far ahead right while tired orange flame falls far behind!
        const lead = 250 + prog * 240;
        [0, 34, 68].forEach((ox) => eng.drawFlame(lead - ox, 170, 0.72, 0.72, 0.9, { color: "blue", mood: "happy", lookX: 3 }));
        eng.drawFlame(95 + prog * 110, 174, 0.85, 0.85, 1, { mood: "sad", lookX: 3 });
      } else if (en === "trail behind") {
        // Close 2nd-place chase: orange stays right behind blue leader's heels without catching up
        const lead = 225 + prog * 235;
        eng.drawFlame(lead, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 3 });
        eng.drawFlame(lead - 84, 170 + bob * 0.4, 0.88, 0.88, 1, { mood: "tense", lookX: 3 });
      } else if (en === "be less than") {
        // Small orange orb vs large blue orb with crisp golden '<' sign between them
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(190, 162, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(415, 152, 40, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(314, 144); ctx.lineTo(284, 160); ctx.lineTo(314, 176); ctx.stroke();
      } else {
        // come short of — Target star sits on far right ledge; thrown golden arc drops short into gap!
        P.drawStar(ctx, 455, 134, 18, eng.t * 1.5, "#fde047", 1);
        eng.drawFlame(135, 168, 0.88, 0.88, 1, { mood: "sad", lookX: 3 });
        const ax = 170 + prog * 185, ay = 158 - Math.sin(prog * Math.PI) * 58 + prog * 36;
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(ax, ay, 9, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 6. 适合 (suitability — 5) ====================
    if (en === "fit") {
      // Blue socket with exact circular cutout; exact-sized orange disc slides snugly in & glows green!
      ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(240, 108, 120, 96, 12); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(300, 156, 30, 0, Math.PI * 2); ctx.fill();
      const ox = 125 + prog * 175;
      ctx.fillStyle = prog > 0.9 ? "#4ade80" : "#fb923c";
      ctx.beginPath(); ctx.arc(ox, 156, 29, 0, Math.PI * 2); ctx.fill();
    } else if (en === "suit") {
      // Stylish matching cyan-gold halo cloak settles onto flame -> harmonious sparkle burst!
      eng.drawFlame(300, 170 + bob * 0.4, 0.96, 0.96, 1, { mood: "happy" });
      const drop = eng.easeOutBack(eng.clamp01(p * 1.4));
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(300, 164 - (1 - drop) * 58, 42, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke();
      if (drop > 0.85) P.drawStar(ctx, 345, 120, 13, eng.t * 2, "#fde047", 1);
    } else if (en === "befit") {
      // Dignified velvet throne & matching royal crown settle naturally on stately golden flame
      ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.roundRect(250, 114, 100, 92, [18, 18, 4, 4]); ctx.fill();
      eng.drawFlame(300, 168, 0.94, 0.94, 1, { color: "gold", mood: "calm" });
      const drop = eng.easeOutCubic(eng.clamp01(p * 1.5));
      P.drawStar(ctx, 300, 74 + drop * 44, 15, 0, "#fde047", 1);
    } else if (en === "become (sb)") {
      // Graceful violet-gold ribbon bow fastens neatly onto flame, radiating refined charm
      eng.drawFlame(300, 168 + bob * 0.4, 0.96, 0.96, 1, { mood: "happy" });
      const s = eng.easeOutBack(eng.clamp01(p * 1.5));
      ctx.fillStyle = "#c084fc";
      ctx.beginPath(); ctx.moveTo(300, 184); ctx.lineTo(300 - 18 * s, 174); ctx.lineTo(300 - 18 * s, 194); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(300, 184); ctx.lineTo(300 + 18 * s, 174); ctx.lineTo(300 + 18 * s, 194); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 184, 5 * s, 0, Math.PI * 2); ctx.fill();
    } else {
      // be suitable for — 3 shape slots (triangle, circle, square); square skips first two & locks cleanly into #3!
      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(190, 134); ctx.lineTo(212, 174); ctx.lineTo(168, 174); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(300, 154, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = prog > 0.85 ? "#4ade80" : "#38bdf8"; ctx.strokeRect(390, 134, 40, 40);
      const sx = 120 + prog * 270;
      ctx.fillStyle = prog > 0.85 ? "#4ade80" : "#fbbf24";
      ctx.fillRect(sx, 136, 36, 36);
    }
  };
})();
