"use client";

import { useState, useMemo } from "react";
import { LuSearch, LuX } from "react-icons/lu";
import type { RoomItem, RoomCategory, RoomStatus } from "@/content/kamar";
import { RoomCard } from "@/components/ui/room-card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export type RoomFilterListProps = {
  initialRooms: RoomItem[];
};

export function RoomFilterList({ initialRooms }: RoomFilterListProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "semua" | RoomCategory
  >("semua");
  const [selectedStatus, setSelectedStatus] = useState<"semua" | RoomStatus>(
    "semua",
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRooms = useMemo(() => {
    return initialRooms.filter((room) => {
      // Category filter
      if (selectedCategory !== "semua" && room.kategori !== selectedCategory) {
        return false;
      }
      // Status filter
      if (selectedStatus !== "semua" && room.status !== selectedStatus) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesTipe = room.tipe.toLowerCase().includes(query);
        const matchesFasilitas = room.fasilitas.some((f) =>
          f.toLowerCase().includes(query),
        );
        const matchesDeskripsi = room.deskripsi.toLowerCase().includes(query);
        if (!matchesTipe && !matchesFasilitas && !matchesDeskripsi) {
          return false;
        }
      }
      return true;
    });
  }, [initialRooms, selectedCategory, selectedStatus, searchQuery]);

  function resetFilters() {
    setSelectedCategory("semua");
    setSelectedStatus("semua");
    setSearchQuery("");
  }

  return (
    <div className="space-y-8">
      {/* Filters Bar */}
      <div className="rounded-lg border border-border bg-surface-cream/40 p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:col-span-5 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedCategory("semua")}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "semua"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Semua ({initialRooms.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory("kos")}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "kos"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Kamar Kos
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory("kontrakan")}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "kontrakan"
                  ? "cursor-pointer bg-primary text-primary-foreground shadow-2xs"
                  : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Rumah Kontrakan
            </button>
          </div>

          {/* Status Dropdown */}
          <div className="cursor-pointer sm:col-span-3">
            <label htmlFor="status-filter" className="sr-only">
              Filter Status
            </label>
            <Select
              id="status-filter"
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value as "semua" | RoomStatus)
              }
              className="h-9 text-xs"
            >
              <option value="semua">Semua Status</option>
              <option value="tersedia">Hanya Tersedia</option>
              <option value="penuh">Hanya Penuh</option>
            </Select>
          </div>

          {/* Search Bar */}
          <div className="relative sm:col-span-4">
            <label htmlFor="search-input" className="sr-only">
              Cari Tipe Kamar
            </label>
            <div className="relative">
              <LuSearch className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="search-input"
                type="text"
                placeholder="Cari tipe, kasur, atau AC..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9 text-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus kata kunci pencarian"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <LuX className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results Count & Active Filters Indicator */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          Menampilkan{" "}
          <span className="font-bold text-foreground">
            {filteredRooms.length}
          </span>{" "}
          unit
        </p>
        {(selectedCategory !== "semua" ||
          selectedStatus !== "semua" ||
          searchQuery !== "") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-7 text-xs text-primary"
          >
            Reset Filter
          </Button>
        )}
      </div>

      {/* Rooms Grid or Empty State */}
      {filteredRooms.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <p className="text-base font-semibold text-foreground">
            Tidak ada unit yang sesuai dengan kriteria pencarian
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba ubah kata kunci atau setel ulang filter kategori dan status.
          </p>
          <div className="mt-5">
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset Semua Filter
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
