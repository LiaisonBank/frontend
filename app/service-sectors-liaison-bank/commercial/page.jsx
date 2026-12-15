// app/service-sectors-liaison-bank/commercial/page.jsx
import CommercialClient from "./CommercialClient";

const SITE_URL = "https://www.liaisonbank.com";
const PAGE_URL = `${SITE_URL}/service-sectors-liaison-bank/commercial`;

const PROPERTIES = [
  {
    id: "01",
    title: "Restaurants, Cafés & QSRs",
    description:
      "Professional assistance for restaurants, cafés, quick-service restaurants and food outlets with licensing, kitchen PNG connections, fire safety, electrical and maintenance requirements.",
  },
  {
    id: "02",
    title: "Hotels & Hospitality Businesses",
    description:
      "Integrated service support for hotels, resorts, serviced apartments and hospitality establishments, including licensing, fire safety, utility coordination and property maintenance.",
  },
  {
    id: "03",
    title: "Banquet Halls & Event Venues",
    description:
      "Assistance with applicable permissions, licensing, fire safety, electrical services and maintenance requirements for banquet halls and event spaces.",
  },
  {
    id: "04",
    title: "Hospitals & Healthcare Facilities",
    description:
      "Professional coordination for hospitals, clinics, diagnostic centres and healthcare establishments with applicable licensing, fire safety, electrical and maintenance requirements.",
  },
  {
    id: "05",
    title: "Corporate Offices & IT Parks",
    description:
      "Service solutions for corporate offices, IT parks, business centres and commercial office spaces, including documentation, permissions, electrical services and AMC.",
  },
  {
    id: "06",
    title: "Shopping Malls & Retail Centres",
    description:
      "Integrated support for shopping malls, retail complexes and commercial developments with liaisoning, licensing, fire safety and maintenance requirements.",
  },
  {
    id: "07",
    title: "Supermarkets & Departmental Stores",
    description:
      "Assistance for supermarkets, grocery stores, departmental stores and large retail outlets with applicable business permissions, safety and maintenance services.",
  },
  {
    id: "08",
    title: "Schools & Educational Institutions",
    description:
      "Professional service coordination for schools, colleges, educational campuses and training institutions with licensing, fire safety, electrical and maintenance requirements.",
  },
  {
    id: "09",
    title: "Banks & Financial Institutions",
    description:
      "Support for banking premises, financial institutions, branch offices and commercial establishments with property-related documentation, safety and maintenance services.",
  },
  {
    id: "10",
    title: "Cinemas & Entertainment Centres",
    description:
      "Service assistance for cinemas, multiplexes, gaming centres and entertainment facilities with applicable permissions, fire safety and electrical requirements.",
  },
  {
    id: "11",
    title: "Gyms & Fitness Centres",
    description:
      "Integrated service support for fitness centres, gyms, yoga studios and wellness establishments with licensing, fire safety, electrical and maintenance requirements.",
  },
  {
    id: "12",
    title: "Commercial Complexes & Business Centres",
    description:
      "Professional coordination for commercial buildings, business parks, office complexes and mixed-use commercial developments.",
  },
  {
    id: "13",
    title: "Sweet Shops & Bakeries",
    description:
      "Assistance for sweet shops, bakeries, confectionery outlets and food production establishments with applicable licensing, PNG, fire safety and maintenance requirements.",
  },
  {
    id: "14",
    title: "Government & Institutional Establishments",
    description:
      "Service coordination for institutional buildings, public facilities and government-related commercial premises according to their applicable requirements.",
  },
];

