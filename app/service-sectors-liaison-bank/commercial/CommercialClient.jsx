"use client";

import Link from "next/link";
import Image from "next/image";
import "./Commercial.scss";

export default function CommercialClient({
  properties,
  services,
  processSteps,
  whyPoints,
  faqs,
}) {
  return (
    <div className="commercialPage">
      {/* BREADCRUMB */}
      <nav className="comBreadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/service-sectors-liaison-bank">Industries We Serve</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Commercial Sector</span>
      </nav>

      {/* HERO */}
      <section className="comHero">
        {/* Banner image background */}
        <div className="comHeroBanner">
          <Image
            src="/images/sectors/commercialBanner.png"
            alt="Commercial office buildings and business establishments in Mumbai supported by Liaison Bank"
            fill
            priority
            sizes="100vw"
            className="comHeroBannerImg"
          />
        </div>

        {/* Pattern layer */}
        <div className="comHeroPattern" />

        <div className="comHeroContainer">
          <span className="comHeroBadge">
            <span className="comBadgeDot" />
            COMMERCIAL SECTOR
          </span>

          <h1>
            Commercial Sector
            <span> Services in Mumbai and India</span>
          </h1>

          <p className="comHeroSub">
            Comprehensive Liaisoning, Licensing, PNG, Fire Safety, Electrical
            and AMC Solutions for Commercial Establishments in Mumbai and India.
          </p>

          <p className="comHeroDesc">
            Running a commercial establishment involves managing multiple
            permissions, licences, safety requirements, utility connections and
            property maintenance responsibilities. Liaison Bank provides
            integrated professional services to help businesses manage these
            requirements through one reliable service partner.
          </p>

          <p className="comHeroDesc">
            From government liaisoning and business licensing to PNG
            connections, fire safety, electrical services and annual
            maintenance, we simplify the coordination of essential commercial
            property requirements.
          </p>

          <div className="comHeroActions">
            <Link
              href="/contact-us-liaison-bank"
              className="comPrimaryButton"
            >
              Discuss Your Business Requirements <span>↗</span>
            </Link>
            <Link href="#commercial-services" className="comSecondaryButton">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="comAbout">
        <div className="comContainer">
          <span className="comEyebrow">
            <span />
            ABOUT OUR COMMERCIAL SERVICES
          </span>

          <h2>
            Complete Business and Property Solutions
            <span> Across Mumbai and India</span>
          </h2>

          <p>
            Every commercial establishment has different operational,
            documentation, infrastructure and safety requirements. Restaurants,
            hotels, hospitals, offices, retail outlets and other businesses need
            appropriate permissions, utility connections, safety arrangements
            and regular maintenance to operate efficiently.
          </p>
          <p>
            Liaison Bank provides integrated professional services designed to
            support commercial establishments at different stages of their
            business journey.
          </p>
          <p>
            Our services bring together liaisoning, licensing, Piped Natural Gas
            (PNG), fire and FAPA, electrical services and Annual Maintenance
            Contracts (AMC).
          </p>
          <p>
            Whether you are starting a new business, expanding an existing
            establishment, renovating a commercial property or managing an
            operational premises, we help coordinate the services required for
            your business.
          </p>
        </div>
      </section>

      {/* COMMERCIAL ESTABLISHMENTS WE SERVE */}
      <section className="comProperties">
        <div className="comContainer">
          <div className="comSectionHeader">
            <div>
              <span className="comEyebrow">
                <span />
                COMMERCIAL ESTABLISHMENTS WE SERVE
              </span>
              <h2>
                Professional Business Solutions for
                <span> Commercial Properties in Mumbai and India</span>
              </h2>
            </div>
            <p>
              We support different commercial industries with services tailored
              to their business operations, property requirements,
              infrastructure and applicable permissions.
            </p>
          </div>

          <div className="comPropertyGrid">
            {properties.map((property) => (
              <article className="comPropertyCard" key={property.id}>
                <span className="comPropertyNumber">{property.id}</span>
                <h3>{property.title}</h3>
                <p>{property.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR COMMERCIAL SERVICES */}
      <section className="comServices" id="commercial-services">
        <div className="comContainer">
          <div className="comSectionHeader">
            <div>
              <span className="comEyebrow">
                <span />
                OUR COMMERCIAL SERVICES
              </span>
              <h2>
                Integrated Business and Property Services
                <span> Across Mumbai and India</span>
              </h2>
            </div>
            <p>
              Liaison Bank brings multiple essential professional services
              together to support commercial establishments with documentation,
              approvals, utilities, safety and ongoing maintenance.
            </p>
          </div>

          <div className="comServiceList">
            {services.map((service) => (
              <article className="comServiceCard" key={service.id}>
                <div className="comServiceHeader">
                  <span className="comServiceNumber">{service.id}</span>
                  <h3>{service.title}</h3>
                </div>
                <p className="comServiceDesc">{service.description}</p>
                <ul className="comServiceItems">
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className="comCheck" aria-hidden="true">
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
      <section className="comProcess">
        <div className="comContainer">
          <div className="comSectionHeader">
            <div>
              <span className="comEyebrow">
                <span />
                HOW WE WORK
              </span>
              <h2>
                A Structured Approach to
                <span> Commercial Projects in Mumbai and India</span>
              </h2>
            </div>
          </div>

          <div className="comProcessGrid">
            {processSteps.map((step) => (
              <article className="comProcessCard" key={step.id}>
                <span className="comProcessNumber">{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="comWhy">
        <div className="comContainer">
          <div className="comSectionHeader">
            <div>
              <span className="comEyebrow">
                <span />
                WHY CHOOSE LIAISON BANK
              </span>
              <h2>
                One Professional Partner for Multiple
                <span> Business Requirements in Mumbai and India</span>
              </h2>
            </div>
          </div>

          <div className="comWhyGrid">
            {whyPoints.map((point) => (
              <article className="comWhyCard" key={point.id}>
                <span className="comWhyNumber">{point.id}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="comFAQ">
        <div className="comContainer">
          <div className="comFaqHeading">
            <span className="comEyebrow">
              <span />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2>
              Questions About
              <span> Commercial Services</span>
            </h2>
          </div>

          <div className="comFaqGrid">
            {faqs.map((faq, index) => (
              <article className="comFaqItem" key={faq.question}>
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
      <section className="comCTA">
        <div className="comCtaContent">
          <span>LET'S WORK TOGETHER</span>
          <h2>
            Focus on Your Business.
            <br />
            Let Us Coordinate Your Requirements.
          </h2>
          <p>
            From business liaisoning and licensing to PNG connections, fire
            safety, electrical services and ongoing maintenance, Liaison Bank
            brings essential professional services together to simplify
            commercial property and business requirements. Let us help you
            coordinate your business requirements with a structured and
            professional approach.
          </p>
          <div className="comCtaActions">
            <Link
              href="/contact-us-liaison-bank"
              className="comCtaButton"
            >
              Discuss Your Business Requirements <span>↗</span>
            </Link>
            <Link
              href="/contact-us-liaison-bank"
              className="comCtaSecondaryButton"
            >
              Contact Liaison Bank
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}