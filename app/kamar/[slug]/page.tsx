import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LuUser,
  LuBath,
  LuMaximize2,
  LuBed,
  LuShieldAlert,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { IoCheckmarkOutline } from "react-icons/io5";
import { AiOutlineClose } from "react-icons/ai";
import { rooms, getRoomBySlug } from "@/content/kamar";
import { createRoomSurveyWhatsAppLink } from "@/lib/links";
import { getFacilityIcon } from "@/lib/facilities";
import { Badge } from "@/components/ui/badge";
import { RoomCard } from "@/components/ui/room-card";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";

export function generateStaticParams() {
  return rooms.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    return {
      title: "Kamar Tidak Ditemukan",
    };
  }

  return {
    title: `${room.tipe} — ${room.hargaFormatted}/bln`,
    description: room.deskripsi,
    openGraph: {
      title: `${room.tipe} — GreenStay Kos & Kontrakan`,
      description: room.deskripsi,
      images: [{ url: room.fotoUtama }],
    },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  const isAvailable = room.status === "tersedia";
  const otherRooms = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);
  const surveyWhatsAppUrl = createRoomSurveyWhatsAppLink(room.tipe);

  return (
    <div className="py-8 sm:py-12">
      <Container>
        {/* Breadcrumb & Back Link */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/kamar" className="hover:text-foreground">
            Kamar
          </Link>
          <span>/</span>
          <span className="font-semibold text-foreground">{room.tipe}</span>
        </nav>

        {/* Top Header & Price Overview */}
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-sm bg-muted px-2 py-0.5 text-xs font-semibold tracking-wider text-foreground uppercase">
                {room.kategori === "kos" ? "Kamar Kos" : "Rumah Kontrakan"}
              </span>
              <Badge variant={isAvailable ? "success" : "destructive"}>
                {isAvailable ? (
                  <IoCheckmarkOutline className="size-3.5" />
                ) : (
                  <AiOutlineClose className="size-3" />
                )}
                <span>{room.statusLabel}</span>
              </Badge>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              {room.tipe}
            </h1>
          </div>

          <div className="flex flex-col sm:items-end">
            <span className="text-xs tracking-wider text-muted-foreground uppercase">
              Harga Sewa
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold tracking-tight text-primary">
                {room.hargaFormatted}
              </span>
              <span className="text-sm text-muted-foreground">/bulan</span>
            </div>
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-12">
          {/* Main Photo */}
          <div className="relative aspect-16/10 overflow-hidden rounded-lg border border-border bg-muted sm:col-span-8">
            <Image
              src={room.fotoUtama}
              alt={`Foto utama ${room.tipe}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          </div>

          {/* Sub Photos */}
          <div className="grid grid-cols-2 gap-4 sm:col-span-4 sm:grid-cols-1">
            {room.galeri.slice(1, 3).map((img, idx) => (
              <div
                key={img + idx}
                className="relative aspect-16/10 overflow-hidden rounded-lg border border-border bg-muted"
              >
                <Image
                  src={img}
                  alt={`Detail ${room.tipe} ${idx + 2}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Detail Content & Sticky Action Card */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left: Specs & Description & Facilities */}
          <div className="space-y-10 lg:col-span-8">
            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 gap-4 rounded-lg border border-border bg-surface-cream/40 p-5 sm:grid-cols-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <LuMaximize2 className="size-3.5 text-primary" />
                  <span>Ukuran</span>
                </div>
                <p className="text-sm font-bold text-foreground">
                  {room.ukuran}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <LuBed className="size-3.5 text-primary" />
                  <span>Tipe Kasur</span>
                </div>
                <p className="text-sm font-bold text-foreground">
                  {room.tipeKasur}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <LuBath className="size-3.5 text-primary" />
                  <span>Kamar Mandi</span>
                </div>
                <p className="text-sm font-bold text-foreground">
                  {room.kamarMandi}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <LuUser className="size-3.5 text-primary" />
                  <span>Kapasitas</span>
                </div>
                <p className="text-sm font-bold text-foreground">
                  {room.kapasitas}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Deskripsi Unit
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {room.deskripsi}
              </p>
            </div>

            {/* Room Facilities */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Fasilitas yang Termasuk
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {room.fasilitas.map((fasil) => (
                  <li
                    key={fasil}
                    className="flex items-center gap-2.5 rounded-md border border-border bg-background p-3 text-sm text-foreground"
                  >
                    {getFacilityIcon(fasil, {
                      className: "size-4 shrink-0 text-primary",
                    })}
                    <span>{fasil}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* House Rules */}
            <div className="space-y-4 rounded-lg border border-border bg-surface-cream/30 p-6">
              <div className="flex items-center gap-2 text-foreground">
                <LuShieldAlert className="size-5 text-primary" />
                <h2 className="text-lg font-bold">Ketentuan & Tata Tertib</h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {room.peraturan.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Booking / Survey Action Box */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6 rounded-lg border border-border bg-background p-6 shadow-sm">
              <div>
                <span className="text-xs tracking-wider text-muted-foreground uppercase">
                  Status Kamar Saat Ini
                </span>
                <div className="mt-1 flex items-center gap-2">
                  <Badge variant={isAvailable ? "success" : "destructive"}>
                    {isAvailable ? (
                      <IoCheckmarkOutline className="size-3.5" />
                    ) : (
                      <AiOutlineClose className="size-3" />
                    )}
                    <span>{room.statusLabel}</span>
                  </Badge>
                  {isAvailable ? (
                    <span className="text-xs font-medium text-muted-foreground">
                      Siap disurvey & dihuni
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-muted-foreground">
                      Hubungi untuk daftar tunggu
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <span className="text-xs text-muted-foreground">
                  Total Biaya Sewa
                </span>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-primary">
                    {room.hargaFormatted}
                  </span>
                  <span className="text-xs text-muted-foreground">/bulan</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={surveyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "primary",
                    size: "lg",
                    className: "w-full justify-center shadow-xs",
                  })}
                >
                  <FaWhatsapp className="size-5" />
                  <span>Jadwalkan Survey</span>
                </a>

                <Link
                  href="/kontak"
                  className={buttonStyles({
                    variant: "outline",
                    size: "md",
                    className: "w-full justify-center",
                  })}
                >
                  <span>Tanya Informasi Lainnya</span>
                </Link>
              </div>

              <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                Pesan WhatsApp akan terisi otomatis dengan nama unit &ldquo;
                {room.tipe}&rdquo;. Tidak dipungut biaya survey.
              </p>
            </div>
          </div>
        </div>

        {/* Other Recommendations */}
        {otherRooms.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                  Rekomendasi Lain
                </span>
                <h2 className="mt-1 text-xl font-bold text-foreground">
                  Pilihan Unit Lainnya
                </h2>
              </div>
              <Link
                href="/kamar"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Lihat Semua Unit →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherRooms.map((r) => (
                <RoomCard key={r.slug} room={r} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
