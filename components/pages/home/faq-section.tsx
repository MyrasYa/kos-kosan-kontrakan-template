import { home } from "@/content/home";
import { faqs } from "@/content/faq";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";

export function FaqSection() {
  const { faq: copy } = home;

  return (
    <Section className="border-b border-border bg-surface-cream/30">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-5">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              {copy.eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {copy.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {copy.description}
            </p>
            <div className="rounded-lg border border-border bg-background p-4 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">
                Punya pertanyaan lain?
              </span>
              <p className="mt-1">
                Jangan ragu untuk bertanya langsung kepada pemilik via WhatsApp
                mengenai ketersediaan, deposit, atau aturan sewa.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
