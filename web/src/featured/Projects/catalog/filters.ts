import { ProjectCard, ProjectStatus } from "@/@types/Projects";
import { Locale } from "@/@types/types";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";

export type StatusFilter = "all" | ProjectStatus;
export type SortMode = "featured" | "newest" | "name";
export type ViewMode = "grid" | "list";

export interface CatalogFilters {
  status: StatusFilter;
  categories: string[];
  techs: string[];
  search: string;
}

export const EMPTY_FILTERS: CatalogFilters = {
  status: "all",
  categories: [],
  techs: [],
  search: "",
};

export const STATUS_KEYS: ProjectStatus[] = ["live", "on-progress", "archived"];

export function slugify(str: string) {
  return str.toLowerCase().replace(/\s+/g, "-");
}

export function countActiveFilters(f: CatalogFilters) {
  return (
    (f.status !== "all" ? 1 : 0) + f.categories.length + f.techs.length
  );
}

/** Status: satu pilihan. Kategori dan teknologi: cocok salah satu di dalam grup, dan semua grup harus cocok. */
export function filterProjects(
  projects: ProjectCard[],
  f: CatalogFilters,
  locale: Locale
) {
  const query = f.search.trim().toLowerCase();

  return projects.filter((p) => {
    if (f.status !== "all" && p.status !== f.status) return false;

    if (
      f.categories.length > 0 &&
      !p.categories.some((c) => f.categories.includes(slugify(c)))
    )
      return false;

    if (
      f.techs.length > 0 &&
      !p.techStack.some((t) => f.techs.includes(slugify(t)))
    )
      return false;

    if (query) {
      const haystack = [
        p.title,
        getInternationalizationValue(p.shortDesc, locale),
        ...p.techStack,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function sortProjects(
  projects: ProjectCard[],
  mode: SortMode,
  allProjects: ProjectCard[],
  featuredOrder: string[]
) {
  const list = [...projects];

  if (mode === "name") {
    return list.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (mode === "newest") {
    const index = new Map(allProjects.map((p, i) => [p.slug, i]));
    return list.sort((a, b) => (index.get(b.slug) ?? 0) - (index.get(a.slug) ?? 0));
  }

  const rank = new Map(featuredOrder.map((slug, i) => [slug, i]));
  return list.sort(
    (a, b) => (rank.get(a.slug) ?? 999) - (rank.get(b.slug) ?? 999)
  );
}

/** Hitung jumlah proyek per nilai, dari semua proyek. */
export function countBy(values: string[][]) {
  const counts = new Map<string, number>();
  for (const group of values) {
    for (const v of group) counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  return counts;
}

export function filtersFromParams(params: URLSearchParams): CatalogFilters {
  const status = params.get("status");
  const list = (key: string) =>
    (params.get(key) ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s && s !== "all");

  return {
    status:
      status && (STATUS_KEYS as string[]).includes(status)
        ? (status as ProjectStatus)
        : "all",
    categories: list("category"),
    techs: list("tech"),
    search: params.get("search") ?? "",
  };
}

export function filtersToQuery(f: CatalogFilters, sort: SortMode, view: ViewMode) {
  const params = new URLSearchParams();
  if (f.status !== "all") params.set("status", f.status);
  if (f.categories.length) params.set("category", f.categories.join(","));
  if (f.techs.length) params.set("tech", f.techs.join(","));
  if (f.search.trim()) params.set("search", f.search.trim());
  if (sort !== "featured") params.set("sort", sort);
  if (view !== "grid") params.set("view", view);
  return params.toString();
}
