"use client";

import { useEffect, useRef } from "react";
import styles from "./NewYearOverlay.module.scss";

// ============================================
// NEW YEAR CONFIGURATION
// ============================================

export const NEW_YEAR_CONFIG = {
  enabled: true,
  previewMode: true,

  year: 2027,

  startDate: "2026-12-25T00:00:00+05:30",
  endDate: "2027-01-08T00:00:00+05:30",

  confettiCount: 28,
};

export function isNewYearActive() {
  if (!NEW_YEAR_CONFIG.enabled) return false;

  if (NEW_YEAR_CONFIG.previewMode) return true;

  const now = Date.now();

  return (
    now >= new Date(NEW_YEAR_CONFIG.startDate).getTime() &&
    now < new Date(NEW_YEAR_CONFIG.endDate).getTime()
  );
}

// ============================================
// CANVAS FIREWORKS
// ============================================

function FireworksCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionQuery.matches) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let particles = [];
    let rockets = [];
    let lastLaunch = 0;
    let lastFrame = 0;

    const colors = [
      "#ff8c00",
      "#ffb300",
      "#ffd700",
      "#ffdf80",
      "#fff1a8",
      "#e87900",
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];
      rockets = [];
    };

    resize();

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);

    // ========================================
    // EXPLODE FIREWORK
    // ========================================

    function explode(x, y, color, scale = 1) {
      const mobile = width < 768;

      const count = mobile ? 40 : 85;

      const screenScale = Math.max(
        0.5,
        Math.min(width / 1400, 1.3)
      );

      for (let i = 0; i < count; i++) {
        const angle =
          (Math.PI * 2 * i) / count +
          Math.random() * 0.1;

        const speed =
          (2 + Math.random() * 4) *
          scale *
          screenScale;

        particles.push({
          x,
          y,

          previousX: x,
          previousY: y,

          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,

          life: 1,
          decay: 0.008 + Math.random() * 0.009,

          gravity: 0.035,
          friction: 0.985,

          size: 1 + Math.random() * 1.4,

          color:
            Math.random() > 0.2
              ? color
              : "#fff5c2",
        });
      }

      if (particles.length > 650) {
        particles = particles.slice(-650);
      }
    }

    // ========================================
    // FIREWORK POSITIONS
    // ========================================

    function launchRocket() {
      const positions = [
        { x: 0.08, y: 0.18 },
        { x: 0.48, y: 0.16 },
        { x: 0.60, y: 0.23 },
        { x: 0.72, y: 0.15 },
        { x: 0.91, y: 0.25 },
      ];

      const position =
        positions[
          Math.floor(Math.random() * positions.length)
        ];

      const x = width * position.x;
      const targetY = height * position.y;

      rockets.push({
        x,
        y: height * 0.65,

        previousY: height * 0.65,

        targetY,

        speed: Math.max(5, height * 0.013),

        color:
          colors[
            Math.floor(Math.random() * colors.length)
          ],
      });
    }

    // ========================================
    // ANIMATION LOOP
    // ========================================

    function animate(time) {
      const delta = lastFrame
        ? Math.min((time - lastFrame) / 16.667, 2)
        : 1;

      lastFrame = time;

      ctx.clearRect(0, 0, width, height);

      if (!document.hidden) {
        const launchInterval = width < 768 ? 1400 : 850;

        if (time - lastLaunch > launchInterval) {
          launchRocket();

          lastLaunch = time;
        }

        // Rising rockets

        rockets = rockets.filter((rocket) => {
          rocket.previousY = rocket.y;

          rocket.y -= rocket.speed * delta;

          ctx.globalAlpha = 0.95;

          ctx.strokeStyle = rocket.color;
          ctx.lineWidth = 2;

          ctx.shadowBlur = 10;
          ctx.shadowColor = rocket.color;

          ctx.beginPath();

          ctx.moveTo(rocket.x, rocket.y);

          ctx.lineTo(
            rocket.x,
            rocket.previousY + 18
          );

          ctx.stroke();

          if (rocket.y <= rocket.targetY) {
            explode(
              rocket.x,
              rocket.targetY,
              rocket.color,
              1
            );

            return false;
          }

          return true;
        });

        // Exploding particles

        particles = particles.filter(
          (particle) => particle.life > 0
        );

        particles.forEach((particle) => {
          particle.previousX = particle.x;
          particle.previousY = particle.y;

          particle.vx *= Math.pow(
            particle.friction,
            delta
          );

          particle.vy *= Math.pow(
            particle.friction,
            delta
          );

          particle.vy += particle.gravity * delta;

          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;

          particle.life -= particle.decay * delta;

          ctx.globalAlpha = Math.max(
            0,
            particle.life
          );

          ctx.strokeStyle = particle.color;
          ctx.fillStyle = particle.color;

          ctx.lineWidth = particle.size;
          ctx.lineCap = "round";

          ctx.shadowBlur = width < 768 ? 3 : 8;
          ctx.shadowColor = particle.color;

          // Golden firework trails

          ctx.beginPath();

          ctx.moveTo(
            particle.previousX - particle.vx * 3,
            particle.previousY - particle.vy * 3
          );

          ctx.lineTo(particle.x, particle.y);

          ctx.stroke();

          // Bright particle head

          ctx.beginPath();

          ctx.arc(
            particle.x,
            particle.y,
            particle.size * 0.65,
            0,
            Math.PI * 2
          );

          ctx.fill();
        });
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(animate);
    }

    // Initial fireworks appear immediately

    explode(width * 0.08, height * 0.2, "#ff9500");

    explode(width * 0.58, height * 0.18, "#ffb300");

    explode(width * 0.73, height * 0.2, "#ffd700");

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);

      observer.disconnect();

      particles = [];
      rockets = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.fireworksCanvas}
      aria-hidden="true"
    />
  );
}

