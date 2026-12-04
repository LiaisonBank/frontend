// app/service-sectors-liaison-bank/industrial/page.jsx
import IndustrialClient from "./IndustrialClient";

const SITE_URL = "https://www.liaisonbank.com";
const PAGE_URL = `${SITE_URL}/service-sectors-liaison-bank/industrial`;

const PROPERTIES = [
  {
    id: "01",
    title: "Manufacturing Plants & Factories",
    description:
      "Support for manufacturing establishments with industrial liaisoning, licensing assistance, fire safety, electrical services and maintenance coordination.",
  },
  {
    id: "02",
    title: "Textile & Garment Industries",
    description:
      "Professional assistance for textile mills, garment manufacturing units and processing facilities with applicable permissions, safety and utility requirements.",
  },
  {
    id: "03",
    title: "Pharmaceutical Industries",
    description:
      "Service coordination for pharmaceutical manufacturing facilities, including documentation, licensing assistance, fire safety and electrical requirements.",
  },
  {
    id: "04",
    title: "Chemical & Petrochemical Industries",
    description:
      "Support for chemical processing and petrochemical establishments with applicable approval coordination, fire protection and industrial service requirements.",
  },
  {
    id: "05",
    title: "Food Processing Industries",
    description:
      "Professional assistance for food manufacturing and processing facilities with licensing, utility coordination, fire safety and maintenance support.",
  },
  {
    id: "06",
    title: "Engineering & Fabrication Units",
    description:
      "Integrated service support for engineering workshops, fabrication facilities and industrial production units.",
  },
  {
    id: "07",
    title: "Automobile & Automotive Industries",
    description:
      "Service coordination for automobile manufacturing facilities, automotive component units and industrial workshops.",
  },
  {
    id: "08",
    title: "Warehouses & Logistics Centres",
    description:
      "Professional support for warehouses, distribution centres and logistics facilities, including fire safety, electrical services and property-related requirements.",
  },
  {
    id: "09",
    title: "Cold Storage Facilities",
    description:
      "Assistance for cold storage and temperature-controlled facilities with electrical, fire safety and maintenance requirements.",
  },
  {
    id: "10",
    title: "Packaging & Printing Industries",
    description:
      "Support for packaging plants, printing presses and production facilities with applicable documentation, licensing and operational service requirements.",
  },
  {
    id: "11",
    title: "Plastic & Rubber Industries",
    description:
      "Integrated service assistance for plastic manufacturing, rubber processing and related industrial establishments.",
  },
  {
    id: "12",
    title: "Steel & Metal Industries",
    description:
      "Professional coordination for steel plants, metal processing facilities and fabrication establishments.",
  },
  {
    id: "13",
    title: "Paint & Colour Manufacturing Units",
    description:
      "Support for paint, coating, pigment and colour manufacturing facilities with relevant licensing, fire safety and utility requirements.",
  },
  {
    id: "14",
    title: "Industrial Estates & Industrial Parks",
    description:
      "Service coordination for industrial estates, industrial parks and multi-unit industrial developments.",
  },
  {
    id: "15",
    title: "Electronics & Electrical Manufacturing Units",
    description:
      "Assistance for electronics manufacturing, electrical equipment production and industrial assembly facilities.",
  },
  {
    id: "16",
    title: "Research & Development Facilities",
    description:
      "Professional support for industrial laboratories, research centres and development facilities.",
  },
];

