"use client";

import Link from "next/link";
import Image from "next/image";
import "./ServiceSectors.scss";

function SectorCard({ sector }) {
  return (
    <article className="sectorCard" id={sector.slug}>
      {/* Image Container - Flex item */}
      <div className="sectorImageWrapper">
        <div className="sectorImage">
          <Image
            src={sector.image}
            alt={sector.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="sectorPhoto"
            priority={sector.id === "01"}
          />
        </div>

        <span className="sectorNumber">{sector.id}</span>

        <div className="sectorImageOverlay">
          <span className="overlayEyebrow">INDUSTRIES WE SERVE</span>
          <h3 className="overlayTitle">{sector.title}</h3>
        </div>
      </div>

      {/* Content Container - Flex item */}
      <div className="sectorContent">
        <div className="sectorContentInner">
          <div className="sectorHeading">
            <div>
              <span className="sectorEyebrow">{sector.subtitle}</span>
              <h3>{sector.keyword}</h3>
            </div>
            <span className="sectorArrow" aria-hidden="true">
              ↗
            </span>
          </div>

          <p className="sectorDescription">{sector.description}</p>

          <div className="sectorDetails">
            <div className="sectorDetailColumn">
              <h4>Industries We Serve</h4>
              <ul>
                {sector.industries.map((industry) => (
                  <li key={industry}>
                    <span className="checkIcon" aria-hidden="true">✓</span>
                    {industry}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sectorDetailColumn serviceColumn">
              <h4>Our Services</h4>
              <ul>
                {sector.services.map((service) => (
                  <li key={service.name}>
                    <span className="checkIcon" aria-hidden="true">✓</span>
                    <Link href={service.link}>{service.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="sectorFooter">
          <Link
            href={sector.link}
            className="sectorButton"
            aria-label={`Explore Liaison Bank services for the ${sector.title}`}
          >
            Explore {sector.title}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ServiceSectorsClient({ sectors, faqs }) {
  return (
    <div className="serviceSectorsPage">
      {/* BREADCRUMB */}
      <nav className="sectorBreadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Industries We Serve</span>
      </nav>

      {/* HERO */}
      <section className="sectorHero">
        <div className="heroPattern" />
        <div className="heroContainer">
          <span className="heroBadge">
            <span className="badgeDot" />
            INDUSTRIES WE SERVE
          </span>

          <h1>
            Industry-Specific
            <span> Business Solutions in Mumbai</span>
          </h1>

          <p>
            Liaison Bank supports residential, commercial and industrial
            establishments with liaisoning, licensing, fire safety, PNG
            infrastructure, electrical and annual maintenance services.
          </p>

          <div className="heroActions">
            <Link href="#sectors" className="heroPrimaryButton">
              Explore Our Sectors <span>↗</span>
            </Link>
            <Link
              href="/contact-us-liaison-bank"
              className="heroSecondaryButton"
            >
              Request a Consultation
            </Link>
          </div>

          <div className="heroStats">
            <div>
              <strong>03</strong>
              <span>Core Sectors</span>
            </div>
            <div>
              <strong>08</strong>
              <span>Service Divisions</span>
            </div>
            <div>
              <strong>360°</strong>
              <span>Business Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sectorIntro">
        <div className="introContainer">
          <span className="introLabel">
            <span />
            INDUSTRY EXPERTISE IN MUMBAI
          </span>

          <h2>
            One Partner.
            <span> Multiple Industries.</span>
          </h2>

          <p>
            Every industry has unique operational and infrastructure
            requirements. Liaison Bank works with different establishments to
            coordinate documentation, licensing, approvals, infrastructure and
            maintenance-related service requirements. Our approach is focused
            on understanding each customer's needs and identifying relevant
            solutions.
          </p>
        </div>
      </section>

      {/* SECTOR CARDS */}
      <section
        className="sectorsSection"
        id="sectors"
        aria-labelledby="sectorsHeading"
      >
        <div className="sectionContainer">
          <div className="sectionHeader">
            <div>
              <span className="sectionEyebrow">OUR SECTORS</span>
              <h2 id="sectorsHeading">
                Industries We <span>Support</span>
              </h2>
            </div>

            <p>
              Explore our residential, commercial and industrial services
              designed around different business and property requirements.
            </p>
          </div>

          <div className="sectorGrid">
            {sectors.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE INTERNAL LINKS */}
      <section className="serviceLinksSection">
        <div className="sectionContainer">
          <span className="sectionEyebrow">OUR SERVICE DIVISIONS</span>
          <h2>
            Explore Our <span>Services</span>
          </h2>
          <p>
            Discover service solutions offered by Liaison Bank across different
            business and property requirements.
          </p>

          <div className="serviceLinksGrid">
            {[
              ["Liaisoning Services", "/our-services/liaisoning"],
              ["Licensing Services", "/our-services/licensing"],
              ["Fire & FAPA Services", "/our-services/fire"],
              ["PNG Infrastructure", "/our-services/png"],
              ["Electrical Services", "/our-services/electrical"],
              ["Annual Maintenance Contracts", "/amc"],
              ["Real Estate Services", "/our-services/real-estate"],
              ["Equipment Solutions", "/our-services/equipment-solutions"],
            ].map(([name, href]) => (
              <Link key={href} href={href} className="serviceLinkCard">
                <span>{name}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY LIAISON BANK */}
      <section className="sectorWhy">
        <div className="whyContainer">
          <div className="whyHeading">
            <span className="sectionEyebrow">THE LIAISON BANK ADVANTAGE</span>
            <h2>
              More Than Services.
              <span> A Business Partner.</span>
            </h2>
            <p>
              We bring different business service requirements together through
              a coordinated service approach.
            </p>
          </div>

          <div className="whyGrid">
            {[
              {
                icon: "01",
                title: "Industry Understanding",
                description:
                  "Solutions aligned with different industry and property requirements.",
              },
              {
                icon: "02",
                title: "Integrated Solutions",
                description:
                  "Multiple service requirements coordinated through one business partner.",
              },
              {
                icon: "03",
                title: "Dedicated Support",
                description:
                  "A team focused on communication, coordination and service delivery.",
              },
              {
                icon: "04",
                title: "Long-Term Partnership",
                description:
                  "Ongoing assistance for business requirements and maintenance needs.",
              },
            ].map((item) => (
              <article className="whyCard" key={item.icon}>
                <span>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sectorFAQ">
        <div className="sectionContainer">
          <div className="faqHeading">
            <span className="sectionEyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2>
              Questions About <span>Our Sectors</span>
            </h2>
          </div>

          <div className="faqGrid">
            {faqs.map((faq, index) => (
              <article className="faqItem" key={faq.question}>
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
      <section className="sectorCTA">
        <div className="ctaContent">
          <span>LET'S WORK TOGETHER</span>
          <h2>
            Looking for the Right
            <br />
            Business Support Partner?
          </h2>
          <p>
            Connect with Liaison Bank to discuss your residential, commercial or
            industrial requirements.
          </p>
          <Link href="/contact-us-liaison-bank" className="ctaButton">
            Discuss Your Requirements <span>↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}