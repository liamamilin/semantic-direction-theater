// Zero-Text 3-Act Mime Scene: #24 问答 (Question and answer — 10/10 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["问答"] = (eng, { en }) => {
    eng.fx.dur = 2.5;
    if (en === "retort" || en === "question") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 4.5; eng.spawnParticles(300, 150, "#f97316", 18, 3.2); }
      }, 820);
    } else if (en === "answer" || en === "rejoin" || en === "respond") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 145, "#4ade80", 16, 2.8);
      }, 900);
    } else {
      eng.spawnParticles(300, 155, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["问答"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 询问 (question — 5) ====================
    if (dir === "询问") {
      if (en === "ask") {
        // Friendly everyday question: orange flame leans toward blue flame, sending a glowing curved hook-arc & rising golden orb
        eng.drawFlame(175 + prog * 18, 168 + bob * 0.5, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(425, 168 + bob * 0.4, 0.92, 0.92, 1, { color: "blue", mood: prog > 0.6 ? "surprised" : "calm", lookX: -3 });
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(300, 118, 18, Math.PI * 1.15, Math.PI * 1.15 + prog * Math.PI * 1.35);
        ctx.stroke();
        if (prog > 0.55) {
          const dp = eng.easeOutBack((prog - 0.55) / 0.45);
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.arc(300, 154, 5.5 * dp, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "inquire") {
        // Formal reception desk arch: orange flame politely slides a sealed gold-trimmed inquiry card across counter to blue attendant
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(330, 168, 130, 38, 6); ctx.fill();
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(395, 168, 52, Math.PI, 0); ctx.stroke();
        eng.drawFlame(395, 142, 0.82, 0.82, 1, { color: "blue", mood: "calm", lookX: -3 });
        eng.drawFlame(170, 168, 0.9, 0.9, 1, { mood: "calm", lookX: 3 });
        const cx = 210 + prog * 120;
        ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(cx, 150, 34, 22, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(cx + 17, 161, 4, 0, Math.PI * 2); ctx.fill();
      } else if (en === "question") {
        // Intense scrutiny: overhead spotlight + 3 rapid probing amber beams scanning nervous blue flame
        P.drawSpotlight(ctx, 400, 26, 145, 0.25, "251,191,36", eng.t);
        eng.drawFlame(165, 168, 0.94, 0.94, 1, { mood: "tense", lookX: 3 });
        const shiver = prog > 0.35 ? Math.sin(eng.t * 32) * 3 : 0;
        eng.drawFlame(400 + shiver, 170, 0.9, 0.9, 1, { color: "blue", mood: "tense", lookX: -3 });
        [0, 1, 2].forEach((i) => {
          const bp = eng.clamp01((p * 1.6 - i * 0.22));
          if (bp > 0) {
            ctx.strokeStyle = `rgba(245,158,11,${0.85 - i * 0.15})`; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(205, 144 + i * 14); ctx.lineTo(205 + bp * 165, 146 + i * 12); ctx.stroke();
          }
        });
      } else if (en === "query") {
        // Specific data verification: 4-row ledger card; cyan magnifying glass locks onto row #3 & pings amber ring!
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(205, 88, 190, 118, 10); ctx.fill(); ctx.stroke();
        [108, 132, 156, 180].forEach((ry, i) => {
          ctx.fillStyle = (i === 2 && prog > 0.65) ? "#fbbf24" : "#334155";
          ctx.fillRect(228, ry, i === 2 ? 128 : 112, 9);
        });
        const gx = 165 + prog * 155, gy = 120 + prog * 40;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(gx, gy, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(gx + 15, gy + 15); ctx.lineTo(gx + 34, gy + 34); ctx.stroke();
        if (prog > 0.72) P.drawRipple(ctx, 320, 160, 16 + (prog - 0.72) * 110, "251,191,36", 1 - (prog - 0.72) * 3, 2.5);
      } else {
        // ask after — Warm inquiry about a distant third person's wellbeing: pink care-orb arches to distant cozy home & little gold flame
        eng.drawFlame(150, 172 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        eng.drawFlame(270, 172 + bob * 0.4, 0.88, 0.88, 1, { color: "blue", mood: "happy", lookX: -2 });
        // Distant cozy cottage & little golden flame
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(410, 150); ctx.lineTo(455, 118); ctx.lineTo(500, 150); ctx.lineTo(500, 202); ctx.lineTo(410, 202); ctx.closePath(); ctx.fill(); ctx.stroke();
        eng.drawFlame(455, 178, 0.62, 0.62, 0.9, { color: "gold", mood: "happy" });
        // Warm pink arching care trail from orange flame over friend toward distant cottage
        const t = prog;
        const hx = 175 + t * 255, hy = 148 - Math.sin(t * Math.PI) * 72;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(hx, hy, 10, 0, Math.PI * 2); ctx.fill();
        if (prog > 0.78) P.drawRipple(ctx, 455, 164, 14 + (prog - 0.78) * 120, "244,114,182", 1 - (prog - 0.78) * 4, 2.2);
      }
      return;
    }

    // ==================== 2. 应答 (reply — 5) ====================
    if (en === "answer") {
      // Clear resolution: blue inquiry wave arrives from left -> orange flame clicks back a glowing emerald solution orb
      eng.drawFlame(155, 168 + bob * 0.4, 0.9, 0.9, 1, { color: "blue", mood: p > 0.65 ? "happy" : "calm", lookX: 3 });
      eng.drawFlame(445, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: -3 });
      if (p < 0.45) {
        const ip = p / 0.45;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(205 + ip * 185, 154, 13, -0.7, 0.7); ctx.stroke();
      } else {
        const ap = eng.easeOutCubic((p - 0.45) / 0.55);
        ctx.fillStyle = "#4ade80";
        ctx.beginPath(); ctx.arc(405 - ap * 205, 154, 12, 0, Math.PI * 2); ctx.fill();
        if (ap > 0.85) P.drawStar(ctx, 200, 122, 14, eng.t * 2, "#4ade80", 1);
      }
    } else if (en === "reply") {
      // Formal correspondence exchange: blue letter glides right, gets gold stamp, amber reply letter glides straight back
      eng.drawFlame(140, 170, 0.88, 0.88, 1, { color: "blue", mood: "calm", lookX: 3 });
      eng.drawFlame(460, 170, 0.88, 0.88, 1, { mood: "calm", lookX: -3 });
      if (p < 0.45) {
        const lp = eng.easeOutCubic(p / 0.45);
        const ex = 180 + lp * 215;
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(ex, 136, 36, 24, 4); ctx.fill();
      } else {
        const rp = eng.easeOutCubic((p - 0.45) / 0.55);
        const rx = 395 - rp * 215;
        ctx.fillStyle = "#fbbf24"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(rx, 158, 36, 24, 4); ctx.fill(); ctx.stroke();
      }
    } else if (en === "respond") {
      // Dynamic physical & action reaction: cyan signal wave hits right flame -> flame springs upward with radiating action rings!
      const hit = p > 0.36;
      if (!hit) {
        const wp = p / 0.36;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(140 + wp * 195, 162, 16 + wp * 14, -0.8, 0.8); ctx.stroke();
        eng.drawFlame(365, 172, 0.92, 0.92, 1, { mood: "calm", lookX: -3 });
      } else {
        const rp = eng.easeOutBack(eng.clamp01((p - 0.36) / 0.5));
        const jump = Math.sin(eng.clamp01((p - 0.36) / 0.5) * Math.PI) * 44;
        eng.drawFlame(365, 172 - jump, 0.98, 0.98, 1, { color: "gold", mood: "happy", lookX: -3 });
        P.drawRipple(ctx, 365, 162 - jump * 0.5, 22 + rp * 82, "74,222,128", 1 - rp * 0.7, 3);
        P.drawStar(ctx, 365, 102 - jump * 0.6, 15 * rp, eng.t * 3, "#fde047", 1);
      }
    } else if (en === "retort") {
      // Sharp instant verbal snap-back: red dart zips right -> orange flame instantly whips back a blazing jagged crimson-gold bolt!
      eng.drawFlame(145, 168, 0.9, 0.9, 1, { color: "blue", mood: p > 0.68 ? "surprised" : "tense", lookX: 3 });
      eng.drawFlame(455, 168, 0.94, 0.94, 1, { mood: "tense", lookX: -3 });
      if (p < 0.38) {
        const jp = p / 0.38;
        const jx = 185 + jp * 215;
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath(); ctx.moveTo(jx + 18, 156); ctx.lineTo(jx - 8, 146); ctx.lineTo(jx - 8, 166); ctx.closePath(); ctx.fill();
      } else {
        const bp = eng.easeOutCubic(eng.clamp01((p - 0.38) / 0.42));
        const bx = 415 - bp * 235;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(bx + 36, 156); ctx.lineTo(bx + 18, 144); ctx.lineTo(bx + 4, 164); ctx.lineTo(bx - 16, 152); ctx.stroke();
        if (bp > 0.85) P.drawStar(ctx, 180, 152, 18, eng.t * 7, "#ef4444", 1);
      }
    } else {
      // rejoin — Formal debate rejoinder: twin podiums; blue launches low counter-arc -> gold-trimmed flame arches a higher purple-gold rejoinder crowning the exchange!
      ctx.fillStyle = "#1e293b"; ctx.fillRect(118, 178, 64, 28); ctx.fillRect(418, 178, 64, 28);
      eng.drawFlame(150, 152, 0.86, 0.86, 1, { color: "blue", mood: "tense", lookX: 3 });
      eng.drawFlame(450, 152, 0.88, 0.88, 1, { color: "gold", mood: "happy", lookX: -3 });
      const arc1 = eng.clamp01(p * 2.2);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(185, 142); ctx.quadraticCurveTo(300, 118, 185 + arc1 * 230, 142); ctx.stroke();
      if (p > 0.42) {
        const arc2 = eng.easeOutCubic((p - 0.42) / 0.58);
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(415, 136); ctx.quadraticCurveTo(300, 56, 415 - arc2 * 230, 136); ctx.stroke();
        if (arc2 > 0.78) P.drawStar(ctx, 300, 92, 16, eng.t * 2, "#fde047", 1);
      }
    }
  };
})();
