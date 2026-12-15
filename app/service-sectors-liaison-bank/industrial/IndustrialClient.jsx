"use client";

import Link from "next/link";
import Image from "next/image";
import "./Industrial.scss";

export default function IndustrialClient({
  properties,
  services,
  processSteps,
  whyPoints,
  faqs,
}) {
  return (
    <div className="industrialPage">
      {/* BREADCRUMB */}
      <nav className="indBreadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/service-sectors-liaison-bank">Industries We Serve</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Industrial Sector</span>
      </nav>

      {/* HERO */}
      <section className="indHero">
        {/* Banner image background */}
        <div className="indHeroBanner">
          <Image
            src="/images/sectors/industryBanner.png"
            alt="Industrial manufacturing facility in Mumbai supported by Liaison Bank"
            fill
            priority
            sizes="100vw"
            className="indHeroBannerImg"
          />
        </div>

        {/* Pattern layer */}
        <div className="indHeroPattern" />

        <div className="indHeroContainer">
          <span className="indHeroBadge">
            <span className="indBadgeDot" />
            INDUSTRIAL SECTOR
          </span>

          <h1>
            Industrial Sector
            <span> Services in Mumbai and India</span>
          </h1>

          <p className="indHeroSub">
            Comprehensive Liaisoning, Licensing, PNG, Fire Safety, Electrical
            and AMC Solutions for Industrial Establishments in Mumbai and India.
          </p>

          <p className="indHeroDesc">
            Industrial operations require proper approvals, regulatory
            permissions, utility coordination, safety arrangements and reliable
            maintenance support. Liaison Bank provides integrated professional
            services to help industrial establishments manage these
            requirements efficiently.
          </p>

          <p className="indHeroDesc">
            From government liaisoning and industrial licensing to PNG
            connections, fire protection, electrical services and annual
            maintenance, we bring multiple essential services together under
            one service partner.
          </p>

          <div className="indHeroActions">
            <Link
              href="/contact-us-liaison-bank"
              className="indPrimaryButton"
            >
              Discuss Your Industrial Requirements <span>↗</span>
            </Link>
            <Link href="#industrial-services" className="indSecondaryButton">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="indAbout">
        <div className="indContainer">
          <span className="indEyebrow">
            <span />
            ABOUT OUR INDUSTRIAL SERVICES
          </span>

          <h2>
            Complete Industrial Property and Operational Support
            <span> Across Mumbai and India</span>
          </h2>

          <p>
            Managing an industrial establishment involves several
            responsibilities, including government approvals, licensing,
            infrastructure development, utility connections, fire safety and
            ongoing maintenance.
          </p>
          <p>
            Liaison Bank provides professional service solutions designed to
            support factories, manufacturing units, industrial facilities,
            warehouses and other industrial establishments.
          </p>
          <p>
            Our integrated approach combines liaisoning, licensing, PNG, fire
            and FAPA, electrical services and AMC to simplify coordination
            across different project and operational requirements.
          </p>
          <p>
            Whether you are establishing a new industrial facility, expanding
            an existing unit or managing an operational premises, we help
            coordinate the services required at different stages of your
            industrial journey.
          </p>
        </div>
      </section>

      {/* INDUSTRIAL PROPERTIES WE SERVE */}
      <section className="indProperties">
        <div className="indContainer">
          <div className="indSectionHeader">
            <div>
              <span className="indEyebrow">
                <span />
                INDUSTRIAL PROPERTIES WE SERVE
              </span>
              <h2>
                Professional Solutions for Different
                <span> Industrial Establishments in Mumbai and India</span>
              </h2>
            </div>
            <p>
              We support a wide range of industrial sectors with services
              tailored to their infrastructure, documentation, utility, safety
              and maintenance requirements.
            </p>
          </div>

          <div className="indPropertyGrid">
            {properties.map((property) => (
              <article className="indPropertyCard" key={property.id}>
                <span className="indPropertyNumber">{property.id}</span>
                <h3>{property.title}</h3>
                <p>{property.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR INDUSTRIAL SERVICES */}
      <section className="indServices" id="industrial-services">
        <div className="indContainer">
          <div className="indSectionHeader">
            <div>
              <span className="indEyebrow">
                <span />
                OUR INDUSTRIAL SERVICES
              </span>
              <h2>
                Integrated Industrial Solutions
                <span> Across Mumbai and India</span>
              </h2>
            </div>
            <p>
              Liaison Bank brings together essential professional services to
              support industrial establishments through documentation,
              permissions, infrastructure coordination, safety and ongoing
              maintenance.
            </p>
          </div>

          <div className="indServiceList">
            {services.map((service) => (
              <article className="indServiceCard" key={service.id}>
                <div className="indServiceHeader">
                  <span className="indServiceNumber">{service.id}</span>
                  <h3>{service.title}</h3>
                </div>
                <p className="indServiceDesc">{service.description}</p>
                <ul className="indServiceItems">
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className="indCheck" aria-hidden="true">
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
      <section className="indProcess">
        <div className="indContainer">
          <div className="indSectionHeader">
            <div>
              <span className="indEyebrow">
                <span />
                HOW WE WORK
              </span>
              <h2>
                A Structured Approach to
                <span> Industrial Projects in Mumbai and India</span>
              </h2>
            </div>
          </div>

          <div className="indProcessGrid">
            {processSteps.map((step) => (
              <article className="indProcessCard" key={step.id}>
                <span className="indProcessNumber">{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="indWhy">
        <div className="indContainer">
          <div className="indSectionHeader">
            <div>
              <span className="indEyebrow">
                <span />
                WHY CHOOSE LIAISON BANK
              </span>
              <h2>
                One Professional Partner for Multiple
                <span> Industrial Requirements in Mumbai and India</span>
              </h2>
            </div>
          </div>

          <div className="indWhyGrid">
            {whyPoints.map((point) => (
              <article className="indWhyCard" key={point.id}>
                <span className="indWhyNumber">{point.id}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="indFAQ">
        <div className="indContainer">
          <div className="indFaqHeading">
            <span className="indEyebrow">
              <span />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2>
              Questions About
              <span> Industrial Services</span>
            </h2>
          </div>

          <div className="indFaqGrid">
            {faqs.map((faq, index) => (
              <article className="indFaqItem" key={faq.question}>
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
      <section className="indCTA">
        <div className="indCtaContent">
          <span>LET'S WORK TOGETHER</span>
          <h2>
            Power Your Industrial Operations
            <br />
            with the Right Service Partner
          </h2>
          <p>
            From industrial liaisoning and licensing to PNG connections, fire
            safety, electrical services and ongoing maintenance, Liaison Bank
            brings essential professional services together to simplify
            industrial property and operational requirements. Let us help
            coordinate your industrial requirements with a structured and
            professional approach.
          </p>
          <div className="indCtaActions">
            <Link
              href="/contact-us-liaison-bank"
              className="indCtaButton"
            >
              Discuss Your Industrial Requirements <span>↗</span>
            </Link>
            <Link
              href="/contact-us-liaison-bank"
              className="indCtaSecondaryButton"
            >
              Contact Liaison Bank
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}