import { LuStar } from "react-icons/lu";
import { home } from "@/content/home";
import { testimonials, type TestimonialItem } from "@/content/testimoni";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";

function ReviewCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-border bg-surface-cream/40 p-5 shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-surface-cream/80">
      <div>
        {/* Rating Stars */}
        <div className="flex items-center gap-1 text-amber-500">
          {Array.from({ length: item.rating }).map((_, i) => (
            <LuStar
              key={i}
              className="size-3.5 fill-amber-400 text-amber-400"
            />
          ))}
        </div>
        <blockquote className="mt-3 text-sm leading-relaxed text-foreground">
          &ldquo;{item.content}&rdquo;
        </blockquote>
      </div>

      <div className="mt-4 border-t border-border pt-3">
        <span className="text-sm font-bold text-foreground">{item.name}</span>
        <p className="text-xs text-muted-foreground">
          {item.role} · {item.unit}
        </p>
      </div>
    </div>
  );
}

function MarqueeColumn({
  items,
  duration = "30s",
  className = "",
}: {
  items: TestimonialItem[];
  duration?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="animate-marquee-y flex flex-col gap-4 pb-4 hover:[animation-play-state:paused]"
        style={{ animationDuration: duration }}
      >
        {items.concat(items).map((item, idx) => (
          <ReviewCard key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const { testimonials: copy } = home;

  // Distribusi 7 testimoni ke 3 kolom untuk ritme scrolling vertikal yang seimbang
  const col1 = [
    testimonials[0],
    testimonials[2],
    testimonials[4],
    testimonials[6],
  ];
  const col2 = [
    testimonials[1],
    testimonials[3],
    testimonials[5],
    testimonials[0],
  ];
  const col3 = [
    testimonials[2],
    testimonials[4],
    testimonials[6],
    testimonials[1],
  ];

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
        </div>

        {/* Infinite Scroll Y Container dengan top/bottom fade gradient */}
        <div className="relative mt-10 h-[520px] overflow-hidden">
          {/* Top & Bottom Gradient Masks */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-background via-background/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-background via-background/80 to-transparent" />

          {/* Scrolling Grid Columns */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            <MarqueeColumn items={col1} duration="26s" />
            <MarqueeColumn
              items={col2}
              duration="34s"
              className="hidden sm:block"
            />
            <MarqueeColumn
              items={col3}
              duration="30s"
              className="hidden lg:block"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
