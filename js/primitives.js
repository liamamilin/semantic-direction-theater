// Reusable High-Craft Vector Primitives for Zero-Text Mime Animations
(function () {
  window.StagePrimitives = {
    drawSpotlight(ctx, x, topW, botW, alpha = 0.22, rgb = "253,224,71", t = 0) {
      if (alpha <= 0.005) return;
      ctx.save();
      const grad = ctx.createLinearGradient(x, 0, x, 206);
      grad.addColorStop(0, `rgba(${rgb},${alpha * 1.2})`);
      grad.addColorStop(1, `rgba(${rgb},${alpha * 0.25})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x - topW / 2, 0);
      ctx.lineTo(x + topW / 2, 0);
      ctx.lineTo(x + botW / 2, 206);
      ctx.lineTo(x - botW / 2, 206);
      ctx.closePath();
      ctx.fill();

      // Floor light ellipse
      ctx.fillStyle = `rgba(${rgb},${alpha * 0.9})`;
      ctx.beginPath();
      ctx.ellipse(x, 206, botW * 0.48, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Floating dust motes inside beam
      ctx.fillStyle = `rgba(255,255,255,${alpha * 1.6})`;
      for (let i = 0; i < 6; i++) {
        const py = ((t * 18 + i * 37) % 180) + 15;
        const spread = topW / 2 + (botW / 2 - topW / 2) * (py / 206);
        const px = x + Math.sin(t * 1.4 + i * 2.1) * spread * 0.65;
        ctx.beginPath();
        ctx.arc(px, py, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    drawCurtains(ctx, openProgress) {
      const w = (1 - openProgress) * 310;
      if (w <= 2) return;
      ctx.save();
      const drawSide = (isLeft) => {
        const x0 = isLeft ? 0 : 600 - w;
        const grad = ctx.createLinearGradient(x0, 0, x0 + w, 0);
        grad.addColorStop(0, "#4c1d95");
        grad.addColorStop(0.5, "#6d28d9");
        grad.addColorStop(1, "#3b0764");
        ctx.fillStyle = grad;
        ctx.fillRect(x0, 0, w, 206);
        // Subtle vertical folds
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.lineWidth = 2;
        for (let fx = 24; fx < w; fx += 28) {
          ctx.beginPath();
          ctx.moveTo(x0 + fx, 0);
          ctx.lineTo(x0 + fx, 206);
          ctx.stroke();
        }
        // Gold trim edge
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(isLeft ? x0 + w - 4 : x0, 0, 4, 206);
      };
      drawSide(true);
      drawSide(false);
      ctx.restore();
    },

    drawTimeline(ctx, y, scanProgress = 0, markX = null, markGlow = 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(65, y);
      ctx.lineTo(535, y);
      ctx.stroke();

      // Tick marks
      for (let tx = 85; tx <= 515; tx += 43) {
        ctx.beginPath();
        ctx.moveTo(tx, y - 4);
        ctx.lineTo(tx, y + 4);
        ctx.stroke();
      }

      // Active progress segment
      const curX = 65 + scanProgress * 470;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(65, y);
      ctx.lineTo(curX, y);
      ctx.stroke();

      // Playhead dot
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.arc(curX, y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Highlighted event mark
      if (markX !== null && markGlow > 0) {
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath();
        ctx.arc(markX, y, 6.5 * Math.min(1.2, markGlow), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    drawCloud(ctx, x, y, scale = 1, color = "rgba(148,163,184,0.85)") {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(-28, 6, 20, 0, Math.PI * 2);
      ctx.arc(0, -4, 26, 0, Math.PI * 2);
      ctx.arc(28, 6, 20, 0, Math.PI * 2);
      ctx.arc(0, 12, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    drawRain(ctx, t, x0, x1, y0, y1, color = "rgba(125,211,252,0.55)", count = 14, slant = -6) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      const w = x1 - x0, h = y1 - y0;
      for (let i = 0; i < count; i++) {
        const rx = x0 + ((i * 47 + t * 40) % w);
        const ry = y0 + ((i * 59 + t * 340) % h);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + slant, ry + 14);
        ctx.stroke();
      }
      ctx.restore();
    },

    drawDomino(ctx, x, y, angle = 0, color = "#cbd5e1") {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-6, -44, 12, 44, 3);
      ctx.fill();
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.arc(0, -32, 2, 0, Math.PI * 2);
      ctx.arc(0, -12, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    drawRipple(ctx, x, y, r, rgb = "251,191,36", alpha = 0.8, lineWidth = 2.5) {
      if (alpha <= 0.01 || r <= 0) return;
      ctx.save();
      ctx.strokeStyle = `rgba(${rgb},${alpha})`;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    },

    drawStar(ctx, x, y, r, rot = 0, color = "#fde047", alpha = 1, dashed = false) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.4;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      if (dashed) {
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.restore();
    },

    drawMeteor(ctx, x, y, r = 14) {
      ctx.save();
      // Fiery upward tail
      const tailGrad = ctx.createLinearGradient(x, y, x, y - 65);
      tailGrad.addColorStop(0, "rgba(239,68,68,0.9)");
      tailGrad.addColorStop(0.5, "rgba(251,146,60,0.5)");
      tailGrad.addColorStop(1, "rgba(251,146,60,0)");
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(x - r * 0.85, y);
      ctx.lineTo(x, y - 68);
      ctx.lineTo(x + r * 0.85, y);
      ctx.closePath();
      ctx.fill();
      // Core rock
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(x, y + 3, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    drawClock(ctx, x, y, r, angle, highlight = false) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "rgba(15,23,42,0.75)";
      ctx.strokeStyle = highlight ? "#fbbf24" : "#64748b";
      ctx.lineWidth = highlight ? 2.8 : 2;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Clock hands
      ctx.strokeStyle = highlight ? "#fde047" : "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle - Math.PI / 2) * r * 0.68, Math.sin(angle - Math.PI / 2) * r * 0.68);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle * 0.25 - Math.PI / 2) * r * 0.42, Math.sin(angle * 0.25 - Math.PI / 2) * r * 0.42);
      ctx.stroke();
      ctx.restore();
    },

    drawArchPortal(ctx, x, y, r, t = 0, rgb = "56,189,248") {
      ctx.save();
      const grad = ctx.createRadialGradient(x, y, 8, x, y, r);
      grad.addColorStop(0, `rgba(${rgb},0.22)`);
      grad.addColorStop(1, `rgba(${rgb},0.03)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, Math.PI, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = `rgba(${rgb},0.9)`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, r, Math.PI, 0);
      ctx.stroke();

      // Energy shimmer arcs inside portal
      ctx.strokeStyle = `rgba(224,242,254,${0.35 + 0.25 * Math.sin(t * 7)})`;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.arc(x, y, r - 9, Math.PI, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  };
})();
