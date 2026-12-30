"use client";

import { useState, useRef, useEffect } from "react";
import useBodyClass from "@/components/useBodyClass";
import OurClients from "@/components/OurClients/OurClients";
import CountUp from "@/hooks/Countup";
import Image from "next/image";

export default function ClientLiaisonbankPage() {
  useBodyClass("client");

  const childRef = useRef(null);
  const sectionRef = useRef(null);

  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // =========================================
  // Background Image Parallax
  // =========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let rafId = null;

    const updateParallax = () => {
      if (rafId !== null) return;

      rafId = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();

        // Subtle parallax movement
        const offset = rect.top * -0.12;

        section.style.setProperty("--parallax-y", `${offset}px`);

        rafId = null;
      });
    };

    updateParallax();

    window.addEventListener("scroll", updateParallax, {
      passive: true,
    });

    window.addEventListener("resize", updateParallax);

    return () => {
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // =========================================
  // Client Count
  // =========================================

  const handleClientCount = (total) => {
    setCount(total);
    setLoading(false);
    setError(null);
  };

  const handleClientError = (msg) => {
    setError(msg);
    setLoading(false);
  };

  return (
    <>
      {/* =====================================
          CLIENT HERO SECTION
      ====================================== */}

      <section ref={sectionRef} className="clients-hero-section">
        {/* Background Banner Image */}

        <div className="clients-hero-image">
          <Image
            src="/images/ourclientbanner.png"
            alt="Liaison Bank Clients"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="clients-banner-img"
          />
        </div>

        {/* Full Dark Overlay */}

        <div className="elementor-background-overlay"></div>

        {/* Hero Content */}

        <div className="hero-content motion-text text-center">
          <h1>
            Every Milestone We Achieve is a Reflection of our Clients Trust.
          </h1>

          {/* Client Statistics */}

          <div className="stats-grid d-none">
            <div className="stat-item">
              <CountUp end={count} className="total-value" />

              <span className="stat-label">Total Clients</span>
            </div>
          </div>

          {/* Error Message */}

          {error && (
            <div className="text-center text-danger mb-3">
              <small>⚠️ {error}</small>
            </div>
          )}
        </div>
      </section>

      {/* =====================================
          CLIENT GRID SECTION
      ====================================== */}

      <section className="py-5 container-fluid p-0 m-0 bg-white position-relative">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="section-title">
              {/* Optional section heading */}
            </div>

            <div className="client-section">
              <div className="row justify-content-center text-center">
                <div className="client-grid">
                  <OurClients
                    ref={childRef}
                    onCountChange={handleClientCount}
                    onError={handleClientError}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