const SERVICES = [
  {
    id: "01",
    title: "Liaisoning Services",
    description:
      "We assist industrial establishments with government liaisoning, documentation and coordination for applicable industrial property and project requirements.",
    items: [
      "Industrial property-related liaisoning",
      "Government department coordination",
      "Municipal authority liaisoning",
      "Industrial project approval coordination",
      "Building proposal-related assistance",
      "Factory and industrial premises documentation",
      "Property-related permission coordination",
      "Application submission and follow-ups",
      "Change of property usage coordination, where applicable",
    ],
  },
  {
    id: "02",
    title: "Licensing Services",
    description:
      "We provide assistance with industrial licensing, permissions, documentation and renewal-related requirements according to the nature of the establishment and applicable regulations.",
    items: [
      "Industrial licence assistance",
      "Factory-related licensing coordination",
      "Shop & Establishment registration, where applicable",
      "Trade and business licence assistance",
      "Application preparation and documentation",
      "Licence renewal assistance",
      "Government approval coordination",
      "Relevant department follow-ups",
    ],
  },
  {
    id: "03",
    title: "Piped Natural Gas (PNG) Services",
    description:
      "We assist industrial establishments with PNG-related requirements and coordination for suitable industrial applications.",
    items: [
      "Industrial PNG connection assistance",
      "New gas connection coordination",
      "PNG application and documentation",
      "Industrial gas pipeline coordination",
      "Connection-related follow-ups",
      "Coordination with relevant gas distribution authorities",
      "PNG-related service assistance",
    ],
  },
  {
    id: "04",
    title: "Fire & FAPA Services",
    description:
      "Industrial facilities require appropriate fire prevention and protection arrangements based on their operations, building structure and applicable requirements. We provide fire safety solutions and coordination to support industrial establishments.",
    items: [
      "Fire safety documentation assistance",
      "Fire approval and permission coordination",
      "Fire Fighting and Fire Alarm (FAPA) solutions",
      "Fire detection and alarm systems",
      "Fire protection systems",
      "Fire extinguisher supply and refilling coordination",
      "Fire safety inspection and audit coordination",
      "Fire safety equipment maintenance",
      "Fire-related certification assistance, where applicable",
      "Fire safety AMC support",
    ],
  },
  {
    id: "05",
    title: "Electrical Services",
    description:
      "Electrical infrastructure is essential to industrial operations. We support industrial establishments with electrical service requirements focused on inspections, safety, maintenance and system reliability.",
    items: [
      "Industrial electrical inspections",
      "Electrical audit coordination",
      "Electrical safety assessments",
      "Electrical installation assistance",
      "Electrical maintenance services",
      "Electrical infrastructure coordination",
      "Preventive electrical maintenance",
      "Electrical system troubleshooting coordination",
      "Electrical audit documentation assistance",
    ],
  },
  {
    id: "06",
    title: "Annual Maintenance Contract (AMC)",
    description:
      "Our AMC solutions help industrial establishments organise regular maintenance and coordinate essential property and facility services.",
    items: [
      "Fire extinguisher maintenance",
      "Fire safety equipment maintenance",
      "Electrical maintenance",
      "Industrial water tank cleaning",
      "Pest control services",
      "Preventive maintenance coordination",
      "Scheduled inspections",
      "Maintenance reporting",
      "Service scheduling and follow-ups",
    ],
  },
];

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Understand Your Industrial Requirements",
    description:
      "We discuss your industrial establishment, project objectives, operational activities, documentation, permissions, utility and maintenance requirements.",
  },
  {
    id: "02",
    title: "Assessment & Documentation",
    description:
      "Our team reviews the requirements and identifies the relevant service categories, documents and coordination activities.",
  },
  {
    id: "03",
    title: "Planning & Coordination",
    description:
      "We prepare a suitable service approach and coordinate with the relevant government departments, authorities, agencies and service providers.",
  },
  {
    id: "04",
    title: "Execution & Follow-Up",
    description:
      "We coordinate the agreed services, monitor application and service progress, and provide updates throughout the process.",
  },
  {
    id: "05",
    title: "Ongoing Support",
    description:
      "We continue to assist with applicable renewals, inspections, maintenance and additional industrial service requirements.",
  },
];

const WHY_POINTS = [
  {
    id: "01",
    title: "Multiple Services Under One Roof",
    description:
      "Access liaisoning, licensing, PNG, fire and FAPA, electrical and AMC services through one coordinated service partner.",
  },
  {
    id: "02",
    title: "Industrial Sector Understanding",
    description:
      "We understand the different service requirements of factories, manufacturing plants, warehouses and industrial establishments.",
  },
  {
    id: "03",
    title: "Professional Government Coordination",
    description:
      "We assist with documentation and coordination involving relevant government departments, authorities and agencies.",
  },
  {
    id: "04",
    title: "Integrated Service Approach",
    description:
      "Simplify the management of different industrial service requirements through a single point of coordination.",
  },
  {
    id: "05",
    title: "Safety-Focused Solutions",
    description:
      "Access fire safety, electrical inspection and maintenance-related services to support safer industrial premises.",
  },
  {
    id: "06",
    title: "End-to-End Service Assistance",
    description:
      "From initial documentation and application coordination to service execution, maintenance and follow-up support.",
  },
];

