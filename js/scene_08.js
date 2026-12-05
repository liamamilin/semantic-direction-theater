// Zero-Text 3-Act Mime Scene: #08 路径 (Path — 44/44 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["路径"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "make it to" || en === "flee" || en === "escape") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4; eng.spawnParticles(380, 162, "#fde047", 18, 3.4); }
      }, 1150);
    } else if (en === "land") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(360, 198, "#cbd5e1", 16, 2.8);
      }, 1400);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["路径"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.2));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 前往 (going — 5) ====================
    if (dir === "前往") {
      if (en === "go") {
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(95, 198, 7, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(105 + prog * 360, 168 + bob * 0.5, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "head") {
        // Rotating compass needle above locks right -> flame strides boldly in that bearing
        const lock = eng.easeOutCubic(eng.clamp01(p / 0.3));
        ctx.save(); ctx.translate(300, 72);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(-1.8 * (1 - lock));
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-6, -5); ctx.lineTo(-6, 5); ctx.closePath(); ctx.fill();
        ctx.restore();
        const move = p > 0.25 ? eng.easeOutCubic((p - 0.25) / 0.7) : 0;
        eng.drawFlame(135 + move * 320, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "make for") {
        // Bright golden target star on right; flame leans hard & streaks straight toward it
        P.drawStar(ctx, 485, 160, 20, eng.t * 2, "#fde047", 1);
        const fast = eng.easeOutCubic(eng.clamp01(p * 1.35));
        const x = 110 + fast * 335;
        ctx.strokeStyle = "rgba(253,224,71,0.45)"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(x - 55, 164); ctx.lineTo(x - 18, 164); ctx.stroke();
        eng.drawFlame(x, 168, 0.98, 0.9, 1, { mood: "tense", lookX: 3.5 });
      } else if (en === "proceed") {
        // 3 formal stepping-stone checkpoints light up green sequentially as flame advances
        const x = 115 + prog * 365;
        [185, 300, 415].forEach((cx) => {
          ctx.fillStyle = x >= cx ? "#4ade80" : "#475569";
          ctx.beginPath(); ctx.roundRect(cx - 24, 194, 48, 10, 4); ctx.fill();
        });
        eng.drawFlame(x, 168 + bob * 0.3, 0.92, 0.92, 1, { mood: "calm", lookX: 2.5 });
      } else {
        // be bound for — Dashed scheduled route line to a flagged harbor on right; little ship sails along it
        ctx.strokeStyle = "rgba(56,189,248,0.5)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(95, 192); ctx.lineTo(495, 192); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#fde047"; ctx.fillRect(492, 136, 4, 62);
        ctx.beginPath(); ctx.moveTo(496, 136); ctx.lineTo(526, 148); ctx.lineTo(496, 160); ctx.closePath(); ctx.fill();
        const bx = 120 + prog * 315;
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(bx - 32, 178, 64, 18, 6); ctx.fill();
        eng.drawFlame(bx, 162, 0.72, 0.72, 1, { mood: "happy", lookX: 2.5 });
      }
      return;
    }

    // ==================== 2. 来到 (coming — 6) ====================
    if (dir === "来到") {
      if (en === "come") {
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(120, 198, 8, 0, Math.PI * 2); ctx.fill();
        eng.drawFlame(475 - prog * 320, 168 + bob * 0.5, 0.94, 0.94, 1, { mood: "happy", lookX: -3 });
      } else if (en === "approach") {
        // Looming storm cloud grows larger & glides steadily closer toward center flame
        eng.drawFlame(185, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        const cx = 520 - prog * 225;
        P.drawCloud(ctx, cx, 118, 0.7 + prog * 0.75, "rgba(100,116,139,0.9)");
      } else if (en === "draw near") {
        // Gentle luminous moon-orb drifts gracefully closer along a soft arc
        eng.drawFlame(195, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "calm", lookX: 2.5 });
        const u = eng.easeInOutSine(eng.clamp01(p * 1.15));
        const ox = 490 - u * 225, oy = 96 + Math.sin(u * Math.PI * 0.5) * 48;
        P.drawRipple(ctx, ox, oy, 24 + Math.sin(eng.t * 3) * 4, "253,224,71", 0.5, 2);
        P.drawStar(ctx, ox, oy, 16, eng.t * 0.8, "#fef08a", 1);
      } else if (en === "near") {
        // Final 20% stretch of a distance ruler right before finish flag
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(90, 200); ctx.lineTo(480, 200); ctx.stroke();
        ctx.fillStyle = "#4ade80"; ctx.fillRect(476, 134, 4, 68);
        ctx.beginPath(); ctx.moveTo(480, 134); ctx.lineTo(510, 146); ctx.lineTo(480, 158); ctx.closePath(); ctx.fill();
        eng.drawFlame(345 + prog * 100, 168 + bob * 0.3, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "close in") {
        // 4 crimson threat orbs converge inward from all 4 corners onto central flame!
        eng.drawFlame(300, 168, 0.92, 0.92, 1, { mood: "tense" });
        [[90, 56], [510, 56], [90, 200], [510, 200]].forEach(([sx, sy]) => {
          const cx = sx + (300 - sx) * prog * 0.72;
          const cy = sy + (164 - sy) * prog * 0.72;
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // come over — Cozy warm cottage on left; flame hops cheerfully over to visit blue host
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(115, 136); ctx.lineTo(165, 96); ctx.lineTo(215, 136); ctx.lineTo(215, 204); ctx.lineTo(115, 204); ctx.closePath(); ctx.stroke();
        eng.drawFlame(165, 172, 0.82, 0.82, 1, { color: "blue", mood: "happy", lookX: 2.5 });
        const x = 465 - prog * 235;
        const hop = Math.abs(Math.sin(prog * Math.PI * 4)) * 16;
        eng.drawFlame(x, 168 - hop, 0.88, 0.88, 1, { mood: "happy", lookX: -2.5 });
      }
      return;
    }

    // ==================== 3. 离开 (departure — 6) ====================
    if (dir === "离开") {
      if (en === "leave") {
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(105, 132, 66, 74, 6); ctx.fill();
        eng.drawFlame(175 + prog * 310, 168 + bob * 0.5, 0.94, 0.94, 1, { mood: "calm", lookX: 3 });
      } else if (en === "depart") {
        // Silver-blue express train smoothly departs platform with green signal light
        ctx.fillStyle = "#475569"; ctx.fillRect(60, 196, 180, 10);
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(100, 140, 7, 0, Math.PI * 2); ctx.fill();
        const tx = 140 + Math.pow(prog, 1.5) * 420;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(tx - 65, 152, 130, 42, [10, 22, 6, 6]); ctx.fill();
        ctx.fillStyle = "#fef08a"; ctx.fillRect(tx - 45, 164, 24, 14); ctx.fillRect(tx - 10, 164, 24, 14);
      } else if (en === "set out") {
        // Distant mountain range ahead; flame steps off with a golden pack toward grand journey
        ctx.fillStyle = "rgba(51,65,85,0.7)";
        ctx.beginPath(); ctx.moveTo(280, 206); ctx.lineTo(380, 106); ctx.lineTo(465, 170); ctx.lineTo(535, 118); ctx.lineTo(600, 206); ctx.closePath(); ctx.fill();
        const x = 110 + prog * 230;
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.roundRect(x - 24, 158, 14, 20, 4); ctx.fill();
        eng.drawFlame(x, 168 + bob * 0.5, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "go away") {
        // Shrinks & fades softly into distant horizon mist
        const sc = 1 - prog * 0.65;
        eng.drawFlame(180 + prog * 320, 168 - prog * 24, sc, sc, Math.max(0.15, 1 - prog * 0.8), { mood: "calm", lookX: 2.5 });
      } else if (en === "take off") {
        // Accelerates down runway then pitches cleanly upward into the starry sky!
        const lift = p > 0.35 ? Math.pow((p - 0.35) / 0.65, 1.4) : 0;
        const x = 90 + prog * 420;
        const y = 186 - lift * 135;
        ctx.save(); ctx.translate(x, y); ctx.rotate(-lift * 0.45);
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-22, -10); ctx.lineTo(-16, 0); ctx.lineTo(-22, 10); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        // start out — Starting pole at x=120 with a long winding trail stretching far ahead
        ctx.fillStyle = "#4ade80"; ctx.fillRect(118, 134, 4, 72);
        ctx.strokeStyle = "rgba(148,163,184,0.4)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(120, 200); ctx.quadraticCurveTo(320, 155, 530, 196); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(125 + prog * 140, 168 + bob * 0.4, 0.88, 0.88, 1, { mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 4. 到达 (arrival — 6) ====================
    if (dir === "到达") {
      if (en === "arrive") {
        P.drawArchPortal(ctx, 435, 206, 56, eng.t, "74,222,128");
        eng.drawFlame(145 + prog * 290, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
      } else if (en === "reach") {
        // Climbs over 2 bumps & stretches to finally touch high golden star on right
        P.drawStar(ctx, 455, 114, 18, eng.t * 2, "#fde047", 1);
        const x = 115 + prog * 310;
        const y = 176 - Math.abs(Math.sin(prog * Math.PI * 2.5)) * 28 - prog * 36;
        eng.drawFlame(x, y, 0.92, 0.98, 1, { mood: prog > 0.85 ? "happy" : "tense", lookX: 3 });
      } else if (en === "get to") {
        ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.roundRect(410, 194, 96, 12, 6); ctx.fill();
        const hop = Math.abs(Math.sin(prog * Math.PI * 4)) * 18;
        eng.drawFlame(125 + prog * 330, 168 - hop, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "land") {
        // Glides smoothly down from upper-left sky and touches down softly onto runway
        const t = eng.easeOutCubic(eng.clamp01(p * 1.25));
        const x = 110 + t * 260;
        const y = 42 + t * 144;
        ctx.fillStyle = "#334155"; ctx.fillRect(260, 198, 220, 8);
        eng.drawFlame(x, y - 18, 0.94, 0.94, 1, { mood: "happy", lookX: 2.5 });
        if (t > 0.92) P.drawRipple(ctx, 370, 198, 12 + (p - 0.7) * 90, "203,213,225", 1 - (p - 0.7) * 2.5, 2);
      } else if (en === "pull in") {
        // Vehicle glides into curved station bay & headlights blink softly when parked
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(355, 146, 145, 58, 10); ctx.stroke();
        const x = 95 + prog * 325;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(x - 42, 162, 84, 34, 10); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x + 42, 179, 5, 0, Math.PI * 2); ctx.fill();
      } else {
        // make it to — Closing gate slams shut from top; flame dashes underneath just in time!
        const gateH = eng.clamp01(p * 1.15) * 104;
        ctx.fillStyle = "#ef4444"; ctx.fillRect(360, 86, 14, gateH);
        const fast = eng.easeOutCubic(eng.clamp01(p * 1.45));
        const x = 115 + fast * 335;
        eng.drawFlame(x, 174, 1.05, 0.85, 1, { mood: x > 380 ? "happy" : "tense", lookX: 3.5 });
      }
      return;
    }

    // ==================== 5. 经过 (passage — 6) ====================
    if (dir === "经过") {
      if (en === "pass") {
        // Tall glowing milestone tower at center; flame glides smoothly past without pausing
        ctx.fillStyle = "#475569"; ctx.fillRect(294, 114, 12, 92);
        P.drawStar(ctx, 300, 104, 12, eng.t, "#fde047", 1);
        eng.drawFlame(95 + prog * 410, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "cross") {
        // Vertical blue river in middle with wooden bridge; flame crosses from west bank to east bank
        ctx.fillStyle = "rgba(56,189,248,0.45)"; ctx.fillRect(256, 162, 88, 118);
        ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.roundRect(242, 186, 116, 12, 4); ctx.fill();
        const x = 135 + prog * 330;
        eng.drawFlame(x, 164 - (x > 245 && x < 355 ? 8 : 0), 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "traverse") {
        // 3 rugged jagged mountain peaks; flame climbs up and down across entire range
        ctx.fillStyle = "#334155";
        ctx.beginPath(); ctx.moveTo(70, 206); ctx.lineTo(175, 118); ctx.lineTo(250, 178); ctx.lineTo(340, 102); ctx.lineTo(420, 172); ctx.lineTo(500, 126); ctx.lineTo(560, 206); ctx.closePath(); ctx.fill();
        const x = 110 + prog * 390;
        const y = 160 - Math.abs(Math.sin(prog * Math.PI * 3)) * 56;
        eng.drawFlame(x, y, 0.78, 0.78, 1, { mood: "tense", lookX: 2.5 });
      } else if (en === "go by") {
        // Flame stands watching calmly while a bright blue comet car streaks past in front
        eng.drawFlame(300, 172 + bob * 0.3, 0.9, 0.9, 1, { mood: "calm", lookX: (prog - 0.5) * 6 });
        const cx = 60 + prog * 490;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(cx - 28, 146, 56, 22, 11); ctx.fill();
        ctx.strokeStyle = "rgba(56,189,248,0.4)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - 65, 157); ctx.lineTo(cx - 32, 157); ctx.stroke();
      } else if (en === "pass through") {
        // Translucent tunnel arch in center: flame enters left portal & exits cleanly out right
        const x = 100 + prog * 400;
        eng.drawFlame(x, 168, 0.92, 0.92, x > 250 && x < 350 ? 0.55 : 1, { mood: "happy", lookX: 3 });
        ctx.fillStyle = "rgba(99,102,241,0.35)"; ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(245, 114, 110, 92, [24, 24, 4, 4]); ctx.fill(); ctx.stroke();
      } else {
        // cut across — Long gray L-shaped road around perimeter; flame slices straight across the diagonal!
        ctx.strokeStyle = "rgba(148,163,184,0.4)"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(125, 192); ctx.lineTo(125, 92); ctx.lineTo(475, 92); ctx.stroke();
        ctx.strokeStyle = "#4ade80"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(125, 192); ctx.lineTo(475, 92); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(125 + prog * 350, 192 - prog * 100, 0.86, 0.86, 1, { mood: "happy", lookX: 3 });
      }
      return;
    }

    // ==================== 6. 返回 (return — 6) ====================
    if (dir === "返回") {
      if (en === "return") {
        // Smooth high rainbow return arc back to left origin
        const x = 455 - prog * 310;
        const y = 168 - Math.sin(prog * Math.PI) * 58;
        ctx.strokeStyle = "rgba(253,224,71,0.35)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(455, 178); ctx.quadraticCurveTo(300, 82, 145, 178); ctx.stroke(); ctx.setLineDash([]);
        eng.drawFlame(x, y, 0.92, 0.92, 1, { mood: "happy", lookX: -2.5 });
      } else if (en === "go back") {
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(96, 140, 56, 66, 6); ctx.fill();
        eng.drawFlame(445 - prog * 285, 168 + bob * 0.4, 0.94, 0.94, 1, { mood: "calm", lookX: -3 });
      } else if (en === "come back") {
        // Blue companion waits on left; orange flame rushes back to warm reunion
        eng.drawFlame(165, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: "happy", lookX: 2.5 });
        const x = 475 - prog * 255;
        eng.drawFlame(x, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: -3 });
        if (prog > 0.88) P.drawStar(ctx, 195, 118, 14, eng.t * 2, "#f472b6", 1);
      } else if (en === "turn back") {
        // Walks right -> hits red X barrier at x=365 -> reverses 180° back left
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(368, 126); ctx.lineTo(404, 162); ctx.moveTo(404, 126); ctx.lineTo(368, 162); ctx.stroke();
        const out = p < 0.45;
        const x = out ? 150 + (p / 0.45) * 185 : 335 - eng.easeOutCubic((p - 0.45) / 0.55) * 185;
        eng.drawFlame(x, 168, 0.94, 0.94, 1, { mood: out ? "normal" : "tense", lookX: out ? 3 : -3 });
      } else if (en === "head back") {
        // Warm glowing home lantern on left beckons at dusk; flame heads steadily homeward
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(130, 142, 14, 0, Math.PI * 2); ctx.fill();
        P.drawRipple(ctx, 130, 142, 26 + Math.sin(eng.t * 3) * 5, "251,191,36", 0.5, 2);
        eng.drawFlame(460 - prog * 270, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: -3 });
      } else {
        // double back — Sharp tight hairpin U-turn straight back along its own track!
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(130, 152); ctx.lineTo(410, 152); ctx.arc(410, 168, 16, -Math.PI / 2, Math.PI / 2); ctx.lineTo(130, 184); ctx.stroke();
        const going = p < 0.45;
        const x = going ? 130 + (p / 0.45) * 280 : 410 - ((p - 0.45) / 0.55) * 280;
        const y = going ? 148 : 178;
        eng.drawFlame(x, y, 0.88, 0.88, 1, { mood: "tense", lookX: going ? 3 : -3 });
      }
      return;
    }

    // ==================== 7. 进入 (entering — 5) ====================
    if (dir === "进入") {
      if (en === "enter") {
        P.drawArchPortal(ctx, 365, 206, 62, eng.t, "56,189,248");
        eng.drawFlame(145 + prog * 220, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "go into") {
        // Cutaway room lights up warm gold as flame steps inside
        const inside = prog > 0.65;
        ctx.fillStyle = inside ? "rgba(253,224,71,0.16)" : "rgba(30,41,59,0.75)";
        ctx.strokeStyle = inside ? "#fde047" : "#64748b"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(300, 96, 175, 110, 12); ctx.fill(); ctx.stroke();
        eng.drawFlame(155 + prog * 230, 168, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
      } else if (en === "come in") {
        // Host blue flame inside emits welcoming waves; orange flame steps happily through door
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(275, 96, 195, 110, 12); ctx.stroke();
        eng.drawFlame(415, 168 + bob * 0.4, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2.5 });
        P.drawRipple(ctx, 375, 158, 18 + ((eng.t * 40) % 45), "56,189,248", 0.5, 2);
        eng.drawFlame(145 + prog * 195, 168, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      } else if (en === "get in") {
        // Cute compact car on right; flame hops cleanly inside the cabin window
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(310, 146, 128, 48, 14); ctx.fill();
        ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.roundRect(334, 154, 78, 22, 6); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(340, 196, 12, 0, Math.PI * 2); ctx.arc(408, 196, 12, 0, Math.PI * 2); ctx.fill();
        const hop = eng.easeOutCubic(eng.clamp01(p * 1.3));
        const x = 175 + hop * 198, y = 168 - Math.sin(hop * Math.PI) * 44;
        eng.drawFlame(x, y, 0.72, 0.72, 1, { mood: "happy", lookX: 2.5 });
      } else {
        // board — Large vessel deck on right with diagonal boarding ramp; flame ascends onto deck
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(350, 124, 185, 82, 10); ctx.fill();
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(215, 204); ctx.lineTo(352, 134); ctx.stroke();
        const x = 205 + prog * 215;
        const y = x < 352 ? 184 - ((x - 205) / 147) * 72 : 102;
        eng.drawFlame(x, y, 0.85, 0.85, 1, { mood: "happy", lookX: 2.5 });
      }
      return;
    }

    // ==================== 8. 逃离 (flight — 4) ====================
    if (en === "flee") {
      // Crimson crisis cloud erupts on left; flame sprints right with blazing speed trail
      P.drawCloud(ctx, 125, 128, 1.35, "rgba(220,38,38,0.85)");
      P.drawRipple(ctx, 125, 148, 28 + prog * 95, "239,68,68", 1 - prog, 3);
      const x = 185 + eng.easeOutCubic(eng.clamp01(p * 1.45)) * 315;
      eng.drawFlame(x, 168 - Math.abs(Math.sin(p * 20)) * 10, 1.04, 0.86, 1, { mood: "surprised", lookX: 3.5 });
    } else if (en === "escape") {
      // Prison bars on left open a broken gap; flame slips out into open starry freedom on right
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 4;
      [155, 185, 215].forEach((bx) => { ctx.beginPath(); ctx.moveTo(bx, 98); ctx.lineTo(bx, 206); ctx.stroke(); });
      // Broken bent bar
      ctx.beginPath(); ctx.moveTo(245, 98); ctx.lineTo(245, 132); ctx.lineTo(266, 118); ctx.stroke();
      const x = 195 + prog * 265;
      eng.drawFlame(x, 168 - Math.sin(prog * Math.PI) * 26, 0.92, 0.92, 1, { color: x > 280 ? "gold" : "orange", mood: x > 280 ? "happy" : "tense", lookX: 3 });
    } else if (en === "run away") {
      // High-cadence bouncy sprint dashing completely out past right edge
      const x = 110 + Math.pow(prog, 0.9) * 445;
      const hop = Math.abs(Math.sin(p * Math.PI * 8)) * 22;
      eng.drawFlame(x, 168 - hop, 0.94, 0.94, 1, { mood: "surprised", lookX: 3.5 });
    } else {
      // get away — 2 crimson chaser orbs pursue; flame leaps cleanly over & slips away!
      const fx = 190 + prog * 290;
      const fy = 168 - Math.sin(prog * Math.PI) * 52;
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.arc(105 + prog * 210, 178, 11, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(70 + prog * 190, 166, 9, 0, Math.PI * 2); ctx.fill();
      eng.drawFlame(fx, fy, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
    }
  };
})();
