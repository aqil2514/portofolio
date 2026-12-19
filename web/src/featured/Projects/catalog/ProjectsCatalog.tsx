"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { ChevronDown, LayoutGrid, List } from "lucide-react";
import { ProjectCard } from "@/@types/Projects";
import { Locale } from "@/@types/types";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { CatalogCard } from "./CatalogCard";
import { FacetData, FilterSidebar } from "./FilterSidebar";
import { MobileFilters } from "./MobileFilters";
import { STATUS_LABEL_KEY } from "./StatusBadge";
import {
  CatalogFilters,
  EMPTY_FILTERS,
  SortMode,
  ViewMode,
  countBy,
  filterProjects,
  filtersFromParams,
  filtersToQuery,
  slugify,
  sortProjects,
} from "./filters";

interface Props {
  projects: ProjectCard[];
  featuredOrder: string[];
}

const SORTS: SortMode[] = ["featured", "newest", "name"];
const SORT_LABEL = {
  featured: "sortFeatured",
  newest: "sortNewest",
  name: "sortName",
} as const satisfies Record<SortMode, string>;

export function ProjectsCatalog({ projects, featuredOrder }: Props) {
  const t = useTranslations("ProjectsCatalog");
  const locale = useLocale() as Locale;
  const params = useSearchParams();

  const [filters, setFilters] = useState<CatalogFilters>(() =>
    filtersFromParams(new URLSearchParams(params.toString()))
  );
  const [sort, setSort] = useState<SortMode>(() => {
    const s = params.get("sort") as SortMode | null;
    return s && SORTS.includes(s) ? s : "featured";
  });
  const [view, setView] = useState<ViewMode>(() =>
    params.get("view") === "list" ? "list" : "grid"
  );

  // Simpan filter di URL supaya hasil filter bisa dibagikan lewat link.
  useEffect(() => {
    const query = filtersToQuery(filters, sort, view);
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", url);
  }, [filters, sort, view]);

  const facets: FacetData = useMemo(() => {
    const statusCounts = countBy(projects.map((p) => [p.status]));
    const cats = countBy(projects.map((p) => p.categories));
    const techs = countBy(projects.map((p) => p.techStack));
    const byCount = (m: Map<string, number>) =>
      [...m.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    return {
      total: projects.length,
      statusCounts: Object.fromEntries(statusCounts),
      categories: byCount(cats),
      techs: byCount(techs),
    };
  }, [projects]);

  const shown = useMemo(
    () =>
      sortProjects(
        filterProjects(projects, filters, locale),
        sort,
        projects,
        featuredOrder
      ),
    [projects, filters, locale, sort, featuredOrder]
  );

  const nameOf = (list: { name: string }[], slug: string) =>
    list.find((x) => slugify(x.name) === slug)?.name ?? slug;

  const activeChips = [
    ...(filters.status !== "all"
      ? [
          {
            key: `s-${filters.status}`,
            label: t(STATUS_LABEL_KEY[filters.status]),
            remove: () => setFilters({ ...filters, status: "all" }),
          },
        ]
      : []),
    ...filters.categories.map((c) => ({
      key: `c-${c}`,
      label: nameOf(facets.categories, c),
      remove: () =>
        setFilters({ ...filters, categories: filters.categories.filter((x) => x !== c) }),
    })),
    ...filters.techs.map((c) => ({
      key: `t-${c}`,
      label: nameOf(facets.techs, c),
      remove: () => setFilters({ ...filters, techs: filters.techs.filter((x) => x !== c) }),
    })),
  ];

  const reset = () => setFilters(EMPTY_FILTERS);

  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 pt-20 pb-24 sm:px-6 lg:px-10 lg:pt-16">
      <div className="lg:flex lg:gap-9">
        <FilterSidebar
          filters={filters}
          facets={facets}
          onChange={setFilters}
          onReset={reset}
        />

        <div className="min-w-0 flex-1">
          <header className="pr-14 lg:pr-16">
            <h1
              className={cn(
                fontCinzel.className,
                "text-[30px] font-bold leading-tight text-white sm:text-4xl"
              )}
            >
              {t("title")}
            </h1>
            <p className="mt-1.5 text-sm font-light text-white/80 sm:text-[15px]">
              {t("subtitle", { count: projects.length })}
            </p>
          </header>

          <div className="mt-5">
            <MobileFilters
              filters={filters}
              facets={facets}
              onChange={setFilters}
              previewCount={(f) => filterProjects(projects, f, locale).length}
              activeChips={activeChips}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3">
            <p className="text-[13px] text-white/75 sm:text-sm">
              {t.rich("showing", {
                shown: shown.length,
                total: projects.length,
                b: (chunks) => <b className="font-semibold text-white">{chunks}</b>,
              })}
            </p>

            {activeChips.length > 0 && (
              <div className="hidden flex-wrap gap-1.5 lg:flex">
                {activeChips.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={c.remove}
                    aria-label={t("removeFilter", { name: c.label })}
                    className="flex items-center gap-1 rounded-full border border-amber-200/40 bg-amber-200/15 px-3 py-1.5 text-[13px] leading-none text-amber-100 hover:bg-amber-200/25"
                  >
                    {c.label} <span aria-hidden>×</span>
                  </button>
                ))}
              </div>
            )}

            <div className="ml-auto flex items-center gap-2">
              <label className="relative">
                <span className="sr-only">{t("sortLabel")}</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  className="h-10 appearance-none rounded-xl border border-white/20 bg-white/[0.06] pr-8 pl-3 text-[13px] text-white focus:border-white/50 focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s} value={s} className="bg-[#1b3e58]">
                      {t("sortLabel")}: {t(SORT_LABEL[s])}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-3 right-2.5 size-4 text-white/70" />
              </label>

              <div className="hidden h-10 items-center gap-0.5 rounded-xl border border-white/20 p-1 sm:flex">
                {(["grid", "list"] as const).map((v) => {
                  const Icon = v === "grid" ? LayoutGrid : List;
                  return (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={view === v}
                      aria-label={t(v === "grid" ? "viewGrid" : "viewList")}
                      onClick={() => setView(v)}
                      className={cn(
                        "rounded-lg p-1.5 text-white/70",
                        view === v && "bg-white/20 text-white"
                      )}
                    >
                      <Icon className="size-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {shown.length > 0 ? (
            <div
              className={cn(
                "mt-4 grid gap-3 sm:gap-4",
                view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
              )}
            >
              {shown.map((p, i) => (
                <CatalogCard key={p.slug} project={p} view={view} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-white/25 px-6 py-14 text-center">
              <p className="text-white/80">{t("empty")}</p>
              <button
                type="button"
                onClick={reset}
                className="mt-4 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#183852]"
              >
                {t("resetAll")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
