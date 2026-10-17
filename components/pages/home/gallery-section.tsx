import Image from "next/image";
import { home } from "@/content/home";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";

const galleryItems = [
  {
    src: "/images/hero.jpg",
    alt: "Tampak depan gedung GreenStay kos dan kontrakan",
    caption: "Gedung Hunian GreenStay",
    className: "col-span-12 sm:col-span-8 lg:col-span-7 aspect-16/10",
  },
  {
    src: "/images/room-deluxe-1.jpg",
    alt: "Kamar tidur deluxe dengan AC dan meja kerja",
    caption: "Kamar Deluxe AC",
    className:
      "col-span-12 sm:col-span-4 lg:col-span-5 aspect-16/10 sm:aspect-auto sm:h-full",
  },
  {
    src: "/images/kontrakan-1.jpg",
    alt: "Ruang tamu bersih rumah kontrakan 2 kamar",
    caption: "Ruang Tamu Kontrakan",
    className: "col-span-12 sm:col-span-6 lg:col-span-4 aspect-4/3",
  },
  {
    src: "/images/facility-kitchen.jpg",
    alt: "Dapur bersama bersih dengan kompor gas dan wastafel",
    caption: "Dapur Bersama",
    className: "col-span-12 sm:col-span-6 lg:col-span-4 aspect-4/3",
  },
  {
    src: "/images/facility-lounge.jpg",
    alt: "Area bersantai lantai atas berudara sejuk",
    caption: "Area Santai & Balkon",
    className: "col-span-12 sm:col-span-12 lg:col-span-4 aspect-4/3",
  },
];

export function GallerySection() {
  const { gallery } = home;

  return (
    <Section className="border-b border-border bg-surface-cream/30">
      <Container>
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            {gallery.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {gallery.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {gallery.description}
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-12 gap-4 sm:gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden rounded-lg border border-border bg-muted shadow-2xs ${item.className}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="absolute bottom-3 left-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="rounded-sm bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  {item.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
