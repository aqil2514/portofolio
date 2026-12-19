"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CatalogFilters,
  EMPTY_FILTERS,
  StatusFilter,
  countActiveFilters,
  slugify,
} from "./filters";
import { FacetData, toggle } from "./FilterSidebar";
import { STATUS_LABEL_KEY } from "./StatusBadge";

interface Props {
  filters: CatalogFilters;
  facets: FacetData;
  onChange: (f: CatalogFilters) => void;
  /** Berapa proyek yang akan tampil kalau draf filter ini dipakai. */
  previewCount: (f: CatalogFilters) => number;
  activeChips: { key: string; label: string; remove: () => void }[];
}

const TOP_TECH = 12;

/** Baris cari + tombol Filter yang menempel di atas, plus lembar filter dari bawah. Hanya di bawah lebar `lg`. */
export function MobileFilters({
  filters,
  facets,
  onChange,
  previewCount,
  activeChips,
}: Props) {
  const t = useTranslations("ProjectsCatalog");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<CatalogFilters>(filters);
  const [showAllTech, setShowAllTech] = useState(false);
  const active = countActiveFilters(filters);

  const openSheet = (next: boolean) => {
    if (next) setDraft(filters);
    setOpen(next);
  };

  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: "all", label: t("statusAll") },
    ...(["live", "on-progress", "archived"] as const).map((s) => ({
      value: s,
      label: `${t(STATUS_LABEL_KEY[s])} ${facets.statusCounts[s] ?? 0}`,
    })),
  ];
  const techs = showAllTech ? facets.techs : facets.techs.slice(0, TOP_TECH);

  return (
    <div className="sticky top-0 z-40 -mx-4 border-y border-white/10 bg-[#1d4462]/95 px-4 py-2.5 pr-[4.5rem] backdrop-blur-md sm:-mx-6 sm:px-6 sm:pr-[4.75rem] lg:hidden">
      <div className="flex gap-2">
        <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-3 text-sm focus-within:border-white/50">
          <Search className="size-4 shrink-0 text-white/60" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full min-w-0 bg-transparent text-white placeholder:text-white/50 focus:outline-none"
          />
        </label>

        <Dialog.Root open={open} onOpenChange={openSheet}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 text-sm font-medium text-[#183852]"
            >
              <SlidersHorizontal className="size-4" />
              {t("filter")}
              {active > 0 && <span>· {active}</span>}
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-[300] bg-black/60" />
            <Dialog.Content
              aria-describedby={undefined}
              className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom fixed inset-x-0 bottom-0 z-[301] flex max-h-[88dvh] flex-col rounded-t-3xl border-t border-white/20 bg-[#1b3e58] text-white shadow-2xl"
            >
              <div className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-white/35" />
              <div className="flex items-center px-5 pt-3">
                <Dialog.Title className="text-lg font-semibold">
                  {t("filterTitle")}
                </Dialog.Title>
                <button
                  type="button"
                  onClick={() => setDraft({ ...EMPTY_FILTERS, search: draft.search })}
                  className="ml-auto px-2 py-2 text-sm text-white/75"
                >
                  {t("resetShort")}
                </button>
                <Dialog.Close
                  className="-mr-2 p-2 text-white/80"
                  aria-label={t("close")}
                >
                  <X className="size-5" />
                </Dialog.Close>
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-4">
                <SheetGroup title={t("status")}>
                  {statusOptions.map((o) => (
                    <Chip
                      key={o.value}
                      on={draft.status === o.value}
                      onClick={() => setDraft({ ...draft, status: o.value })}
                    >
                      {o.label}
                    </Chip>
                  ))}
                </SheetGroup>

                <SheetGroup title={t("category")}>
                  {facets.categories.map((c) => {
                    const value = slugify(c.name);
                    return (
                      <Chip
                        key={c.name}
                        on={draft.categories.includes(value)}
                        onClick={() =>
                          setDraft({ ...draft, categories: toggle(draft.categories, value) })
                        }
                      >
                        {c.name}
                      </Chip>
                    );
                  })}
                </SheetGroup>

                <SheetGroup title={t("tech")}>
                  {techs.map((tech) => {
                    const value = slugify(tech.name);
                    return (
                      <Chip
                        key={tech.name}
                        on={draft.techs.includes(value)}
                        onClick={() =>
                          setDraft({ ...draft, techs: toggle(draft.techs, value) })
                        }
                      >
                        {tech.name}
                      </Chip>
                    );
                  })}
                  {facets.techs.length > TOP_TECH && (
                    <Chip on={false} onClick={() => setShowAllTech((v) => !v)}>
                      {showAllTech
                        ? t("showLessTech")
                        : t("moreTech", { count: facets.techs.length - TOP_TECH })}
                    </Chip>
                  )}
                </SheetGroup>
              </div>

              <div className="border-t border-white/10 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={() => {
                    onChange(draft);
                    setOpen(false);
                  }}
                  className="w-full rounded-xl bg-white py-3.5 text-[15px] font-semibold text-[#183852]"
                >
                  {t("showResults", { count: previewCount(draft) })}
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      {activeChips.length > 0 && (
        <div className="-mr-[4.5rem] mt-2 flex gap-1.5 overflow-x-auto pr-4 [scrollbar-width:none] sm:-mr-[4.75rem]">
          {activeChips.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={c.remove}
              aria-label={t("removeFilter", { name: c.label })}
              className="flex shrink-0 items-center gap-1 rounded-full border border-amber-200/40 bg-amber-200/15 px-3 py-2 text-[13px] leading-none text-amber-100"
            >
              {c.label}
              <X className="size-3.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SheetGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <h3 className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "min-h-10 rounded-full border px-3.5 text-[13.5px] transition",
        on
          ? "border-white bg-white font-medium text-[#183852]"
          : "border-white/20 bg-white/5 text-white/90"
      )}
    >
      {children}
    </button>
  );
}
