// Zero-Text 3-Act Mime Scene: #35 关系 (Relation — 42/42 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["关系"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "defend" || en === "split (from)" || en === "break with" || en === "divorce") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.2; eng.spawnParticles(300, 150, "#f97316", 18, 3.1); }
      }, 820);
    } else if (en === "marry" || en === "wed" || en === "unite with" || en === "befriend" || en === "safeguard") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 135, "#fde047", 20, 3.0);
      }, 880);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["关系"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 遇见 (meeting — 6) ====================
    if (dir === "遇见") {
      if (en === "meet") {
        const sep = 140 * (1 - prog) + 38;
        eng.drawFlame(300 - sep, 174 + bob * 0.3, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(300 + sep, 174 + bob * 0.3, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        if (prog > 0.78) P.drawRipple(ctx, 300, 156, 18 + (prog - 0.78) * 140, "253,224,71", 1 - (prog - 0.78) * 4, 2.5);
      } else if (en === "encounter") {
        // Mist reveals a towering glowing violet-cyan monolith face-to-face with surprised flame!
        ctx.fillStyle = `rgba(100,116,139,${0.55 * (1 - prog * 0.6)})`; ctx.fillRect(280, 78, 220, 128);
        ctx.fillStyle = "#4c1d95"; ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3;
        ctx.fillRect(385, 86, 56, 118); ctx.strokeRect(385, 86, 56, 118);
        eng.drawFlame(145 + prog * 115, 174, 0.9, 0.9, 1, { mood: prog > 0.55 ? "surprised" : "calm", lookX: 3 });
      } else if (en === "run into") {
        // Perpendicular crosswalk paths -> both hop happily in surprise right at center intersection!
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(115, 174); ctx.lineTo(485, 174); ctx.moveTo(300, 82); ctx.lineTo(300, 210); ctx.stroke();
        const hop = prog > 0.7 ? Math.sin((prog - 0.7) / 0.3 * Math.PI) * 18 : 0;
        eng.drawFlame(145 + prog * 125, 174 - hop, 0.86, 0.86, 1, { mood: prog > 0.7 ? "surprised" : "happy", lookX: 3 });
        eng.drawFlame(330, 96 + prog * 78 - hop, 0.86, 0.86, 1, { color: "blue", mood: prog > 0.7 ? "surprised" : "happy", lookX: -3 });
      } else if (en === "come across") {
        // Browsing 4 slate archive blocks -> stumbles on sparkling golden gem behind #3!
        [175, 255, 335, 415].forEach((bx, i) => {
          ctx.fillStyle = "#334155"; ctx.fillRect(bx - 18, 152, 36, 50);
          if (i === 2 && prog > 0.6) P.drawStar(ctx, bx, 134, 16, eng.t * 2.5, "#fde047", 1);
        });
        eng.drawFlame(135 + prog * 185, 174, 0.86, 0.86, 1, { mood: prog > 0.6 ? "happy" : "calm", lookX: 3 });
      } else if (en === "bump into") {
        // Rounding opposite sides of a corner wall, gently bumping with joyful yellow sparks!
        ctx.fillStyle = "#475569"; ctx.fillRect(292, 92, 16, 52);
        const col = p > 0.55;
        const dx = col ? 34 + (p - 0.55) * 38 : 135 - (p / 0.55) * 101;
        eng.drawFlame(300 - dx, 174, 0.88, 0.88, 1, { mood: col ? "surprised" : "happy", lookX: 3 });
        eng.drawFlame(300 + dx, 174, 0.88, 0.88, 1, { color: "blue", mood: col ? "surprised" : "happy", lookX: -3 });
        if (col) P.drawStar(ctx, 300, 146, 16, eng.t * 4, "#fde047", 1);
      } else {
        // come upon — Parting two green woodland trees unveils serene glowing blue pool!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(300, 188, 72 * prog, 18 * prog, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#16a34a";
        ctx.beginPath(); ctx.arc(255 - prog * 68, 146, 36, 0, Math.PI * 2); ctx.arc(345 + prog * 68, 146, 36, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(300, 134, 0.84, 0.84, 1, { mood: "happy" });
      }
      return;
    }

    // ==================== 2. 带领 (guidance — 4) ====================
    if (dir === "带领") {
      if (en === "lead") {
        // Leader marches boldly ahead carrying golden flag while 2 little blue flames follow proudly!
        const lx = 245 + prog * 185;
        eng.drawFlame(lx, 170, 0.94, 0.94, 1, { color: "gold", mood: "happy", lookX: 3 });
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(lx + 16, 114, 4, 54);
        ctx.beginPath(); ctx.moveTo(lx + 20, 114); ctx.lineTo(lx + 48, 124); ctx.lineTo(lx + 20, 134); ctx.closePath(); ctx.fill();
        [1, 2].forEach((i) => eng.drawFlame(lx - i * 56, 176, 0.72, 0.72, 1, { color: "blue", mood: "happy", lookX: 3 }));
      } else if (en === "guide") {
        // Warm lantern-bearer walks closely beside blue traveler lighting a safe amber circle through dark fog!
        ctx.fillStyle = "rgba(15,23,42,0.5)"; ctx.fillRect(100, 82, 400, 124);
        const gx = 165 + prog * 245;
        ctx.fillStyle = "rgba(253,224,71,0.22)"; ctx.beginPath(); ctx.arc(gx + 14, 162, 68, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(gx + 28, 172, 0.88, 0.88, 1, { color: "gold", mood: "happy", lookX: 3 });
        eng.drawFlame(gx - 28, 174, 0.82, 0.82, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "show the way") {
        // Illuminates a glowing dotted emerald path straight into a bright golden archway!
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(455, 178, 36, Math.PI, 0); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.setLineDash([7, 6]); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(165, 184); ctx.lineTo(165 + prog * 285, 184); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(165 + prog * 115, 170, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(125 + prog * 65, 176, 0.78, 0.78, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else {
        // usher — Red-carpet theater aisle; gracious host escorts blue guest cleanly to glowing front seat!
        ctx.fillStyle = "#991b1b"; ctx.fillRect(120, 188, 360, 16);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(430, 152, 44, 34, 6); ctx.fill();
        eng.drawFlame(195 + prog * 145, 170, 0.88, 0.88, 1, { color: "gold", mood: "happy", lookX: 3 });
        eng.drawFlame(140 + prog * 185, 172, 0.84, 0.84, 1, { color: "blue", mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 3. 服从 (compliance — 6) ====================
    if (dir === "服从") {
      if (en === "obey") {
        // Blue authority star flashes command arrow right -> orange instantly snaps into brisk step!
        P.drawStar(ctx, 155, 114, 18, eng.t, "#38bdf8", 1);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(185, 114); ctx.lineTo(255, 114); ctx.stroke();
        eng.drawFlame(220 + prog * 215, 174, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      } else if (en === "comply with") {
        // Official 3-slot compliance frame -> orange's 3 blocks align flush turning bright emerald!
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3; ctx.strokeRect(215, 134, 170, 56);
        [0, 1, 2].forEach((i) => {
          const drop = (1 - prog) * (42 + i * 18);
          ctx.fillStyle = prog > 0.78 ? "#4ade80" : "#fb923c";
          ctx.fillRect(228 + i * 52, 146 - drop, 40, 32);
        });
      } else if (en === "abide by") {
        // Twin crisp golden rule-rails; disciplined flame walks strictly inside without crossing!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(115, 132); ctx.lineTo(485, 132); ctx.moveTo(115, 196); ctx.lineTo(485, 196); ctx.stroke();
        eng.drawFlame(155 + prog * 285, 168, 0.86, 0.86, 1, { mood: "calm", lookX: 3 });
      } else if (en === "submit to") {
        // Heavy purple authority wave presses downward -> orange bows low yielding peacefully!
        ctx.fillStyle = "rgba(124,58,237,0.35)"; ctx.fillRect(150, 74, 300, 44 + prog * 34);
        eng.drawFlame(300, 178 + prog * 10, 0.92, 0.92 - prog * 0.24, 1, { mood: "sad" });
      } else if (en === "defer to") {
        // Respectful orange bows aside yielding the center golden spotlight to wise elder flame!
        P.drawSpotlight(ctx, 325, 24, 135, 0.24, "253,224,71", eng.t);
        eng.drawFlame(275 - prog * 105, 178, 0.86, 0.82, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(425 - prog * 100, 170, 0.96, 0.96, 1, { color: "gold", mood: "happy", lookX: -2 });
      } else {
        // heed — Amber warning ahead; attentive flame nods & smoothly steers onto safe emerald path!
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(360, 146); ctx.lineTo(382, 186); ctx.lineTo(338, 186); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(235, 178); ctx.lineTo(315, 114); ctx.lineTo(465, 114); ctx.stroke();
        const fx = 145 + prog * 285;
        const fy = fx < 235 ? 172 : (fx < 315 ? 172 - ((fx - 235) / 80) * 62 : 110);
        eng.drawFlame(fx, fy, 0.86, 0.86, 1, { mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 4. 保护 (protection — 6) ====================
    if (dir === "保护") {
      if (en === "protect") {
        // Glowing cyan-gold dome shields little blue flame while red rain bounces harmlessly outside!
        P.drawRain(ctx, eng.t, 120, 480, 40, 140, "rgba(239,68,68,0.55)", 14, 0);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(300, 198, 76 * prog, Math.PI, 0); ctx.stroke();
        eng.drawFlame(300, 180, 0.78, 0.78, 1, { color: "blue", mood: "happy" });
      } else if (en === "defend") {
        // Orange steps before blue flame & knocks incoming red arrow decisively back!
        eng.drawFlame(175, 176, 0.8, 0.8, 1, { color: "blue", mood: "happy", lookX: 3 });
        eng.drawFlame(265, 172, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        const hit = p > 0.45;
        const ax = hit ? 315 + (p - 0.45) * 235 : 475 - (p / 0.45) * 160;
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(ax, 158, 11, 0, Math.PI * 2); ctx.fill();
        if (hit) P.drawStar(ctx, 310, 158, 16, eng.t * 5, "#fde047", 1);
      } else if (en === "guard") {
        // Watchful sentry patrols steadily before gleaming golden vault door!
        ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(256, 102, 88, 102, 8); ctx.fill(); ctx.stroke();
        const gx = 300 + Math.sin(eng.t * 3.5) * 85;
        eng.drawFlame(gx, 178, 0.88, 0.88, 1, { mood: "tense", lookX: Math.cos(eng.t * 3.5) > 0 ? 3 : -3 });
      } else if (en === "shield") {
        // Curved golden shield blocks barrage of falling red sparks from reaching blue flame!
        eng.drawFlame(235, 176, 0.84, 0.84, 1, { color: "blue", mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(265, 166, 56, -0.95, 0.95); ctx.stroke();
        [0, 1, 2].forEach((i) => {
          const sp = (p * 1.8 + i * 0.33) % 1;
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(465 - sp * 140, 132 + i * 26, 7, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "look after") {
        // Cozy nurturing blanket arc & gentle pink heart floating over resting little blue flame!
        eng.drawFlame(325, 182, 0.72, 0.68, 1, { color: "blue", mood: "happy" });
        eng.drawFlame(240, 174 + bob * 0.3, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 290, 128 - prog * 12, 12, eng.t * 1.5, "#f472b6", 1);
      } else {
        // safeguard — Double-layered emerald security rings + 4 corner lock beacons around precious gem!
        P.drawStar(ctx, 300, 152, 20, eng.t, "#38bdf8", 1);
        [44, 62].forEach((r) => { ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(300, 152, r * prog, 0, Math.PI * 2); ctx.stroke(); });
        [[245, 108], [355, 108], [245, 196], [355, 196]].forEach(([bx, by]) => {
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(bx, by, 6 * prog, 0, Math.PI * 2); ctx.fill();
        });
      }
      return;
    }

    // ==================== 5. 结合 (union — 6) ====================
    if (dir === "结合") {
      if (en === "marry") {
        // Golden wedding arch + interlocking rings over orange & blue gliding together!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(300, 198, 96, Math.PI, 0); ctx.stroke();
        const sep = 85 * (1 - prog) + 28;
        eng.drawFlame(300 - sep, 176, 0.88, 0.88, 1, { mood: "happy", lookX: 2 });
        eng.drawFlame(300 + sep, 176, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(290, 124, 14, 0, Math.PI * 2); ctx.arc(310, 124, 14, 0, Math.PI * 2); ctx.stroke();
      } else if (en === "wed") {
        // Two luminous ribbons (gold & sky-blue) spiral upward entwining into 1 radiant star!
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath();
        for (let y = 198; y >= 198 - prog * 105; y -= 6) {
          const x = 300 + Math.sin(y * 0.08) * 28;
          if (y === 198) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath();
        for (let y = 198; y >= 198 - prog * 105; y -= 6) {
          const x = 300 - Math.sin(y * 0.08) * 28;
          if (y === 198) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        if (prog > 0.78) P.drawStar(ctx, 300, 92, 18, eng.t * 2, "#f472b6", 1);
      } else if (en === "unite with") {
        // 4 flames converge tightly around central golden beacon forming 1 unbreakable circle!
        const r = 110 * (1 - prog) + 38;
        [0, 1, 2, 3].forEach((i) => {
          const a = i * (Math.PI / 2) + eng.t * 0.6;
          eng.drawFlame(300 + Math.cos(a) * r, 158 + Math.sin(a) * r * 0.5, 0.72, 0.72, 1, { color: i % 2 ? "blue" : "orange", mood: "happy" });
        });
        P.drawStar(ctx, 300, 154, 16 * prog, eng.t * 2, "#fde047", 1);
      } else if (en === "join with") {
        // Two separate streams (amber & cyan) merge smoothly into one wide emerald river!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(115, 112); ctx.quadraticCurveTo(220, 118, 285, 156); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(115, 198); ctx.quadraticCurveTo(220, 192, 285, 156); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(285, 156); ctx.lineTo(285 + prog * 195, 156); ctx.stroke();
      } else if (en === "partner with") {
        // Two symmetrical puzzle halves lock cleanly forming a balanced golden bridge!
        const gap = (1 - prog) * 68;
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.roundRect(225 - gap, 138, 74, 42, 7); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(301 + gap, 138, 74, 42, 7); ctx.fill();
        if (prog > 0.85) P.drawStar(ctx, 300, 108, 15, eng.t * 2, "#fde047", 1);
      } else {
        // couple with — Two distinct capsules click cleanly together with sturdy silver coupler bar!
        const gap = (1 - prog) * 54;
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.roundRect(212 - gap, 140, 62, 36, 18); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(326 + gap, 140, 62, 36, 18); ctx.fill();
        ctx.fillStyle = "#cbd5e1"; ctx.fillRect(274 - gap * 0.2, 153, 52 + gap * 0.4, 10);
      }
      return;
    }

    // ==================== 6. 分离 (separation — 6) ====================
    if (dir === "分离") {
      if (en === "part") {
        // Bittersweet gentle drifting apart from center to opposite edges!
        const sep = 28 + prog * 135;
        eng.drawFlame(300 - sep, 174, 0.88, 0.88, 1, { mood: "sad", lookX: -2 });
        eng.drawFlame(300 + sep, 174, 0.88, 0.88, 1, { color: "blue", mood: "sad", lookX: 2 });
        P.drawRipple(ctx, 300, 162, 14 + prog * 75, "148,163,184", 1 - prog, 2);
      } else if (en === "separate") {
        // Clean partition wall drops smoothly down the middle isolating both sides!
        eng.drawFlame(205, 174, 0.88, 0.88, 1, { mood: "calm" });
        eng.drawFlame(395, 174, 0.88, 0.88, 1, { color: "blue", mood: "calm" });
        ctx.fillStyle = "#94a3b8"; ctx.fillRect(294, 88, 12, prog * 116);
      } else if (en === "split (from)") {
        // 4-orb cluster fractures; 1 orange orb breaks cleanly away onto independent upper-right trajectory!
        [195, 235, 215].forEach((x, i) => {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, 162 + (i === 2 ? -26 : 12), 16, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(245 + prog * 185, 154 - prog * 44, 16, 0, Math.PI * 2); ctx.fill();
      } else if (en === "divorce") {
        // Two once-interlocked rings pull cleanly apart into two standalone halos!
        const sep = 14 + prog * 92;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(300 - sep, 152, 28, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(300 + sep, 152, 28, 0, Math.PI * 2); ctx.stroke();
      } else if (en === "break up") {
        // Pink heart orb cracks & fades as both flames turn back-to-back walking away!
        const sep = 38 + prog * 115;
        eng.drawFlame(300 - sep, 174, 0.88, 0.88, 1, { mood: "sad", lookX: -3 });
        eng.drawFlame(300 + sep, 174, 0.88, 0.88, 1, { color: "blue", mood: "sad", lookX: 3 });
        ctx.fillStyle = `rgba(244,114,182,${1 - prog * 0.8})`;
        ctx.beginPath(); ctx.arc(294 - prog * 12, 134, 12, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
        ctx.beginPath(); ctx.arc(306 + prog * 12, 134, 12, -Math.PI * 0.5, Math.PI * 0.5); ctx.fill();
      } else {
        // break with — Slices cleanly through gray chain to ancient pillar, striding forward free into gold!
        ctx.fillStyle = "#475569"; ctx.fillRect(120, 114, 42, 90);
        if (p < 0.45) {
          ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(162, 168); ctx.lineTo(255, 168); ctx.stroke();
        }
        eng.drawFlame(255 + (p > 0.45 ? (p - 0.45) * 320 : 0), 172, 0.92, 0.92, 1, { color: p > 0.45 ? "gold" : "orange", mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 7. 交往 (association — 4) ====================
    if (dir === "交往") {
      if (en === "associate with") {
        // Glides into a violet-blue social circle orbiting smoothly with the clique!
        ctx.strokeStyle = "rgba(167,139,250,0.45)"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(345, 156, 56, 0, Math.PI * 2); ctx.stroke();
        [0, 1, 2].forEach((i) => {
          const a = eng.t * 1.4 + i * (Math.PI * 2 / 3);
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(345 + Math.cos(a) * 56, 156 + Math.sin(a) * 30, 10, 0, Math.PI * 2); ctx.fill();
        });
        eng.drawFlame(165 + prog * 165, 166, 0.84, 0.84, 1, { mood: "happy", lookX: 3 });
      } else if (en === "get along with") {
        // Perfectly synchronized harmonic wave-bouncing side by side with emerald harmony sparks!
        const y = 172 + Math.sin(eng.t * 5) * 14;
        eng.drawFlame(235, y, 0.9, 0.9, 1, { mood: "happy", lookX: 2 });
        eng.drawFlame(365, y, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2 });
        P.drawStar(ctx, 300, 118, 14 * prog, eng.t * 2, "#4ade80", 1);
      } else if (en === "befriend") {
        // Lonely dim blue flame on right; orange walks over sharing golden spark until blue glows happily!
        eng.drawFlame(155 + prog * 185, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 176, 0.86, 0.86, 0.5 + prog * 0.5, { color: "blue", mood: prog > 0.72 ? "happy" : "sad", lookX: -3 });
        if (prog > 0.72) P.drawStar(ctx, 385, 128, 15, eng.t * 2, "#fde047", 1);
      } else {
        // socialize with — Party room with warm floating lanterns; orange mingles bouncing between 3 flames!
        [185, 300, 415].forEach((lx) => { ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(lx, 88, 9, 0, Math.PI * 2); ctx.fill(); });
        [165, 300, 435].forEach((x) => eng.drawFlame(x, 180, 0.74, 0.74, 0.9, { color: "blue", mood: "happy" }));
        eng.drawFlame(165 + Math.abs(Math.sin(eng.t * 2)) * 270, 166, 0.84, 0.84, 1, { mood: "happy" });
      }
      return;
    }

    // ==================== 8. 拜访 (visit — 4) ====================
    if (en === "visit") {
      // Walks neatly up paved path to warm lit house on right as welcoming door glows open!
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(375, 146); ctx.lineTo(430, 102); ctx.lineTo(485, 146); ctx.lineTo(485, 204); ctx.lineTo(375, 204); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = `rgba(253,224,71,${0.25 + prog * 0.5})`; ctx.fillRect(416, 158, 28, 46);
      eng.drawFlame(155 + prog * 195, 174 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
    } else if (en === "call on") {
      // Polite formal visit at stately arched doorway with courteous bow & golden greeting arc!
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(415, 204, 62, Math.PI, 0); ctx.stroke();
      eng.drawFlame(415, 176, 0.86, 0.86, 1, { color: "blue", mood: "happy", lookX: -3 });
      eng.drawFlame(185 + prog * 125, 176 + Math.sin(prog * Math.PI) * 8, 0.88, 0.86, 1, { mood: "calm", lookX: 3 });
    } else if (en === "drop in on") {
      // Casual spontaneous detour off main street right into blue's cozy porch!
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(105, 198); ctx.lineTo(495, 198); ctx.stroke();
      ctx.fillStyle = "#1e3a8a"; ctx.fillRect(365, 118, 95, 52);
      eng.drawFlame(412, 146, 0.78, 0.78, 1, { color: "blue", mood: "happy", lookX: -2 });
      const fx = 140 + prog * 215, fy = 186 - Math.sin(prog * Math.PI) * 52;
      eng.drawFlame(fx, fy, 0.86, 0.86, 1, { mood: "happy", lookX: 3 });
    } else {
      // look in on — Caring check-in peeking through glowing round window at resting little blue flame!
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(385, 152, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      eng.drawFlame(385, 166, 0.72, 0.72, 1, { color: "blue", mood: "happy" });
      eng.drawFlame(215 + prog * 85, 172, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      if (prog > 0.65) P.drawRipple(ctx, 385, 152, 48 + (prog - 0.65) * 95, "244,114,182", 1 - (prog - 0.65) * 2.8, 2.5);
    }
  };
})();
