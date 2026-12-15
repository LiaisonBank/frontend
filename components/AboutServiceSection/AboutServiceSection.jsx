"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./AboutServiceSection.scss";

/**
 * Editorial service directory for Liaison Bank.
 * Pass the existing `services` array; service copy and routes remain data-driven.
 * Service with id === 7 is rendered as the expanded Property Acquisition row.
 */
export default function ServicesSection({ services = [] }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const propertyService = services.find((service) => service.id === 7);
  const regularServices = services.filter((service) => service.id !== 7);

  return (
    <section
      ref={sectionRef}
      className={`services-section ${isVisible ? "is-visible" : ""}`}
      aria-labelledby="services-section-title"
    >
      <div className="container services-section__container">
        {/* <header className="services-section__header">
          <div className="services-section__heading-wrap">
            <span
              className="services-section__heading-mark"
              aria-hidden="true"
            />
            <h2 className="services-section__title" id="services-section-title">
              What We Offer
            </h2>
          </div>

          <div className="services-section__header-index" aria-hidden="true">
            <span>01</span>
            <span className="services-section__header-index-line" />
            <span>
              {String(
                regularServices.length + (propertyService ? 1 : 0),
              ).padStart(2, "0")}
            </span>
          </div>
        </header> */}

        <div className="services-directory">
          {regularServices.map((service, index) => {
            const Icon = service.icon;
            const number = String(index + 1).padStart(2, "0");

            return (
              <Link
                href={service.href}
                className="service-entry"
                key={service.id}
                style={{ "--service-delay": `${index * 85}ms` }}
                aria-label={`${service.title} — View Details`}
              >
                <span className="service-entry__number" aria-hidden="true">
                  {number}
                </span>

                <span className="service-entry__icon" aria-hidden="true">
                  {Icon ? <Icon size={27} strokeWidth={1.65} /> : null}
                </span>

                <span className="service-entry__content">
                  <span className="service-entry__title">{service.title}</span>
                  <span className="service-entry__description">
                    {service.description}
                  </span>
                </span>

                <span className="service-entry__action" aria-hidden="true">
                  <span>View Details</span>
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            );
          })}

          {propertyService &&
            (() => {
              const Icon = propertyService.icon;

              return (
                <article
                  className="service-entry service-entry--property"
                  key={propertyService.id}
                  style={{
                    "--service-delay": `${regularServices.length * 85}ms`,
                  }}
                >
                  {/* Service Number */}
                  <span className="service-entry__number" aria-hidden="true">
                    {String(regularServices.length + 1).padStart(2, "0")}
                  </span>

                  {/* Service Icon */}
                  <span className="service-entry__icon" aria-hidden="true">
                    {Icon ? <Icon size={27} strokeWidth={1.65} /> : null}
                  </span>

                  {/* Service Content */}
                  <div className="service-entry__content">
                    <h3 className="service-entry__title">
                      {propertyService.title}
                    </h3>

                    <p className="service-entry__description">
                      {propertyService.description}
                    </p>

                    {/* Compact Inline Opportunities */}
                    {Array.isArray(propertyService.propertyPortfolio) &&
                      propertyService.propertyPortfolio.length > 0 && (
                        <div className="property-opportunities">
                          <h4 className="property-opportunities__title">
                            Property Opportunities We Handle
                          </h4>

                          <div className="property-opportunities__tags">
                            {propertyService.propertyPortfolio.map(
                              (item, index) => (
                                <span
                                  className="property-opportunities__tag"
                                  key={`${propertyService.id}-portfolio-${index}`}
                                >
                                  {item}
                                </span>
                              ),
                            )}
                          </div>
                        </div>
                      )}
                  </div>
                </article>
              );
            })()}
        </div>

        {/* <div className="services-section__closing-rule" aria-hidden="true">
          <span />
        </div> */}
      </div>
    </section>
  );
}
