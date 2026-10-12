import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SkipLink } from "@/components/layouts/skip-link";
import { ThemeScript } from "@/components/layouts/theme-script";
import { Navbar } from "@/components/layouts/navbar";
import { Footer } from "@/components/layouts/footer";
import { FloatingWhatsApp } from "@/components/layouts/floating-whatsapp";
import { site } from "@/content/site";
import { getApartmentComplexJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL("https://greenstay.id"),
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 675,
        alt: "Gedung Hunian GreenStay Kos & Kontrakan di Tangerang",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const jsonLd = getApartmentComplexJsonLd();

  return (
    <html lang="id" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary">
        <ThemeScript />
        <SkipLink label={site.skipLinkLabel} />
        <Navbar />
        <main id="main-content" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
