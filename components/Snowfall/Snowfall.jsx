"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import "./Snowfall.scss";

// TODO: Update these paths to match where you saved the images
import cornerLeftImg from "@/assets/images/corner_decoration-left.png";
import cornerRightImg from "@/assets/images/corner_decoration-right.png";

const CONFIG = {
  // Snow configuration
  count: 70,
  scrollFactor: 0.35,
  scrollSmoothing: 0.12,
  minSpeed: 25,
  maxSpeed: 80,
  minSize: 1,
  maxSize: 3,
  maxDrift: 15,
  color: "#ffffff",

  // ✨ Star configuration
  starCount: 20,
  starColor: "#DB0202",
  starMinSize: 3,
  starMaxSize: 10,
  starMinSpeed: 15,
  starMaxSpeed: 50,
};

const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = null;
    let lastTime = 0;
    let particles = [];
    let stars = [];

    let smoothedScrollY = window.scrollY;
    let prevSmoothedScrollY = smoothedScrollY;

    const wrap = (v, min, span) => ((((v - min) % span) + span) % span) + min;

    // --- Snow Particle Logic ---
    const createParticle = (spread = false) => ({
      x: Math.random() * width,
      y: spread ? Math.random() * height : Math.random() * height - height,
      size: CONFIG.minSize + Math.random() * (CONFIG.maxSize - CONFIG.minSize),
      speed:
        CONFIG.minSpeed + Math.random() * (CONFIG.maxSpeed - CONFIG.minSpeed),
      drift: (Math.random() - 0.5) * CONFIG.maxDrift,
    });

    // --- ✨ Star Particle Logic ---
    const createStar = (spread = false) => ({
      x: Math.random() * width,
      y: spread ? Math.random() * height : Math.random() * height - height,
      size:
        CONFIG.starMinSize +
        Math.random() * (CONFIG.starMaxSize - CONFIG.starMinSize),
      speed:
        CONFIG.starMinSpeed +
        Math.random() * (CONFIG.starMaxSpeed - CONFIG.starMinSpeed),
      drift: (Math.random() - 0.5) * CONFIG.maxDrift,
      twinkleSpeed: 1.5 + Math.random() * 3,
      phase: Math.random() * Math.PI * 2,
    });

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initializeParticles = () => {
      particles = Array.from({ length: CONFIG.count }, () =>
        createParticle(true),
      );
    };

    const initializeStars = () => {
      stars = Array.from({ length: CONFIG.starCount }, () => createStar(true));
    };

    // --- ✨ SHINING Star Drawing Helper ---
    const drawStar = (x, y, size, opacity, color) => {
      ctx.save();
      ctx.translate(x, y);

      // 1. Pulse the size slightly as it shines (grows up to 1.2x)
      const pulse = 0.8 + 0.4 * opacity;
      ctx.scale(pulse, pulse);

      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 8; // 👈 Increased glow for a "shining" look

      // Draw the 4-point star shape
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.15, -size * 0.15, size, 0);
      ctx.quadraticCurveTo(size * 0.15, size * 0.15, 0, size);
      ctx.quadraticCurveTo(-size * 0.15, size * 0.15, -size, 0);
      ctx.quadraticCurveTo(-size * 0.15, -size * 0.15, 0, -size);
      ctx.fill();

      // 2. Add a white-hot center for extra sparkle
      ctx.globalAlpha = opacity;
      ctx.fillStyle = "#ffffff";
      ctx.shadowBlur = 0; // Crisp center, no blur
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const update = (dt, scrollShift) => {
      for (const s of stars) {
        s.y += s.speed * dt;
        s.x += s.drift * dt;
        s.y -= scrollShift;
        s.phase += s.twinkleSpeed * dt;

        const spanX = width + s.size * 2;
        const spanY = height + s.size * 2;
        s.x = wrap(s.x, -s.size, spanX);
        s.y = wrap(s.y, -s.size, spanY);
      }

      for (const p of particles) {
        p.y += p.speed * dt;
        p.x += p.drift * dt;
        p.y -= scrollShift;

        const spanX = width + p.size * 2;
        const spanY = height + p.size * 2;
        p.x = wrap(p.x, -p.size, spanX);
        p.y = wrap(p.y, -p.size, spanY);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw stars
      for (const s of stars) {
        // 👈 Changed range to 0.1 - 1.0 so they fade out more completely between shines
        const opacity = 0.1 + 0.9 * Math.abs(Math.sin(s.phase));
        drawStar(s.x, s.y, s.size, opacity, CONFIG.starColor);
      }

      // 2. Draw snow
      ctx.fillStyle = CONFIG.color;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = (time) => {
      if (!lastTime) lastTime = time;
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const scrollY = window.scrollY;
      smoothedScrollY += (scrollY - smoothedScrollY) * CONFIG.scrollSmoothing;

      const scrollShift =
        (smoothedScrollY - prevSmoothedScrollY) * CONFIG.scrollFactor;
      prevSmoothedScrollY = smoothedScrollY;

      update(dt, scrollShift);
      draw();
      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initializeStars();
    initializeParticles();
    animationId = requestAnimationFrame(animate);

    window.addEventListener("resize", resizeCanvas);
    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <>
      {/* Corner Decorations */}
      {/* <div className="corner-decorations" aria-hidden="true">
        <Image
          src={cornerLeftImg}
          alt=""
          width={400}
          height={400}
          className="corner-img corner-left"
          priority
        />
        <Image
          src={cornerRightImg}
          alt=""
          width={400}
          height={400}
          className="corner-img corner-right"
          priority
        />
      </div> */}

      {/* Snowfall & Stars Canvas */}
      <canvas ref={canvasRef} className="snowfall-canvas" />
    </>
  );
};

export default Snowfall;
