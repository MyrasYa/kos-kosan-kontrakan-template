import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  LuWifi,
  LuUtensils,
  LuShirt,
  LuCar,
  LuShieldCheck,
  LuArmchair,
  LuCheck,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { facilities } from "@/content/fasilitas";
import { rooms } from "@/content/kamar";
import { createWhatsAppLink } from "@/lib/links";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";

export const metadata: Metadata = {
  title: "Fasilitas Lengkap",
  description:
    "Fasilitas lengkap hunian GreenStay: Wi-Fi cepat, dapur bersama, mesin cuci & jemuran, parkir berkanopi, dan keamanan 24 jam CCTV di Tangerang.",
};

const iconMap: Record<string, typeof LuWifi> = {
  LuWifi,
  LuUtensils,
  LuShirt,
  LuCar,
  LuShieldCheck,
  LuArmchair,
};

export default function FasilitasPage() {
  return (
    <Section className="py-10 sm:py-14">
      <Container>
        {/* Page Header */}
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            Kenyamanan Tanpa Kompromi
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Fasilitas Lengkap Hunian
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Semua fasilitas dirawat berkala untuk memastikan Anda dapat tinggal,
            belajar, dan beristirahat dengan rasa tenang dan nyaman.
          </p>
        </div>

        {/* Detailed Facilities Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => {
            const Icon = iconMap[f.iconName] || LuWifi;

            return (
              <div
                key={f.id}
                className="overflow-hidden rounded-lg border border-border bg-background transition-all hover:border-primary/40 hover:shadow-xs"
              >
                {f.image && (
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                    <Image
                      src={f.image}
                      alt={f.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-sage text-primary">
                      <Icon className="size-5" />
                    </div>
                    <h2 className="text-base font-bold text-foreground">
                      {f.name}
                    </h2>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {f.detailDescription}
                  </p>
                  {f.specs && (
                    <div className="mt-4 border-t border-border pt-4">
                      <ul className="space-y-1.5 text-xs text-foreground">
                        {f.specs.map((s) => (
                          <li key={s} className="flex items-center gap-2">
                            <LuCheck className="size-3.5 text-primary" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Table: Perbedaan Fasilitas Tiap Unit */}
        <div className="mt-16 rounded-lg border border-border bg-surface-cream/30 p-6 sm:p-8">
          <div className="max-w-xl space-y-1">
            <span className="text-xs font-semibold tracking-wider text-primary uppercase">
              Perbandingan Unit
            </span>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Fasilitas Berdasarkan Tipe Kamar
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Setiap tipe hunian memiliki perlengkapan interior tersendiri
              sesuai kebutuhan penghuni.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-3 pr-4 font-semibold">Tipe Unit</th>
                  <th className="px-4 py-3 font-semibold">Ukuran</th>
                  <th className="px-4 py-3 font-semibold">Pendingin</th>
                  <th className="px-4 py-3 font-semibold">Kamar Mandi</th>
                  <th className="px-4 py-3 font-semibold">Dapur</th>
                  <th className="py-3 pl-4 text-right font-semibold">
                    Harga / Bln
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-foreground">
                {rooms.map((room) => (
                  <tr
                    key={room.slug}
                    className="transition-colors hover:bg-muted/40"
                  >
                    <td className="py-3.5 pr-4 font-bold">
                      <Link
                        href={`/kamar/${room.slug}`}
                        className="hover:text-primary"
                      >
                        {room.tipe}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {room.ukuran}
                    </td>
                    <td className="px-4 py-3.5">{room.fasilitas[1]}</td>
                    <td className="px-4 py-3.5">{room.kamarMandi}</td>
                    <td className="px-4 py-3.5">
                      {room.kategori === "kontrakan"
                        ? "Dapur Pribadi"
                        : "Dapur Bersama"}
                    </td>
                    <td className="py-3.5 pl-4 text-right font-bold text-primary">
                      {room.hargaFormatted}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Survey Callout */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-lg bg-primary p-6 text-primary-foreground sm:flex-row sm:p-8">
          <div>
            <h3 className="text-lg font-bold sm:text-xl">
              Ingin mengecek langsung kondisi fasilitas?
            </h3>
            <p className="mt-1 text-xs text-primary-foreground/80 sm:text-sm">
              Kami siap menemani Anda melihat kamar, area dapur, dan tempat
              parkir secara langsung.
            </p>
          </div>
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-bold text-primary shadow-xs transition-transform hover:scale-102"
          >
            <FaWhatsapp className="size-4.5" />
            <span>Jadwalkan Survey</span>
          </a>
        </div>
      </Container>
    </Section>
  );
}
