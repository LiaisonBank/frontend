// app/service-sectors-liaison-bank/residential/page.jsx
import ResidentialClient from "./ResidentialClient";

const SITE_URL = "https://www.liaisonbank.com";
const PAGE_URL = `${SITE_URL}/service-sectors-liaison-bank/residential`;

const PROPERTIES = [
  {
    id: "01",
    title: "Individual Houses & Apartments",
    description:
      "Property-related liaisoning, licensing assistance, utility coordination, fire safety and maintenance services for individual homeowners across Mumbai and throughout India.",
  },
  {
    id: "02",
    title: "Residential Housing Societies",
    description:
      "Professional assistance for society-related permissions, documentation, fire safety, electrical services, PNG coordination and maintenance requirements.",
  },
  {
    id: "03",
    title: "High-Rise Buildings & Towers",
    description:
      "Support for building-related approvals, fire safety requirements, electrical services, utility coordination and ongoing maintenance for high-rise residential towers.",
  },
  {
    id: "04",
    title: "Gated Communities & Townships",
    description:
      "Integrated services for large residential communities, including documentation, permissions, infrastructure coordination, safety and maintenance.",
  },
  {
    id: "05",
    title: "Villas & Bungalows",
    description:
      "Property documentation, utility connection coordination, fire safety, electrical services and maintenance support for independent villas and bungalows.",
  },
  {
    id: "06",
    title: "Residential Complexes",
    description:
      "Coordinated professional services for multi-building residential developments and complex property requirements.",
  },
  {
    id: "07",
    title: "Builders & Developers",
    description:
      "Liaisoning, licensing, approval coordination, fire safety and utility-related assistance for residential development projects.",
  },
  {
    id: "08",
    title: "Property Management Companies",
    description:
      "Professional coordination and service support for property managers handling residential buildings and multiple properties.",
  },
];

const SERVICES = [
  {
    id: "01",
    title: "Liaisoning Services",
    description:
      "We assist with property-related government liaisoning, documentation and coordination for residential projects and establishments across Mumbai, the Mumbai Metropolitan Region (MMR) and other locations across India.",
    items: [
      "Municipal authority liaisoning",
      "Building-related permission coordination",
      "Property documentation assistance",
      "Residential project approval coordination",
      "Building proposal-related assistance",
      "Change of property usage coordination, where applicable",
      "Government department coordination",
      "Application and documentation follow-ups",
    ],
  },
  {
    id: "02",
    title: "Licensing Services",
    description:
      "We assist residential property owners, societies, developers and management teams with applicable licensing, permissions and documentation requirements.",
    items: [
      "Application preparation and documentation",
      "Permission and approval coordination",
      "Renewal assistance, where applicable",
      "Property-related licensing support",
      "Government department coordination",
      "Documentation follow-ups",
      "Application status coordination",
    ],
  },
  {
    id: "03",
    title: "Piped Natural Gas (PNG) Services",
    description:
      "We provide PNG-related assistance, infrastructure coordination and support for residential properties, housing societies and residential developments across Mumbai, the Mumbai Metropolitan Region (MMR) and other locations throughout India.",
    items: [
      "New PNG connection assistance",
      "PNG connection coordination",
      "Residential society PNG requirements",
      "Documentation and application assistance",
      "Gas pipeline connection coordination",
      "PNG-related service follow-ups",
      "Coordination with relevant gas distribution authorities",
    ],
  },
  {
    id: "04",
    title: "Fire & FAPA Services",
    description:
      "Fire safety is an essential requirement for residential buildings, housing societies and high-rise developments. We provide fire safety-related services and coordination to support property safety requirements.",
    items: [
      "Fire safety documentation assistance",
      "Fire approval and permission coordination",
      "Fire prevention and protection solutions",
      "Fire extinguisher supply and refilling coordination",
      "Fire alarm and detection systems",
      "Fire Fighting and Fire Alarm (FAPA) solutions",
      "Fire safety inspections and audit coordination",
      "Fire safety maintenance and AMC support",
      "Fire-related certification assistance, where applicable",
    ],
  },
  {
    id: "05",
    title: "Electrical Services",
    description:
      "We support residential properties with electrical service requirements focused on safety, inspections, maintenance and electrical infrastructure.",
    items: [
      "Electrical inspections",
      "Electrical audit coordination",
      "Electrical safety assessments",
      "Electrical installation assistance",
      "Electrical maintenance services",
      "Electrical system troubleshooting coordination",
      "Preventive electrical maintenance",
      "Electrical audit documentation assistance",
    ],
  },
  {
    id: "06",
    title: "Annual Maintenance Contract (AMC)",
    description:
      "Our AMC services help residential property owners and management teams plan routine maintenance and coordinate essential property services.",
    items: [
      "Fire extinguisher maintenance",
      "Fire safety equipment maintenance",
      "Electrical maintenance",
      "Water tank cleaning",
      "Residential pest control",
      "Preventive maintenance coordination",
      "Scheduled inspections",
      "Maintenance reporting and service follow-ups",
    ],
  },
];

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Understand Your Requirements",
    description:
      "We discuss your property type, project details, documentation, approvals, utility requirements and maintenance expectations.",
  },
  {
    id: "02",
    title: "Assessment & Documentation",
    description:
      "Our team reviews the applicable requirements and identifies the necessary services, documentation and coordination activities.",
  },
  {
    id: "03",
    title: "Planning & Coordination",
    description:
      "We prepare a service approach and coordinate with the relevant authorities, departments, agencies and service providers as required.",
  },
  {
    id: "04",
    title: "Execution & Follow-Up",
    description:
      "We coordinate the agreed services, monitor progress and provide updates throughout the process.",
  },
  {
    id: "05",
    title: "Ongoing Support",
    description:
      "We continue to assist with applicable renewals, maintenance, inspections and additional service requirements.",
  },
];

