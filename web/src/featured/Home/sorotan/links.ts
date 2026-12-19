/** Tautan kontak yang dipakai di Home. Sama dengan yang ada di halaman Kontak (SocialAccounts). */
export const CONTACT_LINKS = {
  whatsapp: "https://wa.me/6285693273746/",
  linkedin: "https://www.linkedin.com/in/aqil2514/",
  github: "https://github.com/aqil2514/",
  fiverr: "https://www.fiverr.com/s/jjZLA9v/",
} as const;

/** Teknologi yang ditampilkan di baris bawah hero. */
export const DAILY_TECH = [
  "Next.js",
  "NestJS",
  "Supabase",
  "PostgreSQL",
  "TailwindCSS",
  "Docker",
  "n8n",
  "Cloudflare",
];

/** Proyek yang disorot besar di Home, dan proyek kecil di bawahnya. */
export const SPOTLIGHT_SLUG = "retailku";
export const OTHER_SLUGS = ["financial-app", "toolbelt", "studio-bayangan"];

/** Fitur Retailku yang ditampilkan di sorotan (indeks di array `features`), cukup judul singkatnya. */
export const SPOTLIGHT_FEATURE_INDEXES = [0, 1, 3, 4];

/** Screenshot kasir untuk sorotan, diambil dari field `screenshots` proyek. */
export const SPOTLIGHT_SHOTS = {
  desktop: "/images/projects/retailku/pos-desktop-kasir.png",
  phone: "/images/projects/retailku/pos-hp-kasir-nota-bayar.png",
};

/** Ambil judul singkat fitur: bagian sebelum " - " atau ":". */
export function shortFeature(text: string) {
  return text.split(" - ")[0].split(":")[0].trim();
}

/** Buang emoji di depan judul (data Tentang Saya memakai emoji sebagai ikon). */
export function stripLeadingEmoji(text: string) {
  return text.replace(/^[^\p{L}\p{N}]+/u, "").trim();
}
