"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { createWhatsAppLink } from "@/lib/links";

export function FloatingWhatsApp() {
  return (
    <aside aria-label="Aksi Cepat WhatsApp">
      <a
        href={createWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp untuk jadwalkan survey hunian"
        className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 sm:hidden"
      >
        <FaWhatsapp className="size-5" />
        <span>Survey WA</span>
      </a>
    </aside>
  );
}
