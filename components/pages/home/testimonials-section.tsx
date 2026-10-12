import { LuStar } from "react-icons/lu";
import { home } from "@/content/home";
import { testimonials } from "@/content/testimoni";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";

export function TestimonialsSection() {
  const { testimonials: copy } = home;

  return (
    <Section className="border-b border-border bg-background">
      <Container>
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

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-border bg-surface-cream/30 p-6 transition-all hover:border-primary/40 hover:bg-surface-cream/50"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <LuStar key={i} className="size-4 fill-amber-500" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                  &ldquo;{item.content}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <span className="text-sm font-bold text-foreground">
                  {item.name}
                </span>
                <p className="text-xs text-muted-foreground">
                  {item.role} · {item.unit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
