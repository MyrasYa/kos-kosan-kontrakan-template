import type { Metadata } from "next";
import { Hero } from "@/components/pages/home/hero";
import { Perks } from "@/components/pages/home/perks";
import { RoomsSection } from "@/components/pages/home/rooms-section";
import { GallerySection } from "@/components/pages/home/gallery-section";
import { FacilitiesSection } from "@/components/pages/home/facilities-section";
import { LocationSection } from "@/components/pages/home/location-section";
import { TestimonialsSection } from "@/components/pages/home/testimonials-section";
import { FaqSection } from "@/components/pages/home/faq-section";
import { FinalCta } from "@/components/pages/home/final-cta";
import { site } from "@/content/site";
import { getFaqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Beranda — Kos & Kontrakan Nyaman di Tangerang",
  description: site.description,
};

export default function HomePage() {
  const faqJsonLd = getFaqPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Perks />
      <RoomsSection />
      <GallerySection />
      <FacilitiesSection />
      <LocationSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
