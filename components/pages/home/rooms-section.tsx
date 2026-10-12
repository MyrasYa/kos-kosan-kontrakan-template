import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { home } from "@/content/home";
import { rooms } from "@/content/kamar";
import { RoomCard } from "@/components/ui/room-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/layouts/section";
import { buttonStyles } from "@/components/ui/button";

export function RoomsSection() {
  const { rooms: roomsCopy } = home;

  return (
    <Section className="border-b border-border bg-background">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              {roomsCopy.eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {roomsCopy.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {roomsCopy.description}
            </p>
          </div>

          <div>
            <Link
              href="/kamar"
              className={buttonStyles({
                variant: "outline",
                size: "md",
                className: "group whitespace-nowrap",
              })}
            >
              <span>{roomsCopy.allRoomsLinkText}</span>
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Room Grid — capped at 3 on homepage */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.slice(0, 3).map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
