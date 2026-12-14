"use client";

import { useEffect, useState, useId } from "react";
import Image from "next/image";
import "./ChristmasBanner.scss";

// ==========================================
// CONFIGURATION
// ==========================================

import { CHRISTMAS_CONFIG as CONFIG, isChristmasActive } from "./ChristmasConfig";

const BANNER_IMAGE =
  "/images/christmas/christmas-growth.png";

// ==========================================
// SANTA HAT
// ==========================================

function SantaHat() {
  const id = useId();

  const red = `${id}-red`;
  const white = `${id}-white`;
  const shine = `${id}-shine`;

  return (
    <svg
      className="lb-xmas-hat"
      viewBox="0 0 180 145"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={red}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ff4949" />
          <stop offset="35%" stopColor="#e91c24" />
          <stop offset="75%" stopColor="#bb0713" />
          <stop offset="100%" stopColor="#85030a" />
        </linearGradient>

        <linearGradient
          id={white}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f8f8f8" />
          <stop offset="100%" stopColor="#d8dce1" />
        </linearGradient>

        <linearGradient
          id={shine}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#ffffff"
            stopOpacity=".4"
          />
          <stop
            offset="100%"
            stopColor="#ffffff"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      {/* Red velvet cap */}

      <path
        d="
          M35 103
          C38 69 52 30 87 15
          C119 0 151 17 164 48
          C139 32 123 43 120 61
          C119 78 137 88 148 99
          Z
        "
        fill={`url(#${red})`}
      />

      {/* Fabric highlight */}

      <path
        d="
          M49 84
          C57 48 76 24 103 20
          C79 36 72 60 69 86
          Z
        "
        fill={`url(#${shine})`}
      />

      {/* Fabric fold */}

      <path
        d="M119 61 Q103 46 91 50"
        fill="none"
        stroke="#950710"
        strokeWidth="3"
        opacity=".4"
      />

      {/* White fur border */}

      <path
        d="
          M28 96
          Q85 76 145 91
          Q160 95 158 109
          Q158 122 145 124
          Q88 108 34 128
          Q18 127 17 113
          Q16 102 28 96
          Z
        "
        fill={`url(#${white})`}
      />

      {/* Pom-pom */}

      <circle
        cx="164"
        cy="49"
        r="15"
        fill={`url(#${white})`}
      />

      <circle
        cx="159"
        cy="44"
        r="6"
        fill="#ffffff"
        opacity=".8"
      />
    </svg>
  );
}

// ==========================================
// HOLLY DECORATION
// ==========================================

function Holly() {
  return (
    <svg
      className="lb-xmas-holly"
      viewBox="0 0 120 65"
      aria-hidden="true"
    >
      <path
        d="M58 39 Q35 5 8 17 L20 27 L5 35 L24 39 L16 50 Q40 54 58 39"
        fill="#286b32"
      />

      <path
        d="M62 39 Q85 5 112 17 L100 27 L115 35 L96 39 L104 50 Q80 54 62 39"
        fill="#397c32"
      />

      <path
        d="M17 24 L57 39 M103 24 L63 39"
        stroke="#82a45c"
        strokeWidth="1.5"
        fill="none"
      />

      <circle cx="50" cy="43" r="10" fill="#bb1018" />
      <circle cx="70" cy="43" r="10" fill="#d51c22" />
      <circle cx="60" cy="54" r="10" fill="#ed292d" />

      <circle cx="47" cy="39" r="3" fill="#ff8b80" />
      <circle cx="67" cy="39" r="3" fill="#ff8b80" />
      <circle cx="57" cy="50" r="3" fill="#ff8b80" />
    </svg>
  );
}

// ==========================================
// SNOWFALL
// ==========================================

function Snowfall() {
  return (
    <div className="lb-xmas-snow" aria-hidden="true">
      {Array.from(
        { length: CONFIG.snowCount },
        (_, i) => (
          <span
            key={i}
            className="lb-xmas-snowflake"
            style={{
              "--x": `${(i * 37.37) % 100}%`,
              "--size": `${2 + (i % 5)}px`,
              "--duration": `${10 + (i % 9)}s`,
              "--delay": `${-i * 1.37}s`,
              "--drift": `${
                (i % 2 ? -1 : 1) * (20 + i % 35)
              }px`,
              "--alpha": 0.3 + (i % 5) * 0.13,
            }}
          />
        )
      )}
    </div>
  );
}

// ==========================================
// GOLDEN LIGHTS
// ==========================================

const LIGHTS = [
  [84, 21],
  [84, 30],
  [80, 39],
  [88, 44],
  [79, 50],
  [90, 56],
  [84, 64],
  [94, 73],
  [75, 71],
  [64, 75],
  [51, 80],
  [36, 88],
  [67, 87],
  [85, 82],
];

function GoldenLights() {
  return (
    <div className="lb-xmas-lights" aria-hidden="true">
      {LIGHTS.map(([x, y], i) => (
        <span
          key={i}
          className="lb-xmas-light"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            "--size": `${7 + (i % 4) * 3}px`,
            "--delay": `${-i * 0.53}s`,
            "--duration": `${2.8 + (i % 4) * 0.6}s`,
          }}
        />
      ))}
    </div>
  );
}

