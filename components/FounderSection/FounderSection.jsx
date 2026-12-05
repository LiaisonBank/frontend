"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import defaultFounderPortrait from "@/assets/images/finalCeoPage.png";
import "./FounderSection.scss";

const DEFAULT_FOUNDER_QUOTE =
  "Our clients are at the heart of everything we do. We don't just provide services; we build lasting relationships based on trust, transparency, and a genuine commitment to their success. When our clients succeed, we succeed.";

function ArrowIcon({ direction = "right" }) {
  const isLeft = direction === "left";

  return (
    <svg
      className="founder-section__arrow-icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {isLeft ? (
        <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
      ) : (
        <path d="M5 12h14m0 0-6-6m6 6-6 6" />
      )}
    </svg>
  );
}

/**
 * Homepage founder section.
 *
 * `quotes` accepts strings or objects shaped like { text: string }.
 * Pass the existing homepage portrait through `portrait` to preserve the
 * exact image already used in the home page founder section.
 */
export default function FounderSection({
  portrait = defaultFounderPortrait,
  quotes = [DEFAULT_FOUNDER_QUOTE],
  profileHref = "/ceo-profile",
}) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const quoteItems = useMemo(() => {
    const incoming = Array.isArray(quotes) ? quotes : [];
    const normalized = incoming
      .map((quote) => (typeof quote === "string" ? quote : quote?.text))
      .filter((quote) => typeof quote === "string" && quote.trim().length > 0);

    return normalized.length ? normalized : [DEFAULT_FOUNDER_QUOTE];
  }, [quotes]);

  const currentIndex = activeIndex % quoteItems.length;
  const activeQuote = quoteItems[currentIndex];
  const hasMultipleQuotes = quoteItems.length > 1;
  const progress = ((currentIndex + 1) / quoteItems.length) * 100;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    setMotionReady(true);

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const changeQuote = (step) => {
    setActiveIndex((current) => {
      const safeCurrent = current % quoteItems.length;
      return (safeCurrent + step + quoteItems.length) % quoteItems.length;
    });
  };

  return (
    <section
      ref={sectionRef}
      className={`founder-section${motionReady ? " founder-section--motion-ready" : ""}${
        isVisible ? " founder-section--visible" : ""
      }`}
      aria-labelledby="founder-section-title"
    >
      <div className="founder-section__atmosphere" aria-hidden="true">
        <span className="founder-section__wash founder-section__wash--warm" />
        <span className="founder-section__wash founder-section__wash--cool" />
        <span className="founder-section__transition-line" />
      </div>

      <div className="founder-section__inner">
        <div className="founder-section__grid">
          {/* Portrait: deliberately editorial, not a second floating card. */}
          <div className="founder-section__visual">
            <span
              className="founder-section__visual-orbit"
              aria-hidden="true"
            />
            <span
              className="founder-section__visual-accent"
              aria-hidden="true"
            />

            <div className="founder-section__portrait-frame">
              <Image
                src={portrait}
                width={900}
                height={1100}
                alt="Mahadev Biradar - Founder & CEO"
                className="founder-section__portrait-image"
                priority
                sizes="(max-width: 760px) 82vw, (max-width: 1100px) 44vw, 540px"
              />
              <span
                className="founder-section__portrait-shade"
                aria-hidden="true"
              />
            </div>

            <span className="founder-section__visual-index" aria-hidden="true">
              <span className="founder-section__visual-index-line" />
              01
            </span>
          </div>

          {/* Founder identity and message */}
          <div className="founder-section__content">
            {/* <header className="founder-section__identity">
              <p className="founder-section__eyebrow">
                <span
                  className="founder-section__eyebrow-dot"
                  aria-hidden="true"
                />
                Founder &amp; CEO
              </p>

              <h2 id="founder-section-title" className="founder-section__name">
                Mahadev Biradar
              </h2>

              <span
                className="founder-section__identity-rule"
                aria-hidden="true"
              />
            </header> */}

            <div className="founder-section__quote-stage">
              <span className="founder-section__quote-mark" aria-hidden="true">
                “
              </span>

              <blockquote
                key={currentIndex}
                className="founder-section__quote"
                aria-live="polite"
                aria-atomic="true"
              >
                {activeQuote}
              </blockquote>

              <div className="founder-section__quote-footer">
                <div className="founder-section__quote-progress-wrap">
                  <span
                    className="founder-section__quote-counter"
                    aria-label={`Quote ${currentIndex + 1} of ${quoteItems.length}`}
                  >
                    <span>{String(currentIndex + 1).padStart(2, "0")}</span>
                    <span className="founder-section__counter-divider">/</span>
                    {String(quoteItems.length).padStart(2, "0")}
                  </span>
                  <span
                    className="founder-section__quote-progress"
                    aria-hidden="true"
                  >
                    <span style={{ width: `${progress}%` }} />
                  </span>
                </div>

                {hasMultipleQuotes && (
                  <div
                    className="founder-section__quote-controls"
                    aria-label="Quote navigation"
                  >
                    <button
                      type="button"
                      className="founder-section__quote-control"
                      onClick={() => changeQuote(-1)}
                      aria-label="Previous quote"
                    >
                      <ArrowIcon direction="left" />
                    </button>
                    <button
                      type="button"
                      className="founder-section__quote-control"
                      onClick={() => changeQuote(1)}
                      aria-label="Next quote"
                    >
                      <ArrowIcon />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="founder-section__action-row">
              <Link
                href={profileHref}
                className="founder-section__profile-link"
              >
                <span>View Profile</span>
                <span className="founder-section__profile-arrow">
                  <ArrowIcon />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
