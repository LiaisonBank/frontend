// app/service-sectors-liaison-bank/page.jsx
import ServiceSectorsClient from "./ServiceSectorsClient";

const SITE_URL = "https://www.liaisonbank.com";
const PAGE_URL = `${SITE_URL}/service-sectors-liaison-bank`;

const SECTORS = [
  {
    id: "01",
    slug: "residential",
    title: "Residential Sector",
    subtitle: "Supporting Better Living Environments",
    keyword: "Residential Services in Mumbai",
    description:
      "Liaison Bank provides residential property support services for individual homeowners, housing societies, apartment complexes, high-rise buildings and residential communities. Our services include liaisoning, licensing assistance, fire safety, electrical services and annual maintenance solutions.",
    image: "/images/sectors/residential-sector1.webp",
    alt: "Residential buildings and housing societies in Mumbai",
    industries: [
      "Individual Houses & Apartments",
      "Housing Societies",
      "High-Rise Buildings & Towers",
      "Gated Communities & Townships",
      "Villas & Bungalows",
      "Residential Complexes",
      "Property Management",
      "Hostels & PG Accommodations",
    ],
    services: [
      { name: "Liaisoning Services", link: "/our-services/liaisoning" },
      { name: "Licensing Services", link: "/our-services/licensing" },
      { name: "Fire & Safety Services", link: "/our-services/fire" },
      { name: "Electrical Services", link: "/our-services/electrical" },
      { name: "Annual Maintenance Contracts", link: "/amc" },
      { name: "Water Tank Cleaning", link: "/amc/water-tank-cleaning" },
      { name: "Pest Control", link: "/amc/pest-control" },
    ],
    link: "/service-sectors-liaison-bank/residential",
  },
  {
    id: "02",
    slug: "commercial",
    title: "Commercial Sector",
    subtitle: "Enabling Businesses to Operate Seamlessly",
    keyword: "Commercial Services in Mumbai",
    description:
      "Liaison Bank supports commercial establishments with business documentation, licensing, liaisoning, fire safety, PNG infrastructure, electrical audits and annual maintenance services. We work with restaurants, hotels, hospitals, offices, retail establishments and other commercial properties.",
    image: "/images/sectors/commercial-sector1.jpg",
    alt: "Modern commercial office buildings and business establishments",
    industries: [
      "Restaurants, Cafés & QSRs",
      "Hotels & Resorts",
      "Hospitals & Clinics",
      "Offices & IT Parks",
      "Shopping Malls & Retail Stores",
      "Banquet & Convention Centres",
      "Schools & Colleges",
      "Banks & Financial Institutions",
      "Supermarkets & Showrooms",
      "Gyms & Fitness Centres",
      "Sweet Shops & Bakeries",
      "Cinemas & Entertainment Centres",
    ],
    services: [
      { name: "Business Liaisoning", link: "/our-services/liaisoning" },
      { name: "Business Licensing", link: "/our-services/licensing" },
      { name: "Fire & FAPA Services", link: "/our-services/fire" },
      { name: "PNG Infrastructure", link: "/our-services/png" },
      { name: "Electrical Audits", link: "/our-services/electrical" },
      { name: "Commercial AMC", link: "/amc" },
      { name: "Equipment Solutions", link: "/our-services/equipment-solutions" },
    ],
    link: "/service-sectors-liaison-bank/commercial",
  },
  {
    id: "03",
    slug: "industrial",
    title: "Industrial Sector",
    subtitle: "Supporting Industrial Operations",
    keyword: "Industrial Services in Mumbai",
    description:
      "Liaison Bank assists industrial facilities with liaisoning, licensing, fire safety, electrical audits, PNG infrastructure and maintenance requirements. Our solutions are designed for manufacturing plants, factories, warehouses, engineering facilities and other industrial establishments.",
    image: "/images/sectors/industrial-sector.jpg",
    alt: "Industrial manufacturing facility and factory operations",
    industries: [
      "Manufacturing Plants & Factories",
      "Textile & Garment Industries",
      "Pharmaceutical Industries",
      "Chemical & Petrochemical Industries",
      "Food Processing Industries",
      "Engineering & Fabrication Units",
      "Automobile & Automotive Industries",
      "Warehouses & Logistics Centres",
      "Cold Storage Facilities",
      "Packaging & Printing Industries",
      "Plastic & Rubber Industries",
      "Steel & Metal Industries",
    ],
    services: [
      { name: "Industrial Liaisoning", link: "/our-services/liaisoning" },
      { name: "Industrial Licensing", link: "/our-services/licensing" },
      { name: "Industrial Fire Safety", link: "/our-services/fire" },
      { name: "Electrical Audits", link: "/our-services/electrical" },
      { name: "PNG Infrastructure", link: "/our-services/png" },
      { name: "Industrial AMC", link: "/amc" },
      { name: "Equipment Solutions", link: "/our-services/equipment-solutions" },
    ],
    link: "/service-sectors-liaison-bank/industrial",
  },
];

