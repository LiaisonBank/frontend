"use client";

import Link from "next/link";
import Image from "next/image";
import "./Residential.scss";

export default function ResidentialClient({
  properties,
  services,
  processSteps,
  whyPoints,
  faqs,
}) {
  return (
    <div className="residentialPage">
      {/* BREADCRUMB */}
      <nav className="resBreadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/service-sectors-liaison-bank">Industries We Serve</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Residential Sector</span>
      </nav>

      {/* HERO */}
      <section className="resHero">
        {/* Banner image background */}
        <div className="resHeroBanner">
          <Image
            src="/images/sectors/ResidentialBanner.png"
            alt="Residential buildings and housing societies in Mumbai and India served by Liaison Bank"
            fill
            priority
            sizes="100vw"
            className="resHeroBannerImg"
          />
        </div>

        {/* Pattern layer */}
        <div className="resHeroPattern" />

        <div className="resHeroContainer">
          <span className="resHeroBadge">
            <span className="resBadgeDot" />
            RESIDENTIAL SECTOR
          </span>

          <h1>
            Residential Sector
            <span> Services in Mumbai</span>
          </h1>

          <p className="resHeroSub">
            Comprehensive Liaisoning, Licensing, PNG, Fire Safety, Electrical
            and AMC Solutions for Residential Properties in Mumbai andIndia.
          </p>

          <p className="resHeroDesc">
            Managing a residential property involves multiple permissions,
            approvals, safety requirements, utility connections and ongoing
            maintenance responsibilities. Liaison Bank provides integrated
            professional services to simplify these requirements through one
            reliable service partner.
          </p>

          <p className="resHeroDesc">
            From property documentation and government liaisoning to fire
            safety, electrical services, PNG connections and annual maintenance,
            we help residential property owners and management teams manage
            their requirements efficiently.
          </p>

          <div className="resHeroActions">
            <Link
              href="/contact-us-liaison-bank"
              className="resPrimaryButton"
            >
              Discuss Your Requirements <span>↗</span>
            </Link>
            <Link href="#residential-services" className="resSecondaryButton">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="resAbout">
        <div className="resContainer">
          <span className="resEyebrow">
            <span />
            ABOUT OUR RESIDENTIAL SERVICES
          </span>

          <h2>
            Complete Property Solutions for
            <span> Residential Developments in Mumbai, India</span>
          </h2>

          <p>
            Residential properties require proper planning, documentation,
            permissions, safety arrangements and regular maintenance. Whether
            you manage an individual property, housing society, residential
            tower or large-scale development, coordinating multiple service
            providers can be challenging.
          </p>
          <p>
            Liaison Bank offers a comprehensive range of professional services
            designed to support residential property requirements throughout
            different stages of property development and management.
          </p>
          <p>
            Our integrated approach brings together liaisoning, licensing, PNG,
            fire safety, electrical services and AMC under one service partner,
            helping clients simplify coordination and manage their property
            requirements with greater confidence.
          </p>
        </div>
      </section>

      {/* PROPERTIES WE SERVE */}
      <section className="resProperties">
        <div className="resContainer">
          <div className="resSectionHeader">
            <div>
              <span className="resEyebrow">
                <span />
                RESIDENTIAL PROPERTIES WE SERVE
              </span>
              <h2>
                Professional Residential Services
                <span> Across Mumbai and India</span>
              </h2>
            </div>
            <p>
              We support different types of residential properties with services
              tailored to their requirements, property structure and operational
              needs.
            </p>
          </div>

          <div className="resPropertyGrid">
            {properties.map((property) => (
              <article className="resPropertyCard" key={property.id}>
                <span className="resPropertyNumber">{property.id}</span>
                <h3>{property.title}</h3>
                <p>{property.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR RESIDENTIAL SERVICES */}
      <section className="resServices" id="residential-services">
        <div className="resContainer">
          <div className="resSectionHeader">
            <div>
              <span className="resEyebrow">
                <span />
                OUR RESIDENTIAL SERVICES
              </span>
              <h2>
                Integrated Property Services
                <span> Across Mumbai and India</span>
              </h2>
            </div>
            <p>
              Liaison Bank brings multiple professional service categories
              together to support residential property requirements from
              documentation and approvals to safety, utilities and ongoing
              maintenance.
            </p>
          </div>

          <div className="resServiceList">
            {services.map((service) => (
              <article className="resServiceCard" key={service.id}>
                <div className="resServiceHeader">
                  <span className="resServiceNumber">{service.id}</span>
                  <h3>{service.title}</h3>
                </div>
                <p className="resServiceDesc">{service.description}</p>
                <ul className="resServiceItems">
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className="resCheck" aria-hidden="true">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="resProcess">
        <div className="resContainer">
          <div className="resSectionHeader">
            <div>
              <span className="resEyebrow">
                <span />
                HOW WE WORK
              </span>
              <h2>
                A Structured Process for
                <span> Residential Projects in Mumbai, India</span>
              </h2>
            </div>
          </div>

          <div className="resProcessGrid">
            {processSteps.map((step) => (
              <article className="resProcessCard" key={step.id}>
                <span className="resProcessNumber">{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="resWhy">
        <div className="resContainer">
          <div className="resSectionHeader">
            <div>
              <span className="resEyebrow">
                <span />
                WHY CHOOSE LIAISON BANK
              </span>
              <h2>
                One Professional Partner for
                <span> Multiple Residential Requirements in Mumbai and India</span>
              </h2>
            </div>
          </div>

          <div className="resWhyGrid">
            {whyPoints.map((point) => (
              <article className="resWhyCard" key={point.id}>
                <span className="resWhyNumber">{point.id}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="resFAQ">
        <div className="resContainer">
          <div className="resFaqHeading">
            <span className="resEyebrow">
              <span />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2>
              Questions About
              <span> Residential Services</span>
            </h2>
          </div>

          <div className="resFaqGrid">
            {faqs.map((faq, index) => (
              <article className="resFaqItem" key={faq.question}>
                <h3>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {faq.question}
                </h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="resCTA">
        <div className="resCtaContent">
          <span>LET'S WORK TOGETHER</span>
          <h2>
            Every Residential Requirement.
            <br />
            One Trusted Service Partner.
          </h2>
          <p>
            From property liaisoning and licensing to PNG connections, fire
            safety, electrical services and maintenance, Liaison Bank helps
            simplify residential property requirements through coordinated
            professional support.
          </p>
          <div className="resCtaActions">
            <Link
              href="/contact-us-liaison-bank"
              className="resCtaButton"
            >
              Discuss Your Requirements <span>↗</span>
            </Link>
            <Link
              href="/contact-us-liaison-bank"
              className="resCtaSecondaryButton"
            >
              Contact Liaison Bank
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}