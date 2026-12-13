import {
  COMPANY_CITY,
  COMPANY_STREET_ADDRESS,
  PHONE_DISPLAY,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/constants";
import type { FAQItem } from "@/lib/data/faq";

export function postalAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: COMPANY_STREET_ADDRESS,
    addressLocality: COMPANY_CITY,
    addressCountry: "IL",
  };
}

export function localBusinessSchema(options?: {
  city?: string;
  url?: string;
  telephone?: string;
}) {
  const url = options?.url ?? SITE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url,
    telephone: options?.telephone ?? PHONE_DISPLAY,
    address: postalAddressSchema(),
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "$$",
    areaServed: options?.city ?? "Israel",
  };
}

export function medicalOrganizationSchema(url = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url,
    telephone: PHONE_DISPLAY,
    address: postalAddressSchema(),
    medicalSpecialty: "HomeHealth",
    areaServed: {
      "@type": "Country",
      name: "Israel",
    },
  };
}

export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function webPageSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function cityServiceSchema(name: string, description: string, url: string, city: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      telephone: PHONE_DISPLAY,
    },
    areaServed: {
      "@type": "City",
      name: city,
    },
  };
}

export function serviceSchema(name: string, description: string, url: string, telephone = PHONE_DISPLAY) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      telephone,
      address: postalAddressSchema(),
    },
    url,
    areaServed: {
      "@type": "Country",
      name: "Israel",
    },
  };
}