const SERVICES = [
  {
    id: "01",
    title: "Liaisoning Services",
    description:
      "We assist commercial establishments with government liaisoning, property-related documentation and coordination for applicable permissions and approvals.",
    items: [
      "Municipal authority liaisoning",
      "Commercial property documentation",
      "Building-related permission coordination",
      "Change of property usage assistance, where applicable",
      "Shop-to-clinic conversion coordination",
      "Shop-to-restaurant conversion coordination",
      "Building proposal-related assistance",
      "Commercial project approval coordination",
      "Government department coordination",
      "Application submission and follow-ups",
    ],
  },
  {
    id: "02",
    title: "Licensing Services",
    description:
      "We assist businesses with licensing, registrations, permissions and renewal-related documentation according to their business activities and applicable requirements.",
    items: [
      "Shop & Establishment registration",
      "FSSAI licence assistance",
      "Health licence assistance",
      "Eating house licence assistance",
      "Trade licence assistance",
      "Signboard permission assistance",
      "Udyam registration assistance",
      "Fire-related documentation assistance",
      "Licence renewal assistance",
      "Application preparation and follow-ups",
    ],
  },
  {
    id: "03",
    title: "Piped Natural Gas (PNG) Services",
    description:
      "We provide PNG-related assistance and coordination for commercial establishments requiring gas connections and related infrastructure.",
    items: [
      "Commercial PNG connection assistance",
      "Restaurant and hotel PNG requirements",
      "Commercial kitchen gas connection coordination",
      "New PNG connection documentation",
      "Gas pipeline connection coordination",
      "PNG application assistance",
      "Connection-related follow-ups",
      "Coordination with relevant gas distribution authorities",
    ],
  },
  {
    id: "04",
    title: "Fire & FAPA Services",
    description:
      "Fire safety is an important requirement for commercial establishments, especially restaurants, hotels, hospitals, malls and public-access buildings. We provide fire safety-related services and coordination to support applicable fire protection requirements.",
    items: [
      "Fire safety documentation assistance",
      "Fire approval and permission coordination",
      "Fire Fighting and Fire Alarm (FAPA) solutions",
      "Fire alarm and detection systems",
      "Fire protection equipment",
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
      "Commercial establishments depend on reliable electrical infrastructure for their daily business operations. We support electrical service requirements focused on safety, inspections and maintenance.",
    items: [
      "Commercial electrical inspections",
      "Electrical audit coordination",
      "Electrical safety assessments",
      "Electrical installation assistance",
      "Commercial electrical maintenance",
      "Electrical system troubleshooting coordination",
      "Preventive electrical maintenance",
      "Electrical audit documentation assistance",
      "Electrical infrastructure coordination",
    ],
  },
  {
    id: "06",
    title: "Annual Maintenance Contract (AMC)",
    description:
      "Our AMC services help commercial businesses organise regular maintenance and coordinate essential property and facility services.",
    items: [
      "Fire extinguisher maintenance",
      "Fire safety equipment maintenance",
      "Electrical maintenance",
      "Commercial water tank cleaning",
      "Commercial kitchen pest control",
      "General pest control",
      "Preventive maintenance coordination",
      "Scheduled property inspections",
      "Maintenance reporting",
      "Service scheduling and follow-ups",
    ],
  },
];

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Understand Your Business Requirements",
    description:
      "We discuss your business type, establishment details, project objectives, documentation, licensing, utility and maintenance requirements.",
  },
  {
    id: "02",
    title: "Assessment & Documentation",
    description:
      "Our team reviews the requirements and identifies the relevant service categories, documentation and coordination activities.",
  },
  {
    id: "03",
    title: "Planning & Coordination",
    description:
      "We prepare a suitable service approach and coordinate with relevant government departments, authorities, agencies and service providers.",
  },
  {
    id: "04",
    title: "Execution & Follow-Up",
    description:
      "We coordinate the agreed services, monitor application and service progress and provide updates throughout the process.",
  },
  {
    id: "05",
    title: "Ongoing Business Support",
    description:
      "We continue to assist with applicable licence renewals, inspections, maintenance and additional business-related requirements.",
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
    title: "Commercial Industry Understanding",
    description:
      "We understand the different requirements of restaurants, hotels, hospitals, offices, retail outlets and other commercial establishments.",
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
      "Manage multiple property and business service requirements through a single point of coordination.",
  },
  {
    id: "05",
    title: "Safety-Focused Solutions",
    description:
      "Access fire safety, electrical inspection and maintenance-related services to support safer commercial premises.",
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
      "What services does Liaison Bank provide for commercial establishments?",
    answer:
      "Liaison Bank provides commercial property and business services covering liaisoning, licensing, PNG, fire and FAPA, electrical services and Annual Maintenance Contracts (AMC) across Mumbai and the MMR and other locations throughout India.",
  },
  {
    question: "Which types of commercial establishments do you serve?",
    answer:
      "We support restaurants, cafés, hotels, banquet halls, hospitals, offices, IT parks, shopping malls, retail outlets, supermarkets, schools, banks, cinemas, gyms, bakeries and commercial complexes.",
  },
  {
    question: "Can Liaison Bank assist with commercial property permissions?",
    answer:
      "Yes. We assist with applicable government liaisoning, property documentation, permission coordination and approval-related requirements depending on the property and project.",
  },
  {
    question: "Do you help with restaurant and food business licences?",
    answer:
      "Yes. We assist with applicable business licensing and documentation requirements, including FSSAI, health licence, eating house licence and other relevant permissions.",
  },
  {
    question: "Can you assist with shop-to-restaurant or shop-to-clinic conversion?",
    answer:
      "Yes. We assist with applicable property documentation, liaisoning and coordination for change of property usage and related permissions, subject to the property's eligibility and relevant authority requirements.",
  },
  {
    question: "Do you provide PNG connection assistance for restaurants and hotels?",
    answer:
      "Yes. We assist with commercial PNG applications, documentation and connection coordination with relevant gas distribution authorities.",
  },
  {
    question: "Do you provide fire safety solutions for commercial buildings?",
    answer:
      "Yes. We provide fire safety-related services, including FAPA solutions, fire alarm systems, fire protection equipment, extinguisher services, documentation and maintenance coordination.",
  },
  {
    question: "Can you assist with electrical audits for commercial properties?",
    answer:
      "Yes. We assist with electrical inspections, electrical audit coordination, safety assessments and electrical maintenance requirements.",
  },
  {
    question: "Do you provide AMC services for restaurants, offices and commercial buildings?",
    answer:
      "Yes. Our AMC-related services include fire safety equipment maintenance, electrical maintenance, water tank cleaning, pest control and preventive maintenance coordination.",
  },
  {
    question: "Do you provide commercial services across Mumbai?",
    answer:
      "Yes. Liaison Bank provides commercial property and business-related services across Mumbai, the Mumbai Metropolitan Region and other locations throughout India, subject to service availability, project requirements and location. We are also open to evaluating eligible commercial projects in other Indian cities.",
  },
];

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Commercial Sector Services in Mumbai and India",

  description:
    "Liaison Bank provides commercial establishment services in Mumbai and India including liaisoning, licensing, PNG connections, fire safety, electrical services and AMC for restaurants, hotels, offices, retail outlets and commercial complexes.",

  alternates: {
    canonical: "/service-sectors-liaison-bank/commercial",
  },

  openGraph: {
    title: "Commercial Sector Services in Mumbai and India",
    description:
      "Comprehensive liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for commercial establishments in Mumbai and India. Trusted by restaurants, hotels, offices, malls and retail businesses.",
    url: PAGE_URL,
    siteName: "Liaison Bank",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/sectors/commercial-sector1.jpg",
        width: 1200,
        height: 630,
        alt: "Commercial office buildings and business establishments in Mumbai supported by Liaison Bank",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Commercial Sector Services in Mumbai and India",
    description:
      "Liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for commercial establishments in Mumbai and India.",
    images: ["/images/sectors/commercial-sector1.jpg"],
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

function buildCommercialSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Commercial Sector Services in Mumbai and India",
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
            name: "Commercial Sector",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Commercial Establishment Services",
        description:
          "Comprehensive liaisoning, licensing, PNG, fire safety, electrical and AMC solutions for commercial establishments, restaurants, hotels, offices, retail outlets and commercial complexes in Mumbai and India.",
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
          "Commercial Liaisoning Services",
          "Commercial Licensing Services",
          "Commercial PNG Connection Services",
          "Fire & FAPA Services",
          "Electrical Services",
          "Annual Maintenance Contracts",
        ],
        url: PAGE_URL,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Commercial Establishment Services",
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
  const schema = buildCommercialSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <CommercialClient
        properties={PROPERTIES}
        services={SERVICES}
        processSteps={PROCESS_STEPS}
        whyPoints={WHY_POINTS}
        faqs={FAQS}
      />
    </>
  );
}