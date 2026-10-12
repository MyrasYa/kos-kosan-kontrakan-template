import { site } from "@/content/site";

export function createWhatsAppLink(message?: string): string {
  const cleanPhone = site.phone.replace(/[^0-9]/g, "");
  const text = message
    ? encodeURIComponent(message)
    : encodeURIComponent(site.ctaWhatsApp.defaultMessage);
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function createRoomSurveyWhatsAppLink(roomName: string): string {
  const message = `Halo GreenStay, saya tertarik dengan unit ${roomName}. Apakah unit tersebut masih tersedia? Saya ingin menjadwalkan survey.`;
  return createWhatsAppLink(message);
}
