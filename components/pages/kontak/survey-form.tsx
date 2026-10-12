"use client";

import { useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/content/site";
import { rooms } from "@/content/kamar";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function SurveyForm() {
  const [name, setName] = useState("");
  const [waNumber, setWaNumber] = useState("");
  const [selectedUnit, setSelectedUnit] = useState(
    rooms[0]?.tipe || "Kamar Deluxe",
  );
  const [surveyDate, setSurveyDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const text = `Halo ${site.name}, saya ${name} (${waNumber}).
Saya ingin menanyakan ketersediaan ${selectedUnit}.
Rencana tanggal survey: ${surveyDate || "segera"}.
Pesan tambahan: ${message || "-"}`;

    const encoded = encodeURIComponent(text);
    const cleanPhone = site.phone.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanPhone}?text=${encoded}`;

    setSubmitted(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitted && (
        <div className="rounded-md border border-success/40 bg-success/10 p-3.5 text-xs font-medium text-success-foreground">
          Membuka WhatsApp untuk mengirim pesan survey Anda...
        </div>
      )}

      <Field id="name" label="Nama Lengkap">
        <Input
          id="name"
          type="text"
          required
          placeholder="Nama Anda"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Field>

      <Field id="wa-number" label="Nomor WhatsApp">
        <Input
          id="wa-number"
          type="tel"
          required
          placeholder="Contoh: 08123456789"
          value={waNumber}
          onChange={(e) => setWaNumber(e.target.value)}
        />
      </Field>

      <Field id="selected-unit" label="Pilihan Unit yang Diminati">
        <Select
          id="selected-unit"
          value={selectedUnit}
          onChange={(e) => setSelectedUnit(e.target.value)}
        >
          {rooms.map((r) => (
            <option key={r.slug} value={r.tipe}>
              {r.tipe} ({r.hargaFormatted}/bln) - {r.statusLabel}
            </option>
          ))}
          <option value="Tanya Semua Unit">Tanya Rekomendasi Unit</option>
        </Select>
      </Field>

      <Field id="survey-date" label="Rencana Hari / Tanggal Survey (Opsional)">
        <Input
          id="survey-date"
          type="text"
          placeholder="Contoh: Sabtu sore / 15 Oktober 2026"
          value={surveyDate}
          onChange={(e) => setSurveyDate(e.target.value)}
        />
      </Field>

      <Field
        id="survey-message"
        label="Pertanyaan atau Catatan Tambahan (Opsional)"
      >
        <Textarea
          id="survey-message"
          rows={3}
          placeholder="Tuliskan pertanyaan seputar kos atau waktu kedatangan Anda..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Field>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center shadow-xs"
        >
          <FaWhatsapp className="size-5" />
          <span>Hubungi Via WhatsApp</span>
        </Button>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Formulir ini secara otomatis meneruskan data Anda langsung ke percakapan
        WhatsApp pengelola GreenStay.
      </p>
    </form>
  );
}
