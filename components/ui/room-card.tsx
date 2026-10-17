import Image from "next/image";
import Link from "next/link";
import { LuUser, LuBath, LuArrowRight } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { IoCheckmarkOutline } from "react-icons/io5";
import { AiOutlineClose } from "react-icons/ai";
import type { RoomItem } from "@/content/kamar";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { createRoomSurveyWhatsAppLink } from "@/lib/links";
import { getFacilityIcon } from "@/lib/facilities";

export type RoomCardProps = {
  room: RoomItem;
  className?: string;
};

export function RoomCard({ room, className }: RoomCardProps) {
  const isAvailable = room.status === "tersedia";
  const facility = room.fasilitas[1] || "Ventilasi";

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-all duration-300 ease-smooth hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-md ${
        className || ""
      }`}
    >
      {/* Image & Badges */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
        <Image
          src={room.fotoUtama}
          alt={`Foto ${room.tipe} di GreenStay`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
        />

        {/* Availability Badge */}
        <div className="absolute top-3 right-3">
          <Badge
            variant={isAvailable ? "success" : "destructive"}
            className="shadow-xs"
          >
            {isAvailable ? (
              <IoCheckmarkOutline className="size-3.5" />
            ) : (
              <AiOutlineClose className="size-3" />
            )}
            <span>{room.statusLabel}</span>
          </Badge>
        </div>

        {/* Category Pill */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-sm bg-background/90 px-2 py-0.5 text-xs font-semibold tracking-wider text-foreground uppercase backdrop-blur-xs">
            {room.kategori === "kos" ? "Kamar Kos" : "Kontrakan"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              <Link
                href={`/kamar/${room.slug}`}
                className="transition-colors hover:text-primary"
              >
                {room.tipe}
              </Link>
            </h3>

            <p className="mt-0.5 text-xs text-muted-foreground">
              {room.ukuran}
            </p>
          </div>
        </div>

        {/* Key Features Icons */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-border py-2.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <LuUser className="size-3.5 text-primary" />
            <span>{room.kapasitas}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <LuBath className="size-3.5 text-primary" />
            <span>{room.kamarMandi}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {getFacilityIcon(facility, {
              className: "size-3.5 text-primary",
            })}
            <span>{facility}</span>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              Harga Sewa
            </span>

            <div className="flex items-baseline gap-1">
              <span className="text-lg font-extrabold tracking-tight text-primary">
                {room.hargaFormatted}
              </span>
              <span className="text-xs text-muted-foreground">/bulan</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/kamar/${room.slug}`}
              className={buttonStyles({
                variant: "outline",
                size: "sm",
                className: "flex-1 sm:flex-initial",
              })}
            >
              <span>Detail</span>
              <LuArrowRight className="size-3.5" />
            </Link>

            {isAvailable ? (
              <a
                href={createRoomSurveyWhatsAppLink(room.tipe)}
                target="_blank"
                rel="noopener noreferrer"
                title={`Chat WhatsApp survey ${room.tipe}`}
                className={buttonStyles({
                  variant: "primary",
                  size: "sm",
                  className: "px-2.5",
                })}
              >
                <FaWhatsapp className="size-4" />
                <span className="sr-only">Survey WA</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
