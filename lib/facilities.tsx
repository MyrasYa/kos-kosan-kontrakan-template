import type { ReactNode } from "react";
import {
  LuBedSingle,
  LuBedDouble,
  LuBed,
  LuFan,
  LuSnowflake,
  LuShowerHead,
  LuBath,
  LuLaptop,
  LuShirt,
  LuRefrigerator,
  LuPlug,
  LuZap,
  LuSofa,
  LuUtensils,
  LuCar,
  LuSun,
  LuWind,
  LuWifi,
  LuCheck,
} from "react-icons/lu";

type FacilityIconOptions = {
  className?: string;
};

/**
 * Returns a context-appropriate icon element
 * for each room facility name.
 */
export function getFacilityIcon(
  facility: string,
  options: FacilityIconOptions = {},
): ReactNode {
  const lower = facility.toLowerCase();
  const className = options.className;

  if (
    lower.includes("stopkontak") ||
    lower.includes("colokan") ||
    lower.includes("plug")
  ) {
    return <LuPlug className={className} aria-hidden="true" />;
  }

  if (lower.includes("listrik") || lower.includes("token")) {
    return <LuZap className={className} aria-hidden="true" />;
  }

  if (lower.includes("kulkas") || lower.includes("refrigerator")) {
    return <LuRefrigerator className={className} aria-hidden="true" />;
  }

  if (lower.includes("ac") || lower.includes("pendingin")) {
    return <LuSnowflake className={className} aria-hidden="true" />;
  }

  if (lower.includes("kipas")) {
    return <LuFan className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("wifi") ||
    lower.includes("wi-fi") ||
    lower.includes("internet")
  ) {
    return <LuWifi className={className} aria-hidden="true" />;
  }

  if (lower.includes("shower")) {
    return <LuShowerHead className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("kamar mandi") ||
    lower.includes("toilet") ||
    lower.includes("bath")
  ) {
    return <LuBath className={className} aria-hidden="true" />;
  }

  if (lower.includes("single")) {
    return <LuBedSingle className={className} aria-hidden="true" />;
  }

  if (lower.includes("queen") || lower.includes("double")) {
    return <LuBedDouble className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("kasur") ||
    lower.includes("kamar tidur") ||
    lower.includes("bed")
  ) {
    return <LuBed className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("lemari") ||
    lower.includes("pakaian") ||
    lower.includes("wardrobe")
  ) {
    return <LuShirt className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("meja") ||
    lower.includes("kursi") ||
    lower.includes("kerja") ||
    lower.includes("belajar")
  ) {
    return <LuLaptop className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("ruang tamu") ||
    lower.includes("keluarga") ||
    lower.includes("sofa")
  ) {
    return <LuSofa className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("dapur") ||
    lower.includes("masak") ||
    lower.includes("wastafel")
  ) {
    return <LuUtensils className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("parkir") ||
    lower.includes("mobil") ||
    lower.includes("motor")
  ) {
    return <LuCar className={className} aria-hidden="true" />;
  }

  if (lower.includes("teras") || lower.includes("balkon")) {
    return <LuSun className={className} aria-hidden="true" />;
  }

  if (
    lower.includes("jendela") ||
    lower.includes("ventilasi") ||
    lower.includes("krei")
  ) {
    return <LuWind className={className} aria-hidden="true" />;
  }

  return <LuCheck className={className} aria-hidden="true" />;
}
