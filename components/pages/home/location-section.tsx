import Image from "next/image";
import Link from "next/link";
import { LuMapPin, LuArrowRight, LuClock } from "react-icons/lu";
import { home } from "@/content/home";
import { locationData } from "@/content/lokasi";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";
import { buttonStyles } from "@/components/ui/button";

export function LocationSection() {
  const { location: copy } = home;

  return (
    <Section className="border-b border-border bg-surface-cream/30">
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              {copy.eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {copy.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {copy.description}
            </p>
          </div>

          <div>
            <Link
              href="/lokasi"
              className={buttonStyles({
                variant: "outline",
                size: "md",
                className: "group whitespace-nowrap",
              })}
            >
              <span>Lihat Detail Lokasi & Peta</span>
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Address Card & Highlights */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-14">
          {/* Address Callout */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-border bg-background p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
                <LuMapPin className="size-4" />
                <span>Alamat Resmi</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-foreground">
                {site.name} Kos & Kontrakan
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {locationData.address}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {locationData.mapEmbedHint}
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "primary",
                    size: "sm",
                    className: "w-full justify-center",
                  })}
                >
                  <LuMapPin className="size-4" />
                  <span>Buka di Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Surrounding Places List */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9">
            {locationData.nearbyPlaces.map((place) => (
              <div
                key={place.id}
                className="group flex gap-4 rounded-lg border border-border bg-background p-4 transition-all hover:border-primary/40 hover:shadow-2xs"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-primary">
                      {place.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-sm bg-muted px-1.5 py-0.5 text-[10px] font-bold text-foreground">
                      <LuClock className="size-3 text-primary" />
                      {place.timeEstimate}
                    </span>
                  </div>
                  <h4 className="mt-0.5 text-sm font-bold text-foreground">
                    {place.name}
                  </h4>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                    {place.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
