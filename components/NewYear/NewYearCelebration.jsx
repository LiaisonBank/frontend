
"use client";

import { useEffect, useState } from "react";
import "./NewYearCelebration.scss";

// ============================================
// CELEBRATION CONFIGURATION
// ============================================

const CONFIG = {
  enabled: true,

  // Set true to preview the design immediately.
  previewMode: true,

  year: 2027,

  startDate: "2026-12-25T00:00:00+05:30",
  endDate: "2027-01-08T00:00:00+05:30",

  particleCount: 28,
};

function isCelebrationActive() {
  if (!CONFIG.enabled) return false;
  if (CONFIG.previewMode) return true;

  const now = Date.now();

  return (
    now >= new Date(CONFIG.startDate).getTime() &&
    now < new Date(CONFIG.endDate).getTime()
  );
}

// ============================================
// GOLDEN PARTICLES
// ============================================

function GoldenParticles() {
  return (
    <div className="lb-ny-particles" aria-hidden="true">
      {Array.from(
        { length: CONFIG.particleCount },
        (_, index) => {
          const size = 3 + ((index * 7) % 6);

          return (
            <span
              key={index}
              className={`lb-ny-particle ${
                index % 4 === 0
                  ? "lb-ny-particle-star"
                  : ""
              }`}
              style={{
                "--particle-left": `${(index * 37) % 100}%`,
                "--particle-size": `${size}px`,
                "--particle-duration": `${9 + (index % 8)}s`,
                "--particle-delay": `${-(index % 12)}s`,
                "--particle-drift": `${(index % 2 ? 1 : -1) * 65}px`,
              }}
            />
          );
        }
      )}
    </div>
  );
}

// ============================================
// FIREWORK ANIMATION
// ============================================

function Firework({ className = "", delay = 0 }) {
  return (
    <div
      className={`lb-ny-firework ${className}`}
      style={{ "--firework-delay": `${delay}s` }}
      aria-hidden="true"
    >
      {Array.from({ length: 16 }, (_, index) => (
        <span
          key={index}
          className="lb-ny-firework-ray"
          style={{
            "--ray-angle": `${index * 22.5}deg`,
            "--ray-distance": `${42 + (index % 3) * 12}px`,
          }}
        />
      ))}
    </div>
  );
}

// ============================================
// GLOBAL NEW YEAR CELEBRATION
// ============================================

export default function NewYearCelebration() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const updateCelebration = () => {
      const enabled = isCelebrationActive();

      setActive(enabled);

      document.documentElement.classList.toggle(
        "lb-new-year-active",
        enabled
      );
    };

    updateCelebration();

    const timer = window.setInterval(
      updateCelebration,
      60000
    );

    return () => {
      window.clearInterval(timer);

      document.documentElement.classList.remove(
        "lb-new-year-active"
      );
    };
  }, []);

  if (!active) return null;

  return (
    <>
      <div className="lb-ny-greeting">
        <div className="lb-ny-greeting-inner">
          <span
            className="lb-ny-greeting-star"
            aria-hidden="true"
          >
            ✦
          </span>

          <span className="lb-ny-greeting-title">
            Happy New Year {CONFIG.year}
          </span>

          <span
            className="lb-ny-greeting-divider"
            aria-hidden="true"
          />

          <span className="lb-ny-greeting-message">
            Celebrating New Beginnings. Building Greater
            Possibilities.
          </span>

          <span
            className="lb-ny-greeting-star"
            aria-hidden="true"
          >
            ✦
          </span>
        </div>
      </div>

      <GoldenParticles />

      <div
        className="lb-ny-viewport-border"
        aria-hidden="true"
      />
    </>
  );
}

// ============================================
// HERO SECTION DECORATION
// ============================================

export function NewYearHeroDecoration() {
  return (
    <div className="lb-ny-hero-decoration">
      <div className="lb-ny-hero-glow" />

      <Firework
        className="lb-ny-firework-left"
        delay={0}
      />

      <Firework
        className="lb-ny-firework-right"
        delay={1.5}
      />

      <Firework
        className="lb-ny-firework-small"
        delay={3}
      />

      <div className="lb-ny-hero-wish">
        <span className="lb-ny-hero-label">
          HAPPY NEW YEAR
        </span>

        <span className="lb-ny-hero-year">
          {CONFIG.year}
        </span>

        <span className="lb-ny-hero-line">
          <span />
          <b aria-hidden="true">✦</b>
          <span />
        </span>

        <span className="lb-ny-hero-message">
          Together Towards New Possibilities
        </span>
      </div>
    </div>
  );
}

// ============================================
// REUSABLE SECTION DECORATION
// ============================================

export function NewYearSectionDecoration({
  message = "",
  variant = "default",
}) {
  return (
    <>
      <div
        className={`lb-ny-section-decoration lb-ny-variant-${variant}`}
        aria-hidden="true"
      >
        <span className="lb-ny-corner lb-ny-corner-tl" />
        <span className="lb-ny-corner lb-ny-corner-tr" />
        <span className="lb-ny-corner lb-ny-corner-bl" />
        <span className="lb-ny-corner lb-ny-corner-br" />

        <span className="lb-ny-section-star lb-ny-star-one">
          ✧
        </span>

        <span className="lb-ny-section-star lb-ny-star-two">
          ✦
        </span>

        <span className="lb-ny-section-star lb-ny-star-three">
          ✧
        </span>

        <span className="lb-ny-section-star lb-ny-star-four">
          ✦
        </span>
      </div>

      {message && (
        <div className="lb-ny-section-message">
          <span aria-hidden="true">✦</span>
          <span>{message}</span>
          <span aria-hidden="true">✦</span>
        </div>
      )}
    </>
  );
}
