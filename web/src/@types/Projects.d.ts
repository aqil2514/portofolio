import { BasicImage } from "./General";
import { InternationalizedArray } from "./Sanity";

export type ProjectSummary = Pick<
  ProjectCard,
  "title" | "liveUrl" | "image" | "techStack"
>;

export type ProjectShortDesc = Pick<
  ProjectCard,
  "title" | "shortDesc" | "categories" | "image" | "id" | "status" | "techStack"
>;

export type ProjectCardData = ProjectSummary | ProjectShortDesc;

export type ProjectStatus = "live" | "archived" | "on-progress";

export type ProjectCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "DevOps"
  | "Automation"
  | "AI Integration"
  | "Product Engineering";

export interface SubDemoTypes {
  description: InternationalizedArray[];
  title: string;
  videoUrl: string;
}

/** Screenshot tambahan untuk galeri di halaman detail. File diletakkan di /public/images/projects/... */
export interface ProjectScreenshot {
  src: string;
  alt?: string;
  caption?: InternationalizedArray[];
}

export type AccountPlatform = "youtube" | "tiktok" | "instagram" | "facebook";

/** Satu tautan akun konten (tanpa angka pengikut, karena cepat basi) */
export interface ProjectAccountLink {
  platform: AccountPlatform;
  url: string;
  /** Teks yang tampil, misalnya @handle atau nama halaman */
  label: string;
}

/** Akun konten per niche yang memakai proyek ini */
export interface ProjectAccountGroup {
  name: string;
  links: ProjectAccountLink[];
}

export interface ProjectFeatures {
  en: string;
  id: string;
  _key: string;
  _type: string;
}

// UTAMA
export interface ProjectCard {
  /** Unique ID */
  id: string;

  /** URL slug for /projects/[slug] */
  slug: string;

  /** Project title in multiple languages */
  title: string;

  /** Short description */
  shortDesc: InternationalizedArray[];

  /** Alasan proyek dibuat (opsional); kotak "Kenapa dibuat" tidak tampil kalau kosong */
  why?: InternationalizedArray[];

  /** Full description for detail modal/page */
  fullDesc?: InternationalizedArray[];

  /** Featured image */
  image: BasicImage;

  /** Demo links */
  subDemos?: SubDemoTypes[];

  /** Galeri screenshot opsional; bagian galeri tidak tampil kalau kosong */
  screenshots?: ProjectScreenshot[];

  /** Demo video (optional) */
  mainDemo?: string;

  status: ProjectStatus;

  /** Technology stacks used */
  techStack: string[];

  /** Skill groups this project relates to */
  categories: ProjectCategory[];

  features: ProjectFeatures[];

  liveUrl: string | null;
  sourceCode: string | null;

  /** Akun konten yang memakai proyek ini; bagiannya tidak tampil kalau kosong */
  accounts?: ProjectAccountGroup[];

  /** Situs perkenalan (landing page) opsional, tampil sebagai tombol tambahan kalau ada */
  websiteUrl?: string | null;
}
