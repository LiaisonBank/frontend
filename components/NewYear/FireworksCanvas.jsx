
"use client";

import { useEffect, useRef } from "react";

const CONFIG = {
  fps: 60,
  burstInterval: 1900,
  maxParticles: 1000,
  gravity: 48,
  friction: 0.985,
  minParticles: 95,
  maxParticles: 150,
  minRadius: 90,
  maxRadius: 210,
  colors: [
    "#e85800",
    "#f08818",
    "#ff7900",
    "#ff9800",
    "#ffb347",
    "#ffc875",
    "#d05800",
  ],
};

const random = (min, max) =>
  Math.random() * (max - min) + min;

export default function FireworksCanvas({
  className = "ny-fireworks-canvas",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let animationId = 0;
    let lastTime = 0;
    let lastLaunch = 0;
    let launchIndex = 0;
    let visible = true;

    let particles = [];
    let rockets = [];
    let flashes = [];

    // ==========================================
    // RESPONSIVE CANVAS
    // ==========================================

    function resize() {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.max(
        1,
        Math.round(width * dpr)
      );

      canvas.height = Math.max(
        1,
        Math.round(height * dpr)
      );

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];
      rockets = [];
      flashes = [];

      lastLaunch = 0;
    }

    // ==========================================
    // FIREWORK PARTICLE
    // ==========================================

    class Particle {
      constructor(x, y, angle, speed, color, type) {
        this.x = x;
        this.y = y;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.color = color;
        this.type = type;

        this.age = 0;
        this.life = random(1.8, 3.1);
        this.size = random(1.2, 2.6);

        this.gravity =
          type === "willow" ? 65 : CONFIG.gravity;

        this.drag =
          type === "willow" ? 0.989 : CONFIG.friction;

        this.trail = [];
        this.trailLength = Math.floor(random(7, 13));

        this.twinkle = Math.random() > 0.65;
        this.phase = random(0, Math.PI * 2);
      }

      update(dt) {
        this.age += dt;

        this.trail.push({
          x: this.x,
          y: this.y,
        });

        if (this.trail.length > this.trailLength) {
          this.trail.shift();
        }

        const damping = Math.pow(
          this.drag,
          dt * 60
        );

        this.vx *= damping;
        this.vy *= damping;

        this.vy += this.gravity * dt;

        this.x += this.vx * dt;
        this.y += this.vy * dt;
      }

      draw() {
        const progress = this.age / this.life;

        let alpha = Math.pow(
          Math.max(0, 1 - progress),
          1.3
        );

        if (this.twinkle) {
          alpha *=
            0.7 +
            Math.sin(this.age * 24 + this.phase) *
              0.3;
        }

        if (alpha <= 0) return;

        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Long glowing particle trails
        for (
          let i = 1;
          i < this.trail.length;
          i++
        ) {
          const strength = i / this.trail.length;

          ctx.globalAlpha =
            alpha * strength * 0.7;

          ctx.strokeStyle = this.color;

          ctx.lineWidth = Math.max(
            0.3,
            this.size * strength
          );

          ctx.beginPath();

          ctx.moveTo(
            this.trail[i - 1].x,
            this.trail[i - 1].y
          );

          ctx.lineTo(
            this.trail[i].x,
            this.trail[i].y
          );

          ctx.stroke();
        }

        // Outer orange glow
        ctx.globalAlpha = alpha * 0.15;
        ctx.fillStyle = this.color;

        ctx.beginPath();

        ctx.arc(
          this.x,
          this.y,
          this.size * 3.2,
          0,
          Math.PI * 2
        );

        ctx.fill();

        // Bright particle head
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;

        ctx.beginPath();

        ctx.arc(
          this.x,
          this.y,
          this.size,
          0,
          Math.PI * 2
        );

        ctx.fill();

        // White-hot spark center
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = "#fff4df";

        ctx.beginPath();

        ctx.arc(
          this.x,
          this.y,
          this.size * 0.42,
          0,
          Math.PI * 2
        );

        ctx.fill();

        ctx.globalAlpha = 1;
      }
    }

    // ==========================================
    // EXPLOSION FLASH
    // ==========================================

    function createFlash(x, y, radius) {
      flashes.push({
        x,
        y,
        radius: radius * 0.5,
        age: 0,
        life: 0.55,
      });
    }

    function drawFlash(flash) {
      const progress = flash.age / flash.life;

      const alpha = Math.max(
        0,
        1 - progress
      );

      const radius =
        flash.radius * (0.3 + progress);

      const gradient = ctx.createRadialGradient(
        flash.x,
        flash.y,
        0,
        flash.x,
        flash.y,
        radius
      );

      gradient.addColorStop(
        0,
        "rgba(255,255,255,1)"
      );

      gradient.addColorStop(
        0.12,
        "rgba(255,220,155,.95)"
      );

      gradient.addColorStop(
        0.35,
        "rgba(255,145,25,.5)"
      );

      gradient.addColorStop(
        1,
        "rgba(232,88,0,0)"
      );

      ctx.globalAlpha = alpha;
      ctx.fillStyle = gradient;

      ctx.beginPath();

      ctx.arc(
        flash.x,
        flash.y,
        radius,
        0,
        Math.PI * 2
      );

      ctx.fill();

      ctx.globalAlpha = 1;
    }

    // ==========================================
    // FIREWORK EXPLOSION PATTERNS
    // ==========================================

    function explode(x, y, type = "chrysanthemum") {
      const mobile = width < 768;

      const radius = Math.min(
        mobile ? 105 : CONFIG.maxRadius,
        width * 0.19,
        height * 0.34
      );

      const count = mobile
        ? 65
        : Math.floor(
            random(
              CONFIG.minParticles,
              CONFIG.maxParticles
            )
          );

      const mainColor =
        CONFIG.colors[
          Math.floor(
            Math.random() * CONFIG.colors.length
          )
        ];

      createFlash(x, y, radius);

      for (let i = 0; i < count; i++) {
        let angle =
          (i / count) * Math.PI * 2;

        angle += random(-0.055, 0.055);

        let speed;

        switch (type) {
          case "ring":
            speed = radius * random(1.15, 1.3);
            break;

          case "willow":
            speed = radius * random(0.65, 1.4);
            break;

          default:
            speed = radius * random(0.55, 1.65);
        }

        const color =
          Math.random() > 0.25
            ? mainColor
            : CONFIG.colors[
                Math.floor(
                  Math.random() *
                    CONFIG.colors.length
                )
              ];

        particles.push(
          new Particle(
            x,
            y,
            angle,
            speed,
            color,
            type
          )
        );
      }

      // Smaller inner explosion
      const innerCount = mobile ? 18 : 32;

      for (let i = 0; i < innerCount; i++) {
        particles.push(
          new Particle(
            x,
            y,
            random(0, Math.PI * 2),
            radius * random(0.25, 0.7),
            "#ffb347",
            "inner"
          )
        );
      }

      // Keep memory and rendering cost bounded
      if (
        particles.length > CONFIG.maxParticles
      ) {
        particles.splice(
          0,
          particles.length - CONFIG.maxParticles
        );
      }
    }

    // ==========================================
    // ROCKET LAUNCH
    // ==========================================

    class Rocket {
      constructor(targetX, targetY, type) {
        this.targetX = targetX;
        this.targetY = targetY;

        this.startX =
          targetX + random(-35, 35);

        this.startY = height + 15;

        this.x = this.startX;
        this.y = this.startY;

        this.age = 0;
        this.duration = random(0.65, 0.95);

        this.type = type;
        this.trail = [];
      }

      update(dt) {
        this.age += dt;

        const progress = Math.min(
          this.age / this.duration,
          1
        );

        this.trail.push({
          x: this.x,
          y: this.y,
        });

        if (this.trail.length > 12) {
          this.trail.shift();
        }

        const ease =
          1 - Math.pow(1 - progress, 1.5);

        this.x =
          this.startX +
          (this.targetX - this.startX) * ease;

        this.y =
          this.startY +
          (this.targetY - this.startY) * ease;
      }

      draw() {
        for (
          let i = 1;
          i < this.trail.length;
          i++
        ) {
          const strength =
            i / this.trail.length;

          ctx.globalAlpha = strength * 0.8;
          ctx.strokeStyle = "#f08818";
          ctx.lineWidth = strength * 2.5;
          ctx.lineCap = "round";

          ctx.beginPath();

          ctx.moveTo(
            this.trail[i - 1].x,
            this.trail[i - 1].y
          );

          ctx.lineTo(
            this.trail[i].x,
            this.trail[i].y
          );

          ctx.stroke();
        }

        ctx.globalAlpha = 1;

        const glow = ctx.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          10
        );

        glow.addColorStop(0, "#ffffff");
        glow.addColorStop(0.25, "#ffb347");
        glow.addColorStop(
          1,
          "rgba(255,121,0,0)"
        );

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(
          this.x,
          this.y,
          10,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }
    }

    // ==========================================
    // FIREWORK POSITIONS
    // ==========================================

    function launch() {
      if (!width || !height) return;

      const sites = [
        [0.13, 0.25],
        [0.87, 0.22],
        [0.22, 0.56],
        [0.78, 0.52],
        [0.08, 0.72],
        [0.92, 0.68],
      ];

      const patterns = [
        "chrysanthemum",
        "ring",
        "willow",
      ];

      const site =
        sites[launchIndex % sites.length];

      const pattern =
        patterns[launchIndex % patterns.length];

      launchIndex++;

      rockets.push(
        new Rocket(
          width * site[0],
          height * site[1],
          pattern
        )
      );
    }

    // ==========================================
    // MAIN ANIMATION LOOP
    // ==========================================

    function animate(time) {
      animationId = 0;

      if (
        document.hidden ||
        !visible ||
        motion.matches
      ) {
        return;
      }

      animationId =
        requestAnimationFrame(animate);

      if (!width || !height) return;

      const frameInterval = 1000 / CONFIG.fps;

      if (
        lastTime &&
        time - lastTime < frameInterval - 1
      ) {
        return;
      }

      const dt = lastTime
        ? Math.min(
            (time - lastTime) / 1000,
            0.05
          )
        : 1 / 60;

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      // Normal blending works better on white
      ctx.globalCompositeOperation = "source-over";

      if (
        !lastLaunch ||
        time - lastLaunch >=
          CONFIG.burstInterval
      ) {
        launch();
        lastLaunch = time;
      }

      // Rockets
      rockets = rockets.filter((rocket) => {
        rocket.update(dt);

        if (rocket.age >= rocket.duration) {
          explode(
            rocket.targetX,
            rocket.targetY,
            rocket.type
          );

          return false;
        }

        rocket.draw();

        return true;
      });

      // Explosion flashes
      flashes = flashes.filter((flash) => {
        flash.age += dt;

        if (flash.age >= flash.life) {
          return false;
        }

        drawFlash(flash);

        return true;
      });

      // Firework particles
      particles = particles.filter(
        (particle) => {
          particle.update(dt);

          if (
            particle.age >= particle.life
          ) {
            return false;
          }

          particle.draw();

          return true;
        }
      );

      ctx.globalAlpha = 1;
    }

    // ==========================================
    // PERFORMANCE AND VISIBILITY
    // ==========================================

    function stop() {
      cancelAnimationFrame(animationId);

      animationId = 0;
      lastTime = 0;
      lastLaunch = 0;

      particles = [];
      rockets = [];
      flashes = [];

      ctx.clearRect(0, 0, width, height);
    }

    function sync() {
      if (
        document.hidden ||
        !visible ||
        motion.matches
      ) {
        stop();
        return;
      }

      if (!animationId) {
        lastTime = 0;

        animationId =
          requestAnimationFrame(animate);
      }
    }

    resize();

    const resizeObserver =
      new ResizeObserver(resize);

    resizeObserver.observe(canvas);

    const intersectionObserver =
      new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          sync();
        },
        {
          threshold: 0,
        }
      );

    intersectionObserver.observe(canvas);

    document.addEventListener(
      "visibilitychange",
      sync
    );

    motion.addEventListener("change", sync);

    sync();

    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {
      stop();

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      document.removeEventListener(
        "visibilitychange",
        sync
      );

      motion.removeEventListener(
        "change",
        sync
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
