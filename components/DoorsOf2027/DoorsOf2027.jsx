"use client";

import { useState } from "react";
import "./DoorsOf2027.scss";

// Map your 6 sectors to real client stories
const SECTOR_DOORS = [
  {
    id: "construction",
    label: "Construction",
    icon: "M3 21h18M5 21V7l8-4 8 4v14M8 21v-9a2 2 0 0 1 4 0v9",
    rating: "5.0",
    quote:
      "We sincerely appreciate the excellent AMC services provided for the maintenance of our school and college building infrastructure. Their team has been highly professional and responsive.",
    author: "Nirmal Mata School",
    meta: "AMC · Campus Infrastructure",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: "M12 2a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z M12 14v8 M8 22h8",
    rating: "4.5",
    quote:
      "Getting our new clinic location ready was easy, but the local health and safety permits were a different story. They cleared all the paperwork without me having to lift a finger.",
    author: "Dr. Sunil S. Kowli",
    meta: "Health & Safety Permits",
  },
  {
    id: "food",
    label: "Food & Beverages",
    icon: "M7 3v7a2 2 0 0 0 4 0V3 M9 12v9 M16 3c-1 0-2 2-2 5s1 4 2 4v9",
    rating: "4.0",
    quote:
      "The restaurant licensing process was handled seamlessly from start to finish. Their expertise ensured all F&B approvals were obtained on time.",
    author: "Manoj",
    meta: "Kalyan · F&B Licensing",
  },
  {
    id: "hospitality",
    label: "Hospitality",
    icon: "M4 7h16v4a2 2 0 0 0 0 4v2H4v-2a2 2 0 0 0 0-4z M12 7v10",
    rating: "4.9",
    quote:
      "We were cutting it way too close with our event permits. They got all the PPL and IPRS licenses sorted while we focused on the setup. It saved us so much last-minute stress.",
    author: "Kazi",
    meta: "Khar · PPL / IPRS",
  },
  {
    id: "commercial",
    label: "Commercial",
    icon: "M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M18 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    rating: "4.4",
    quote:
      "We were struggling to navigate the BMC trade license requirements for our new salon. They handled all the government liaisoning seamlessly, allowing us to open on schedule.",
    author: "Mahesh",
    meta: "Vashi · Trade License",
  },
  {
    id: "industrial",
    label: "Industrial",
    icon: "M2 20h20M4 20V10l8-6 8 6v10 M9 20v-6h6v6",
    rating: "4.2",
    quote:
      "Getting our Signage License and registration was the only thing delaying our store launch. They handled the entire process with the local authorities perfectly.",
    author: "Arjun Gawade",
    meta: "Malad East · Signage License",
  },
];

const DoorsOf2027 = () => {
  const [flippedId, setFlippedId] = useState(null);

  const toggle = (id) => setFlippedId((cur) => (cur === id ? null : id));

  return (
    <div className="doors-grid">
      {SECTOR_DOORS.map((d) => {
        const isFlipped = flippedId === d.id;
        return (
          <div
            key={d.id}
            className={`door-card ${isFlipped ? "is-flipped" : ""}`}
            onClick={() => toggle(d.id)}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
          >
            <div className="door-inner">
              {/* FRONT: Your existing clean card style + door handle */}
              <div className="door-front">
                <div className="door-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={d.icon} />
                  </svg>
                </div>
                <span className="door-label">{d.label}</span>
                <span className="door-handle" />
              </div>

              {/* BACK: Warm light, firework, story */}
              <div className="door-back">
                <span className="door-light" />
                {isFlipped && (
                  <span className="door-firework" aria-hidden="true">
                    {[...Array(8)].map((_, i) => (
                      <i key={i} style={{ "--a": `${i * 45}deg` }} />
                    ))}
                  </span>
                )}
                <div className="door-story">
                  <div className="door-rating">
                    <span className="stars">★★★★★</span>
                    <span className="score">{d.rating}</span>
                  </div>
                  <p className="door-quote">"{d.quote}"</p>
                  <div className="door-author">
                    <strong>{d.author}</strong>
                    <span>{d.meta}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DoorsOf2027;
