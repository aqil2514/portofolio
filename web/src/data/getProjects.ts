import { ProjectCard, ProjectCategory } from "@/@types/Projects";
import kompasianaScrapper from "../../data/projects/kompasiana-scrapper.json";
import miniQuiz from "../../data/projects/mini-quiz.json";
import developerPortfolioPlatform from "../../data/projects/developer-portfolio-platform.json";
import flowtooly from "../../data/projects/flowtooly.json";
import n8nAutomation from "../../data/projects/n8n-automation.json";
import internalOperatingSystem from "../../data/projects/internal-operating-system.json";
import studinesia from "../../data/projects/studinesia.json";
import cromachainPresale from "../../data/projects/cromachain-presale.json";
import retailku from "../../data/projects/retailku.json";
import financialApp from "../../data/projects/financial-app.json";
import ajakkita from "../../data/projects/ajakkita.json";
import gasingo from "../../data/projects/gasingo.json";
import toolbelt from "../../data/projects/toolbelt.json";
import waybill from "../../data/projects/waybill.json";
import belajarInggris from "../../data/projects/belajar-inggris.json";

// Urutan sesuai waktu dibuat (paling lama di atas). Slug dipakai untuk URL /projects/[slug].
const projectEntries = [
  { slug: "kompasiana-scrapper", data: kompasianaScrapper },
  { slug: "mini-quiz", data: miniQuiz },
  { slug: "developer-portfolio-platform", data: developerPortfolioPlatform },
  { slug: "flowtooly", data: flowtooly },
  { slug: "n8n-automation", data: n8nAutomation },
  { slug: "internal-operating-system", data: internalOperatingSystem },
  { slug: "studinesia", data: studinesia },
  { slug: "cromachain-presale", data: cromachainPresale },
  { slug: "retailku", data: retailku },
  { slug: "financial-app", data: financialApp },
  { slug: "ajakkita", data: ajakkita },
  { slug: "gasingo", data: gasingo },
  { slug: "toolbelt", data: toolbelt },
  { slug: "waybill", data: waybill },
  { slug: "belajar-inggris", data: belajarInggris },
];

const projectsData = projectEntries.map((e) => e.data);

/**
 * Urutan tampil "Unggulan" di halaman Projects: proyek live paling kuat dulu,
 * lalu yang sedang dikerjakan, lalu arsip.
 */
export const FEATURED_ORDER = [
  "retailku",
  "financial-app",
  "ajakkita",
  "gasingo",
  "developer-portfolio-platform",
  "mini-quiz",
  "toolbelt",
  "waybill",
  "belajar-inggris",
  "cromachain-presale",
  "internal-operating-system",
  "n8n-automation",
  "studinesia",
  "flowtooly",
  "kompasiana-scrapper",
];

export function getProjectsData(): ProjectCard[] {
  return projectEntries.map(
    (e) => ({ ...e.data, slug: e.slug }) as unknown as ProjectCard
  );
}

export function getProjectBySlug(slug: string): ProjectCard | undefined {
  return getProjectsData().find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projectEntries.map((e) => e.slug);
}

export function getProjectCategories(): ProjectCategory[] {
  const all = projectsData.flatMap((p) => p.categories ?? []);
  return Array.from(new Set(all)).sort() as ProjectCategory[];
}

export function getProjectTechStack(): string[] {
  const all = projectsData.flatMap((p) => p.techStack ?? []);
  return Array.from(new Set(all)).sort();
}
