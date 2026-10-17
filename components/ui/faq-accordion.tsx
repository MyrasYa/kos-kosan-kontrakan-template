"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
};

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div
      className={cn(
        "divide-y divide-border rounded-lg border border-border bg-background",
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const headingId = `faq-heading-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div key={item.question} className="transition-colors">
            <h3>
              <button
                type="button"
                id={headingId}
                aria-controls={panelId}
                aria-expanded={isOpen}
                onClick={() => toggle(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left text-base font-semibold text-foreground transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
              >
                <span>{item.question}</span>
                <LuChevronDown
                  className={cn(
                    "size-5 shrink-0 text-muted-foreground transition-transform duration-200",
                    isOpen && "rotate-180 text-primary",
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={headingId}
                className="px-5 pt-1 pb-5 text-sm leading-relaxed text-muted-foreground"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
