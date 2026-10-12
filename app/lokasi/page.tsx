import type { Metadata } from "next";
import Image from "next/image";
import {
  LuMapPin,
  LuClock,
  LuExternalLink,
  LuCar,
  LuBus,
} from "react-icons/lu";
import { site } from "@/content/site";
import { locationData } from "@/content/lokasi";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Lokasi & Akses Sekitar",
  description:
    "Lokasi strategis hunian GreenStay di Jl. Melati No. 12 Tangerang. Dekat kampus, halte transportasi umum, rumah sakit, dan minimarket 24 jam.",
};

export default function LokasiPage() {
  return (
    <Section className="py-10 sm:py-14">
      <Container>
        {/* Header */}
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            Aksesibilitas & Lingkungan
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Lokasi Strategis GreenStay
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {locationData.subtitle}
          </p>
        </div>

        {/* Location Address & Navigation Box */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-lg border border-border bg-surface-cream/40 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
                <LuMapPin className="size-4" />
                <span>Alamat Lengkap</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-foreground sm:text-2xl">
                {site.legalName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {locationData.address}
              </p>
              <div className="mt-4 rounded-md border border-border bg-background p-3 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Petunjuk Akses:
                </span>{" "}
                {locationData.mapEmbedHint}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                  })}
                >
                  <LuMapPin className="size-4" />
                  <span>Buka di Google Maps</span>
                  <LuExternalLink className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Travel Mode Guide */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-primary">
                  <LuCar className="size-4" />
                  <span>Kendaraan Pribadi</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Halaman parkir paving berkanopi di dalam gerbang untuk motor
                  dan mobil penghuni.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-primary">
                  <LuBus className="size-4" />
                  <span>Transportasi Umum</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Hanya 5–7 menit ke halte angkutan umum dan stasiun terdekat.
                </p>
              </div>
            </div>
          </div>

          {/* Landmarks / Points of Interest */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-lg font-bold text-foreground">
              Jarak ke Tempat Penting Sekitar
            </h2>
            <div className="space-y-4">
              {locationData.nearbyPlaces.map((place) => (
                <div
                  key={place.id}
                  className="flex items-center gap-4 rounded-lg border border-border bg-background p-4 transition-all hover:border-primary/40"
                >
                  <div className="relative size-18 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-primary">
                        {place.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-sm bg-muted px-2 py-0.5 text-xs font-bold text-foreground">
                        <LuClock className="size-3 text-primary" />
                        {place.timeEstimate}
                      </span>
                    </div>
                    <h3 className="mt-0.5 text-sm font-bold text-foreground">
                      {place.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {place.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
