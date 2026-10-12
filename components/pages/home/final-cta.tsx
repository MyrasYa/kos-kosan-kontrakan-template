import { FaWhatsapp } from "react-icons/fa6";
import { home } from "@/content/home";
import { createWhatsAppLink } from "@/lib/links";
import { Container } from "@/components/ui/container";

export function FinalCta() {
  const { finalCta } = home;

  return (
    <section className="bg-primary py-16 text-primary-foreground sm:py-20">
      <Container className="text-center">
        <div className="mx-auto max-w-2xl space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            {finalCta.title}
          </h2>
          <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            {finalCta.description}
          </p>
          <div className="pt-4">
            <a
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-7 py-3.5 text-base font-bold text-primary shadow-md transition-transform hover:scale-102 hover:bg-neutral-100 active:scale-98"
            >
              <FaWhatsapp className="size-5" />
              <span>{finalCta.buttonLabel}</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
