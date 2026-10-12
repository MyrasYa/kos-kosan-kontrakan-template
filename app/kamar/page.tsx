import type { Metadata } from "next";
import { rooms } from "@/content/kamar";
import { RoomFilterList } from "@/components/pages/kamar/room-filter-list";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";

export const metadata: Metadata = {
  title: "Pilihan Kamar & Kontrakan",
  description:
    "Daftar lengkap kamar kos dan kontrakan GreenStay di Tangerang. Cek harga sewa per bulan, fasilitas lengkap, dan status ketersediaan unit.",
};

export default function KamarPage() {
  return (
    <Section className="py-10 sm:py-14">
      <Container>
        {/* Page Header */}
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            Daftar Hunian
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Pilihan Kamar & Kontrakan
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Temukan hunian yang pas untuk kenyamanan dan gaya hidup Anda. Semua
            harga transparan tanpa biaya siluman.
          </p>
        </div>

        {/* Filter & Listing */}
        <RoomFilterList initialRooms={rooms} />
      </Container>
    </Section>
  );
}
