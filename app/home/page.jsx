
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import useBodyClass from "@/components/useBodyClass";
import devaImg from "@/assets/images/ceoImg1.webp";
import ClientScroller from "@/components/ClientScroller/ClientScroller";
import useFancybox from "@/components/useFancybox";
import TestimonialSlider from "@/components/Testimonals/TestimonialSlider";
import CertificateGallery from "@/components/awards/page";
import FAQAccordion from "@/components/Faqs/FAQAccordion";
import OurServices from "@/components/OurServices/page";
import HeroSlogan from "@/components/NewYear/heroNewYear";

import "@/components/NewYear/NewYearHome.scss";

// ============================================
// CEO QUOTES
// ============================================

const quotes = [
  {
    text: "We believe every business deserves the freedom to grow without being held back by complexity. Our role is to bring the right expertise, guidance, and solutions to every challenge, so businesses can focus on their vision, strengthen their foundations, and move forward with confidence.",
    author: "Mahadev Biradar",
    title: "Founder & CEO, Liaison Bank",
  },
  {
    text: "Our clients are at the heart of everything we do. We don't just provide services; we build lasting relationships based on trust, transparency, and a genuine commitment to their success. When our clients succeed, we succeed.",
    author: "Mahadev Biradar",
    title: "Founder & CEO, Liaison Bank",
  },
  {
    text: "Leadership is not about having all the answers. It's about creating an environment where people feel empowered to find solutions, take ownership, and grow together. A true leader builds trust, inspires confidence, and leads by example.",
    author: "Mahadev Biradar",
    title: "Founder & CEO, Liaison Bank",
  },
];

// ============================================
// HOME PAGE
// ============================================

const Home = () => {
  const isClientRef = useRef(false);

  const [currentQuote, setCurrentQuote] = useState(0);
  const [showRandomQuote, setShowRandomQuote] = useState(false);

  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useBodyClass("home");

  const fancyboxRef = useFancybox({
    Thumbs: false,
  });

  // ============================================
  // RANDOM CEO QUOTE
  // ============================================

  useEffect(() => {
    if (!isClientRef.current) {
      isClientRef.current = true;

      const randomIndex = Math.floor(
        Math.random() * quotes.length
      );

      setCurrentQuote(randomIndex);
      setShowRandomQuote(true);
    }
  }, []);

  // ============================================
  // CEO SECTION SCROLL ANIMATION
  // ============================================

  useEffect(() => {
    let hasTriggered = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setIsVisible(true);
          hasTriggered = true;
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <>
      {/* ========================================
          HERO BANNER — UNCHANGED
      ======================================== */}

      <div className="hero-section page-header">
        <div className="inner-header">
          <HeroSlogan />
        </div>
      </div>

      {/* ========================================
          CEO MESSAGE SECTION
      ======================================== */}

      <section
        ref={sectionRef}
        className={`ceo-message-full lb-ny-section lb-ny-ceo ${
          isVisible ? "in-view" : ""
        }`}
      >
        <div className="ceo-full-container">
          <div className="ceo-full-grid">

            {/* CEO IMAGE */}

            <div className="ceo-full-left">
              <div className="ceo-full-image-wrapper">
                <Image
                  src={devaImg}
                  width={700}
                  height={700}
                  alt="Mahadev Biradar - Founder & CEO"
                  className="ceo-full-image"
                  priority
                />
              </div>
            </div>

            {/* CEO MESSAGE */}

            <div className="ceo-full-right">
              <div className="ceo-full-content">

                <div className="ceo-full-name-wrapper">
                  <h2 className="ceo-full-name">
                    Mahadev Biradar
                  </h2>

                  <p className="ceo-full-title">
                    Founder &amp; CEO
                  </p>
                </div>

                <div className="ceo-full-quote-container">
                  {quotes.map((quote, index) => {
                    const isActive = showRandomQuote
                      ? index === currentQuote
                      : index === 0;

                    return (
                      <div
                        key={index}
                        className={`ceo-full-quote-item ${
                          isActive ? "active" : ""
                        }`}
                      >
                        <div className="ceo-full-quote-text">

                          <div className="quote-decoration-top">
                            <span className="quote-symbol">
                              “
                            </span>

                            <span className="quote-line quote-line-horizontal" />
                            <span className="quote-line quote-line-vertical" />
                          </div>

                          <p className="ceo-full-quote-paragraph">
                            {quote.text}
                          </p>

                          <div className="quote-decoration-bottom">
                            <span className="quote-line quote-line-horizontal" />
                            <span className="quote-line quote-line-vertical" />

                            <span className="quote-symbol">
                              ”
                            </span>
                          </div>
                        </div>

                        <div className="ceo-full-view-profile">
                          <Link
                            href="/ceo-profile"
                            className="ceo-full-profile-link"
                          >
                            <span>View Profile</span>

                            <svg
                              className="ceo-full-profile-icon"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                              />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          LIAISONING AND LICENSING
      ======================================== */}

      <section className="ourservices lb-ny-section lb-ny-services">
        <div className="mx-auto py-5 service-list lb-ny-section-inner">

          <div className="section-title">
            <h3>Liaisoning and Licensing</h3>

            <h5>
              We bring our services to multiple sectors and
              create customised solutions for diverse set
              of business needs.
            </h5>
          </div>

          <div className="mx-auto lb-ny-component lb-ny-services-component">
            <OurServices />
          </div>

        </div>
      </section>

      {/* ========================================
          AWARDS & CERTIFICATIONS
      ======================================== */}

      <section className="awardscertification px-0 lb-ny-section lb-ny-awards">
        <div className="container-fluid mx-auto py-5 px-0 lb-ny-section-inner">

          <div className="section-title">
            <h3>Awards &amp; Certifications</h3>
          </div>

          <div
            ref={fancyboxRef}
            className="d-flex align-items-center px-0 mx-0 lb-ny-component lb-ny-awards-component"
          >
            <CertificateGallery />
          </div>

        </div>
      </section>

      {/* ========================================
          OUR CLIENTS
      ======================================== */}

      <section className="ourclients lb-ny-section lb-ny-clients">
        <div className="container-fluid mx-auto px-0 pt-5 pb-4 bg-white lb-ny-section-inner">

          <div className="section-title pb-3">
            <h3>Our Clients</h3>
          </div>

          <div className="lb-ny-component lb-ny-clients-component">
            <ClientScroller />
          </div>

        </div>
      </section>

      {/* ========================================
          CLIENT TESTIMONIALS
      ======================================== */}

      <section className="clientfeedback pb-5 lb-ny-section lb-ny-feedback">
        <div className="container-fluid mx-auto px-0 bg-white lb-ny-section-inner">

          <div className="section-title pt-3">
            <h3>What Clients Say</h3>
          </div>

          <div className="lb-ny-component lb-ny-feedback-component">
            <TestimonialSlider />
          </div>

        </div>
      </section>

      {/* ========================================
          FREQUENTLY ASKED QUESTIONS
      ======================================== */}

      <section className="faqs lb-ny-section lb-ny-faqs">
        <div className="container-fluid mx-auto py-4 bg-white lb-ny-section-inner">

          <div className="section-title">
            <h3>Frequently ask Questions</h3>
          </div>

          <div className="lb-ny-component lb-ny-faqs-component">
            <FAQAccordion />
          </div>

        </div>
      </section>
    </>
  );
};

export default Home;
