"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { CatalogFilters, StatusFilter, slugify } from "./filters";
import { STATUS_LABEL_KEY } from "./StatusBadge";

export interface FacetData {
  total: number;
  statusCounts: Record<string, number>;
  categories: { name: string; count: number }[];
  techs: { name: string; count: number }[];
}

interface Props {
  filters: CatalogFilters;
  facets: FacetData;
  onChange: (f: CatalogFilters) => void;
  onReset: () => void;
}

const TOP_TECH = 10;

export function toggle(list: string[], value: string) {
  return list.includes(value)
    ? list.filter((v) => v !== value)
    : [...list, value];
}

export function FilterSidebar({ filters, facets, onChange, onReset }: Props) {
  const t = useTranslations("ProjectsCatalog");
  const [showAllTech, setShowAllTech] = useState(false);

  const statusOptions: { value: StatusFilter; label: string; count: number }[] = [
    { value: "all", label: t("statusAll"), count: facets.total },
    ...(["live", "on-progress", "archived"] as const).map((s) => ({
      value: s,
      label: t(STATUS_LABEL_KEY[s]),
      count: facets.statusCounts[s] ?? 0,
    })),
  ];

  const techs = showAllTech ? facets.techs : facets.techs.slice(0, TOP_TECH);

  return (
    <aside className="hidden w-72 shrink-0 lg:block">
      <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto rounded-2xl border border-white/15 bg-white/[0.05] p-5 [scrollbar-width:thin]">
        <label className="flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-black/15 px-3 text-sm focus-within:border-white/50">
          <Search className="size-4 shrink-0 text-white/60" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full bg-transparent text-white placeholder:text-white/50 focus:outline-none"
          />
        </label>

        <Group title={t("status")}>
          {statusOptions.map((o) => {
            const on = filters.status === o.value;
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange({ ...filters, status: o.value })}
                className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left text-sm text-white/85 hover:text-white"
              >
                <span
                  className={cn(
                    "size-[18px] shrink-0 rounded-full border-[1.5px] border-white/40",
                    on && "border-[5px] border-white"
                  )}
                />
                {o.label}
                <span className="ml-auto text-xs text-white/50">{o.count}</span>
              </button>
            );
          })}
        </Group>

        <Group title={t("category")}>
          {facets.categories.map((c) => {
            const value = slugify(c.name);
            const on = filters.categories.includes(value);
            return (
              <button
                key={c.name}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() =>
                  onChange({ ...filters, categories: toggle(filters.categories, value) })
                }
                className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 text-left text-sm text-white/85 hover:text-white"
              >
                <span
                  className={cn(
                    "flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] border-white/40",
                    on && "border-white bg-white text-[#183852]"
                  )}
                >
                  {on && <Check className="size-3" strokeWidth={3} />}
                </span>
                {c.name}
                <span className="ml-auto text-xs text-white/50">{c.count}</span>
              </button>
            );
          })}
        </Group>

        <Group title={t("tech")}>
          <div className="flex flex-wrap gap-1.5">
            {techs.map((tech) => {
              const value = slugify(tech.name);
              const on = filters.techs.includes(value);
              return (
                <button
                  key={tech.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    onChange({ ...filters, techs: toggle(filters.techs, value) })
                  }
                  className={cn(
                    "rounded-full border px-2.5 py-1.5 text-xs leading-none transition",
                    on
                      ? "border-white bg-white font-medium text-[#183852]"
                      : "border-white/20 bg-white/5 text-white/85 hover:border-white/45"
                  )}
                >
                  {tech.name} · {tech.count}
                </button>
              );
            })}
          </div>
          {facets.techs.length > TOP_TECH && (
            <button
              type="button"
              onClick={() => setShowAllTech((v) => !v)}
              className="mt-2 flex items-center gap-1 text-[13px] text-white/75 hover:text-white"
            >
              {showAllTech
                ? t("showLessTech")
                : t("showAllTech", { count: facets.techs.length })}
              <ChevronDown
                className={cn("size-3.5 transition", showAllTech && "rotate-180")}
              />
            </button>
          )}
        </Group>

        <button
          type="button"
          onClick={onReset}
          className="mt-5 w-full rounded-xl border border-white/20 py-2.5 text-sm text-white/90 hover:bg-white/10"
        >
          {t("resetAll")}
        </button>
      </div>
    </aside>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <h2 className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
        {title}
      </h2>
      {children}
    </div>
  );
}
