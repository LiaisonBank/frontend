"use client";

import { useEffect } from "react";
import "./ripple2027.scss";

/* -------------------------------------------------
   Canvas Fireworks – click anywhere to launch
   Rocket flies up from the bottom → explodes at the
   click point into glowing, gravity-pulled sparks
   (same physics as the reference video).
   ------------------------------------------------- */

const BURST_PALETTES = [
  // ── Brand & Warm Tones ──
  ["#ff9800", "#ffd54f", "#fff3e0"], // Brand Orange + Gold
  ["#ff7f50", "#ff6b81", "#ffe4e1"], // Sunset Coral (Warm & Dreamy)
  ["#ffbf00", "#ff8c00", "#fffacd"], // Amber Honey (Rich & Glowing)
  ["#dc143c", "#ff0055", "#ffc0cb"], // Cherry Crimson (Bold & Striking)
  ["#e0bfb8", "#f4d0d0", "#fff0f5"], // Rose Gold Blush (Elegant & Soft)

  // ── Cool & Jewel Tones ──
  ["#0f52ba", "#4169e1", "#87cefa"], // Royal Sapphire (Deep & Regal)
  ["#008080", "#20b2aa", "#afeeee"], // Teal Turquoise (Crisp & Modern)
  ["#00bcd4", "#80deea", "#e0f7fa"], // Cyan Ice (Fresh & Bright)
  ["#4caf50", "#a5d6a7", "#e8f5e9"], // Emerald Mint (Natural & Clean)
  ["#39ff14", "#adff2f", "#f0fff0"], // Neon Lime (High Energy)

  // ── Magical & Pastel Tones ──
  ["#8a2be2", "#da70d6", "#ffb6c1"], // Electric Violet (Vibrant & Cyber)
  ["#ab47bc", "#ce93d8", "#f3e5f5"], // Amethyst Lilac (Soft & Mystical)
  ["#9370db", "#b0c4de", "#e6e6fa"], // Lavender Periwinkle (Dreamy)
  ["#ffc107", "#ffe082", "#fffde7"], // Pure Gold (Classic Celebration)
  ["#708090", "#c0c0c0", "#f8f8ff"], // Midnight Silver (Classic Sparkle)
];

export default function Ripple2027() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const canvas = document.createElement("canvas");
    canvas.className = "fxCanvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let W = 0,
      H = 0,
      dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rockets = [];
    const sparks = [];
    const flashes = [];
    const MAX_SPARKS = 900;

    /* ── explode at (x, y) ── */
    const explode = (x, y, colorSet) => {
      const count = Math.min(90, MAX_SPARKS - sparks.length);
      const baseAngle = Math.random() * Math.PI;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        // slightly elliptical spread like real shells
        const speed = 2 + Math.random() * 5.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.85,
          life: 1,
          decay: 0.008 + Math.random() * 0.014,
          size: 1.2 + Math.random() * 2.2,
          color: colorSet[Math.floor(Math.random() * colorSet.length)],
          flicker: Math.random() > 0.7,
        });
      }

      // crackle glitter
      for (let i = 0; i < 18; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 1 + Math.random() * 2;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          decay: 0.02 + Math.random() * 0.02,
          size: 0.8 + Math.random(),
          color: "#ffffff",
          flicker: true,
        });
      }

      // shockwave ring
      flashes.push({
        x,
        y,
        r: 4,
        maxR: 60 + Math.random() * 40,
        alpha: 0.5,
        color: colorSet[0],
      });
    };

    /* ── launch a rocket toward the click point ── */
    const launch = (tx, ty) => {
      const colorSet =
        BURST_PALETTES[Math.floor(Math.random() * BURST_PALETTES.length)];
      const startX = tx + (Math.random() - 0.5) * 60;
      const dist = H - ty;
      rockets.push({
        x: startX,
        y: H + 10,
        vx: (tx - startX) / (dist / 9), // drift toward target x
        vy: -(9 + Math.random() * 4), // upward speed
        targetY: ty,
        colorSet,
        trail: 0,
      });
    };

    /* ── main loop ── */
    let raf;
    const loop = () => {
      // fade previous frame's alpha (creates streaks WITHOUT darkening the page)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = "source-over";

      // rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.06; // gravity slows it as it rises

        // engine spark behind the rocket
        r.trail++;
        if (r.trail % 2 === 0) {
          sparks.push({
            x: r.x + (Math.random() - 0.5) * 2,
            y: r.y + 4,
            vx: (Math.random() - 0.5) * 0.6,
            vy: 0.6 + Math.random() * 0.8,
            life: 0.6,
            decay: 0.04,
            size: 1 + Math.random(),
            color: "#ffcf6e",
            flicker: false,
          });
        }

        ctx.fillStyle = "#fff6da";
        ctx.shadowColor = r.colorSet[0];
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r.x, r.y, r.colorSet);
          rockets.splice(i, 1);
        }
      }

      // sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.vx *= 0.985; // air friction
        p.vy *= 0.985;
        p.vy += 0.05; // gravity → the falling streaks from the video
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0 || p.y > H + 20) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.flicker
          ? p.life * (0.5 + Math.random() * 0.5)
          : p.life;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      // shockwave rings
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.r += 3.2;
        f.alpha -= 0.04;
        if (f.alpha <= 0 || f.r >= f.maxR) {
          flashes.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = f.color;
        ctx.globalAlpha = f.alpha;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    /* ── click = launch ── */
    const handleClick = (e) => {
      if (e.button !== 0) return;
      launch(e.clientX, e.clientY);
    };
    window.addEventListener("click", handleClick, { passive: true });

    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      canvas.remove();
    };
  }, []);

  return null;
}