// Floating golden dust along the staircase.
function GoldenDust() {
  return (
    <div className="lb-xmas-dust" aria-hidden="true">
      {Array.from({ length: CONFIG.goldDustCount }, (_, i) => (
        <span key={i} style={{
          left: `${22 + (i * 17.31) % 65}%`,
          top: `${88 - ((i * 17.31) % 65) * 0.65}%`,
          "--dust-size": `${2 + i % 4}px`,
          "--dust-delay": `${-i * 0.73}s`,
          "--dust-duration": `${5 + i % 5}s`,
          "--dust-drift": `${i % 2 ? -22 : 22}px`,
        }} />
      ))}
    </div>
  );
}

// ==========================================
// MAIN CHRISTMAS BANNER
// ==========================================

export default function ChristmasBanner({
  fallback = null,
}) {
  const [active, setActive] = useState(
    CONFIG.enabled && CONFIG.previewMode
  );

  const [animationReady, setAnimationReady] =
    useState(false);

  // ========================================
  // CHECK CHRISTMAS CELEBRATION STATUS
  // ========================================

  useEffect(() => {
    const update = () => {
      setActive(isChristmasActive());
    };

    update();

    const timer = window.setInterval(update, 60000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  // ========================================
  // WAIT FOR LOGO ANIMATION
  // ========================================

  useEffect(() => {
    setAnimationReady(false);

    if (!active) return;

    const animationTimer = window.setTimeout(() => {
      setAnimationReady(true);
    }, CONFIG.animationDelay);

    return () => {
      window.clearTimeout(animationTimer);
    };
  }, [active]);

  // ========================================
  // SHOW NORMAL HERO WHEN CHRISTMAS IS OFF
  // ========================================

  if (!active) return fallback;

  return (
    <section
      className={`lb-xmas ${
        animationReady
          ? "lb-xmas-animation-ready"
          : "lb-xmas-animation-waiting"
      }`}
      aria-label="Liaison Bank Christmas celebration"
    >
      {/* TOP SLOGAN */}

      <div className="lb-xmas-slogan">
        <h2>HAQ SE BHADHO, BHADHO HAQ SE</h2>

        <svg
          className="lb-xmas-slogan-line"
          viewBox="0 0 1200 25"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M5 3 Q600 40 1195 3"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            pathLength="1"
          />
        </svg>
      </div>

      {/* MAIN BANNER GRID */}

      <div className="lb-xmas-layout">

        {/* LEFT CONTENT */}

        <div className="lb-xmas-content">
          <div className="lb-xmas-content-inner">

            <div className="lb-xmas-eyebrow">
              <span />
              SEASON OF TOGETHERNESS
              <span />
            </div>

            {/* CHRISTMAS HEADING */}

            <h1 className="lb-xmas-heading">
              <span className="lb-xmas-merry">
                MERRY
              </span>

              <span className="lb-xmas-title-wrap">
                <SantaHat />

                <span className="lb-xmas-title">
                  CHRISTMAS
                </span>
              </span>
            </h1>

            {/* GOLDEN UNDERLINE */}

            <svg
              className="lb-xmas-title-line"
              viewBox="0 0 600 40"
              aria-hidden="true"
            >
              <path
                d="M5 32 C160 -12 380 62 570 12"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                pathLength="1"
              />

              <path
                d="M570 0 L575 10 L586 15 L575 20 L570 31 L565 20 L554 15 L565 10 Z"
                fill="currentColor"
              />
            </svg>

            {/* HOLLY */}

            <div className="lb-xmas-holly-wrap">
              <Holly />
            </div>

            {/* CHRISTMAS MESSAGE */}

            <div className="lb-xmas-message">
              <p>
                Celebrating Togetherness.
                <br />
                Inspiring Growth.
              </p>

              <strong>
                Together We Rise. Together We Shine.
              </strong>
            </div>

            {/* DECORATIVE DIVIDER */}

            <div
              className="lb-xmas-divider"
              aria-hidden="true"
            >
              <span />
              <i>✦</i>
              <span />
            </div>

            <p className="lb-xmas-signature">
              Wishing you a season filled with joy,
              prosperity and new possibilities.
            </p>

          </div>
        </div>

        {/* RIGHT ARTWORK */}

        <div className="lb-xmas-artwork">
          <div className="lb-xmas-artwork-frame">

            <Image
              src={BANNER_IMAGE}
              alt="Business professionals climbing golden stairs together toward a Christmas tree"
              width={1648}
              height={928}
              priority
              unoptimized
              draggable={false}
              className="lb-xmas-image"
            />

            <div
              className="lb-xmas-star-glow"
              aria-hidden="true"
            />

            <GoldenLights />
            <GoldenDust />
            <div className="lb-xmas-artwork-shine" aria-hidden="true" />

          </div>
        </div>

      </div>

      {/* CONTINUOUS SNOWFALL */}

      <div className="lb-xmas-ambient" aria-hidden="true" />
      <Snowfall />

    </section>
  );
}
