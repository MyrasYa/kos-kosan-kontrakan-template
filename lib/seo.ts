import { site } from "@/content/site";
import { faqs } from "@/content/faq";

export function getApartmentComplexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Melati No. 12",
      addressLocality: site.city,
      addressRegion: site.province,
      postalCode: site.postalCode,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.1783,
      longitude: 106.6319,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      {
        "@type": "LocationFeatureSpecification",
        name: "Dapur Bersama",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Laundry / Mesin Cuci",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Parkir Motor & Mobil",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Keamanan CCTV 24 Jam",
        value: true,
      },
    ],
  };
}

export function getFaqPageJsonLd() {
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
