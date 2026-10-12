import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { home } from "@/content/home";
import { createWhatsAppLink } from "@/lib/links";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  const { hero } = home;

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface-cream/50 to-background py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Text Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1 text-xs font-semibold tracking-wide text-primary shadow-2xs">
              <span className="size-2 rounded-full bg-primary" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:leading-[1.15]">
              {hero.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {hero.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({
                  variant: "primary",
                  size: "lg",
                  className: "shadow-xs",
                })}
              >
                <FaWhatsapp className="size-5" />
                <span>{hero.ctaWhatsApp.label}</span>
              </a>

              <Link
                href={hero.ctaRooms.href}
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                })}
              >
                <span>{hero.ctaRooms.label}</span>
                <LuArrowRight className="size-4.5" />
              </Link>
            </div>

            {/* Stats / Value Highlights */}
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <span className="text-xl font-bold tracking-tight text-foreground">
                    {stat.value}
                  </span>
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Outer decorative minimalist frame */}
              <div className="relative overflow-hidden rounded-lg border border-border bg-muted shadow-lg">
                <div className="relative aspect-4/3 w-full sm:aspect-16/11">
                  <Image
                    src="/images/hero.jpg"
                    alt="Gedung Hunian GreenStay Kos dan Kontrakan di Tangerang"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                {/* Image caption badge */}
                <div className="border-t border-border bg-background/95 p-3.5 backdrop-blur-xs">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">
                      GreenStay Tangerang
                    </span>
                    <span className="text-muted-foreground">
                      Jl. Melati No. 12
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
