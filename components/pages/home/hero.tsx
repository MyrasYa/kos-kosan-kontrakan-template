import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuStar, LuSparkles } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { home } from "@/content/home";
import { getAverageRating } from "@/content/testimoni";
import { createWhatsAppLink } from "@/lib/links";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  const { hero } = home;
  const ratingData = getAverageRating();

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface-cream/50 to-background py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Text Column */}
          <div className="animate-from-left space-y-6 lg:col-span-7">
            <div className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1 text-xs font-semibold tracking-wide text-primary shadow-2xs">
              <span className="size-2 rounded-full bg-primary" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="animate-fade-up text-3xl font-extrabold tracking-tight text-foreground delay-100 sm:text-4xl md:text-5xl lg:leading-[1.15]">
              {hero.title}
            </h1>

            <p className="animate-fade-up max-w-2xl text-base leading-relaxed text-muted-foreground delay-200 sm:text-lg">
              {hero.description}
            </p>

            {/* CTAs */}
            <div className="animate-fade-up flex flex-col gap-3 pt-2 delay-300 sm:flex-row sm:items-center">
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

            {/* Average Rating / Review Highlight (Dinamis dari Testimoni) */}
            <div className="animate-fade-up flex flex-wrap items-center gap-4 border-t border-border pt-6 delay-400 sm:gap-6">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {ratingData.score}
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  {ratingData.maxScore}
                </span>
              </div>

              <div className="h-8 w-px bg-border" />

              <div className="space-y-1">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: ratingData.stars }).map((_, i) => (
                    <LuStar
                      key={i}
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {hero.rating.label}
                  </span>
                  <span className="mx-1.5 text-border">|</span>
                  <span>{hero.rating.sublabel}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Image Column with scale-in and floating badge */}
          <div className="animate-from-right delay-100 lg:col-span-5">
            <div className="animate-scale-in relative mx-auto max-w-lg delay-200 lg:max-w-none">
              {/* Floating Trust Badge */}
              <div className="animate-float pointer-events-none absolute -bottom-3 -left-3 z-10 hidden items-center gap-2.5 rounded-lg border border-border bg-background/95 p-3 shadow-md backdrop-blur-xs sm:flex">
                <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <LuSparkles className="size-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">
                    Unit Siap Huni
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Bebas Biaya Survey
                  </p>
                </div>
              </div>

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
