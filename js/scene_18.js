// Zero-Text 3-Act Mime Scene: #18 交易 (Exchange — 35/35 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["交易"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (en === "rob" || en === "auction off") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(320, 155, "#fde047", 20, 3.4); }
      }, 950);
    } else if (en === "refund" || en === "bargain for" || en === "repay") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(280, 158, "#4ade80", 18, 2.8);
      }, 1250);
    } else {
      eng.spawnParticles(300, 158, "#fbbf24", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["交易"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeInOutSine(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 交换 (exchange — 6) ====================
    if (dir === "交换") {
      if (en === "exchange") {
        eng.drawFlame(155, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(445, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        P.drawStar(ctx, 195 + prog * 210, 148 - Math.sin(prog * Math.PI) * 52, 14, eng.t * 2, "#fde047", 1);
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(395 - prog * 210, 164 + Math.sin(prog * Math.PI) * 30, 22, 22, 5); ctx.fill();
      } else if (en === "swap") {
        // Quick snappy card-swap right between two close smiling flames
        const fast = eng.easeOutCubic(eng.clamp01(p * 1.6));
        eng.drawFlame(215, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(385, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.roundRect(248 + fast * 92, 138 - Math.sin(fast * Math.PI) * 28, 20, 28, 4); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(340 - fast * 92, 152 + Math.sin(fast * Math.PI) * 22, 20, 28, 4); ctx.fill();
      } else if (en === "trade") {
        // Commercial balance scale + cargo container crossing against green banknote stack
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(300, 204); ctx.lineTo(300, 128); ctx.moveTo(210, 128); ctx.lineTo(390, 128); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(145 + prog * 275, 154, 34, 26, 4); ctx.fill();
        ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(420 - prog * 275, 180, 34, 20, 4); ctx.fill();
      } else if (en === "barter") {
        // Primitive direct goods-for-goods (no money!): red apple swaps for blue fish over warm campfire
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(175 + prog * 250, 148 - Math.sin(prog * Math.PI) * 48, 13, 0, Math.PI * 2); ctx.fill();
        const fx = 425 - prog * 250, fy = 166 + Math.sin(prog * Math.PI) * 26;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(fx, fy, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(fx + 14, fy); ctx.lineTo(fx + 24, fy - 8); ctx.lineTo(fx + 24, fy + 8); ctx.closePath(); ctx.fill();
        eng.drawFlame(300, 186, 0.52, 0.52, 0.85, { mood: "happy" });
      } else if (en === "interchange") {
        // Two identical machine sockets swap blue & purple gears and immediately spin smoothly!
        const swapped = p > 0.55;
        const t = eng.easeInOutSine(eng.clamp01(p / 0.55));
        const x1 = 225 + t * 150, y1 = 158 - Math.sin(t * Math.PI) * 44;
        const x2 = 375 - t * 150, y2 = 158 + Math.sin(t * Math.PI) * 44;
        [225, 375].forEach((sx) => { ctx.strokeStyle = "#475569"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, 158, 34, 0, Math.PI * 2); ctx.stroke(); });
        [[x1, y1, "#38bdf8"], [x2, y2, "#a78bfa"]].forEach(([gx, gy, col], idx) => {
          ctx.save(); ctx.translate(gx, gy); ctx.rotate(swapped ? eng.t * (idx === 0 ? 3 : -3) : 0);
          ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 19, Math.sin(a) * 19); ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28); ctx.stroke(); }
          ctx.restore();
        });
      } else {
        // switch — Crisp toggle switch snaps left -> right instantly flipping orange & blue orbs
        const on = p > 0.42;
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(256, 134, 88, 44, 22); ctx.fill();
        ctx.fillStyle = on ? "#38bdf8" : "#fb923c";
        ctx.beginPath(); ctx.arc(on ? 322 : 278, 156, 17, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(175, 168, 0.85, 0.85, 1, { color: on ? "blue" : "orange", mood: "happy" });
        eng.drawFlame(425, 168, 0.85, 0.85, 1, { color: on ? "orange" : "blue", mood: "happy" });
      }
      return;
    }

    // ==================== 2. 购买 (purchase — 5) ====================
    if (dir === "购买") {
      if (en === "buy") {
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(200 + prog * 200, 148 - Math.sin(prog * Math.PI) * 44, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.roundRect(390 - prog * 195, 166 + Math.sin(prog * Math.PI) * 24, 24, 24, 5); ctx.fill();
      } else if (en === "purchase") {
        // Formal real-estate/major asset purchase: blue deed + green cash stack -> house lights up green!
        ctx.fillStyle = "#3b82f6"; ctx.fillRect(385, 136, 86, 68);
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(375, 136); ctx.lineTo(428, 98); ctx.lineTo(481, 136); ctx.closePath(); ctx.fill();
        eng.drawFlame(155, 168, 0.88, 0.88, 1, { mood: "happy", lookX: 2.5 });
        ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(195 + prog * 165, 162, 42, 24, 4); ctx.fill();
        if (prog > 0.85) P.drawStar(ctx, 428, 86, 14, eng.t * 2, "#4ade80", 1);
      } else if (en === "pay for") {
        // 3 coins count out sequentially onto counter before buyer picks up the glowing star box
        ctx.fillStyle = "#334155"; ctx.fillRect(255, 184, 90, 22);
        P.drawStar(ctx, 300, 164, 15, eng.t, "#fde047", 1);
        eng.drawFlame(165, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        for (let i = 0; i < 3; i++) {
          const cp = eng.clamp01((p - i * 0.2) / 0.35);
          if (cp > 0) {
            ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(195 + cp * (75 + i * 24), 166 - Math.sin(cp * Math.PI) * 32, 8, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (en === "shop for") {
        // Shelf of 3 colorful goods; flame browses back & forth comparing before picking #2!
        const items = [[210, "#38bdf8"], [300, "#fde047"], [390, "#f472b6"]];
        items.forEach(([ix, col], i) => {
          const picked = i === 1 && p > 0.68;
          ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(ix - 18, picked ? 148 : 104, 36, 36, 7); ctx.fill();
        });
        const scanX = p > 0.68 ? 300 : 200 + Math.sin(p * Math.PI * 2.5) * 95 + 95;
        eng.drawFlame(scanX, 174, 0.84, 0.84, 1, { mood: "happy" });
      } else {
        // bargain for — Price column bounces up & down in negotiation before settling down at green deal line!
        const settle = prog;
        const h = 108 - settle * 54 + Math.sin(p * Math.PI * 6) * 14 * (1 - settle);
        ctx.fillStyle = settle > 0.8 ? "#4ade80" : "#f59e0b";
        ctx.beginPath(); ctx.roundRect(274, 204 - h, 52, h, 6); ctx.fill();
        eng.drawFlame(185, 168, 0.88, 0.88, 1, { mood: settle > 0.8 ? "happy" : "tense", lookX: 3 });
        eng.drawFlame(415, 168, 0.88, 0.88, 1, { color: "blue", mood: settle > 0.8 ? "happy" : "tense", lookX: -3 });
      }
      return;
    }

    // ==================== 3. 出售 (sale — 6) ====================
    if (dir === "出售") {
      if (en === "sell") {
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(195 + prog * 200, 146 - Math.sin(prog * Math.PI) * 44, 26, 26, 5); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(400 - prog * 200, 174 + Math.sin(prog * Math.PI) * 24, 11, 0, Math.PI * 2); ctx.fill();
      } else if (en === "vend") {
        // Glowing vending machine: coin enters slot -> colorful drink can drops neatly into dispenser tray!
        ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(250, 82, 100, 122, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0f172a"; ctx.fillRect(264, 172, 72, 24);
        if (p < 0.4) {
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(170 + (p / 0.4) * 90, 132, 9, 0, Math.PI * 2); ctx.fill();
        } else {
          const drop = eng.easeOutBack(eng.clamp01((p - 0.4) / 0.4));
          ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.roundRect(288, 124 + drop * 52, 24, 20, 4); ctx.fill();
        }
      } else if (en === "retail") {
        // Big wholesale warehouse box on left splits into 3 small consumer bags sold to 3 buyers on right
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(110, 124, 68, 78, 8); ctx.fill();
        [0, 1, 2].forEach((i) => {
          const bp = eng.easeOutCubic(eng.clamp01((p - i * 0.15) / 0.5));
          ctx.fillStyle = ["#4ade80", "#fde047", "#f472b6"][i];
          ctx.beginPath(); ctx.roundRect(185 + bp * 240, 112 + i * 32, 22, 22, 5); ctx.fill();
        });
      } else if (en === "auction off") {
        // Pedestal star + rising bid column + auction gavel striking at peak!
        P.drawStar(ctx, 300, 102, 18, eng.t * 2, "#fde047", 1);
        const h = 24 + prog * 74;
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(276, 204 - h, 48, h, 6); ctx.fill();
        const hit = p > 0.65;
        ctx.save(); ctx.translate(415, 160); ctx.rotate(hit ? 0 : -0.7);
        ctx.fillStyle = "#d97706"; ctx.fillRect(-52, -5, 52, 10);
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(-64, -14, 24, 28, 4); ctx.fill();
        ctx.restore();
      } else if (en === "put up for sale") {
        // House placed on showcase plinth while bright crimson price tag hangs prominently above it
        ctx.fillStyle = "#3b82f6"; ctx.fillRect(262, 146, 76, 58);
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(252, 146); ctx.lineTo(300, 110); ctx.lineTo(348, 146); ctx.closePath(); ctx.fill();
        const tag = eng.easeOutBack(eng.clamp01(p * 1.5));
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.roundRect(356, 86, 44 * tag, 26 * tag, 6); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(366, 99, 4 * tag, 0, Math.PI * 2); ctx.fill();
      } else {
        // dispose of — Dusty old gray asset slides off stage right while tiny gold coins return left
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(195 + prog * 285, 154, 48, 46, 6); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(410 - prog * 215, 134, 8, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 4. 支付 (payment — 4) ====================
    if (dir === "支付") {
      if (en === "pay") {
        // Cash register on right lights up green as golden coin arcs cleanly in
        eng.drawFlame(175, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(375, 136, 86, 68, 8); ctx.fill();
        ctx.fillStyle = prog > 0.85 ? "#4ade80" : "#64748b"; ctx.fillRect(392, 148, 52, 18);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(215 + prog * 195, 152 - Math.sin(prog * Math.PI) * 44, 12, 0, Math.PI * 2); ctx.fill();
      } else if (en === "spend") {
        // Wallet on left visibly shrinks as 4 coins stream continuously outward & vanish
        const w = 68 - prog * 34;
        ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.roundRect(130, 152, w, 50, 8); ctx.fill();
        for (let i = 0; i < 4; i++) {
          const cp = eng.clamp01((p - i * 0.16) / 0.55);
          if (cp > 0 && cp < 1) {
            ctx.fillStyle = `rgba(253,224,71,${1 - cp})`;
            ctx.beginPath(); ctx.arc(175 + cp * 275, 166 - Math.sin(cp * Math.PI) * 32, 9, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (en === "pay out") {
        // Corporate vault on left disburses 3 large crisp green cash stacks steadily rightward
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(105, 118, 84, 86, 8); ctx.fill();
        [0, 1, 2].forEach((i) => {
          const bp = eng.easeOutCubic(eng.clamp01((p - i * 0.18) / 0.5));
          if (bp > 0) {
            ctx.fillStyle = "#22c55e";
            ctx.beginPath(); ctx.roundRect(185 + bp * 245, 126 + i * 26, 40, 18, 4); ctx.fill();
          }
        });
      } else {
        // fork out — Reluctant wincing flame painfully shoves one oversized heavy gold coin rightward!
        const slow = eng.easeInOutSine(eng.clamp01(p * 1.05));
        const wob = slow < 0.9 ? Math.sin(eng.t * 24) * 2 : 0;
        eng.drawFlame(175 + slow * 65 + wob, 170, 0.92, 0.9, 1, { mood: "sad", lookX: 3 });
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(245 + slow * 175, 174, 24, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.stroke();
      }
      return;
    }

    // ==================== 5. 偷窃 (theft — 4) ====================
    if (dir === "偷窃") {
      if (en === "steal") {
        // Sleeping calm blue flame on right; stealthy dark-gray shadow slips in & silently takes gold star
        eng.drawFlame(415, 168, 0.9, 0.9, 1, { color: "blue", mood: "calm" });
        const back = p > 0.48;
        const sx = back ? 365 - ((p - 0.48) / 0.52) * 240 : 125 + (p / 0.48) * 240;
        eng.drawFlame(sx, 174, 0.84, 0.8, 0.72, { color: "gray", mood: "tense", lookX: back ? -3 : 3 });
        P.drawStar(ctx, back ? sx - 18 : 378, 158, 13, eng.t * 2, "#fde047", 1);
      } else if (en === "rob") {
        // Aggressive crimson flame blasts intimidation wave straight at bank/victim, forcibly taking big gold sack!
        const hit = p > 0.36;
        eng.drawFlame(hit ? 270 : 155 + (p / 0.36) * 115, 168, 1.0, 0.96, 1, { mood: "tense", lookX: 3.5 });
        eng.drawFlame(425 + (hit ? 28 : 0), 168, 0.88, 0.88, 1, { color: "blue", mood: hit ? "surprised" : "calm", lookX: -3 });
        if (hit && p < 0.65) P.drawRipple(ctx, 325, 160, 18 + (p - 0.36) * 110, "239,68,68", 1 - (p - 0.36) * 3, 3.5);
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(hit ? 380 - (p - 0.36) * 165 : 380, 172, 18, 0, Math.PI * 2); ctx.fill();
      } else if (en === "pilfer") {
        // Huge pile of gold coins on right; sneaky tiny shadow quietly pockets just 1 tiny gold speck!
        for (let i = 0; i < 7; i++) {
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(385 + (i % 4) * 14, 194 - Math.floor(i / 4) * 14, 8, 0, Math.PI * 2); ctx.fill();
        }
        const x = 355 - prog * 215;
        eng.drawFlame(x, 176, 0.68, 0.68, 0.75, { color: "gray", mood: "tense", lookX: -2.5 });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x - 16, 176, 5, 0, Math.PI * 2); ctx.fill();
      } else {
        // make off with — Speed-streaked shadow bolts clean off the right edge carrying loot sack!
        const fast = eng.easeOutCubic(eng.clamp01(p * 1.35));
        const x = 135 + fast * 420;
        eng.drawFlame(x, 166 - Math.abs(Math.sin(fast * Math.PI * 7)) * 14, 0.96, 0.84, 0.85, { color: "gray", mood: "surprised", lookX: 3.5 });
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(x - 24, 152, 15, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 6. 租用 (hire — 4) ====================
    if (dir === "租用") {
      if (en === "rent") {
        // Cozy house + rotating calendar/clock coin payment + dashed return loop
        ctx.fillStyle = "#3b82f6"; ctx.fillRect(355, 138, 86, 66);
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(345, 138); ctx.lineTo(398, 100); ctx.lineTo(451, 138); ctx.closePath(); ctx.fill();
        eng.drawFlame(185 + prog * 135, 168, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        P.drawClock(ctx, 255, 86, 20, p * Math.PI * 4, false);
      } else if (en === "hire") {
        // Short-term yellow utility vehicle drives out for a brief spin then returns neatly to start!
        const out = p < 0.5;
        const x = out ? 175 + (p / 0.5) * 240 : 415 - ((p - 0.5) / 0.5) * 240;
        ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.roundRect(x - 34, 158, 68, 30, 8); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(x - 18, 192, 9, 0, Math.PI * 2); ctx.arc(x + 18, 192, 9, 0, Math.PI * 2); ctx.fill();
      } else if (en === "lease") {
        // Tall skyscraper + long formal golden lease timeline bar stretching across bottom
        ctx.fillStyle = "#334155"; ctx.fillRect(380, 82, 82, 124);
        ctx.fillStyle = "#38bdf8";
        for (let r = 0; r < 4; r++) { ctx.fillRect(394, 96 + r * 24, 18, 14); ctx.fillRect(426, 96 + r * 24, 18, 14); }
        P.drawTimeline(ctx, 232, prog, 300, 1);
        eng.drawFlame(195, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      } else {
        // charter — Private sleek vessel/jet wrapped in exclusive golden VIP aura sailing smoothly!
        const x = 135 + prog * 315;
        P.drawRipple(ctx, x, 158, 56, "253,224,71", 0.55, 2.5);
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath(); ctx.moveTo(x + 48, 160); ctx.lineTo(x - 40, 142); ctx.lineTo(x - 28, 160); ctx.lineTo(x - 40, 178); ctx.closePath(); ctx.fill();
        eng.drawFlame(x - 4, 154, 0.62, 0.62, 1, { color: "gold", mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 7. 归还 (restitution — 6) ====================
    if (en === "return (sth)") {
      eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 2.5 });
      eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(195 + prog * 205, 150 - Math.sin(prog * Math.PI) * 46, 26, 26, 5); ctx.fill();
    } else if (en === "give back") {
      // Friendly trot over to directly hand back the golden star
      eng.drawFlame(435, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -2.5 });
      const fx = 155 + prog * 215;
      eng.drawFlame(fx, 168 - Math.abs(Math.sin(prog * Math.PI * 4)) * 10, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      P.drawStar(ctx, fx + 26, 154, 13, eng.t * 2, "#fde047", 1);
    } else if (en === "pay back") {
      // Gold coin stack flies right clearing an ominous overhead red debt mark into bright green!
      eng.drawFlame(165, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      eng.drawFlame(435, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(205 + prog * 195, 158, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = prog > 0.8 ? "#4ade80" : "#ef4444";
      ctx.beginPath(); ctx.roundRect(272, 84, 56, 16, 8); ctx.fill();
    } else if (en === "repay") {
      // Gratitude repayment: warm pink heart-star returned with radiant golden halo!
      eng.drawFlame(175, 168, 0.9, 0.9, 1, { color: "gold", mood: "happy", lookX: 3 });
      eng.drawFlame(425, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
      const sx = 210 + prog * 180;
      P.drawStar(ctx, sx, 148 - Math.sin(prog * Math.PI) * 38, 18, eng.t * 1.5, "#f472b6", 1);
      P.drawRipple(ctx, sx, 148 - Math.sin(prog * Math.PI) * 38, 24, "253,224,71", 0.6, 2);
    } else if (en === "hand back") {
      // Close face-to-face horizontal return of a crisp white document/card
      eng.drawFlame(215, 168, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
      eng.drawFlame(385, 168, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -3 });
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(248 + prog * 92, 146, 24, 30, 3); ctx.fill();
    } else {
      // refund — Storefront on right sends green cash U-turning back into buyer's left account with green star!
      ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(395, 126, 86, 78, 8); ctx.fill();
      eng.drawFlame(155, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      ctx.strokeStyle = "#4ade80"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(395, 148); ctx.quadraticCurveTo(290, 82, 195, 152); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.roundRect(380 - prog * 195, 142 - Math.sin(prog * Math.PI) * 48, 30, 18, 4); ctx.fill();
    }
  };
})();
