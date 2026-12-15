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
    keyword: "Residential Services in Mumbai & Beyond",
    description:
      "Liaison Bank provides residential property support services for individual homeowners, housing societies, apartment complexes, high-rise buildings and residential communities. Our residential vertical currently operates primarily in Mumbai and the MMR, covering liaisoning, licensing assistance, fire safety, electrical services and annual maintenance solutions. For residential projects outside Mumbai, we can evaluate scope and feasibility on a case-by-case basis.",
    image: "/images/sectors/residential-sector1.webp",
    alt: "Residential buildings and housing societies in Mumbai served by Liaison Bank",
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
    keyword: "Commercial Services in Mumbai & Across India",
    description:
      "Liaison Bank supports commercial establishments with business documentation, licensing, liaisoning, fire safety, PNG infrastructure, electrical audits and annual maintenance services. Our commercial team currently works with restaurants, hotels, hospitals, offices, retail establishments and other commercial properties across Mumbai and the MMR. For commercial projects in other Indian cities, we assess each requirement individually to determine how we can best support the client.",
    image: "/images/sectors/commercial-sector1.jpg",
    alt: "Commercial office buildings and business establishments in Mumbai supported by Liaison Bank",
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
    keyword: "Industrial Services in Mumbai & Pan-India Scope",
    description:
      "Liaison Bank assists industrial facilities with liaisoning, licensing, fire safety, electrical audits, PNG infrastructure and maintenance requirements. Our industrial vertical currently supports manufacturing plants, factories, warehouses, engineering facilities and other industrial establishments in Mumbai and the MMR. We are open to discussing industrial requirements in other parts of India, subject to project scope, regulatory jurisdiction and operational feasibility.",
    image: "/images/sectors/industrial-sector.jpg",
    alt: "Industrial manufacturing facility in Mumbai supported by Liaison Bank",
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
      "Liaison Bank serves residential, commercial and industrial sectors. These include housing societies, restaurants, hotels, hospitals, offices, retail establishments, manufacturing plants, factories and warehouses. Our services cover liaisoning, licensing, fire safety, PNG infrastructure, electrical audits and annual maintenance contracts.",
  },
  {
    question: "Does Liaison Bank provide services for residential societies in Mumbai?",
    answer:
      "Yes. Liaison Bank offers relevant liaisoning, licensing assistance, fire safety, electrical and annual maintenance services for residential buildings and housing societies across Mumbai and the Mumbai Metropolitan Region. We work with individual homeowners, housing societies, high-rise towers and gated communities.",
  },
  {
    question: "What services are available for commercial establishments?",
    answer:
      "Commercial establishments can enquire about liaisoning, business licensing, fire and safety, PNG infrastructure, electrical audits, equipment solutions and annual maintenance contracts. Our commercial team currently supports restaurants, hotels, hospitals, offices, retail stores, malls, banquet halls, schools, banks and gyms across Mumbai.",
  },
  {
    question: "Does Liaison Bank support industrial businesses?",
    answer:
      "Yes. Liaison Bank supports eligible industrial requirements relating to liaisoning, licensing, fire safety, electrical audits, PNG infrastructure and industrial maintenance. We work with manufacturing plants, factories, warehouses, engineering units, cold storage facilities and other industrial establishments in Mumbai and the MMR.",
  },
  {
    question: "Does Liaison Bank provide annual maintenance contracts?",
    answer:
      "Yes. Liaison Bank offers AMC services for relevant residential, commercial and industrial requirements, including fire extinguisher maintenance, pest control, electrical maintenance and water tank cleaning. AMCs are currently delivered primarily in Mumbai and surrounding areas.",
  },
  {
    question: "Where does Liaison Bank provide its services?",
    answer:
      "Liaison Bank is headquartered in Mumbai, and our current business operations focus on serving residential, commercial and industrial clients across Mumbai and the Mumbai Metropolitan Region. As our business grows, we are open to supporting eligible projects in other cities across India, subject to project scope, regulatory jurisdiction and operational feasibility. If you have a requirement outside Mumbai, we encourage you to contact us to discuss feasibility.",
  },
  {
    question: "Can businesses enquire about multiple services at once?",
    answer:
      "Yes. Businesses can contact Liaison Bank to discuss multiple service requirements. Our team can understand the full scope and coordinate relevant service assistance — for example, combining liaisoning, fire safety and AMC under a single engagement.",
  },
  {
    question: "How can I request a quotation from Liaison Bank?",
    answer:
      "You can submit an enquiry through the Liaison Bank website contact form or contact our team directly to discuss your business requirements and request a quotation. For Mumbai-based projects, we can typically schedule a site assessment as part of the quotation process.",
  },
  {
    question: "Does Liaison Bank serve clients outside Mumbai?",
    answer:
      "Our current operations are based in Mumbai and the MMR. However, we are structured to evaluate and support eligible projects in other Indian cities based on scope, feasibility and regulatory requirements. Businesses outside Mumbai are welcome to contact us to discuss their requirements.",
  },
  {
    question: "What makes Liaison Bank different from other service providers?",
    answer:
      "Liaison Bank brings multiple service verticals — liaisoning, licensing, fire safety, PNG, electrical, real estate and AMC — under one coordinated approach. This means clients can work with a single partner for interconnected requirements, rather than managing multiple vendors. Our Mumbai-based team combines local regulatory knowledge with a structured, multi-sector service model.",
  },
];

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title:
    "Industries We Serve | Residential, Commercial & Industrial — Liaison Bank",

  description:
    "Liaison Bank serves residential, commercial & industrial sectors with liaisoning, licensing, fire safety, electrical, PNG & AMC services. Based in Mumbai, serving India.",

  alternates: {
    canonical: "/service-sectors-liaison-bank",
  },

  openGraph: {
    title: "Industries We Serve | Liaison Bank Mumbai",
    description:
      "Discover Liaison Bank's residential, commercial and industrial services, including liaisoning, licensing, fire safety, electrical and AMC solutions. Based in Mumbai, serving India.",
    url: PAGE_URL,
    siteName: "Liaison Bank",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/liaison-bank-sectors.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Liaison Bank Residential Commercial and Industrial Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | Liaison Bank",
    description:
      "Residential, commercial and industrial business solutions. Based in Mumbai, serving India.",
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
      // Service schema for each sector
      ...SECTORS.map((sector) => ({
        "@type": "Service",
        "@id": `${SITE_URL}${sector.link}#service`,
        name: `${sector.title} Services`,
        description: sector.description,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "AdministrativeArea", name: "Mumbai Metropolitan Region" },
          { "@type": "Country", name: "India" },
        ],
        serviceType: sector.keyword,
        url: `${SITE_URL}${sector.link}`,
      })),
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