// ============================================
// CONFETTI CONFIGURATION
// Deterministic values prevent hydration mismatch
// ============================================

const CONFETTI = Array.from(
  { length: NEW_YEAR_CONFIG.confettiCount },
  (_, index) => ({
    id: index,

    left: `${(index * 37.7) % 100}%`,

    delay: `${-((index * 1.7) % 12)}s`,

    duration: `${7 + (index % 7)}s`,

    size: `${5 + (index % 6)}px`,

    color: [
      "#ff9500",
      "#ffb300",
      "#ffd700",
      "#e87900",
      "#fff0b3",
    ][index % 5],

    drift: `${(index % 2 ? 1 : -1) * (20 + index)}px`,
  })
);

// ============================================
// MAIN OVERLAY COMPONENT
// ============================================

export default function NewYearOverlay() {
  return (
    <div className={styles.newYearOverlay}>
      {/* Transparent golden lighting */}

      <div
        className={styles.goldenLighting}
        aria-hidden="true"
      />

      {/* Animated sunrise glow */}

      <div
        className={styles.sunriseGlow}
        aria-hidden="true"
      />

      {/* Fireworks above existing video */}

      <FireworksCanvas />

      {/* Top company slogan */}

      <div className={styles.brandSlogan}>
        <h1 id="hero-slogan-title">
          HAQ SE BHADHO, BHADHO HAQ SE
        </h1>

        <svg
          className={styles.brandUnderline}
          viewBox="0 0 1000 45"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 0 5 Q 500 65 1000 5"
            fill="none"
            stroke="#f28c00"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main New Year greeting */}

      <div className={styles.greeting}>
        <div className={styles.happy}>Happy</div>

        <div className={styles.newYear}>New Year</div>

        <div className={styles.yearWrapper}>
          <span
            className={styles.yearShadow}
            aria-hidden="true"
          >
            {NEW_YEAR_CONFIG.year}
          </span>

          <span className={styles.year}>
            {NEW_YEAR_CONFIG.year}
          </span>

          <div
            className={styles.yearGlow}
            aria-hidden="true"
          />

          <svg
            className={styles.goldenSwoosh}
            viewBox="0 0 600 150"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 10 125 Q 470 170 590 10"
              fill="none"
              stroke="#ffb300"
              strokeWidth="9"
              strokeLinecap="round"
            />

            <path
              d="M 10 125 Q 470 170 590 10"
              fill="none"
              stroke="#fff3a8"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <span
            className={`${styles.star} ${styles.starOne}`}
            aria-hidden="true"
          >
            ✦
          </span>

          <span
            className={`${styles.star} ${styles.starTwo}`}
            aria-hidden="true"
          >
            ✦
          </span>
        </div>

        {/* Corporate New Year message */}

        <div className={styles.wishes}>
          <p>New Beginnings. Greater Opportunities.</p>

          <p>Continued Growth Together.</p>
        </div>

        <div
          className={styles.decoration}
          aria-hidden="true"
        >
          <span />

          <i>✦</i>
          <i>✦</i>
          <i>✦</i>

          <span />
        </div>
      </div>

      {/* Golden floating confetti */}

      <div
        className={styles.confettiContainer}
        aria-hidden="true"
      >
        {CONFETTI.map((item) => (
          <span
            key={item.id}
            className={styles.confetti}
            style={{
              "--left": item.left,
              "--delay": item.delay,
              "--duration": item.duration,
              "--size": item.size,
              "--color": item.color,
              "--drift": item.drift,
            }}
          />
        ))}
      </div>
    </div>
  );
}