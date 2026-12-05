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
        <div className="heroBanner">
          <Image
            src="/images/sectors/sectorsBanner.png"
            alt="Liaison Bank — Industry sectors we serve across India, based in Mumbai"
            fill
            priority
            sizes="100vw"
            className="heroBannerImg"
          />
        </div>

        <div className="heroPattern" />

        <div className="heroContainer">
          <span className="heroBadge">
            <span className="badgeDot" />
            INDUSTRIES WE SERVE
          </span>

          <h1>
            Industry-Specific Business
            <span> Solutions Across Sectors</span>
          </h1>

          <p>
            Liaison Bank supports residential, commercial and industrial establishments across India with comprehensive liaisoning, licensing, fire safety, PNG infrastructure, electrical and annual maintenance services. Headquartered in Mumbai, we serve clients across Mumbai, the Mumbai Metropolitan Region (MMR), and other regions throughout India. With a commitment to professional service, efficient coordination and reliable project support, we extend our expertise nationwide based on project requirements, scope and feasibility.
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
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sectorIntro">
        <div className="introContainer">
          <span className="introLabel">
            <span />
            INDUSTRY EXPERTISE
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
          <p>
            While our current business operations are based in Mumbai, we are
            structured to support service requirements for eligible projects
            across India. This allows us to serve clients in Mumbai today while
            preparing to extend our liaisoning, licensing, fire safety,
            electrical, PNG and AMC services to businesses in other parts of
            the country as opportunities arise.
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
              Explore our residential, commercial and industrial service
              verticals designed around different business and property
              requirements. Our teams currently operate across Mumbai and
              surrounding areas, with scope to support eligible projects in
              other Indian cities.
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
            Discover the service solutions offered by Liaison Bank across
            different business and property requirements. These services are
            currently delivered primarily in Mumbai, with select services
            extendable to other Indian cities based on project scope.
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
              a coordinated service approach — currently focused on Mumbai,
              with a structure designed to scale across India.
            </p>
          </div>

          <div className="whyGrid">
            {[
              {
                icon: "01",
                title: "Industry Understanding",
                description:
                  "Solutions aligned with different industry and property requirements, with current operational depth in Mumbai and the MMR.",
              },
              {
                icon: "02",
                title: "Integrated Solutions",
                description:
                  "Multiple service requirements coordinated through one business partner — from liaisoning and licensing to fire safety, electrical and AMC.",
              },
              {
                icon: "03",
                title: "Dedicated Support",
                description:
                  "A team focused on communication, coordination and service delivery, with local expertise in Mumbai and a growing pan-India outlook.",
              },
              {
                icon: "04",
                title: "Long-Term Partnership",
                description:
                  "Ongoing assistance for business requirements and maintenance needs, built on a model that can expand with your operations across India.",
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

      {/* SERVICE AREAS */}
      <section className="serviceAreasSection">
        <div className="sectionContainer">
          <span className="sectionEyebrow">WHERE WE SERVE</span>
          <h2>
            Serving Mumbai Today. <span>Ready for India Tomorrow.</span>
          </h2>
          <p>
            Our current operations are headquartered in Mumbai and focus on the
            Mumbai Metropolitan Region. As we grow, we are evaluating expansion
            to other Indian cities. If you have a requirement outside Mumbai,
            contact us to discuss feasibility.
          </p>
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
            Connect with Liaison Bank to discuss your residential, commercial
            or industrial requirements. Whether your project is in Mumbai or
            elsewhere in India, our team can help you understand the right
            scope of services.
          </p>
          <Link href="/contact-us-liaison-bank" className="ctaButton">
            Discuss Your Requirements <span>↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}