const FAQS = [
  {
    question:
      "What services does Liaison Bank provide for industrial establishments?",
    answer:
      "Liaison Bank provides industrial property and establishment services covering liaisoning, licensing, PNG, fire and FAPA, electrical services and Annual Maintenance Contracts (AMC) across Mumbai and the MMR.",
  },
  {
    question: "Which types of industrial establishments do you serve?",
    answer:
      "We support manufacturing plants, factories, textile industries, pharmaceutical units, chemical industries, food processing facilities, warehouses, engineering units, industrial estates and other industrial establishments.",
  },
  {
    question: "Can Liaison Bank assist with industrial permissions and approvals?",
    answer:
      "Yes. We assist with applicable government liaisoning, industrial property documentation, permission coordination and approval-related requirements, depending on the nature of the project.",
  },
  {
    question: "Do you provide industrial licensing assistance?",
    answer:
      "Yes. We assist with industrial licensing documentation, application coordination, applicable registrations and renewal-related requirements.",
  },
  {
    question: "Do you assist with industrial PNG connections?",
    answer:
      "Yes. We provide PNG connection assistance, application documentation and coordination with relevant gas distribution authorities for suitable industrial requirements.",
  },
  {
    question: "Do you provide fire safety solutions for factories and warehouses?",
    answer:
      "Yes. We provide fire safety-related services, including fire protection, fire alarm systems, FAPA solutions, fire extinguisher services, documentation and maintenance coordination.",
  },
  {
    question: "Can you assist with industrial electrical audits?",
    answer:
      "Yes. We assist with electrical inspections, electrical audit coordination, safety assessments and electrical maintenance requirements for industrial establishments.",
  },
  {
    question: "Do you provide AMC services for industrial properties?",
    answer:
      "Yes. We provide AMC-related services, including fire safety equipment maintenance, electrical maintenance, water tank cleaning, pest control and preventive maintenance coordination.",
  },
  {
    question: "Do you provide services across Mumbai and nearby industrial areas?",
    answer:
      "Yes. Liaison Bank provides industrial service assistance across Mumbai and the Mumbai Metropolitan Region, subject to service availability, project requirements and location. We are also open to evaluating eligible industrial projects in other Indian cities.",
  },
  {
    question:
      "How can an industrial establishment get started with Liaison Bank?",
    answer:
      "Contact our team and share your establishment details, project requirements and the services you need. Our team will understand your requirements and help identify the relevant service solutions.",
  },
];

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Industrial Sector Services in Mumbai and India",

  description:
    "Liaison Bank provides industrial establishment services in Mumbai including liaisoning, licensing, PNG connections, fire safety, electrical services and AMC for factories, warehouses, manufacturing plants and industrial estates.",

  alternates: {
    canonical: "/service-sectors-liaison-bank/industrial",
  },

  openGraph: {
    title: "Industrial Sector Services in Mumbai and India",
    description:
      "Comprehensive liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for industrial establishments in Mumbai and India. Trusted by factories, warehouses, manufacturing plants and industrial estates.",
    url: PAGE_URL,
    siteName: "Liaison Bank",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/sectors/industrial-sector.jpg",
        width: 1200,
        height: 630,
        alt: "Industrial manufacturing facility in Mumbai and India supported by Liaison Bank",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Industrial Sector Services in Mumbai and India",
    description:
      "Liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for industrial establishments in Mumbai and India.",
    images: ["/images/sectors/industrial-sector.jpg"],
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

function buildIndustrialSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Industrial Sector Services in Mumbai and India",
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
            name: "Industrial Sector",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Industrial Establishment Services",
        description:
          "Comprehensive liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for industrial establishments, factories, manufacturing plants, warehouses and industrial estates in Mumbai and India.",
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
          "Industrial Liaisoning Services",
          "Industrial Licensing Services",
          "Industrial PNG Connection Services",
          "Fire & FAPA Services",
          "Electrical Services",
          "Annual Maintenance Contracts",
        ],
        url: PAGE_URL,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Industrial Establishment Services",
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
  const schema = buildIndustrialSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <IndustrialClient
        properties={PROPERTIES}
        services={SERVICES}
        processSteps={PROCESS_STEPS}
        whyPoints={WHY_POINTS}
        faqs={FAQS}
      />
    </>
  );
}