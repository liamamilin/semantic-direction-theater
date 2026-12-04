// Shared Canvas 2D Animation Engine for all 15 Categories / 35 Subcategories / 201 Directions
// Retina-ready (devicePixelRatio) & Zero-Text Mime Architecture
(function () {
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
  const easeOutBack = (t) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  window.SCENE_RENDERERS = window.SCENE_RENDERERS || {};
  window.SCENE_TRIGGERS = window.SCENE_TRIGGERS || {};

  class StageEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.logicalW = 600;
      this.logicalH = 280;
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this._setupHiDPI();
      this.t = 0;
      this.shake = 0;
      this.particles = [];
      this.fx = { catId: "01", subZh: "存在状况", dirZh: "", en: "", t: 0, dur: 2.4 };
      this.onto = { exists: false, alive: false, visible: false, deathMode: null };
      this.easeOutCubic = easeOutCubic;
      this.easeInOutSine = easeInOutSine;
      this.easeOutBack = easeOutBack;
      this.clamp01 = clamp01;
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);
    }

    _setupHiDPI() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.canvas.width = Math.round(this.logicalW * this.dpr);
      this.canvas.height = Math.round(this.logicalH * this.dpr);
    }

    trigger({ catId, subZh, dirZh, en }) {
      this.fx = { catId, subZh, dirZh, en, t: 0, dur: 2.5 };
      this.shake = 0;

      if (window.SCENE_TRIGGERS[subZh]) {
        window.SCENE_TRIGGERS[subZh](this, { catId, subZh, dirZh, en });
      } else {
        this.spawnParticles(300, 155, "#60a5fa", 12, 2.4);
      }
    }

    reset() {
      this.onto = { exists: false, alive: false, visible: false, deathMode: null };
      this.fx = { catId: this.fx.catId, subZh: this.fx.subZh, dirZh: "", en: "", t: 0, dur: 2.4 };
      this.particles = [];
    }

    spawnParticles(x, y, color, count = 16, speed = 3) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.7 + Math.random() * speed;
        this.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1,
          life: 1,
          color,
          size: 2 + Math.random() * 3.2
        });
      }
    }

    drawFlame(x, y, sx = 1, sy = 1, alpha = 1, opts = {}) {
      const ctx = this.ctx;
      const { wireframe = false, mood = "normal", lookX = 0, color = "orange" } = opts;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.scale(sx, sy);

      if (!wireframe && alpha > 0.2) {
        const g = ctx.createRadialGradient(0, -6, 4, 0, -6, 46);
        g.addColorStop(0, color === "blue" ? "rgba(56,189,248,0.34)" : color === "gold" ? "rgba(253,224,71,0.38)" : "rgba(251,146,60,0.32)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, -6, 46, 0, Math.PI * 2); ctx.fill();
      }

      const tipX = Math.sin(this.t * 8) * 2.4;
      if (wireframe) {
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tipX, -42);
        ctx.bezierCurveTo(25, -14, 27, 22, 0, 26);
        ctx.bezierCurveTo(-27, 22, -25, -14, tipX, -42);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        const grad = ctx.createLinearGradient(0, -42, 0, 26);
        if (color === "blue") {
          grad.addColorStop(0, "#38bdf8"); grad.addColorStop(1, "#2563eb");
        } else if (color === "gold") {
          grad.addColorStop(0, "#fef08a"); grad.addColorStop(1, "#f59e0b");
        } else if (color === "gray") {
          grad.addColorStop(0, "#94a3b8"); grad.addColorStop(1, "#475569");
        } else {
          grad.addColorStop(0, "#fb923c"); grad.addColorStop(1, "#ea580c");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(tipX, -42);
        ctx.bezierCurveTo(25, -14, 27, 22, 0, 26);
        ctx.bezierCurveTo(-27, 22, -25, -14, tipX, -42);
        ctx.fill();

        ctx.fillStyle = color === "blue" ? "#bae6fd" : color === "gray" ? "#cbd5e1" : "#fde047";
        ctx.beginPath();
        ctx.moveTo(tipX * 0.5, -22);
        ctx.bezierCurveTo(13, -5, 13, 15, 0, 18);
        ctx.bezierCurveTo(-13, 15, -13, -5, tipX * 0.5, -22);
        ctx.fill();

        const blink = (this.t % 3.6) > 3.46;
        ctx.fillStyle = "#1e293b";
        if (blink || mood === "calm") {
          ctx.lineWidth = 2.1; ctx.strokeStyle = "#1e293b";
          ctx.beginPath();
          ctx.moveTo(-10 + lookX, 2); ctx.lineTo(-4 + lookX, 2);
          ctx.moveTo(4 + lookX, 2); ctx.lineTo(10 + lookX, 2);
          ctx.stroke();
        } else {
          const r = mood === "surprised" ? 3.8 : 3.1;
          ctx.beginPath();
          ctx.arc(-7 + lookX, 2, r, 0, Math.PI * 2);
          ctx.arc(7 + lookX, 2, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(-8 + lookX, 0.8, 1.0, 0, Math.PI * 2);
          ctx.arc(6 + lookX, 0.8, 1.0, 0, Math.PI * 2);
          ctx.fill();
        }

        if (mood === "happy") {
          ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(lookX, 7, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
        } else if (mood === "surprised") {
          ctx.fillStyle = "#1e293b";
          ctx.beginPath(); ctx.arc(lookX, 9, 2.8, 0, Math.PI * 2); ctx.fill();
        } else if (mood === "tense" || mood === "sad") {
          ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-11, -4); ctx.lineTo(-4, -2);
          ctx.moveTo(11, -4); ctx.lineTo(4, -2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    drawDeadCandle(x, y, smokeProgress = 0) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "#64748b";
      ctx.beginPath(); ctx.roundRect(-13, 4, 26, 26, 4); ctx.fill();
      ctx.fillStyle = "#475569"; ctx.fillRect(-13, 4, 26, 5);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, -6); ctx.stroke();

      if (smokeProgress > 0) {
        ctx.strokeStyle = `rgba(203, 213, 225, ${0.55 * (1 - smokeProgress)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let sy = 0; sy < 48 * smokeProgress; sy += 3) {
          const sx = Math.sin(sy * 0.16 + this.t * 3) * 6;
          if (sy === 0) ctx.moveTo(sx, -8 - sy); else ctx.lineTo(sx, -8 - sy);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    _loop() {
      const dt = 0.016;
      this.t += dt;
      if (this.fx.en && this.fx.t < this.fx.dur) {
        this.fx.t = Math.min(this.fx.dur, this.fx.t + dt);
      }
      const p = this.fx.en ? clamp01(this.fx.t / this.fx.dur) : 1;
      const ctx = this.ctx;

      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.save();
      if (this.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
        this.shake *= 0.88;
      }

      // Sky & floor
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 206);
      skyGrad.addColorStop(0, "#151b2b"); skyGrad.addColorStop(1, "#242e47");
      ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, 600, 206);

      for (let i = 0; i < 20; i++) {
        const sx = (i * 97 + 40) % 580;
        const sy = (i * 53 + 18) % 165;
        ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.35 * Math.sin(this.t * 2 + i)})`;
        ctx.beginPath(); ctx.arc(sx, sy, (i % 2) + 0.7, 0, Math.PI * 2); ctx.fill();
      }

      const floorGrad = ctx.createLinearGradient(0, 206, 0, 280);
      floorGrad.addColorStop(0, "#2f394e"); floorGrad.addColorStop(1, "#1e2534");
      ctx.fillStyle = floorGrad; ctx.fillRect(0, 206, 600, 74);
      ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, 206); ctx.lineTo(600, 206); ctx.stroke();

      // Route to plugin renderers (#01..#35)
      if (window.SCENE_RENDERERS[this.fx.subZh]) {
        window.SCENE_RENDERERS[this.fx.subZh](this, p);
      } else {
        this.drawFlame(300, 166 + Math.sin(this.t * 4) * 4, 1, 1, 1);
      }

      // Active Predicate HUD Pill inside canvas (top-left navigation indicator only)
      if (this.fx.en) {
        ctx.save();
        ctx.font = "bold 12px -apple-system, BlinkMacSystemFont, sans-serif";
        const label = `${this.fx.dirZh} · ${this.fx.en}`;
        const w = Math.min(360, ctx.measureText(label).width + 26);
        ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
        ctx.beginPath(); ctx.roundRect(14, 14, w, 28, 14); ctx.fill();
        ctx.fillStyle = "#fde68a";
        ctx.textAlign = "left";
        ctx.fillText(label, 26, 32);
        ctx.restore();
      }

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.08; pt.life -= 0.025;
        if (pt.life <= 0) { this.particles.splice(i, 1); continue; }
        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.restore();
      requestAnimationFrame(this._loop);
    }
  }

  window.StageEngine = StageEngine;
})();
