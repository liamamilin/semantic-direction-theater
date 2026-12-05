// Zero-Text 3-Act Mime Scene: #13 生成 (Making — 28/28 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["生成"] = (eng, { en }) => {
    eng.fx.dur = 2.6;
    if (en === "create" || en === "invent" || en === "come up with" || en === "bring into being") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(345, 138, "#fde047", 22, 3.4);
      }, 900);
    } else if (en === "fasten" || en === "join" || en === "assemble") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 3.5; eng.spawnParticles(300, 162, "#4ade80", 16, 2.8); }
      }, 1150);
    } else if (en === "break apart") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 5; eng.spawnParticles(300, 162, "#94a3b8", 20, 3.6); }
      }, 800);
    } else {
      eng.spawnParticles(300, 158, "#38bdf8", 10, 2.2);
    }
  };

  window.SCENE_RENDERERS["生成"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 创造 (creation — 6) ====================
    if (dir === "创造") {
      if (en === "create") {
        // Flame sweeps a luminous creative arc; an original radiant crystal star blooms from nothing
        eng.drawFlame(185, 168 + bob, 0.94, 0.94, 1, { mood: "happy", lookX: 3 });
        ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(222, 158); ctx.quadraticCurveTo(300, 96, 222 + prog * 155, 148); ctx.stroke();
        const s = eng.easeOutBack(eng.clamp01((p - 0.2) / 0.5));
        if (s > 0) {
          P.drawStar(ctx, 385, 148, 30 * s, eng.t * 1.4, "#fde047", s);
          P.drawRipple(ctx, 385, 148, 20 + prog * 58, "253,224,71", 1 - prog, 2.2);
        }
      } else if (en === "make (sth)") {
        // Workbench crafting: raw blue & amber parts fuse into a warm glowing lantern
        ctx.fillStyle = "#334155"; ctx.fillRect(220, 194, 160, 12);
        eng.drawFlame(175, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
        const crafted = p > 0.52;
        if (!crafted) {
          const merge = p / 0.52;
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(245 + merge * 38, 162, 26, 30, 4); ctx.fill();
          ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(330 - merge * 38, 162, 26, 30, 4); ctx.fill();
        } else {
          const pop = eng.easeOutBack(eng.clamp01((p - 0.52) / 0.35));
          ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(280, 140, 40 * pop, 52 * pop, 12); ctx.fill();
          ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(300, 166, 12 * pop, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "produce") {
        // Factory conveyor belt smoothly outputs 4 identical finished blue-green boxes in sequence
        ctx.fillStyle = "#334155"; ctx.fillRect(90, 194, 420, 12);
        ctx.fillStyle = "#1e3a8a"; ctx.beginPath(); ctx.roundRect(90, 118, 86, 76, 8); ctx.fill();
        for (let i = 0; i < 4; i++) {
          const ip = eng.clamp01((p - i * 0.18) / 0.55);
          if (ip > 0) {
            ctx.fillStyle = "#4ade80";
            ctx.beginPath(); ctx.roundRect(165 + ip * 310, 158, 34, 34, 6); ctx.fill();
          }
        }
      } else if (en === "generate") {
        // Spinning electromagnetic dynamo emits continuous golden lightning/energy pulses outward
        ctx.save(); ctx.translate(220, 160); ctx.rotate(eng.t * 4);
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.moveTo(0, -24); ctx.lineTo(0, 24); ctx.stroke();
        ctx.restore();
        for (let i = 0; i < 4; i++) {
          const ep = ((eng.t * 1.1 + i * 0.25) % 1);
          const ex = 262 + ep * 245;
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ex, 160 + Math.sin(ep * Math.PI * 4) * 16, 7, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "bring into being") {
        // Ceremonial golden beam descends from heaven; a brand-new glowing seed blossoms into life
        P.drawSpotlight(ctx, 300, 42, 160, 0.24 * prog, "253,224,71", eng.t);
        const bloom = eng.easeOutBack(eng.clamp01((p - 0.18) / 0.55));
        if (bloom > 0) {
          eng.drawFlame(300, 168 + bob, bloom, bloom, bloom, { color: "gold", mood: "happy" });
          P.drawRipple(ctx, 300, 164, 24 + prog * 68, "74,222,128", 1 - prog, 2.2);
        }
      } else {
        // form — 6 scattered colored dots gravitate inward and align into a crisp luminous hexagon
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const a = i * (Math.PI / 3) - Math.PI / 2;
          const r = 110 - prog * 62;
          pts.push([300 + Math.cos(a) * r, 156 + Math.sin(a) * r]);
        }
        if (prog > 0.65) {
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
          ctx.beginPath();
          pts.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
          ctx.closePath(); ctx.stroke();
        }
        pts.forEach(([x, y], i) => {
          ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#38bdf8";
          ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
        });
      }
      return;
    }

    // ==================== 2. 建造 (construction — 6) ====================
    if (dir === "建造") {
      if (en === "build") {
        // Cozy house built brick by brick + triangular roof dropping neatly on top
        [0, 1].forEach((i) => {
          const bp = eng.easeOutCubic(eng.clamp01((p - i * 0.16) / 0.28));
          if (bp > 0) {
            ctx.fillStyle = i === 0 ? "#3b82f6" : "#38bdf8";
            ctx.beginPath(); ctx.roundRect(256, 178 - i * 28 - (1 - bp) * 65, 88, 24, 4); ctx.fill();
          }
        });
        const rp = eng.easeOutBack(eng.clamp01((p - 0.36) / 0.32));
        if (rp > 0) {
          ctx.fillStyle = "#f97316";
          ctx.beginPath(); ctx.moveTo(246, 150 - (1 - rp) * 60); ctx.lineTo(300, 108 - (1 - rp) * 60); ctx.lineTo(354, 150 - (1 - rp) * 60); ctx.closePath(); ctx.fill();
        }
      } else if (en === "construct") {
        // Engineering crane lowers precision steel girder onto tall structural grid frame
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(150, 206); ctx.lineTo(150, 56); ctx.lineTo(310, 56); ctx.stroke();
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.5;
        ctx.strokeRect(256, 134, 88, 70);
        const lower = eng.easeInOutSine(eng.clamp01(p * 1.3));
        const gy = 72 + lower * 46;
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(300, 56); ctx.lineTo(300, gy); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(252, gy, 96, 16);
      } else if (en === "erect") {
        // Tall slender monument/obelisk rises straight vertically up from pedestal into starry sky
        const h = prog * 124;
        ctx.fillStyle = "#475569"; ctx.fillRect(262, 194, 76, 12);
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.moveTo(278, 194); ctx.lineTo(286, 194 - h); ctx.lineTo(300, 194 - h - 18); ctx.lineTo(314, 194 - h); ctx.lineTo(322, 194); ctx.closePath(); ctx.fill();
      } else if (en === "assemble") {
        // 3 precision parts (left wing, right wing, top core) slide along dotted guides into 1 robot/machine
        const d = (1 - prog) * 82;
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(264 - d, 146, 34, 52, 6); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(302 + d, 146, 34, 52, 6); ctx.fill();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.roundRect(274, 114 - d * 0.7, 52, 28, 6); ctx.fill();
        if (prog > 0.9) P.drawRipple(ctx, 300, 158, 42 + (p - 0.72) * 90, "74,222,128", 1 - (p - 0.72) * 3, 2);
      } else if (en === "put together") {
        // Colorful mismatched casual blocks & wheels snap playfully together into a little toy car
        const d = (1 - prog) * 78;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.roundRect(245 - d, 154, 56, 32, 8); ctx.fill();
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.roundRect(301 + d, 162, 48, 24, 8); ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.beginPath(); ctx.arc(268, 192 + d * 0.4, 11, 0, Math.PI * 2); ctx.arc(328, 192 + d * 0.4, 11, 0, Math.PI * 2); ctx.fill();
      } else {
        // put up — Two poles swing up & quickly pitch a bright triangular tent!
        const pitch = eng.easeOutBack(eng.clamp01(p * 1.45));
        const h = pitch * 84;
        ctx.fillStyle = "#2dd4bf";
        ctx.beginPath(); ctx.moveTo(235, 204); ctx.lineTo(300, 204 - h); ctx.lineTo(365, 204); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.beginPath(); ctx.moveTo(286, 204); ctx.lineTo(300, 204 - h * 0.55); ctx.lineTo(314, 204); ctx.closePath(); ctx.fill();
      }
      return;
    }

    // ==================== 3. 发明 (invention — 6) ====================
    if (dir === "发明") {
      if (en === "invent") {
        // Bright lightbulb pops overhead while a brand-new hovering propeller gadget spins to life
        eng.drawFlame(215, 168 + bob * 0.4, 0.92, 0.92, 1, { mood: "happy", lookX: 3 });
        const pop = eng.easeOutBack(eng.clamp01(p * 1.5));
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(215, 92, 16 * pop, 0, Math.PI * 2); ctx.fill();
        // Spinning hovering gadget on right
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(345, 146 + bob, 56, 30, 12); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(373 - Math.sin(eng.t * 22) * 34, 134 + bob); ctx.lineTo(373 + Math.sin(eng.t * 22) * 34, 134 + bob); ctx.stroke();
      } else if (en === "devise") {
        // Strategic blueprint path cleverly winds around a red obstacle block to reach golden goal
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(276, 134, 48, 48, 8); ctx.fill();
        P.drawStar(ctx, 445, 158, 16, eng.t * 2, "#fde047", 1);
        ctx.strokeStyle = "#4ade80"; ctx.setLineDash([6, 5]); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(155, 158); ctx.quadraticCurveTo(300, 68, 155 + prog * 285, 158); ctx.stroke(); ctx.setLineDash([]);
      } else if (en === "design") {
        // Compass arc & symmetry grid lines sketch a balanced geometric emblem & fill it with color
        ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(300, 74); ctx.lineTo(300, 206); ctx.moveTo(210, 148); ctx.lineTo(390, 148); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(300, 148, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog); ctx.stroke();
        if (prog > 0.7) {
          ctx.fillStyle = "rgba(253,224,71,0.35)"; ctx.beginPath(); ctx.arc(300, 148, 32, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "contrive") {
        // Clever Rube-Goldberg lever + pulley makeshift rig tips a ball cleanly into a bucket
        const tip = eng.easeInOutSine(eng.clamp01(p * 1.3));
        ctx.save(); ctx.translate(300, 166); ctx.rotate(-0.35 + tip * 0.7);
        ctx.fillStyle = "#94a3b8"; ctx.fillRect(-95, -5, 190, 10);
        ctx.restore();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.moveTo(286, 204); ctx.lineTo(300, 168); ctx.lineTo(314, 204); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(215 + tip * 170, 134 + tip * 42, 11, 0, Math.PI * 2); ctx.fill();
      } else if (en === "come up with") {
        // Pondering flame suddenly has a bright colorful star-bubble pop above head -> instant grin!
        const pop = p > 0.34 ? eng.easeOutBack(eng.clamp01((p - 0.34) / 0.35)) : 0;
        eng.drawFlame(300, 174 + bob * 0.4, 0.95, 0.95, 1, { mood: pop > 0 ? "happy" : "calm" });
        if (pop > 0) {
          P.drawStar(ctx, 300, 92, 22 * pop, eng.t * 2, "#fde047", 1);
          P.drawRipple(ctx, 300, 92, 24 + (p - 0.34) * 65, "253,224,71", 1 - (p - 0.34) * 1.4, 2);
        }
      } else {
        // think up — 3 rising cartoon thought-bubbles chain upward, spawning a quirky purple star at top
        eng.drawFlame(245, 172, 0.92, 0.92, 1, { mood: "calm", lookX: 2.5 });
        [[286, 138, 6, 0.1], [312, 116, 10, 0.28], [352, 88, 26, 0.48]].forEach(([bx, by, br, st], i) => {
          const bp = eng.easeOutBack(eng.clamp01((p - st) / 0.25));
          if (bp > 0) {
            ctx.fillStyle = "rgba(226,232,240,0.22)"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(bx, by, br * bp, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (i === 2) P.drawStar(ctx, bx, by, 13 * bp, eng.t * 2, "#c084fc", 1);
          }
        });
      }
      return;
    }

    // ==================== 4. 连接 (joining — 5) ====================
    if (dir === "连接") {
      if (en === "connect") {
        // Circuit wire bridges left & right terminals; bright cyan current flows across
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(155, 160, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(445, 160, 18, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(174, 160); ctx.lineTo(174 + prog * 252, 160); ctx.stroke();
        if (prog > 0.9) {
          const s = (eng.t * 1.5) % 1;
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(174 + s * 252, 160, 6, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "join") {
        // Two half-circles glide seamlessly together into one unified glowing full sphere
        const d = (1 - prog) * 76;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(300 - d, 160, 44, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fb923c";
        ctx.beginPath(); ctx.arc(300 + d, 160, 44, -Math.PI * 0.5, Math.PI * 0.5); ctx.closePath(); ctx.fill();
      } else if (en === "attach") {
        // Small golden badge flies over and sticks snugly onto the side of a large main blue block
        ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.roundRect(220, 118, 92, 84, 12); ctx.fill();
        const ax = 435 - prog * 118;
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.roundRect(ax, 142, 34, 34, 8); ctx.fill();
      } else if (en === "link") {
        // 3 interlocking oval chain links slide together & lock into a continuous gold chain
        const gap = (1 - prog) * 42;
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 6;
        [240 - gap, 300, 360 + gap].forEach((lx) => {
          ctx.beginPath(); ctx.roundRect(lx - 26, 144, 52, 32, 16); ctx.stroke();
        });
      } else {
        // fasten — Heavy seatbelt buckle snaps tightly into center latch with green lock LED!
        const gap = (1 - eng.easeOutBack(eng.clamp01(p * 1.4))) * 64;
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(216 - gap, 144, 78, 34, 6); ctx.fill();
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(306 + gap, 144, 78, 34, 6); ctx.fill();
        if (p > 0.55) {
          ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(300, 161, 8, 0, Math.PI * 2); ctx.fill();
        }
      }
      return;
    }

    // ==================== 5. 分割 (division — 5) ====================
    if (en === "divide") {
      // Single circle cleanly partitioned into 3 equal slices drifting evenly outward
      const sep = prog * 18;
      ["#38bdf8", "#4ade80", "#fbbf24"].forEach((col, i) => {
        const a0 = i * (Math.PI * 2 / 3) - Math.PI / 2;
        const a1 = a0 + (Math.PI * 2 / 3);
        const mid = (a0 + a1) / 2;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(300 + Math.cos(mid) * sep, 158 + Math.sin(mid) * sep);
        ctx.arc(300 + Math.cos(mid) * sep, 158 + Math.sin(mid) * sep, 48, a0, a1); ctx.closePath(); ctx.fill();
      });
    } else if (en === "separate (into)") {
      // Mixed blue & yellow dots sort cleanly left vs right across a glowing center divider
      ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([5, 5]); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(300, 88); ctx.lineTo(300, 206); ctx.stroke(); ctx.setLineDash([]);
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(300 - prog * (85 + i * 28), 124 + i * 28, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.arc(300 + prog * (85 + i * 28), 124 + i * 28, 10, 0, Math.PI * 2); ctx.fill();
      }
    } else if (en === "split up") {
      // Two pairs of flames gathered in middle turn backs and walk off in opposite directions
      const d = prog * 145;
      eng.drawFlame(276 - d, 168 + bob * 0.4, 0.82, 0.82, 1, { mood: "calm", lookX: -2.5 });
      eng.drawFlame(324 + d, 168 + bob * 0.4, 0.82, 0.82, 1, { color: "blue", mood: "calm", lookX: 2.5 });
    } else if (en === "break apart") {
      // Structural block fractures and tumbles apart into 4 rotating chunks
      const sp = p > 0.25 ? eng.easeOutCubic((p - 0.25) / 0.65) : 0;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([ox, oy], i) => {
        ctx.save();
        ctx.translate(300 + ox * (18 + sp * 68), 160 + oy * (16 + sp * 30));
        ctx.rotate(sp * (i % 2 ? 1.2 : -1.2));
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(-16, -14, 32, 28, 4); ctx.fill();
        ctx.restore();
      });
    } else {
      // cut up — Long bar sliced neatly into 5 evenly spaced small pieces by a quick moving blade
      const slices = 5;
      for (let i = 0; i < slices; i++) {
        const sep = prog * (i - 2) * 14;
        ctx.fillStyle = "#fb923c";
        ctx.beginPath(); ctx.roundRect(205 + i * 38 + sep, 152, 32, 36, 5); ctx.fill();
      }
    }
  };
})();
