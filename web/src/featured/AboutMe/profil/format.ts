import { Locale } from "@/@types/types";

const SHORT_MONTHS: Record<Locale, string[]> = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/** "2024-03-21" -> "Mar 2024". Dibaca dari teks tanggalnya langsung, jadi zona waktu tidak menggeser bulan. */
export function shortMonthYear(date: string | null | undefined, locale: Locale) {
  if (!date) return "";
  const [year, month] = date.split("-");
  const m = Number(month);
  if (!year || !m) return date;
  return `${SHORT_MONTHS[locale][m - 1]} ${year}`;
}

/** Ambil nilai bahasa dari array internasionalisasi (data Sanity lama memakai bentuk ini). */
export function pickLocale(arr: { _key: string; value: string }[] | undefined, locale: Locale) {
  return arr?.find((a) => a._key === locale)?.value?.trim() ?? "";
}
