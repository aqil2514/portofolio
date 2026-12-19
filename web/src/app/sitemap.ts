import { SITE_URL } from "@/constant/seo";
import { MetadataRoute } from "next";
import { getProjectSlugs } from "@/data/getProjects";

const LAST_MODIFIED: Record<string, string> = {
  "":          "2026-06-08",
  "about-me":  "2026-06-08",
  "projects":  "2026-12-19",
  "pdf":       "2026-06-08",
  "contact":   "2026-02-01",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const locales = ["id", "en"];
  const routes = ["", "about-me", "contact", "pdf", "projects"];

  const pages = locales.flatMap((locale) =>
    routes.map((route) => ({
      url: route === "" ? `${baseUrl}/${locale}` : `${baseUrl}/${locale}/${route}`,
      lastModified: new Date(LAST_MODIFIED[route]),
    }))
  );

  const projectPages = locales.flatMap((locale) =>
    getProjectSlugs().map((slug) => ({
      url: `${baseUrl}/${locale}/projects/${slug}`,
      lastModified: new Date(LAST_MODIFIED.projects),
    }))
  );

  return [...pages, ...projectPages];
}
