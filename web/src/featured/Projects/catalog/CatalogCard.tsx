"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { ProjectCard } from "@/@types/Projects";
import { Locale } from "@/@types/types";
import { Link } from "@/i18n/navigations";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";
import { StatusBadge } from "./StatusBadge";
import { ViewMode } from "./filters";

/** Ambil beberapa teknologi pertama yang muat di satu baris, sisanya jadi "+N". */
function pickTech(tech: string[], max: number, budget: number) {
  const picked: string[] = [];
  let used = 0;
  for (const t of tech.slice(0, max)) {
    if (picked.length && used + t.length > budget) break;
    picked.push(t);
    used += t.length + 3;
  }
  return { picked, rest: tech.length - picked.length };
}

interface Props {
  project: ProjectCard;
  view: ViewMode;
  priority?: boolean;
}

/**
 * Di HP kartu selalu ringkas (gambar kecil di kiri). Mulai lebar `sm`,
 * tampilan grid jadi kartu tegak dan tampilan daftar jadi kartu mendatar besar.
 */
export function CatalogCard({ project, view, priority }: Props) {
  const locale = useLocale() as Locale;
  const desc = getInternationalizationValue(project.shortDesc, locale);
  const grid = view === "grid";
  const { picked, rest } = pickTech(project.techStack, 3, grid ? 26 : 40);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-2.5 text-white transition",
        "hover:border-white/35 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-white",
        grid && "sm:flex-col sm:gap-0 sm:overflow-hidden sm:p-0",
        !grid && "sm:gap-5 sm:p-3"
      )}
    >
      <div
        className={cn(
          "relative size-[104px] shrink-0 overflow-hidden rounded-xl bg-white/5",
          grid && "sm:h-auto sm:w-full sm:aspect-[16/9] sm:rounded-none",
          !grid && "sm:h-36 sm:w-60"
        )}
      >
        <Image
          src={project.image.imageSrc}
          alt={project.image.imageAlt ?? project.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 104px, (max-width: 1280px) 50vw, 360px"
          className="object-cover object-left-top transition duration-500 group-hover:scale-[1.03] sm:object-top"
        />
      </div>

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col",
          grid && "sm:p-4",
          !grid && "sm:py-1"
        )}
      >
        <div
          className={cn(
            "flex flex-col-reverse items-start gap-1.5",
            "sm:flex-row sm:items-start sm:justify-between sm:gap-3"
          )}
        >
          <h3
            className={cn(
              fontCinzel.className,
              "text-base font-bold leading-snug sm:text-lg"
            )}
          >
            {project.title}
          </h3>
          <StatusBadge status={project.status} className="shrink-0" />
        </div>

        <p className="mt-0.5 hidden text-xs text-white/55 sm:block">
          {project.categories.slice(0, 3).join(" · ")}
        </p>

        <p
          className={cn(
            "mt-1 text-[13px] leading-relaxed text-white/75",
            grid ? "line-clamp-2" : "line-clamp-2 sm:line-clamp-3"
          )}
        >
          {desc}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2.5">
          {picked.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/20 bg-white/5 px-2 py-1 text-[11px] leading-none text-white/85"
            >
              {t}
            </span>
          ))}
          {rest > 0 && (
            <span className="rounded-md border border-white/20 bg-white/5 px-2 py-1 text-[11px] leading-none text-white/70">
              +{rest}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