const FAQS = [
  {
    question: "Which industries does Liaison Bank serve?",
    answer:
      "Liaison Bank serves residential, commercial and industrial sectors. These include housing societies, restaurants, hotels, hospitals, offices, retail establishments, manufacturing plants, factories and warehouses.",
  },
  {
    question: "Does Liaison Bank provide services for residential societies?",
    answer:
      "Yes. Liaison Bank offers relevant liaisoning, licensing assistance, fire safety, electrical and annual maintenance services for residential buildings and housing societies.",
  },
  {
    question: "What services are available for commercial establishments?",
    answer:
      "Commercial establishments can enquire about liaisoning, business licensing, fire and safety, PNG infrastructure, electrical audits, equipment solutions and annual maintenance contracts.",
  },
  {
    question: "Does Liaison Bank support industrial businesses?",
    answer:
      "Yes. Liaison Bank supports eligible industrial requirements relating to liaisoning, licensing, fire safety, electrical audits, PNG infrastructure and industrial maintenance.",
  },
  {
    question: "Does Liaison Bank provide annual maintenance contracts?",
    answer:
      "Yes. Liaison Bank offers AMC services for relevant residential, commercial and industrial requirements, including services such as fire extinguisher maintenance, pest control, electrical maintenance and water tank cleaning.",
  },
  {
    question: "Where does Liaison Bank provide its services?",
    answer:
      "Liaison Bank is headquartered in Mumbai and focuses on serving relevant residential, commercial and industrial requirements in Mumbai and surrounding service areas, subject to project scope.",
  },
  {
    question: "Can businesses enquire about multiple services?",
    answer:
      "Yes. Businesses can contact Liaison Bank to discuss multiple service requirements. The team can understand the requirements and coordinate relevant service assistance.",
  },
  {
    question: "How can I request a quotation from Liaison Bank?",
    answer:
      "You can submit an enquiry through the Liaison Bank website contact form or contact the team directly to discuss your business requirements and request a quotation.",
  },
];

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Industries We Serve in Mumbai | Residential, Commercial & Industrial",

  description:
    "Explore Liaison Bank services for residential, commercial and industrial sectors in Mumbai. Professional liaisoning, licensing, fire safety, electrical, PNG and AMC solutions.",

  alternates: {
    canonical: "/service-sectors-liaison-bank",
  },

  openGraph: {
    title: "Industries We Serve | Liaison Bank Mumbai",
    description:
      "Discover Liaison Bank's residential, commercial and industrial services, including liaisoning, licensing, fire safety, electrical and AMC solutions.",
    url: PAGE_URL,
    siteName: "Liaison Bank",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/liaison-bank-sectors.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",            /* ← ADDED */
        alt: "Liaison Bank Residential Commercial and Industrial Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | Liaison Bank",
    description:
      "Residential, commercial and industrial business solutions in Mumbai.",
    images: ["/images/liaison-bank-sectors.jpg"],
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

function buildSectorSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Industries We Serve | Liaison Bank",
        description: metadata.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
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
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${PAGE_URL}#sectors`,
        name: "Industries Served by Liaison Bank",
        numberOfItems: SECTORS.length,
        itemListElement: SECTORS.map((sector, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: sector.title,
          url: `${SITE_URL}${sector.link}`,
          description: sector.description,
        })),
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
  const schema = buildSectorSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <ServiceSectorsClient sectors={SECTORS} faqs={FAQS} />
    </>
  );
}