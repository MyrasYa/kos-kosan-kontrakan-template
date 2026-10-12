import Link from "next/link";
import {
  LuWifi,
  LuUtensils,
  LuShirt,
  LuCar,
  LuShieldCheck,
  LuArmchair,
  LuArrowRight,
  LuCheck,
} from "react-icons/lu";
import { home } from "@/content/home";
import { facilities } from "@/content/fasilitas";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";
import { buttonStyles } from "@/components/ui/button";

const iconMap: Record<string, typeof LuWifi> = {
  LuWifi,
  LuUtensils,
  LuShirt,
  LuCar,
  LuShieldCheck,
  LuArmchair,
};

export function FacilitiesSection() {
  const { facilities: copy } = home;

  return (
    <Section className="border-b border-border bg-background">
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
              href="/fasilitas"
              className={buttonStyles({
                variant: "outline",
                size: "md",
                className: "group whitespace-nowrap",
              })}
            >
              <span>{copy.moreLinkText}</span>
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 6 Grid Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => {
            const Icon = iconMap[facility.iconName] || LuWifi;

            return (
              <div
                key={facility.id}
                className="group flex flex-col justify-between rounded-lg border border-border bg-surface-cream/30 p-6 transition-all hover:border-primary/40 hover:bg-surface-cream/50 hover:shadow-2xs"
              >
                <div>
                  <div className="flex size-12 items-center justify-center rounded-md bg-surface-sage text-primary transition-transform group-hover:scale-105">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-foreground">
                    {facility.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {facility.shortDescription}
                  </p>
                </div>

                {facility.specs && (
                  <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
                    {facility.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <LuCheck className="size-3.5 text-primary" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
