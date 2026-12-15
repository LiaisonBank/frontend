"use client";

import { useEffect, useState } from "react";
import {
  CHRISTMAS_CONFIG,
  isChristmasActive,
} from "./ChristmasConfig";

import "./ChristmasTheme.scss";

export default function ChristmasTheme({ children }) {
  const [active, setActive] = useState(
    CHRISTMAS_CONFIG.enabled &&
      CHRISTMAS_CONFIG.previewMode
  );

  useEffect(() => {
    const update = () => {
      setActive(isChristmasActive());
    };

    update();

    const timer = window.setInterval(update, 60000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className={`lb-home-theme ${
        active ? "lb-home-christmas" : ""
      }`}
    >
      {active && (
        <div
          className="lb-home-atmosphere"
          aria-hidden="true"
        >
          <div className="lb-home-background-image" />

          <div className="lb-home-background-overlay" />

          <div className="lb-home-glow lb-home-glow-one" />

          <div className="lb-home-glow lb-home-glow-two" />

          {Array.from({ length: 30 }, (_, i) => (
            <i
              key={i}
              className="lb-home-particle"
              style={{
                "--x": `${(i * 37.7) % 100}%`,
                "--y": `${(i * 23.9) % 100}%`,
                "--size": `${3 + (i % 5)}px`,
                "--duration": `${12 + (i % 9)}s`,
                "--delay": `${-i * 1.1}s`,
                "--drift": `${i % 2 ? 24 : -24}px`,
              }}
            />
          ))}
        </div>
      )}

      <div className="lb-home-page-content">
        {children}
      </div>
    </div>
  );
}