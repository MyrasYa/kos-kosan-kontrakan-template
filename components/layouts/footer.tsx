import Link from "next/link";
import { LuHouse, LuMapPin, LuPhone, LuClock, LuMail } from "react-icons/lu";
import { FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { site } from "@/content/site";
import { createWhatsAppLink } from "@/lib/links";
import { Container } from "@/components/ui/container";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-border bg-brand-deep text-neutral-100 transition-colors">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold tracking-tight text-white"
            >
              <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <LuHouse className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl leading-none">{site.name}</span>
                <span className="text-[11px] font-normal tracking-wider text-neutral-300 uppercase">
                  Kos & Kontrakan
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-300">
              {site.description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex size-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-primary"
              >
                <FaWhatsapp className="size-4.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-primary"
              >
                <FaInstagram className="size-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/design-system"
                  className="text-xs text-neutral-400 transition-colors hover:text-neutral-200"
                >
                  Design System (Internal)
                </Link>
              </li>
            </ul>
          </div>

          {/* Room Categories */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Tipe Hunian
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link
                  href="/kamar/kamar-standar"
                  className="transition-colors hover:text-white"
                >
                  Kamar Standar (Kos 1 Orang)
                </Link>
              </li>
              <li>
                <Link
                  href="/kamar/kamar-deluxe"
                  className="transition-colors hover:text-white"
                >
                  Kamar Deluxe (Kos 1-2 Orang)
                </Link>
              </li>
              <li>
                <Link
                  href="/kamar/kamar-premium"
                  className="transition-colors hover:text-white"
                >
                  Kamar Premium (Kos Eksekutif)
                </Link>
              </li>
              <li>
                <Link
                  href="/kamar/kontrakan-2-kamar"
                  className="transition-colors hover:text-white"
                >
                  Kontrakan 2 Kamar (Keluarga)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Kontak & Operasional
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <LuMapPin className="mt-0.5 size-4 shrink-0 text-primary-foreground" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <LuPhone className="size-4 shrink-0 text-primary-foreground" />
                <a
                  href={createWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <LuMail className="size-4 shrink-0 text-primary-foreground" />
                <span>{site.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <LuClock className="size-4 shrink-0 text-primary-foreground" />
                <span>{site.operatingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-400 sm:flex-row">
          <p>
            © {currentYear} {site.legalName}. Hak cipta dilindungi.
          </p>
          <p className="text-neutral-400">
            Dikelola secara langsung oleh pemilik hunian.
          </p>
        </div>
      </Container>
    </footer>
  );
}
