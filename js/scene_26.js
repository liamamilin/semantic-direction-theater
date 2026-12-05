// Zero-Text 3-Act Mime Scene: #26 承诺与表态 (Commitment and stance — 20/20 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["承诺与表态"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "object" || en === "protest" || en === "oppose" || en === "assent") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(300, 150, "#ef4444", 18, 3.2); }
      }, 820);
    } else if (en === "vow" || en === "swear" || en === "guarantee" || en === "concur") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 130, "#fde047", 18, 3.0);
      }, 920);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["承诺与表态"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 承诺 (commitment — 6) ====================
    if (dir === "承诺") {
      if (en === "promise") {
        // Everyday warm promise: orange & blue flames extend linking arcs that clasp into a glowing golden knot!
        eng.drawFlame(170, 170 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(430, 170 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(208, 162); ctx.quadraticCurveTo(255, 134, 208 + prog * 92, 156); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(392, 162); ctx.quadraticCurveTo(345, 134, 392 - prog * 92, 156); ctx.stroke();
        if (prog > 0.78) {
          P.drawStar(ctx, 300, 156, 15 * ((prog - 0.78) / 0.22), eng.t * 2, "#fde047", 1);
          P.drawRipple(ctx, 300, 156, 16 + (prog - 0.78) * 140, "253,224,71", 1 - (prog - 0.78) * 4, 2.5);
        }
      } else if (en === "pledge") {
        // Public solemn pledge: spotlight over royal podium; flame places glowing golden emblem on public board as audience lights up!
        P.drawSpotlight(ctx, 300, 24, 175, 0.22, "253,224,71", eng.t);
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(240, 96, 120, 62, 8); ctx.fill();
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5; ctx.stroke();
        eng.drawFlame(300, 176, 0.9, 0.9, 1, { mood: "calm" });
        P.drawStar(ctx, 300, 164 - prog * 38, 17, 0, "#fde047", 1);
        [130, 175, 425, 470].forEach((ax, i) => {
          ctx.fillStyle = prog > 0.65 ? "#4ade80" : "#475569";
          ctx.beginPath(); ctx.arc(ax, 192, 9, 0, Math.PI * 2); ctx.fill();
        });
      } else if (en === "vow") {
        // Sacred lifelong vow: twin golden rings descend and interlock into a luminous eternal bond!
        const sep = 62 * (1 - prog) + 16;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(300 - sep, 148, 30, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(300 + sep, 148, 30, 0, Math.PI * 2); ctx.stroke();
        if (prog > 0.75) {
          P.drawRipple(ctx, 300, 148, 32 + (prog - 0.75) * 160, "253,224,71", 1 - (prog - 0.75) * 3.2, 2.5);
          P.drawStar(ctx, 300, 102, 16, eng.t * 1.6, "#fde047", 1);
        }
      } else if (en === "swear") {
        // Oath to heaven: tall flame beams a pure vertical light shaft up to celestial sky -> bright witness star flashes!
        eng.drawFlame(300, 180, 0.94, 0.94, 1, { color: "gold", mood: "calm" });
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(300, 138); ctx.lineTo(300, 138 - prog * 96); ctx.stroke();
        if (prog > 0.7) {
          const sp = (prog - 0.7) / 0.3;
          P.drawStar(ctx, 300, 46, 20 * sp, eng.t * 2.5, "#fff", 1);
          P.drawRipple(ctx, 300, 46, 14 + sp * 68, "254,240,138", 1 - sp, 2.5);
        }
      } else if (en === "undertake") {
        // Formally taking on a heavy responsibility: flame steps under a heavy dark-slate task block, seals it green & lifts it!
        const lift = p > 0.45 ? eng.easeOutCubic((p - 0.45) / 0.55) * 36 : 0;
        const fx = 165 + Math.min(1, p * 2.2) * 135;
        eng.drawFlame(fx, 178 - lift * 0.2, 0.92, 0.92, 1, { mood: "tense", lookX: 2 });
        ctx.fillStyle = "#334155"; ctx.strokeStyle = p > 0.45 ? "#4ade80" : "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(262, 124 - lift, 76, 46, 8); ctx.fill(); ctx.stroke();
        if (p > 0.45) {
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 147 - lift, 8, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // guarantee — Golden protective dome & green cushion wrap around crystal orb, deflecting a red hazard pebble!
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(300, 162, 20, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(300, 162, 44 * prog, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 162, 52 * prog, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
        const hit = p > 0.55;
        const rx = hit ? 350 + (p - 0.55) * 165 : 490 - (p / 0.55) * 140;
        const ry = hit ? 148 - (p - 0.55) * 95 : 148;
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(rx, ry, 9, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 2. 同意 (agreement — 4) ====================
    if (dir === "同意") {
      if (en === "agree") {
        // Both flames nod warmly as orange & blue thought orbs merge cleanly into a bright emerald ring!
        const nod = Math.sin(eng.t * 8) * 5;
        eng.drawFlame(165, 170 + nod, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(435, 170 + nod, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        const d = (1 - prog) * 85;
        ctx.fillStyle = prog > 0.8 ? "#4ade80" : "#fb923c";
        ctx.beginPath(); ctx.arc(300 - d, 128, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = prog > 0.8 ? "#4ade80" : "#38bdf8";
        ctx.beginPath(); ctx.arc(300 + d, 128, 14, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.82) P.drawRipple(ctx, 300, 128, 16 + (prog - 0.82) * 140, "74,222,128", 1 - (prog - 0.82) * 4.5, 3);
      } else if (en === "concur") {
        // Formal independent minds converging on the exact same scholarly point!
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
        [100, 140, 180].forEach((gy) => { ctx.beginPath(); ctx.moveTo(110, gy); ctx.lineTo(490, gy); ctx.stroke(); });
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(130, 190); ctx.lineTo(130 + prog * 170, 190 - prog * 62); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(470, 190); ctx.lineTo(470 - prog * 170, 190 - prog * 62); ctx.stroke();
        if (prog > 0.85) P.drawStar(ctx, 300, 128, 18, eng.t * 2, "#4ade80", 1);
      } else if (en === "assent") {
        // Official approval stamp descends onto formal scroll leaving crisp emerald-gold seal!
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(215, 134, 170, 64, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#cbd5e1"; ctx.fillRect(235, 152, 95, 6); ctx.fillRect(235, 168, 72, 6);
        const stamp = p < 0.5 ? eng.easeOutCubic(p * 2) : 1 - eng.clamp01((p - 0.55) * 3) * 0.6;
        ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.roundRect(322, 64 + stamp * 72, 40, 26, 5); ctx.fill();
        if (p > 0.48) {
          ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(342, 168, 16, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(342, 168, 7, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // go along with — Leading blue flame marches briskly with banner; orange shrugs once then casually falls in step behind!
        const bx = 265 + prog * 185;
        eng.drawFlame(bx, 168 + Math.abs(Math.sin(eng.t * 8)) * -5, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: 3 });
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(bx + 24, 124, 4, 48);
        ctx.beginPath(); ctx.moveTo(bx + 28, 124); ctx.lineTo(bx + 54, 134); ctx.lineTo(bx + 28, 144); ctx.closePath(); ctx.fill();
        const follow = eng.clamp01((p - 0.25) / 0.75);
        eng.drawFlame(155 + follow * 195, 172, 0.86, 0.86, 1, { mood: "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 3. 反对 (opposition — 6) ====================
    if (dir === "反对") {
      if (en === "disagree") {
        // Calm civil divergence: amber & cyan thought orbs drift peacefully apart in opposite gentle arcs
        eng.drawFlame(215, 172, 0.9, 0.9, 1, { mood: "calm", lookX: 2 });
        eng.drawFlame(385, 172, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -2 });
        ctx.fillStyle = "#fb923c";
        ctx.beginPath(); ctx.arc(285 - prog * 95, 136 - prog * 28, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(315 + prog * 95, 136 - prog * 28, 12, 0, Math.PI * 2); ctx.fill();
      } else if (en === "object") {
        // Courtroom/meeting objection: orange flame springs upright projecting crisp crimson stop-ring halting moving blue pulse!
        const jump = eng.easeOutBack(eng.clamp01(p * 2.1)) * 28;
        eng.drawFlame(175, 176 - jump, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(275, 146, 28 * eng.clamp01(p * 2), 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(256, 127); ctx.lineTo(294, 165); ctx.stroke();
        const bx = 465 - Math.min(0.5, prog) * 260;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(bx, 146, 13, 0, Math.PI * 2); ctx.fill();
      } else if (en === "dissent") {
        // Minority principled dissent: 4 aligned blue flames face right while 1 lone purple-orange flame steps out facing left!
        [140, 200, 260, 320].forEach((x) => {
          eng.drawFlame(x, 174, 0.72, 0.72, 0.85, { color: "blue", mood: "calm", lookX: 3 });
        });
        const dx = 380 + prog * 65, dy = 174 - prog * 28;
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(dx, dy - 6, 30 * prog, 0, Math.PI * 2); ctx.stroke();
        eng.drawFlame(dx, dy, 0.86, 0.86, 1, { mood: "calm", lookX: -3 });
      } else if (en === "take issue") {
        // Pinpointing a specific clause (#2 of 3) with sharp amber target brackets ready to challenge!
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(280, 92, 185, 112, 8); ctx.fill(); ctx.stroke();
        [116, 146, 176].forEach((y, i) => {
          ctx.fillStyle = i === 1 ? "#f97316" : "#475569";
          ctx.fillRect(306, y, 132, 9);
        });
        eng.drawFlame(155 + prog * 45, 170, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
        ctx.strokeRect(298, 138, 148 * prog, 25);
      } else if (en === "protest") {
        // Public rally protest: 3 flames march forward hoisting bold red picket signs with pulsing crimson waves!
        [0, 1, 2].forEach((i) => {
          const px = 120 + i * 72 + prog * 125;
          const march = Math.abs(Math.sin(eng.t * 9 + i)) * 8;
          eng.drawFlame(px, 176 - march, 0.76, 0.76, 1, { mood: "tense", lookX: 3 });
          ctx.fillStyle = "#cbd5e1"; ctx.fillRect(px + 14, 108 - march, 4, 58);
          ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(px - 6, 92 - march, 44, 24, 4); ctx.fill();
        });
        P.drawRipple(ctx, 320, 128, 20 + ((eng.t * 1.1) % 1) * 145, "239,68,68", 1 - ((eng.t * 1.1) % 1), 2.5);
      } else {
        // oppose — Firm camp-vs-camp opposition across a stark central dividing line pushing evenly!
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(300, 88); ctx.lineTo(300, 208); ctx.stroke();
        const push = prog * 36;
        eng.drawFlame(185 + push, 168, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
        eng.drawFlame(415 - push, 168, 0.96, 0.96, 1, { color: "blue", mood: "tense", lookX: -3 });
        ctx.fillStyle = "#ef4444"; ctx.fillRect(262, 136, 34, 48);
        ctx.fillStyle = "#3b82f6"; ctx.fillRect(304, 136, 34, 48);
      }
      return;
    }

    // ==================== 4. 讨论 (discussion — 4) ====================
    if (en === "discuss") {
      // Rational round-table inquiry: central glowing cyan topic crystal orbited steadily by amber & blue thought beads
      ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.ellipse(300, 188, 120, 18, 0, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(160, 168, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      eng.drawFlame(440, 168, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -3 });
      P.drawStar(ctx, 300, 136, 16, eng.t, "#38bdf8", 1);
      [0, Math.PI].forEach((off, i) => {
        const a = eng.t * 2.2 + off;
        ctx.fillStyle = i === 0 ? "#fbbf24" : "#60a5fa";
        ctx.beginPath(); ctx.arc(300 + Math.cos(a) * 52, 136 + Math.sin(a) * 24, 8, 0, Math.PI * 2); ctx.fill();
      });
    } else if (en === "talk over") {
      // Unfolding blueprint into 3 detail cards on table; both flames lean in examining each card carefully
      eng.drawFlame(150 + prog * 18, 168, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(450 - prog * 18, 168, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -3 });
      [0, 1, 2].forEach((i) => {
        const cx = 300 + (i - 1) * (18 + prog * 54);
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = ["#fbbf24", "#4ade80", "#38bdf8"][i]; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(cx - 24, 134, 48, 52, 6); ctx.fill(); ctx.stroke();
      });
    } else if (en === "debate") {
      // Formal twin-podium clash: rapid sharp amber & cyan argument arcs ping-ponging across center!
      ctx.fillStyle = "#334155"; ctx.fillRect(118, 174, 64, 32); ctx.fillRect(418, 174, 64, 32);
      eng.drawFlame(150, 148, 0.88, 0.88, 1, { mood: "tense", lookX: 3 });
      eng.drawFlame(450, 148, 0.88, 0.88, 1, { color: "blue", mood: "tense", lookX: -3 });
      const turn = Math.floor(p * 4) % 2;
      const frac = (p * 4) % 1;
      const bx = turn === 0 ? 190 + frac * 220 : 410 - frac * 220;
      const by = 136 - Math.sin(frac * Math.PI) * 38;
      ctx.fillStyle = turn === 0 ? "#fbbf24" : "#38bdf8";
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
    } else {
      // talk about — Casual relaxed side-by-side chat with soft pastel bubbles drifting lazily upward!
      eng.drawFlame(240, 174 + bob * 0.5, 0.9, 0.9, 1, { mood: "happy", lookX: 2 });
      eng.drawFlame(360, 174 - bob * 0.5, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2 });
      ["#f472b6", "#fde047", "#7dd3fc"].forEach((col, i) => {
        const bp = (p * 1.4 + i * 0.33) % 1;
        ctx.fillStyle = col; ctx.globalAlpha = 1 - bp * 0.7;
        ctx.beginPath(); ctx.arc(270 + i * 30 + Math.sin(eng.t * 3 + i) * 12, 142 - bp * 76, 9 + i * 2, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
  };
})();
