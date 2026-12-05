// Zero-Text 3-Act Mime Scene: #25 指令 (Directive — 27/27 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["指令"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "order" || en === "command" || en === "alert" || en === "warn") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(310, 150, "#ef4444", 18, 3.3); }
      }, 780);
    } else if (en === "invite" || en === "recommend" || en === "have over") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 145, "#fde047", 18, 2.8);
      }, 920);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["指令"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 指令 (command — 5) ====================
    if (dir === "指令") {
      if (en === "order") {
        // Direct firm command: orange flame fires crisp crimson arrow -> blue subordinate snaps right immediately
        eng.drawFlame(145, 168, 0.96, 0.96, 1, { mood: "tense", lookX: 3 });
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(190, 158); ctx.lineTo(190 + eng.clamp01(p * 2.2) * 125, 158); ctx.stroke();
        ctx.fillStyle = "#ef4444";
        const ax = 190 + eng.clamp01(p * 2.2) * 125;
        ctx.beginPath(); ctx.moveTo(ax + 12, 158); ctx.lineTo(ax - 4, 148); ctx.lineTo(ax - 4, 168); ctx.closePath(); ctx.fill();
        const march = p > 0.38 ? eng.easeOutCubic((p - 0.38) / 0.62) * 145 : 0;
        eng.drawFlame(335 + march, 170, 0.88, 0.88, 1, { color: "blue", mood: "tense", lookX: 3 });
      } else if (en === "command") {
        // High commander on golden dais raises baton -> 3 synchronized blue troops march in formation
        ctx.fillStyle = "#78350f"; ctx.fillRect(92, 162, 108, 44);
        ctx.fillStyle = "#fbbf24"; ctx.fillRect(92, 158, 108, 6);
        eng.drawFlame(146, 134, 0.92, 0.92, 1, { color: "gold", mood: "calm", lookX: 3 });
        ctx.save(); ctx.translate(178, 128); ctx.rotate(-0.9 + prog * 0.9);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(44, 0); ctx.stroke(); ctx.restore();
        [0, 1, 2].forEach((i) => {
          const tx = 260 + i * 54 + prog * 115;
          eng.drawFlame(tx, 174 + Math.abs(Math.sin(eng.t * 8 + i)) * -6, 0.72, 0.72, 1, { color: "blue", mood: "calm", lookX: 3 });
        });
      } else if (en === "instruct") {
        // Detailed 3-step blueprint sequence lighting up 1 -> 2 -> 3 while blue learner follows along
        eng.drawFlame(135, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const step = Math.min(3, Math.ceil(prog * 3));
        [0, 1, 2].forEach((i) => {
          const bx = 225 + i * 82;
          const active = i < step;
          ctx.fillStyle = active ? "#0ea5e9" : "#1e293b";
          ctx.strokeStyle = active ? "#7dd3fc" : "#475569"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.roundRect(bx, 98, 56, 38, 7); ctx.fill(); ctx.stroke();
          if (i < 2) {
            ctx.strokeStyle = active ? "#fde047" : "#475569"; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(bx + 58, 117); ctx.lineTo(bx + 80, 117); ctx.stroke();
          }
        });
        eng.drawFlame(253 + prog * 164, 174, 0.8, 0.8, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "direct") {
        // Crossroads traffic conductor sweeping glowing amber wand guiding blue flame onto elevated glowing upper lane
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(80, 186); ctx.lineTo(300, 186); ctx.lineTo(520, 186); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(300, 186); ctx.lineTo(490, 116); ctx.stroke();
        eng.drawFlame(300, 146, 0.86, 0.86, 1, { mood: "calm", lookX: 2 });
        const sweep = -0.35 - Math.sin(prog * Math.PI) * 0.4;
        ctx.save(); ctx.translate(322, 140); ctx.rotate(sweep);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(36, 0); ctx.stroke(); ctx.restore();
        const fx = 120 + prog * 340;
        const fy = fx < 300 ? 174 : 174 - ((fx - 300) / 190) * 68;
        eng.drawFlame(fx, fy, 0.78, 0.78, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else {
        // bid — Solemn literary archway; golden elder bows gracefully waving a violet-gold ribbon sending off traveler
        ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(215, 204, 84, Math.PI, 0); ctx.stroke();
        eng.drawFlame(215, 168 + prog * 6, 0.94, 0.94, 1, { color: "gold", mood: "calm", lookX: 3 });
        ctx.strokeStyle = `rgba(253,224,71,${0.85 - prog * 0.3})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(255, 148); ctx.quadraticCurveTo(335, 118 - prog * 18, 255 + prog * 170, 152); ctx.stroke();
        eng.drawFlame(365 + prog * 110, 172, 0.84, 0.84, 1 - prog * 0.35, { color: "blue", mood: "calm", lookX: 3 });
      }
      return;
    }

    // ==================== 2. 请求 (request — 5) ====================
    if (dir === "请求") {
      if (en === "request") {
        // Polite formal request: neat sky-blue application card with gold seal glides respectfully across to blue recipient
        eng.drawFlame(155, 168 + bob * 0.3, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(445, 168 + bob * 0.3, 0.92, 0.92, 1, { color: "blue", mood: prog > 0.75 ? "happy" : "calm", lookX: -3 });
        const cx = 200 + prog * 185;
        ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(cx, 138, 42, 30, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(cx + 21, 153, 5, 0, Math.PI * 2); ctx.fill();
      } else if (en === "ask for") {
        // Casual direct reach: orange flame hops happily projecting a dotted wish-line straight to blue flame's yellow star
        const hop = Math.sin(prog * Math.PI * 2) * 10;
        eng.drawFlame(175, 170 - Math.abs(hop), 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(435, 168, 0.92, 0.92, 1, { color: "blue", mood: "happy", lookX: -3 });
        P.drawStar(ctx, 388, 132, 16, eng.t * 1.5, "#fde047", 1);
        ctx.strokeStyle = "#fde047"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(212, 154); ctx.lineTo(212 + prog * 158, 154 - prog * 18); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "beg") {
        // Humble desperate plea: crouched small orange flame trembling, holding empty silver bowl up to tall blue figure
        const tremb = Math.sin(eng.t * 28) * 2;
        eng.drawFlame(185 + tremb, 184, 0.72, 0.68, 1, { mood: "sad", lookX: 3 });
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(242, 174, 18, 0, Math.PI); ctx.stroke();
        eng.drawFlame(415, 156, 1.12, 1.12, 1, { color: "blue", mood: "calm", lookX: -3 });
        for (let i = 0; i < 3; i++) {
          const tp = (p * 1.5 + i * 0.25) % 1;
          ctx.fillStyle = `rgba(147,197,253,${1 - tp})`;
          ctx.beginPath(); ctx.arc(242 + tp * 125, 168 - tp * 42, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "plead") {
        // Emotional urgent courtroom plea: rapid pulsing rose-amber heart/urgency waves toward solemn judicial balance & judge
        eng.drawFlame(165 + prog * 28, 170, 0.92, 0.92, 1, { mood: "sad", lookX: 3 });
        // Judicial scale pillar on right
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(435, 202); ctx.lineTo(435, 110); ctx.moveTo(395, 122); ctx.lineTo(475, 122); ctx.stroke();
        eng.drawFlame(435, 170, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -3 });
        for (let k = 0; k < 3; k++) {
          const wp = (p * 1.8 + k * 0.33) % 1;
          ctx.strokeStyle = `rgba(244,114,182,${1 - wp})`; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(220 + wp * 165, 158, 14 + wp * 22, -0.75, 0.75); ctx.stroke();
        }
      } else {
        // appeal for — Public urgent broadcast from beacon hill drawing 3 surrounding blue helper flames inward!
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(240, 206); ctx.lineTo(300, 168); ctx.lineTo(360, 206); ctx.closePath(); ctx.fill();
        eng.drawFlame(300, 148, 0.88, 0.88, 1, { mood: "tense" });
        for (let k = 0; k < 3; k++) {
          const rp = (eng.t * 0.9 + k * 0.33) % 1;
          P.drawRipple(ctx, 300, 134, 18 + rp * 165, "239,68,68", 1 - rp, 2.5);
        }
        [[95, 178, 195], [505, 178, 405], [300, 74, 300]].forEach(([sx, sy, ex], i) => {
          const hx = sx + (ex - sx) * prog;
          const hy = i === 2 ? sy + prog * 26 : sy;
          eng.drawFlame(hx, hy, 0.65, 0.65, 0.95, { color: "blue", mood: "happy" });
        });
      }
      return;
    }

    // ==================== 3. 建议 (advice — 5) ====================
    if (dir === "建议") {
      if (en === "suggest") {
        // Gentle floating idea bubble containing a soft golden spark drifting peacefully toward blue flame
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(435, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        const bx = 220 + prog * 155, by = 134 - Math.sin(prog * Math.PI) * 28;
        ctx.fillStyle = "rgba(56,189,248,0.22)"; ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        P.drawStar(ctx, bx, by, 10, eng.t * 1.5, "#fde047", 1);
      } else if (en === "advise") {
        // Wise mentor illuminates a safe emerald detour arch guiding blue flame safely over a dark crimson pitfall!
        ctx.fillStyle = "#7f1d1d"; ctx.beginPath(); ctx.roundRect(272, 186, 68, 22, 5); ctx.fill();
        eng.drawFlame(140, 164, 0.94, 0.94, 1, { color: "gold", mood: "calm", lookX: 3 });
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.moveTo(215, 178); ctx.quadraticCurveTo(306, 98, 405, 178); ctx.stroke(); ctx.setLineDash([]);
        const t = prog;
        const bx = 215 + t * 190, by = 178 - Math.sin(t * Math.PI) * 52;
        eng.drawFlame(bx, by, 0.82, 0.82, 1, { color: "blue", mood: "happy", lookX: 3 });
      } else if (en === "recommend") {
        // 3 items on display shelf; orange flame casts golden spotlight & glowing star aura specifically onto center choice!
        ctx.fillStyle = "#1e293b"; ctx.fillRect(195, 184, 240, 12);
        [235, 315, 395].forEach((ix, i) => {
          if (i === 1) {
            P.drawSpotlight(ctx, ix, 42, 95, 0.28 * prog, "253,224,71", eng.t);
            P.drawStar(ctx, ix, 152 - prog * 12, 20, eng.t * 1.8, "#fde047", 1);
          } else {
            ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(ix, 162, 15, 0, Math.PI * 2); ctx.fill();
          }
        });
        eng.drawFlame(125, 170, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(490, 170, 0.86, 0.86, 1, { color: "blue", mood: "happy", lookX: -3 });
      } else if (en === "propose") {
        // Formal proposal placed on conference table: structured geometric blueprint cube unfolds radial approval nodes!
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(195, 174, 210, 16, 4); ctx.fill();
        eng.drawFlame(140, 164, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(460, 164, 0.9, 0.9, 1, { color: "blue", mood: "calm", lookX: -3 });
        const drop = eng.easeOutBack(eng.clamp01(p * 1.6));
        ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(276, 94 + drop * 44, 48, 36, 6); ctx.fill(); ctx.stroke();
        if (prog > 0.6) {
          [-1, 0, 1].forEach((k) => {
            ctx.fillStyle = "#4ade80";
            ctx.beginPath(); ctx.arc(300 + k * 42, 108, 7 * ((prog - 0.6) / 0.4), 0, Math.PI * 2); ctx.fill();
          });
        }
      } else {
        // urge — Urgent repeated double-chevron push-waves (>>) driving hesitant blue flame across the glowing finish line!
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(410, 96); ctx.lineTo(410, 206); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(155 + prog * 30, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        for (let i = 0; i < 2; i++) {
          const cp = (p * 2.2 + i * 0.45) % 1;
          const cx = 205 + cp * 130;
          ctx.strokeStyle = `rgba(251,146,60,${1 - cp * 0.6})`; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(cx - 10, 142); ctx.lineTo(cx + 8, 158); ctx.lineTo(cx - 10, 174); ctx.stroke();
        }
        eng.drawFlame(325 + prog * 115, 170, 0.88, 0.88, 1, { color: "blue", mood: prog > 0.7 ? "happy" : "tense", lookX: 3 });
      }
      return;
    }

    // ==================== 4. 警告 (warning — 4) ====================
    if (dir === "警告") {
      if (en === "warn") {
        // Bold crimson-amber hazard triangle pops up before jagged chasm, halting approaching blue flame!
        ctx.fillStyle = "#450a0a";
        ctx.beginPath(); ctx.moveTo(390, 188); ctx.lineTo(435, 212); ctx.lineTo(485, 188); ctx.closePath(); ctx.fill();
        const pop = eng.easeOutBack(eng.clamp01(p * 1.9));
        ctx.save(); ctx.translate(355, 134); ctx.scale(pop, pop);
        ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(30, 24); ctx.lineTo(-30, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#111827"; ctx.fillRect(-3.5, -14, 7, 20); ctx.beginPath(); ctx.arc(0, 14, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        const bx = 130 + Math.min(0.55, prog) * 280;
        eng.drawFlame(bx, 172, 0.88, 0.88, 1, { color: "blue", mood: prog > 0.5 ? "surprised" : "happy", lookX: 3 });
      } else if (en === "caution") {
        // Gentle yellow guardrail tape around a small cyan puddle; orange flame calmly guides blue flame to tiptoe over
        ctx.fillStyle = "rgba(56,189,248,0.45)";
        ctx.beginPath(); ctx.ellipse(315, 198, 48, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.setLineDash([8, 6]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(255, 166); ctx.lineTo(375, 166); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(160, 170, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        const t = prog;
        const bx = 225 + t * 185, by = 176 - Math.sin(t * Math.PI) * 44;
        eng.drawFlame(bx, by, 0.8, 0.8, 1, { color: "blue", mood: "calm", lookX: 3 });
      } else if (en === "alert") {
        // Flashing overhead crimson siren dome with radar rings snaps unaware blue flame instantly awake!
        const flash = Math.sin(eng.t * 18) > 0;
        ctx.fillStyle = flash ? "#ef4444" : "#991b1b";
        ctx.beginPath(); ctx.arc(300, 94, 20, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.fillRect(274, 94, 52, 10);
        P.drawRipple(ctx, 300, 88, 22 + ((eng.t * 1.4) % 1) * 140, "239,68,68", 1 - ((eng.t * 1.4) % 1), 3);
        const snap = p > 0.35;
        eng.drawFlame(300, 174 - (snap ? 14 : 0), 0.94, 0.94, 1, { color: "blue", mood: snap ? "surprised" : "calm" });
      } else {
        // forewarn — Distant storm cloud still far right; orange flame hands blue flame a glowing cyan shield-umbrella early!
        ctx.fillStyle = "#475569";
        ctx.beginPath(); ctx.arc(485 - prog * 55, 102, 24, 0, Math.PI * 2); ctx.arc(510 - prog * 55, 108, 18, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(155, 172, 0.88, 0.88, 1, { mood: "calm", lookX: 3 });
        eng.drawFlame(275, 172, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: 3 });
        // Umbrella rises gracefully over blue flame before rain reaches
        const u = eng.easeOutBack(eng.clamp01(p * 1.5));
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(275, 134, 34 * u, Math.PI, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(275, 134); ctx.lineTo(275, 166); ctx.stroke();
      }
      return;
    }

    // ==================== 5. 邀请 (invitation — 4) ====================
    if (dir === "邀请") {
      if (en === "invite") {
        // Formal gold-sealed invitation card glides gracefully to blue flame & blooms warm golden celebration sparkles!
        eng.drawFlame(145, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(455, 168, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: -3 });
        const cx = 195 + prog * 185;
        ctx.fillStyle = "#fef3c7"; ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(cx, 136, 46, 30, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(cx + 23, 151, 5.5, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.78) P.drawStar(ctx, 455, 114, 15, eng.t * 2, "#fde047", 1);
      } else if (en === "ask over") {
        // Warm cozy house on left with open glowing doorway; orange waves friend along stepping-stone dots
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(100, 146); ctx.lineTo(155, 104); ctx.lineTo(210, 146); ctx.lineTo(210, 204); ctx.lineTo(100, 204); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(253,224,71,0.35)"; ctx.fillRect(142, 158, 28, 46);
        eng.drawFlame(226, 174 + bob * 0.4, 0.84, 0.84, 1, { mood: "happy", lookX: 3 });
        [275, 315, 355, 395].forEach((dx, i) => {
          if (prog > i * 0.18) {
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(dx, 198, 5, 0, Math.PI * 2); ctx.fill();
          }
        });
        eng.drawFlame(455 - prog * 140, 174, 0.84, 0.84, 1, { color: "blue", mood: "happy", lookX: -3 });
      } else if (en === "ask round") {
        // Round glowing tea-table circle in center; orange beckons blue friend in a cheerful curved loop to join!
        ctx.fillStyle = "rgba(251,191,36,0.22)"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 168, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        eng.drawFlame(240, 168, 0.84, 0.84, 1, { mood: "happy", lookX: 3 });
        const a = -0.3 + prog * 1.1;
        const bx = 465 - prog * 105, by = 168 - Math.sin(prog * Math.PI) * 34;
        eng.drawFlame(bx, by, 0.84, 0.84, 1, { color: "blue", mood: "happy", lookX: -3 });
        ctx.strokeStyle = "rgba(253,224,71,0.6)"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(300, 168, 54, -a, a * 0.4); ctx.stroke();
      } else {
        // have over — Hosting inside warm amber-lit room frame; orange host serves glowing golden treat platter to happy blue guest!
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
        ctx.fillStyle = "rgba(251,191,36,0.08)";
        ctx.beginPath(); ctx.roundRect(150, 92, 300, 114, 12); ctx.fill(); ctx.stroke();
        eng.drawFlame(225, 172 + bob * 0.3, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(385, 172 + bob * 0.3, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -3 });
        const px = 258 + prog * 74;
        ctx.fillStyle = "#fde047"; ctx.fillRect(px, 158, 36, 6);
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(px + 18, 152, 8, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // ==================== 6. 抱怨 (complaint — 4) ====================
    if (en === "complain") {
      // Formal complaint: cracked defective gray box between them; orange flame fires crisp crimson protest beam to service desk!
      eng.drawFlame(145, 170, 0.92, 0.92, 1, { mood: "tense", lookX: 3 });
      ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(240, 154, 44, 44, 6); ctx.fill();
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(254, 156); ctx.lineTo(266, 174); ctx.lineTo(258, 194); ctx.stroke();
      ctx.fillStyle = "#1e3a8a"; ctx.fillRect(390, 170, 90, 34);
      eng.drawFlame(435, 146, 0.84, 0.84, 1, { color: "blue", mood: "surprised", lookX: -3 });
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(192, 150); ctx.lineTo(192 + prog * 195, 142); ctx.stroke();
    } else if (en === "grumble") {
      // Low persistent muttering: hunched orange flame trudges along while dark rumbling jagged clouds puff near ground
      const fx = 165 + prog * 150;
      eng.drawFlame(fx, 178, 0.9, 0.82, 1, { mood: "tense", lookX: 2 });
      for (let i = 0; i < 4; i++) {
        const gp = (p * 1.6 + i * 0.25) % 1;
        ctx.fillStyle = `rgba(100,116,139,${0.8 - gp * 0.6})`;
        ctx.beginPath(); ctx.arc(fx + 30 + gp * 95, 168 + Math.sin(eng.t * 14 + i) * 6, 8 + gp * 7, 0, Math.PI * 2); ctx.fill();
      }
    } else if (en === "moan about") {
      // Endless deflated whining: drooping orange flame emits long heavy wavy purple-blue sigh ribbons drifting slowly
      eng.drawFlame(185, 180 + prog * 6, 0.94, 0.78, 1, { mood: "sad", lookX: 2 });
      [0, 1].forEach((k) => {
        ctx.strokeStyle = k === 0 ? "rgba(167,139,250,0.8)" : "rgba(129,140,248,0.6)"; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 230; x <= 230 + prog * 220; x += 8) {
          const y = 148 + k * 24 + Math.sin(x * 0.06 - eng.t * 4) * 10 + (x - 230) * 0.08;
          if (x === 230) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    } else {
      // grouse — Fussing over a tiny trivial pebble on a clean tile: prickly crimson spiky fuss-aura zooms repeatedly over tiny dot!
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.roundRect(280, 186, 150, 16, 4); ctx.fill();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(355, 182, 4.5, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(215, 170 + Math.sin(eng.t * 16) * 3, 0.9, 0.9, 1, { mood: "tense", lookX: 3 });
      const r = 24 + Math.sin(eng.t * 12) * 5;
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = i * (Math.PI * 2 / 16) + eng.t * 2;
        const rad = i % 2 === 0 ? r * prog : r * 0.65 * prog;
        const px = 355 + Math.cos(a) * rad, py = 152 + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
    }
  };
})();
