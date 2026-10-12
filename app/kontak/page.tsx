import type { Metadata } from "next";
import {
  LuClock,
  LuMapPin,
  LuCalendarCheck,
  LuShieldCheck,
  LuMail,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/content/site";
import { createWhatsAppLink } from "@/lib/links";
import { SurveyForm } from "@/components/pages/kontak/survey-form";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Kontak & Jadwal Survey",
  description:
    "Hubungi pengelola GreenStay di Tangerang untuk informasi ketersediaan kamar, jadwal survey lokasi, dan pertanyaan seputar tata tertib kos dan kontrakan.",
};

export default function KontakPage() {
  return (
    <Section className="py-10 sm:py-14">
      <Container>
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            Layanan Informasi
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Hubungi Pengelola & Jadwalkan Survey
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Kami siap membantu menjawab pertanyaan seputar ketersediaan kamar,
            biaya, serta menyambut kunjungan survey Anda.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left: Contact Info & Steps */}
          <div className="space-y-6 lg:col-span-5">
            {/* Direct WhatsApp Callout */}
            <div className="rounded-lg border border-border bg-surface-cream/50 p-6">
              <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                Respon Tercepat
              </span>
              <h2 className="mt-1 text-lg font-bold text-foreground">
                Chat Langsung via WhatsApp
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Tanyakan ketersediaan kamar secara instan tanpa perlu menunggu
                balasan email.
              </p>
              <div className="mt-4">
                <a
                  href={createWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    className: "w-full justify-center shadow-xs",
                  })}
                >
                  <FaWhatsapp className="size-4.5" />
                  <span>Chat WhatsApp ({site.phoneDisplay})</span>
                </a>
              </div>
            </div>

            {/* Information List */}
            <div className="space-y-4 rounded-lg border border-border bg-background p-6">
              <div className="flex items-start gap-3">
                <LuClock className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    Jam Operasional & Pelayanan
                  </h3>
                  <p className="text-sm font-semibold text-foreground">
                    {site.operatingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LuMapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    Alamat Fisik
                  </h3>
                  <p className="text-sm font-semibold text-foreground">
                    {site.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LuMail className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    Email Resmi
                  </h3>
                  <p className="text-sm font-semibold text-foreground">
                    {site.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Simple Survey Steps */}
            <div className="rounded-lg border border-border bg-background p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                <LuCalendarCheck className="size-4 text-primary" />
                <span>Cara Menjadwalkan Survey</span>
              </h3>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-xs leading-relaxed text-muted-foreground">
                <li>Tentukan tipe kamar yang ingin Anda lihat.</li>
                <li>Pilih perkiraan waktu survey (pagi, siang, atau sore).</li>
                <li>Kirim pesan konfirmasi kepada pemilik via WhatsApp.</li>
                <li>
                  Pemilik akan menyambut Anda langsung di lokasi GreenStay.
                </li>
              </ol>
            </div>

            {/* House Rules Brief */}
            <div className="rounded-lg border border-border bg-surface-cream/30 p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                <LuShieldCheck className="size-4 text-primary" />
                <span>Aturan Singkat Hunian</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                <li>• Jam berkunjung tamu maksimal pukul 22.00 WIB.</li>
                <li>• Dilarang merokok di dalam kamar tidur.</li>
                <li>
                  • Wajib menjaga kebersihan dapur bersama & lorong kamar.
                </li>
                <li>
                  • Lingkungan kondusif, dilarang membuat kegaduhan larut malam.
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-border bg-background p-6 shadow-xs sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Formulir Jadwal Survey
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Isi form berikut untuk otomatis menyiapkan pesan survey ke
                WhatsApp kami.
              </p>
              <div className="mt-6">
                <SurveyForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
