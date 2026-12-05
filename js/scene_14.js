// Zero-Text 3-Act Mime Scene: #14 毁损与修复 (Undoing and repair — 23/23 bespoke per-predicate animations)
(function () {
  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  window.SCENE_TRIGGERS["毁损与修复"] = (eng, { dirZh, en }) => {
    eng.fx.dur = 2.6;
    if (dirZh === "毁坏" || en === "annihilate" || en === "wipe out") {
      setTimeout(() => {
        if (eng.fx.en === en) { eng.shake = 7.5; eng.spawnParticles(300, 162, "#ef4444", 26, 4.4); }
      }, 620);
    } else if (dirZh === "修复") {
      setTimeout(() => {
        if (eng.fx.en === en) eng.spawnParticles(300, 152, "#4ade80", 20, 3.0);
      }, 1450);
    } else {
      eng.spawnParticles(300, 158, "#f97316", 12, 2.4);
    }
  };

  window.SCENE_RENDERERS["毁损与修复"] = (eng, p) => {
    const ctx = eng.ctx;
    const P = window.StagePrimitives;
    const dir = eng.fx.dirZh;
    const en = eng.fx.en;
    const prog = eng.easeOutCubic(eng.clamp01(p * 1.25));
    const bob = Math.sin(eng.t * 4) * 3.5;

    // ==================== 1. 毁坏 (destruction — 6) ====================
    if (dir === "毁坏") {
      if (en === "destroy") {
        // Blue structure shatters violently outward into 4 rotating gray fragments
        const sp = p > 0.24 ? eng.easeOutCubic((p - 0.24) / 0.65) : 0;
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([ox, oy], i) => {
          ctx.save();
          ctx.translate(300 + ox * (18 + sp * 74), 164 + oy * (16 + sp * 34));
          ctx.rotate(sp * (i % 2 ? 1.6 : -1.6));
          ctx.fillStyle = sp > 0.1 ? "#64748b" : "#38bdf8";
          ctx.beginPath(); ctx.roundRect(-16, -14, 32, 28, 4); ctx.fill();
          ctx.restore();
        });
      } else if (en === "ruin") {
        // Beautiful golden framed painting stays intact structurally, but dark purple rain streaks ruin its art!
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(236, 102, 128, 96, 8); ctx.fill(); ctx.stroke();
        // Inside art turns dull muddy gray under dark rain
        ctx.fillStyle = p > 0.45 ? "#475569" : "#fde047";
        ctx.beginPath(); ctx.arc(300, 146, 22, 0, Math.PI * 2); ctx.fill();
        P.drawRain(ctx, eng.t, 232, 368, 45, 200, "rgba(109,40,217,0.7)", 16, -4);
      } else if (en === "wreck") {
        // Blue car slams into right boulder, flips nose-up & wheel pops off rolling away!
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(415, 182, 28, 0, Math.PI * 2); ctx.fill();
        const hit = p > 0.36;
        const cx = hit ? 352 : 120 + (p / 0.36) * 232;
        ctx.save(); ctx.translate(cx, 174); ctx.rotate(hit ? -eng.easeOutCubic((p - 0.36) / 0.4) * 0.65 : 0);
        ctx.fillStyle = hit ? "#64748b" : "#3b82f6";
        ctx.beginPath(); ctx.roundRect(-38, -18, 76, 30, 8); ctx.fill();
        ctx.restore();
        const wx = hit ? 330 - (p - 0.36) * 145 : cx - 20;
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(wx, 194, 10, 0, Math.PI * 2); ctx.fill();
      } else if (en === "demolish") {
        // Wrecking ball swings in from right, flattening tall 3-story building into rubble!
        const hit = p > 0.32;
        const sp = hit ? eng.easeOutCubic((p - 0.32) / 0.5) : 0;
        const h = Math.max(14, 96 * (1 - sp));
        ctx.fillStyle = "#64748b";
        ctx.beginPath(); ctx.roundRect(248 - sp * 32, 204 - h, 84 + sp * 64, h, 5); ctx.fill();
        const ang = -0.8 + eng.clamp01(p * 2.2) * 1.1;
        const bx = 420 - Math.sin(ang) * 120, by = 52 + Math.cos(ang) * 110;
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(420, 42); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
      } else if (en === "obliterate") {
        // Blinding white-crimson shockwave completely vaporizes target without a trace!
        if (p < 0.24) {
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(264, 134, 72, 70, 10); ctx.fill();
        } else {
          const rp = eng.easeOutCubic((p - 0.24) / 0.65);
          P.drawRipple(ctx, 300, 168, 14 + rp * 145, "248,113,113", 1 - rp, 4.5);
          P.drawRipple(ctx, 300, 168, 8 + rp * 95, "255,255,255", 1 - rp, 3);
        }
      } else {
        // lay waste — 3 lush green trees swept by red-black firestorm wither into barren gray stumps!
        const sweep = 60 + prog * 480;
        ctx.fillStyle = `rgba(220,38,38,${0.25 * (1 - prog * 0.6)})`; ctx.fillRect(sweep - 32, 70, 64, 136);
        [185, 300, 415].forEach((tx) => {
          const burnt = sweep > tx;
          ctx.fillStyle = burnt ? "#334155" : "#92400e"; ctx.fillRect(tx - 6, 168, 12, 38);
          if (!burnt) {
            ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(tx, 152, 24, 0, Math.PI * 2); ctx.fill();
          }
        });
      }
      return;
    }

    // ==================== 2. 损坏 (damage — 6) ====================
    if (dir === "损坏") {
      if (en === "damage") {
        // Flying stone chips corner & cracks blue block, yet block remains standing
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(256, 130, 88, 74, 10); ctx.fill();
        if (p < 0.32) {
          ctx.fillStyle = "#94a3b8"; ctx.beginPath(); ctx.arc(120 + (p / 0.32) * 140, 142, 10, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(260, 136); ctx.lineTo(286, 154); ctx.lineTo(274, 174); ctx.stroke();
        }
      } else if (en === "harm") {
        // Sharp crimson thorn wave strikes flame -> flame winces, shrinks slightly & turns dim
        const hit = p > 0.36;
        if (!hit) {
          const tx = 135 + (p / 0.36) * 145;
          P.drawStar(ctx, tx, 166, 14, eng.t * 5, "#ef4444", 1);
        } else {
          P.drawRipple(ctx, 300, 166, 20 + (p - 0.36) * 65, "239,68,68", 1 - (p - 0.36) * 1.4, 2.5);
        }
        eng.drawFlame(300, 170 + (hit ? 4 : 0), hit ? 0.84 : 0.96, hit ? 0.84 : 0.96, hit ? 0.78 : 1, { mood: hit ? "sad" : "calm" });
      } else if (en === "impair") {
        // Clear glowing eye/lens icon gets dimmed by hazy gray veil & 2 interference bars (reduced function)
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(300, 156, 56, 30, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = prog > 0.5 ? "#64748b" : "#38bdf8";
        ctx.beginPath(); ctx.arc(300, 156, 16, 0, Math.PI * 2); ctx.fill();
        // Gray fog mask sliding across lens
        ctx.fillStyle = `rgba(100,116,139,${0.65 * prog})`;
        ctx.beginPath(); ctx.roundRect(236, 120, 128 * prog, 72, 12); ctx.fill();
      } else if (en === "mar") {
        // Flawless pure white pearl disc gets marred by a single glaring black inkblot right on its face!
        ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(300, 156, 50, 0, Math.PI * 2); ctx.fill();
        const blot = eng.easeOutBack(eng.clamp01((p - 0.25) / 0.35));
        if (blot > 0) {
          ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(312, 148, 15 * blot, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(298, 160, 7 * blot, 0, Math.PI * 2); ctx.fill();
        }
      } else if (en === "spoil") {
        // Fresh red apple turns sickly olive-green with 3 wavy green odor lines rising off it
        const rot = eng.clamp01(p * 1.3);
        ctx.fillStyle = rot > 0.5 ? "#65a30d" : "#ef4444";
        ctx.beginPath(); ctx.arc(300, 168, 30, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#78350f"; ctx.fillRect(298, 128, 4, 14);
        if (rot > 0.45) {
          [-18, 0, 18].forEach((ox, i) => {
            ctx.strokeStyle = "rgba(132,204,22,0.75)"; ctx.lineWidth = 2.2;
            ctx.beginPath();
            for (let y = 0; y < 44 * (rot - 0.45) * 2; y += 4) {
              const x = 300 + ox + Math.sin(y * 0.18 + eng.t * 5 + i) * 5;
              if (y === 0) ctx.moveTo(x, 126 - y); else ctx.lineTo(x, 126 - y);
            }
            ctx.stroke();
          });
        }
      } else {
        // scar — Glowing silver shield gets slashed diagonally; even after flash fades, permanent crimson scar stays!
        ctx.fillStyle = "#334155"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(256, 108, 88, 92, [10, 10, 44, 44]); ctx.fill(); ctx.stroke();
        const slash = eng.easeOutCubic(eng.clamp01(p * 1.8));
        ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(272, 124); ctx.lineTo(272 + slash * 58, 124 + slash * 58); ctx.stroke();
      }
      return;
    }

    // ==================== 3. 消灭 (elimination — 5) ====================
    if (dir === "消灭") {
      if (en === "annihilate") {
        // 3 red enemy blocks vaporized simultaneously in one massive blinding white-gold nova!
        if (p < 0.28) {
          [220, 300, 380].forEach((x) => { ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.roundRect(x - 20, 148, 40, 48, 6); ctx.fill(); });
        } else {
          const rp = eng.easeOutCubic((p - 0.28) / 0.65);
          P.drawRipple(ctx, 300, 168, 22 + rp * 165, "253,224,71", 1 - rp, 5);
          P.drawRipple(ctx, 300, 168, 12 + rp * 115, "239,68,68", 1 - rp, 3.5);
        }
      } else if (en === "wipe out") {
        // Sweeping full-height crimson laser beam clears all 5 targets from left to right cleanly!
        const beamX = 70 + prog * 470;
        ctx.fillStyle = "rgba(239,68,68,0.38)"; ctx.fillRect(beamX - 18, 66, 36, 140);
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(beamX, 66); ctx.lineTo(beamX, 206); ctx.stroke();
        [135, 215, 295, 375, 455].forEach((tx) => {
          if (beamX < tx) { ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(tx, 174, 14, 0, Math.PI * 2); ctx.fill(); }
        });
      } else if (en === "exterminate") {
        // 4 dark crawling pest dots targeted & eradicated one by one by emerald clearing rings
        [170, 255, 345, 430].forEach((px, i) => {
          const dead = p > 0.16 + i * 0.18;
          if (!dead) {
            ctx.fillStyle = "#7e22ce"; ctx.beginPath(); ctx.arc(px + Math.sin(eng.t * 10 + i) * 6, 192, 9, 0, Math.PI * 2); ctx.fill();
          } else {
            const rp = eng.clamp01((p - (0.16 + i * 0.18)) / 0.28);
            P.drawRipple(ctx, px, 192, 10 + rp * 32, "74,222,128", 1 - rp, 2);
          }
        });
      } else if (en === "eliminate") {
        // 4 neat cards in a row; #3 gets crossed out in red and ejected downward while #1, #2, #4 stay!
        [165, 255, 345, 435].forEach((cx, i) => {
          const drop = i === 2 && p > 0.35 ? eng.easeOutCubic((p - 0.35) / 0.5) * 95 : 0;
          const alpha = i === 2 && p > 0.35 ? Math.max(0, 1 - (p - 0.35) * 1.8) : 1;
          ctx.save(); ctx.globalAlpha = alpha;
          ctx.fillStyle = i === 2 ? "#ef4444" : "#38bdf8";
          ctx.beginPath(); ctx.roundRect(cx - 24, 128 + drop, 48, 62, 8); ctx.fill();
          ctx.restore();
        });
      } else {
        // do away with — Dusty old gray tablet gets lifted & tossed cleanly into right recycle bin!
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(420, 148, 62, 56, 6); ctx.stroke();
        const toss = eng.easeInOutSine(eng.clamp01(p * 1.25));
        const tx = 200 + toss * 250, ty = 166 - Math.sin(toss * Math.PI) * 68;
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(toss * 2.2);
        ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.roundRect(-22, -26, 44, 52, 5); ctx.fill();
        ctx.restore();
      }
      return;
    }

    // ==================== 4. 修复 (restoration — 6) ====================
    if (en === "repair") {
      // Cracked machine repaired with rotating silver wrench -> turns crisp emerald & runs smoothly
      const done = p > 0.65;
      ctx.fillStyle = done ? "#22c55e" : "#38bdf8";
      ctx.beginPath(); ctx.roundRect(256, 134, 88, 68, 10); ctx.fill();
      if (!done) {
        ctx.save(); ctx.translate(300, 168); ctx.rotate(Math.sin(eng.t * 10) * 0.5);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.stroke();
        ctx.restore();
      } else {
        P.drawStar(ctx, 300, 114, 15, eng.t * 2, "#4ade80", 1);
      }
    } else if (en === "fix") {
      // Tilted blinking red panel gets tapped straight by flame -> snaps level & blinks bright green!
      const fixed = p > 0.45;
      eng.drawFlame(195, 168 + bob * 0.4, 0.9, 0.9, 1, { mood: "happy", lookX: 3 });
      ctx.save(); ctx.translate(335, 168); ctx.rotate(fixed ? 0 : 0.28);
      ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(-38, -32, 76, 64, 8); ctx.fill();
      ctx.fillStyle = fixed ? "#4ade80" : "#ef4444";
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (en === "mend") {
      // Torn fabric halves pulled together as golden needle weaves neat zigzag stitches down the seam!
      const gap = (1 - prog) * 32;
      ctx.fillStyle = "#a78bfa";
      ctx.beginPath(); ctx.roundRect(236 - gap, 120, 64, 82, 8); ctx.fill();
      ctx.beginPath(); ctx.roundRect(300 + gap, 120, 64, 82, 8); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        if (prog > 0.2 + i * 0.18) {
          ctx.beginPath(); ctx.moveTo(290 - gap * 0.5, 134 + i * 18); ctx.lineTo(310 + gap * 0.5, 134 + i * 18); ctx.stroke();
        }
      }
    } else if (en === "restore") {
      // Faded antique gray vase bathed bottom-to-top in golden light -> regains gleaming royal blue & gold sheen!
      const scanY = 204 - prog * 110;
      ctx.fillStyle = "#64748b";
      ctx.beginPath(); ctx.ellipse(300, 164, 34, 40, 0, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.rect(250, scanY, 100, 210 - scanY); ctx.clip();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(300, 164, 34, 40, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(268, 164); ctx.lineTo(332, 164); ctx.stroke();
      ctx.restore();
      if (prog < 0.96) {
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(252, scanY); ctx.lineTo(348, scanY); ctx.stroke();
      }
    } else if (en === "rebuild") {
      // Gray rubble clears & 3 gleaming golden tower stories rise fresh from the foundation!
      [0, 1, 2].forEach((i) => {
        const bp = eng.easeOutCubic(eng.clamp01((p - i * 0.2) / 0.3));
        if (bp > 0) {
          ctx.fillStyle = ["#3b82f6", "#38bdf8", "#fde047"][i];
          ctx.beginPath(); ctx.roundRect(262, 180 - i * 28 - (1 - bp) * 65, 76, 24, 5); ctx.fill();
        }
      });
    } else {
      // patch up — Cracked blue box gets a quick angled tan band-aid slapped right over the leak!
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(256, 132, 88, 72, 10); ctx.fill();
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(300, 132); ctx.lineTo(294, 204); ctx.stroke();
      const slap = eng.easeOutBack(eng.clamp01((p - 0.18) / 0.4));
      if (slap > 0) {
        ctx.save(); ctx.translate(300, 168); ctx.rotate(-0.22); ctx.scale(slap, slap);
        ctx.fillStyle = "#fde68a"; ctx.beginPath(); ctx.roundRect(-28, -10, 56, 20, 6); ctx.fill();
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(-6, -6, 12, 12);
        ctx.restore();
      }
    }
  };
})();
