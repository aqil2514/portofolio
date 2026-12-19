import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigations";
import { FEATURED_ORDER, getProjectsData } from "@/data/getProjects";
import { CatalogCard } from "@/featured/Projects/catalog/CatalogCard";
import { OTHER_SLUGS, SPOTLIGHT_SLUG } from "./links";

export async function OtherProjects() {
  const t = await getTranslations("HomePage");
  const all = getProjectsData();
  const others = OTHER_SLUGS.map((s) => all.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const shown = new Set([SPOTLIGHT_SLUG, ...OTHER_SLUGS]);
  const also = FEATURED_ORDER.filter((s) => !shown.has(s))
    .slice(0, 4)
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="relative z-10 pt-14 sm:pt-[72px]">
      <div className="mb-5 flex items-end gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/55">
            {t("otherProjects")}
          </p>
          <h2
            className={cn(
              fontCinzel.className,
              "mt-1.5 text-2xl font-bold leading-tight sm:text-[32px]"
            )}
          >
            {t("moreCount", { count: all.length - 1 })}
          </h2>
        </div>
        <Link
          href="/projects"
          className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-white hover:underline"
        >
          <span className="hidden sm:inline">{t("openCatalog")}</span>
          <span className="sm:hidden">{t("allCount", { count: all.length })}</span>
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {others.map((p) => (
          <div key={p.slug} className="grid rounded-2xl backdrop-blur-md">
            <CatalogCard project={p} view="grid" />
          </div>
        ))}
      </div>

      {also.length > 0 && (
        <p className="mt-4 text-[13.5px] text-white/65">
          {t("alsoBuilt")}{" "}
          {also.map((p, i) => (
            <span key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="text-white/90 hover:underline">
                {p.title}
              </Link>
              {i < also.length - 1 ? " · " : ""}
            </span>
          ))}{" "}
          · {t("andMore")}
        </p>
      )}
    </section>
  );
}