const WHY_POINTS = [
  {
    id: "01",
    title: "Multiple Services Under One Roof",
    description:
      "Access liaisoning, licensing, PNG, fire, electrical and AMC services through one coordinated service partner.",
  },
  {
    id: "02",
    title: "Residential Sector Understanding",
    description:
      "We understand the diverse requirements of individual properties, housing societies, high-rise buildings and residential developments across Mumbai, the Mumbai Metropolitan Region (MMR) and other locations throughout India.",
  },
  {
    id: "03",
    title: "Professional Coordination",
    description:
      "We help coordinate with relevant authorities, departments, agencies and service providers for agreed project requirements.",
  },
  {
    id: "04",
    title: "End-to-End Service Assistance",
    description:
      "From initial documentation and application coordination to service execution and ongoing support.",
  },
  {
    id: "05",
    title: "Integrated Service Approach",
    description:
      "Reduce the complexity of managing multiple service providers for different property requirements.",
  },
  {
    id: "06",
    title: "Continued Property Support",
    description:
      "Access assistance for maintenance, renewals, inspections and additional property-related requirements.",
  },
];

const FAQS = [
  {
    question:
      "What services does Liaison Bank provide for residential properties?",
    answer:
      "Liaison Bank provides residential property services covering liaisoning, licensing, Piped Natural Gas (PNG), fire and FAPA, electrical services and Annual Maintenance Contracts (AMC) across Mumbai the Mumbai Metropolitan Region (MMR) and other locations throughout India.",
  },
  {
    question: "Do you provide services for residential housing societies?",
    answer:
      "Yes. We support housing societies with property-related liaisoning, documentation, licensing assistance, fire safety, electrical services, PNG coordination and maintenance requirements in Mumbai the Mumbai Metropolitan Region (MMR) and other locations throughout India.",
  },
  {
    question: "Can you assist with residential building permissions?",
    answer:
      "We assist with applicable property-related documentation, government liaisoning and coordination for building permissions and approvals, depending on the project requirements.",
  },
  {
    question: "Do you provide PNG connection assistance for residential buildings?",
    answer:
      "Yes. We assist with PNG connection applications, documentation and coordination for residential properties and housing societies across Mumbai the Mumbai Metropolitan Region (MMR) and other locations throughout India.",
  },
  {
    question: "Do you provide fire safety services for high-rise buildings?",
    answer:
      "Yes. We provide fire safety-related assistance, including fire protection solutions, FAPA, fire extinguisher services, documentation and maintenance coordination for high-rise residential buildings.",
  },
  {
    question: "Can Liaison Bank assist with electrical audits?",
    answer:
      "Yes. We assist with electrical inspection, electrical audit coordination, safety assessments and electrical maintenance requirements for residential properties.",
  },
  {
    question: "Do you provide AMC services for residential properties?",
    answer:
      "Yes. We provide AMC-related services such as fire safety maintenance, electrical maintenance, water tank cleaning, pest control and preventive maintenance coordination.",
  },
  {
    question: "Do you work with builders and developers?",
    answer:
      "Yes. We support builders and developers with applicable liaisoning, licensing, documentation, fire safety, electrical and utility-related requirements for residential developments.",
  },
  {
    question: "Do you provide residential services across Mumbai?",
    answer:
      "Yes. Liaison Bank offers residential property-related services across Mumbai and the Mumbai Metropolitan Region, subject to the service type, project requirements and location. We are also open to evaluating eligible projects in other Indian cities.",
  },
  {
    question: "How can I get started with Liaison Bank?",
    answer:
      "Contact our team and share your property details and requirements. We will understand your needs and help identify the relevant services and next steps. You can reach us through the contact form on our website or call us directly.",
  },
];

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Residential Sector Services in Mumbai | Liaisoning, Licensing, PNG, Fire & AMC — Liaison Bank",

  description:
    "Liaison Bank provides residential property services in Mumbai including liaisoning, licensing, PNG connections, fire safety, electrical services and AMC for housing societies, high-rise buildings and residential complexes.",

  alternates: {
    canonical: "/service-sectors-liaison-bank/residential",
  },

  openGraph: {
    title: "Residential Sector Services in Mumbai | Liaison Bank",
    description:
      "Comprehensive liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for residential properties in Mumbai. Trusted by housing societies, high-rise buildings, builders and property managers.",
    url: PAGE_URL,
    siteName: "Liaison Bank",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Residential Sector Services in Mumbai | Liaison Bank",
    description:
      "Liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for residential properties in Mumbai.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

function buildResidentialSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Residential Sector Services in Mumbai | Liaison Bank",
        description: metadata.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Industries We Serve",
            item: `${SITE_URL}/service-sectors-liaison-bank`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Residential Sector",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Residential Property Services",
        description:
          "Comprehensive liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for residential properties, housing societies, high-rise buildings and residential complexes in Mumbai.",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          {
            "@type": "AdministrativeArea",
            name: "Mumbai Metropolitan Region",
          },
          { "@type": "Country", name: "India" },
        ],
        serviceType: [
          "Residential Liaisoning Services",
          "Residential Licensing Services",
          "PNG Connection Services",
          "Fire & FAPA Services",
          "Electrical Services",
          "Annual Maintenance Contracts",
        ],
        url: PAGE_URL,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Residential Property Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faqs`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export default function Page() {
  const schema = buildResidentialSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <ResidentialClient
        properties={PROPERTIES}
        services={SERVICES}
        processSteps={PROCESS_STEPS}
        whyPoints={WHY_POINTS}
        faqs={FAQS}
      />
    </>
  );
}