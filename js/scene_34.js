// Zero-Text 3-Act Mime Scene: #34 协作与冲突 (Cooperation and conflict — 47/47 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["协作与冲突"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "fight" || en === "clash" || en === "come to blows" || en === "attack" || en === "assault" || en === "sentence") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5.2; eng.spawnParticles(300, 155, "#ef4444", 20, 3.4); }
      }, 780);
    } else if (en === "team up" || en === "join forces" || en === "award" || en === "decorate" || en === "collaborate") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 140, "#fde047", 20, 3.0);
      }, 880);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["协作与冲突"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 帮助 (help — 6) ====================
    if (dir === "帮助") {
      if (en === "help") {
        // Blue struggles under heavy cube; orange rushes in -> both lift it smoothly together!
        const lift = p > 0.4 ? eng.easeOutCubic((p - 0.4) / 0.6) * 44 : 0;
        eng.drawFlame(145 + Math.min(1, p * 2.4) * 115, 174 - lift * 0.2, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(345, 174 - lift * 0.2, 0.88, 0.88, 1, { color: "blue", mood: p > 0.4 ? "happy" : "tense", lookX: -2 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(268, 142 - lift, 68, 42, 6); ctx.fill();
      } else if (en === "assist") {
        // Assistant smoothly passes golden tool across blueprint desk to lead blue flame
        ctx.fillStyle = "#1e293b"; ctx.fillRect(235, 176, 170, 26);
        eng.drawFlame(385, 148, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        eng.drawFlame(165, 170, 0.86, 0.86, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(210 + prog * 135, 152, 34, 8);
      } else if (en === "aid") {
        // Emergency parachute drops glowing white-emerald supply crate to distressed blue flame!
        eng.drawFlame(300, 184, 0.84, 0.84, 1, { color: "blue", mood: prog > 0.75 ? "happy" : "sad" });
        const cy = 62 + prog * 88;
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, cy - 22, 26, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.fillRect(284, cy, 32, 26);
        ctx.fillStyle = "#fff"; ctx.fillRect(297, cy + 5, 6, 16); ctx.fillRect(292, cy + 10, 16, 6);
      } else if (en === "support") {
        // Orange braces solidly underneath holding up golden beam supporting blue flame!
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(205, 134, 190, 12);
        eng.drawFlame(300, 108, 0.88, 0.88, 1, { color: "blue", mood: "happy" });
        eng.drawFlame(300, 176, 0.94, 0.94, 1, { mood: "tense" });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(300, 146); ctx.lineTo(300, 164); ctx.stroke();
      } else if (en === "lend a hand") {
        // Blue balances 3 wobbling boxes -> passing orange steadies the top box with a warm golden arc!
        const wob = (1 - prog) * Math.sin(eng.t * 14) * 10;
        [0, 1, 2].forEach((i) => {
          ctx.fillStyle = ["#38bdf8", "#818cf8", "#f472b6"][i];
          ctx.fillRect(310 + (i === 2 ? wob : 0), 174 - i * 24, 36, 22);
        });
        eng.drawFlame(385, 176, 0.86, 0.86, 1, { color: "blue", mood: "happy", lookX: -2 });
        eng.drawFlame(185 + prog * 75, 176, 0.86, 0.86, 1, { mood: "happy", lookX: 3 });
      } else {
        // give a hand — Quick boost over a high step!
        ctx.fillStyle = "#334155"; ctx.fillRect(345, 148, 135, 58);
        eng.drawFlame(265, 178, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const bx = 300 + prog * 95, by = 178 - Math.sin(prog * Math.PI) * 58 - prog * 44;
        eng.drawFlame(bx, by, 0.82, 0.82, 1, { color: "blue", mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 2. 合作 (cooperation — 6) ====================
    if (dir === "合作") {
      if (en === "cooperate") {
        // Two interlocking gears (orange & cyan) mesh & turn smoothly in harmony!
        [[256, 154, "#fb923c", 1], [344, 154, "#38bdf8", -1]].forEach(([gx, gy, col, s]) => {
          ctx.save(); ctx.translate(gx, gy); ctx.rotate(eng.t * 2.2 * s);
          ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.setLineDash([8, 6]);
          ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          ctx.restore();
        });
      } else if (en === "collaborate") {
        // Both flames beam sparks onto center canvas co-creating a brand-new radiant star!
        eng.drawFlame(145, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(455, 174, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(185, 154); ctx.lineTo(300, 134); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(415, 154); ctx.lineTo(300, 134); ctx.stroke();
        P.drawStar(ctx, 300, 134, 24 * prog, eng.t * 1.8, "#fde047", 1);
      } else if (en === "work with") {
        // Side-by-side building a neat 4-brick wall in rhythm!
        eng.drawFlame(175, 176, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 176, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -3 });
        const count = Math.min(4, Math.ceil(prog * 4));
        for (let i = 0; i < count; i++) {
          ctx.fillStyle = i % 2 === 0 ? "#fb923c" : "#38bdf8";
          ctx.fillRect(268, 184 - i * 20, 64, 17);
        }
      } else if (en === "team up") {
        // Leap inward high-five flash -> united duo facing right!
        const sep = Math.max(28, 145 * (1 - prog));
        eng.drawFlame(300 - sep, 172, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(300 + sep, 172, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: prog > 0.7 ? 3 : -3 });
        if (prog > 0.72) P.drawStar(ctx, 300, 118, 18, eng.t * 3, "#fde047", 1);
      } else if (en === "join forces") {
        // Two beams merge at center into 1 massive golden super-beam blasting giant boulder!
        ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(115, 112); ctx.lineTo(255, 154); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(115, 196); ctx.lineTo(255, 154); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(255, 154); ctx.lineTo(255 + prog * 195, 154); ctx.stroke();
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(465 + (prog > 0.8 ? (prog - 0.8) * 120 : 0), 154, 24, 0, Math.PI * 2); ctx.fill();
      } else {
        // pull together — 3 flames on one rope pulling a heavy golden chest smoothly left in unison!
        const pull = prog * 95;
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(145 - pull * 0.4, 174); ctx.lineTo(425 - pull, 174); ctx.stroke();
        [155, 215, 275].forEach((fx, i) => {
          eng.drawFlame(fx - pull * 0.4, 176, 0.78, 0.78, 1, { color: i === 1 ? "blue" : "orange", mood: "tense", lookX: -3 });
        });
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(415 - pull, 144, 58, 48, 7); ctx.fill();
      }
      return;
    }

    // ==================== 3. 对抗 (conflict — 6) ====================
    if (dir === "对抗") {
      if (en === "fight") {
        const lunge = Math.abs(Math.sin(eng.t * 8)) * 45;
        eng.drawFlame(210 + lunge, 172, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(390 - lunge, 172, 0.94, 0.94, 1, { color: "blue", mood: "tense", lookX: -3 });
        if (lunge > 32) P.drawStar(ctx, 300, 156, 20, eng.t * 8, "#ef4444", 1);
      } else if (en === "quarrel") {
        // Rapid spiky pink & cyan speech-zigzags popping back and forth between bobbing flames!
        eng.drawFlame(205, 174 + Math.sin(eng.t * 14) * 5, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(395, 174 - Math.sin(eng.t * 14) * 5, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: -3 });
        ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(245, 134); ctx.lineTo(275, 122); ctx.lineTo(295, 144); ctx.lineTo(325, 128); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(355, 158); ctx.lineTo(325, 146); ctx.lineTo(305, 168); ctx.lineTo(275, 152); ctx.stroke();
      } else if (en === "clash") {
        // High-speed shield-to-shield center collision bursting bright white-gold sparks!
        const col = eng.easeOutCubic(eng.clamp01(p * 2.1));
        ctx.fillStyle = "#fb923c"; ctx.fillRect(115 + col * 155, 124, 24, 68);
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(461 - col * 155, 124, 24, 68);
        if (col > 0.9) {
          P.drawStar(ctx, 300, 158, 24, eng.t * 7, "#fde047", 1);
          P.drawRipple(ctx, 300, 158, 22 + (p - 0.45) * 145, "253,224,71", 1 - (p - 0.45) * 1.8, 3);
        }
      } else if (en === "contend with") {
        // Gritty orange flame pushes against massive looming purple storm wave!
        ctx.fillStyle = "rgba(124,58,237,0.55)";
        ctx.beginPath(); ctx.arc(445 - prog * 75, 162, 68, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
        eng.drawFlame(225 + prog * 30, 174, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
      } else if (en === "struggle with") {
        // Flame strains inside tangled dark violet coils trying to break loose!
        const sh = Math.sin(eng.t * 22) * 5;
        eng.drawFlame(300 + sh, 172, 0.92, 0.92, 1, { mood: "tense" });
        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 4;
        [0, 1, 2].forEach((i) => {
          ctx.beginPath(); ctx.ellipse(300, 162, 42 + i * 8, 22, (i - 1) * 0.55 + Math.sin(eng.t * 6) * 0.1, 0, Math.PI * 2); ctx.stroke();
        });
      } else {
        // come to blows — First speech dots escalate -> then direct physical slam at center!
        if (p < 0.42) {
          eng.drawFlame(195, 172, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
          eng.drawFlame(405, 172, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: -3 });
          ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(265, 134, 8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(335, 134, 8, 0, Math.PI * 2); ctx.fill();
        } else {
          const hit = eng.easeOutCubic(eng.clamp01((p - 0.42) * 2.6));
          eng.drawFlame(195 + hit * 75, 172, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
          eng.drawFlame(405 - hit * 75, 172, 0.94, 0.94, 1, { color: "blue", mood: "tense", lookX: -3 });
          if (hit > 0.85) P.drawStar(ctx, 300, 156, 22, eng.t * 8, "#ef4444", 1);
        }
      }
      return;
    }

    // ==================== 4. 竞争 (competition — 6) ====================
    if (dir === "竞争") {
      if (en === "compete") {
        // Parallel lanes racing neck-and-neck toward golden finish trophy!
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(110, 152); ctx.lineTo(485, 152); ctx.stroke();
        eng.drawFlame(140 + prog * 265, 128, 0.82, 0.82, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(140 + prog * 255, 186, 0.82, 0.82, 1, { color: "blue", mood: "tense", lookX: 3 });
        P.drawStar(ctx, 465, 152, 18, eng.t * 2, "#fde047", 1);
      } else if (en === "vie with") {
        // Both leap fiercely upward from opposite sides reaching for 1 center golden crown!
        P.drawStar(ctx, 300, 96, 20, eng.t * 2, "#fde047", 1);
        const jump = Math.sin(prog * Math.PI) * 48;
        eng.drawFlame(195 + prog * 55, 176 - jump, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(405 - prog * 55, 176 - jump, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: -3 });
      } else if (en === "rival") {
        // Two equally tall glowing towers rise neck-and-neck matching height inch for inch!
        const h = 34 + prog * 88;
        ctx.fillStyle = "#fb923c"; ctx.fillRect(205, 202 - h, 52, h);
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(343, 202 - h, 52, h);
        P.drawStar(ctx, 231, 188 - h, 11, eng.t * 2, "#fde047", 1);
        P.drawStar(ctx, 369, 188 - h, 11, -eng.t * 2, "#7dd3fc", 1);
      } else if (en === "contest") {
        // Blue occupies podium #1; orange fires crimson-gold challenge arc contesting the seat!
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(355, 162, 90, 42);
        eng.drawFlame(400, 136, 0.88, 0.88, 1, { color: "blue", mood: "tense", lookX: -3 });
        eng.drawFlame(165, 176, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(205, 152); ctx.quadraticCurveTo(295, 92, 205 + prog * 155, 136); ctx.stroke();
      } else if (en === "race") {
        // High-speed sprinters with speed streaks; orange snaps the white finish tape!
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(435, 96); ctx.lineTo(435, 206); ctx.stroke();
        eng.drawFlame(125 + prog * 335, 146, 0.84, 0.84, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(125 + prog * 285, 188, 0.8, 0.8, 1, { color: "blue", mood: "tense", lookX: 3 });
      } else {
        // jockey for — Tight weaving maneuvers trading the inside lead along curved track!
        const t = prog * Math.PI * 2;
        eng.drawFlame(155 + prog * 275, 154 + Math.sin(t) * 24, 0.84, 0.84, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(155 + prog * 270, 154 - Math.sin(t) * 24, 0.84, 0.84, 1, { color: "blue", mood: "tense", lookX: 3 });
      }
      return;
    }

    // ==================== 5. 支配 (domination — 6) ====================
    if (dir === "支配") {
      if (en === "control") {
        // Precision steering dial at top turns 3 blue orbs cleanly in unison!
        ctx.save(); ctx.translate(300, 108); ctx.rotate(prog * 1.4);
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.stroke();
        ctx.restore();
        [200, 300, 400].forEach((ox) => {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(ox + Math.sin(prog * Math.PI) * 24, 182, 13, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "govern") {
        // Civic dome & balanced golden scales keeping 3 little blue orbs in orderly orbit!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 156, 62, Math.PI, 0); ctx.stroke();
        [0, 1, 2].forEach((i) => {
          const a = eng.t * 1.4 + i * (Math.PI * 2 / 3);
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 44, 168 + Math.sin(a) * 14, 9, 0, Math.PI * 2); ctx.fill();
        });
        P.drawStar(ctx, 300, 118, 14, 0, "#fde047", 1);
      } else if (en === "rule") {
        // Towering royal throne with crown; golden rays descend while smaller blue orbs bow!
        ctx.fillStyle = "#78350f"; ctx.fillRect(256, 138, 88, 66);
        eng.drawFlame(300, 114, 0.96, 0.96, 1, { color: "gold", mood: "calm" });
        P.drawStar(ctx, 300, 72, 14, 0, "#fde047", 1);
        [165, 435].forEach((x) => eng.drawFlame(x, 186, 0.68, 0.62, 0.9, { color: "blue", mood: "calm" }));
      } else if (en === "dominate") {
        // Giant towering orange flame dwarfs two tiny blue orbs!
        eng.drawFlame(300, 162, 1.38 * (0.8 + prog * 0.2), 1.38 * (0.8 + prog * 0.2), 1, { color: "gold", mood: "happy" });
        eng.drawFlame(145, 188, 0.56, 0.56, 0.85, { color: "blue", mood: "sad", lookX: 3 });
        eng.drawFlame(455, 188, 0.56, 0.56, 0.85, { color: "blue", mood: "sad", lookX: -3 });
      } else if (en === "manage") {
        // 3 organized dashboard sliders balanced smoothly in real time by calm manager!
        eng.drawFlame(165, 174, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        ["#38bdf8", "#4ade80", "#fbbf24"].forEach((col, i) => {
          const y = 114 + i * 34;
          ctx.fillStyle = "#334155"; ctx.fillRect(255, y, 195, 10);
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(285 + Math.sin(eng.t * 3 + i * 2) * 55 + 55, y + 5, 10, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // run (sth) — Brisk spinning flywheel + green running lamp powered by hands-on orange flame!
        eng.drawFlame(185, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.save(); ctx.translate(365, 152); ctx.rotate(eng.t * 4.5);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.moveTo(0, -34); ctx.lineTo(0, 34); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(445, 114, 9, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 6. 攻击 (attack — 4) ====================
    if (dir === "攻击") {
      if (en === "attack") {
        // Sharp crimson wedge charges straight into blue bastion wall!
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(390, 116, 44, 88);
        const ax = 140 + prog * 235;
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.moveTo(ax + 34, 160); ctx.lineTo(ax - 12, 138); ctx.lineTo(ax - 12, 182); ctx.closePath(); ctx.fill();
      } else if (en === "assault") {
        // Heavy triple barrage slams forcefully into braced cyan fortification!
        ctx.fillStyle = "#0284c7"; ctx.fillRect(405, 108, 36, 96);
        [0, 1, 2].forEach((i) => {
          const bp = eng.clamp01(p * 1.8 - i * 0.22);
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(135 + bp * 265, 124 + i * 32, 10, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "strike at") {
        // Surgical golden-red lightning needle pierces straight into core of dark fortress!
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(405, 156, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(405, 156, 14, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(135, 156); ctx.lineTo(135 + prog * 270, 156); ctx.stroke();
      } else {
        // set upon — 3 crimson attackers spring simultaneously from corners onto surprised blue flame!
        eng.drawFlame(300, 164, 0.9, 0.9, 1, { color: "blue", mood: "surprised" });
        [[115, 96], [485, 96], [300, 212]].forEach(([sx, sy]) => {
          const x = sx + (300 - sx) * prog * 0.72, y = sy + (164 - sy) * prog * 0.72;
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
        });
      }
      return;
    }

    // ==================== 7. 奖励 (reward — 4) ====================
    if (dir === "奖励") {
      if (en === "reward") {
        // Blue completes stack -> orange hands over gleaming golden coin-star!
        eng.drawFlame(175, 174, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 174, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(215 + prog * 170, 148 - Math.sin(prog * Math.PI) * 28, 13, 0, Math.PI * 2); ctx.fill();
      } else if (en === "award") {
        // Grand golden trophy descends onto blue winner's dais under spotlight!
        P.drawSpotlight(ctx, 300, 20, 145, 0.25, "253,224,71", eng.t);
        ctx.fillStyle = "#1e3a8a"; ctx.fillRect(245, 180, 110, 24);
        eng.drawFlame(300, 156, 0.88, 0.88, 1, { color: "blue", mood: "happy" });
        P.drawStar(ctx, 300, 62 + prog * 46, 20, eng.t * 1.5, "#fde047", 1);
      } else if (en === "honor") {
        // Solemn violet-gold laurel arch rises majestically around dignified blue flame!
        eng.drawFlame(300, 172, 0.94, 0.94, 1, { color: "blue", mood: "happy" });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(300, 162, 56, Math.PI * 0.8, Math.PI * 0.8 + prog * Math.PI * 1.4); ctx.stroke();
      } else {
        // decorate — Pins 3 bright crimson-gold medals in a neat row onto hero!
        eng.drawFlame(300, 174, 0.96, 0.96, 1, { color: "blue", mood: "happy" });
        [278, 300, 322].forEach((mx, i) => {
          if (prog > i * 0.26 + 0.1) {
            ctx.fillStyle = "#dc2626"; ctx.fillRect(mx - 4, 152, 8, 14);
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(mx, 168, 6, 0, Math.PI * 2); ctx.fill();
          }
        });
      }
      return;
    }

    // ==================== 8. 惩罚 (punishment — 4) ====================
    if (dir === "惩罚") {
      if (en === "punish") {
        // Heavy crimson weight drops onto misbehaving blue flame making it shrink inside red ring!
        const drop = eng.easeOutCubic(eng.clamp01(p * 1.8));
        ctx.fillStyle = "#dc2626"; ctx.fillRect(274, 58 + drop * 66, 52, 26);
        eng.drawFlame(300, 182, 0.9 - drop * 0.22, 0.9 - drop * 0.28, 1, { color: "blue", mood: "sad" });
      } else if (en === "penalize") {
        // 4 green score bars -> red penalty flash knocks bar #4 down to crimson!
        [0, 1, 2, 3].forEach((i) => {
          const isPen = i === 3 && p > 0.45;
          ctx.fillStyle = isPen ? "#ef4444" : "#4ade80";
          ctx.fillRect(195 + i * 56, isPen ? 168 : 122, 36, isPen ? 34 : 80);
        });
      } else if (en === "discipline") {
        // Stern ruler taps unruly bouncing blue flame smoothly into upright neat alignment!
        const damp = Math.max(0, 1 - prog);
        eng.drawFlame(300 + Math.sin(eng.t * 14) * 32 * damp, 174, 0.88, 0.88, 1, { color: "blue", mood: damp < 0.2 ? "calm" : "surprised" });
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(165, 118, 270 * prog, 8);
      } else {
        // sentence — Judicial gavel drops -> vertical slate prison bars slide down locking around blue figure!
        eng.drawFlame(300, 174, 0.88, 0.88, 1, { color: "blue", mood: "sad" });
        [248, 282, 318, 352].forEach((bx) => {
          ctx.fillStyle = "#64748b"; ctx.fillRect(bx, 92, 8, prog * 114);
        });
      }
      return;
    }

    // ==================== 9. 欺骗 (deception — 5) ====================
    if (en === "deceive") {
      // Bright yellow smiling mask hides dark violet core projecting fake star illusion!
      ctx.fillStyle = "#3b0764"; ctx.beginPath(); ctx.arc(185, 166, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(204, 164, 18, -Math.PI * 0.5, Math.PI * 0.5); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(222, 164); ctx.lineTo(222 + prog * 175, 164); ctx.stroke(); ctx.setLineDash([]);
      eng.drawFlame(425, 174, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
    } else if (en === "cheat") {
      // Blue jumps fair hurdle; sneaky orange slips underneath track popping out ahead!
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(295, 152, 10, 50);
      eng.drawFlame(165 + prog * 235, 172 - Math.sin(prog * Math.PI) * 56, 0.84, 0.84, 1, { color: "blue", mood: "tense", lookX: 3 });
      eng.drawFlame(165 + prog * 285, 186 + Math.sin(prog * Math.PI) * 28, 0.82, 0.82, 0.85, { mood: "happy", lookX: 3 });
    } else if (en === "trick") {
      // 3 blue cups shuffle rapidly while golden orb vanishes leaving blue confused!
      const sw = Math.sin(eng.t * 8) * 54;
      [230 + sw, 300, 370 - sw].forEach((cx) => {
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(cx - 22, 148, 44, 46, 8); ctx.fill();
      });
      eng.drawFlame(455, 176, 0.84, 0.84, 1, { color: "blue", mood: "surprised", lookX: -3 });
    } else if (en === "mislead") {
      // Signpost flips pointing toward dark crimson pitfall; trusting blue walks right toward it!
      ctx.fillStyle = "#7f1d1d"; ctx.fillRect(420, 192, 68, 16);
      ctx.fillStyle = "#fbbf24"; ctx.fillRect(296, 134, 8, 70);
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.moveTo(304, 136); ctx.lineTo(348, 146); ctx.lineTo(304, 156); ctx.closePath(); ctx.fill();
      eng.drawFlame(155 + prog * 235, 176, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: 3 });
    } else {
      // fool — Spinning flashy pink decoy distracts blue spinning in circles while orange grins!
      const a = eng.t * 5;
      P.drawStar(ctx, 365 + Math.cos(a) * 42, 136 + Math.sin(a) * 22, 15, eng.t * 4, "#f472b6", 1);
      eng.drawFlame(365, 178, 0.88, 0.88, 1, { color: "blue", mood: "surprised", lookX: Math.cos(a) * 3 });
      eng.drawFlame(165, 174 + bob * 0.5, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
    }
  };
})();
