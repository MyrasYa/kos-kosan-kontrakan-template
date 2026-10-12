"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuMenu, LuX, LuHouse } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/content/site";
import { createWhatsAppLink } from "@/lib/links";
import { buttonStyles } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors">
      <Container className="flex h-16 items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-semibold text-foreground transition-opacity hover:opacity-90"
          aria-label={site.name}
        >
          <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs transition-transform group-hover:scale-105">
            <LuHouse className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-foreground">
              {site.name}
            </span>
            <span className="text-[10px] tracking-wider text-muted-foreground uppercase">
              Kos & Kontrakan
            </span>
          </div>
        </Link>

        {/* Desktop Navigation (max 5 links) */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navigasi Utama"
        >
          {site.nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-muted font-semibold text-primary"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden items-center gap-2 sm:flex">
          <ThemeToggle labels={site.theme} />
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles({
              variant: "primary",
              size: "sm",
              className: "shadow-xs",
            })}
          >
            <FaWhatsapp className="size-4" />
            <span>{site.ctaWhatsApp.label}</span>
          </a>
        </div>

        {/* Mobile Hamburger & Controls */}
        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle labels={site.theme} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {mobileMenuOpen ? (
              <LuX className="size-6" />
            ) : (
              <LuMenu className="size-6" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 sm:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Navigasi Mobile">
            {site.nav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                    isActive
                      ? "bg-muted font-semibold text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-border pt-3">
            <a
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className={buttonStyles({
                variant: "primary",
                size: "md",
                className: "w-full justify-center shadow-xs",
              })}
            >
              <FaWhatsapp className="size-4.5" />
              <span>{site.ctaWhatsApp.label}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
