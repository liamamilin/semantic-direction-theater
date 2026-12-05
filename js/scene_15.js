// Zero-Text 3-Act Mime Scene: #15 领属 (Possession — 33/33 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["领属"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "secure" || en === "obtain" || en === "save") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 156, "#4ade80", 18, 2.8);
      }, 1150);
    } else if (en === "be stripped of" || en === "forfeit" || en === "be deprived of") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(300, 158, "#ef4444", 18, 3.2); }
      }, 750);
    } else {
      eng.spawnParticles(300, 158, "#fde047", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["领属"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 领有 (possession — 6) ====================
    if (dir === "领有") {
      if (en === "have") {
        eng.drawFlame(265, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 2 });
        P.drawStar(ctx, 338, 158 + bob, 16, eng.t * 1.4, "#fde047", 1);
      } else if (en === "own") {
        // Cozy house topped with matching golden ownership flag linked by solid golden title tether
        eng.drawFlame(195, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "gold", mood: "happy", lookX: 3 });
        ctx.fillStyle = "#3b82f6"; ctx.fillRect(345, 146, 76, 58);
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(335, 146); ctx.lineTo(383, 108); ctx.lineTo(431, 146); ctx.closePath(); ctx.fill();
        // Matching golden ownership flag on roof
        ctx.fillStyle = "#fde047"; ctx.fillRect(381, 80, 4, 30);
        ctx.beginPath(); ctx.moveTo(385, 80); ctx.lineTo(412, 90); ctx.lineTo(385, 100); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(232, 166); ctx.lineTo(232 + prog * 112, 166); ctx.stroke();
      } else if (en === "possess") {
        // Royal purple-gold aura with 3 luminous rare jewels orbiting solemnly around flame
        P.drawRipple(ctx, 300, 160, 68, "167,139,250", 0.55, 2.5);
        eng.drawFlame(300, 168 + bob * 0.4, 0.96, 0.96, 1, { color: "gold", mood: "calm" });
        ["#fde047", "#38bdf8", "#f472b6"].forEach((col, i) => {
          const a = eng.t * 1.4 + i * (Math.PI * 2 / 3);
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 66, 156 + Math.sin(a) * 34, 9, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "hold") {
        // Flame holds upright a glowing golden scepter of office/authority
        eng.drawFlame(272, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "calm", lookX: 2.5 });
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(324, 202); ctx.lineTo(324, 110); ctx.stroke();
        P.drawStar(ctx, 324, 102, 16, eng.t * 1.2, "#fde047", 1);
      } else if (en === "be in possession of") {
        // Official locked silver-blue vault box sits right beside flame with green verified LED
        eng.drawFlame(215, 168 + bob * 0.3, 0.9, 0.9, 1, { mood: "calm", lookX: 2.5 });
        ctx.fillStyle = "#334155"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(305, 132, 92, 72, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(351, 168, 12, 0, Math.PI * 2); ctx.fill();
      } else {
        // have got — Casual cheerful pop: flame whips a bright star out from behind its back & grins!
        const pop = eng.easeOutBack(eng.clamp01(p * 1.6));
        eng.drawFlame(265, 168 + bob, 0.96, 0.96, 1, { mood: "happy", lookX: 3 });
        P.drawStar(ctx, 290 + pop * 58, 166 - pop * 22, 18 * pop, eng.t * 3, "#fde047", 1);
      }
      return;
    }

    // ==================== 2. 获得 (acquisition — 6) ====================
    if (dir === "获得") {
      if (en === "get") {
        eng.drawFlame(225, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        const gx = 455 - prog * 185;
        P.drawStar(ctx, gx, 152 - Math.sin(prog * Math.PI) * 38, 16, eng.t * 2, "#4ade80", 1);
      } else if (en === "obtain") {
        // Formal application pass slides through official stamp gate -> golden badge issued to flame
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(268, 114, 64, 90, 8); ctx.stroke();
        if (p < 0.45) {
          const inP = p / 0.45;
          ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.roundRect(120 + inP * 155, 146, 34, 24, 4); ctx.fill();
        } else {
          const outP = eng.easeOutCubic((p - 0.45) / 0.5);
          P.drawStar(ctx, 315 + outP * 115, 158, 18, eng.t * 2, "#fde047", 1);
        }
        eng.drawFlame(455, 168 + bob * 0.3, 0.88, 0.88, 1, { mood: "happy", lookX: -2.5 });
      } else if (en === "acquire") {
        // 4 small blue-gold skill/asset cubes fly in sequentially and stack neatly around flame
        eng.drawFlame(225, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        for (let i = 0; i < 4; i++) {
          const ip = eng.easeOutCubic(eng.clamp01((p - i * 0.16) / 0.32));
          if (ip > 0) {
            const tx = 290 + i * 32;
            ctx.fillStyle = i % 2 === 0 ? "#38bdf8" : "#fbbf24";
            ctx.beginPath(); ctx.roundRect(tx + (1 - ip) * 140, 166, 26, 34, 5); ctx.fill();
          }
        }
      } else if (en === "gain") {
        // Baseline blue bar stays fixed while bright emerald net-gain segment grows tall on top!
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(256, 152, 88, 54, [0, 0, 6, 6]); ctx.fill();
        const gh = prog * 72;
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(256, 152 - gh, 88, gh, [6, 6, 0, 0]); ctx.fill();
      } else if (en === "come by") {
        // Flame strolls past bushes -> unexpectedly uncovers & picks up a gleaming rare cyan gem!
        ctx.fillStyle = "#166534"; ctx.beginPath(); ctx.arc(345, 192, 26, Math.PI, 0); ctx.fill();
        const x = 145 + prog * 175;
        eng.drawFlame(x, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: prog > 0.65 ? "surprised" : "happy", lookX: 3 });
        if (prog > 0.55) {
          const pop = eng.easeOutBack((prog - 0.55) / 0.45);
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.moveTo(355, 154 - pop * 22); ctx.lineTo(369, 168 - pop * 22); ctx.lineTo(355, 182 - pop * 22); ctx.lineTo(341, 168 - pop * 22); ctx.closePath(); ctx.fill();
        }
      } else {
        // secure — Golden star lands inside flame's zone & immediately snaps shut inside a teal lock-ring!
        eng.drawFlame(272, 168, 0.92, 0.92, 1, { mood: "happy", lookX: 2.5 });
        const gx = 455 - eng.easeOutCubic(eng.clamp01(p * 1.6)) * 125;
        P.drawStar(ctx, gx, 162, 15, eng.t * 2, "#fde047", 1);
        if (p > 0.55) {
          const lock = eng.easeOutBack(eng.clamp01((p - 0.55) / 0.3));
          ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(330, 162, 26 * lock, 0, Math.PI * 2); ctx.stroke();
        }
      }
      return;
    }

    // ==================== 3. 失去 (loss — 6) ====================
    if (dir === "失去") {
      if (en === "lose") {
        eng.drawFlame(225, 168, 0.94, 0.94, 1, { mood: "sad", lookX: 2.5 });
        P.drawStar(ctx, 290 + prog * 210, 152 - prog * 56, 15, eng.t * 2, "#94a3b8", 1 - prog);
      } else if (en === "forfeit") {
        // Red penalty X flashes -> golden deposit cube gets slid right into official crimson vault
        eng.drawFlame(175, 168, 0.9, 0.9, 1, { mood: "sad", lookX: 3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(286, 86); ctx.lineTo(314, 114); ctx.moveTo(314, 86); ctx.lineTo(286, 114); ctx.stroke();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(220 + prog * 190, 154, 34, 34, 6); ctx.fill();
        ctx.strokeStyle = "#ef4444"; ctx.strokeRect(402, 138, 56, 64);
      } else if (en === "part with") {
        // Reluctant gentle farewell: flame slowly nudges cherished pink star away with bittersweet look
        const slow = eng.easeInOutSine(eng.clamp01(p * 1.15));
        eng.drawFlame(225, 168, 0.94, 0.94, 1, { mood: "sad", lookX: 3 });
        P.drawStar(ctx, 275 + slow * 165, 158 - Math.sin(slow * Math.PI) * 18, 16, eng.t, "#f472b6", 1 - slow * 0.35);
      } else if (en === "be deprived of") {
        // Heavy dark-gray shutter slams down cutting off warm sunlight & water supply to flame
        const shut = eng.easeOutCubic(eng.clamp01(p * 1.4));
        if (shut < 0.8) P.drawSpotlight(ctx, 300, 42, 150, 0.24 * (1 - shut), "253,224,71", eng.t);
        ctx.fillStyle = "#334155"; ctx.fillRect(195, 36, 210, shut * 74);
        eng.drawFlame(300, 174, 0.88, 0.88, 0.95 - shut * 0.35, { mood: "sad" });
      } else if (en === "mislay") {
        // Little golden key rolls quietly behind a gray rock on right while flame looks left & right puzzled!
        const roll = eng.easeOutCubic(eng.clamp01(p * 1.6));
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(320 + roll * 105, 192, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.ellipse(425, 188, 32, 22, 0, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(235, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "surprised", lookX: Math.sin(eng.t * 6) * 3.5 });
      } else {
        // be stripped of — 3 golden rank badges forcibly ripped off flame's chest & blown right in crimson wind
        eng.drawFlame(245, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 2.5 });
        for (let i = 0; i < 3; i++) {
          const rip = eng.easeOutCubic(eng.clamp01((p - i * 0.14) / 0.55));
          P.drawStar(ctx, 255 + rip * 235, 142 + i * 20 - rip * 28, 10, eng.t * 4, "#fbbf24", 1 - rip);
        }
      }
      return;
    }

    // ==================== 4. 缺少 (lack — 6) ====================
    if (dir === "缺少") {
      if (en === "lack") {
        // 4-slot square puzzle: 3 filled cyan blocks + 1 glaring empty dashed gap
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.roundRect(248, 114, 48, 42, 6); ctx.fill();
        ctx.beginPath(); ctx.roundRect(304, 114, 48, 42, 6); ctx.fill();
        ctx.beginPath(); ctx.roundRect(248, 162, 48, 42, 6); ctx.fill();
        ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
        ctx.strokeRect(304, 162, 48, 42); ctx.setLineDash([]);
      } else if (en === "be without") {
        // Flame stands next to a completely hollow transparent dashed outline circle
        eng.drawFlame(245, 168, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
        ctx.strokeStyle = "rgba(148,163,184,0.65)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(365, 162, 34, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "be short of") {
        // Tall graduated cylinder fills to 65% and stalls clearly below the bright green target line!
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(268, 86, 64, 118, 8); ctx.stroke();
        const fillH = prog * 68; // Stops clearly short of target line at y=104
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(272, 200 - fillH, 56, fillH);
        ctx.strokeStyle = "#4ade80"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(246, 104); ctx.lineTo(354, 104); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "be devoid of") {
        // Stark pale-gray vacuum dome completely stripped of any warm color or spark
        ctx.fillStyle = "rgba(100,116,139,0.16)"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 158, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        eng.drawFlame(300, 168, 0.88, 0.88, 0.55, { color: "gray", mood: "calm" });
      } else if (en === "want for") {
        // Formal empty silver platter on table before quiet flame
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(355, 190, 48, 12, 0, 0, Math.PI * 2); ctx.stroke();
        eng.drawFlame(225, 168, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      } else {
        // go without — Tempting golden star sits at center; flame calmly walks right past without taking it!
        P.drawStar(ctx, 300, 166, 16, eng.t * 1.2, "#fde047", 0.55, true);
        eng.drawFlame(125 + prog * 345, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 5. 需要 (need — 4) ====================
    if (dir === "需要") {
      if (en === "need") {
        // Dimmer flame looks yearningly at a pulsing amber dashed fuel star
        eng.drawFlame(235, 172, 0.84, 0.84, 0.85, { mood: "tense", lookX: 3 });
        const pulse = 1 + Math.sin(eng.t * 7) * 0.16;
        P.drawStar(ctx, 365, 158, 20 * pulse, eng.t, "#fbbf24", 0.9, true);
      } else if (en === "require") {
        // Locked blue rule-gate displays mandatory glowing keyhole; gate only opens with matching key
        ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(245, 96, 110, 110, 10); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.setLineDash([4, 4]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 146, 16, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "call for") {
        // Urgent crimson storm ripples broadcast golden SOS rings upward calling for action
        P.drawCloud(ctx, 300, 166, 1.2, "rgba(220,38,38,0.82)");
        for (let k = 0; k < 3; k++) {
          const rp = ((eng.t * 0.9 + k * 0.33) % 1);
          P.drawRipple(ctx, 300, 140 - rp * 55, 18 + rp * 52, "253,224,71", 1 - rp, 2.5);
        }
      } else {
        // necessitate — Giant red boulder blocks straight road -> forces glowing green detour bridge to materialize!
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(300, 174, 34, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(145, 182); ctx.quadraticCurveTo(300, 74, 145 + prog * 310, 182); ctx.stroke();
      }
      return;
    }

    // ==================== 6. 保留 (retention — 5) ====================
    if (en === "keep (possession)") {
      // Flame pulls golden star snugly into its own warm home circle
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(285, 164, 58, 0, Math.PI * 2); ctx.stroke();
      eng.drawFlame(262, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 2.5 });
      P.drawStar(ctx, 385 - prog * 72, 162, 15, eng.t * 1.6, "#fde047", 1);
    } else if (en === "retain") {
      // Wind blows loose outer specks away while core blue water-drop stays securely retained inside flame
      P.drawRain(ctx, eng.t, 40, 560, 20, 202, "rgba(148,163,184,0.4)", 16, -24);
      eng.drawFlame(300, 168, 0.96, 0.96, 1, { mood: "calm" });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300, 166, 9, 0, Math.PI * 2); ctx.fill();
    } else if (en === "preserve") {
      // Precious jewel sealed inside a shimmering cyan museum glass dome with protective glow
      P.drawStar(ctx, 300, 172, 20, eng.t * 0.8, "#fde047", 1);
      ctx.fillStyle = "rgba(56,189,248,0.14)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(300, 204, 62, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.fillRect(230, 198, 140, 10);
    } else if (en === "hold on to") {
      // Fierce rightward gust tugs golden orb on tether; flame digs heels in and grips tight!
      P.drawRain(ctx, eng.t, 40, 560, 20, 200, "rgba(148,163,184,0.45)", 18, 28);
      const tug = Math.sin(eng.t * 18) * 4;
      eng.drawFlame(230 + tug * 0.3, 170, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(255, 164); ctx.lineTo(365 + tug, 142); ctx.stroke();
      P.drawStar(ctx, 372 + tug, 140, 17, eng.t * 2, "#fde047", 1);
    } else {
      // save — Cute rounded piggy bank in center; 3 golden coins drop sequentially inside for safekeeping!
      ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.ellipse(300, 170, 52, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1e293b"; ctx.fillRect(284, 138, 32, 5);
      for (let i = 0; i < 3; i++) {
        const cp = eng.clamp01((p - i * 0.22) / 0.35);
        if (cp > 0 && cp < 1) {
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(300, 62 + cp * 78, 10, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
  };
})();
