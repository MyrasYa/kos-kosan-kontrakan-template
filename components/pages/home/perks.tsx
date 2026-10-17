import { LuShieldCheck, LuMapPin, LuSparkles, LuSmile } from "react-icons/lu";
import { home } from "@/content/home";
import { Container } from "@/components/ui/container";

const iconMap: Record<string, typeof LuShieldCheck> = {
  LuShieldCheck,
  LuMapPin,
  LuSparkles,
  LuSmile,
};

export function Perks() {
  return (
    <section className="border-b border-border bg-surface-cream/40 py-10">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {home.perks.map((perk, index) => {
            const IconComponent = iconMap[perk.icon] || LuShieldCheck;

            return (
              <div
                key={perk.title}
                className="group flex items-start gap-3.5 rounded-lg border border-border/80 bg-background/80 p-4 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-primary/40 hover:shadow-sm"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-sage text-primary transition-transform duration-300 ease-smooth group-hover:scale-110">
                  <IconComponent className="size-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                      0{index + 1}
                    </span>
                    <h3 className="text-sm font-bold text-foreground">
                      {perk.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {perk.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
