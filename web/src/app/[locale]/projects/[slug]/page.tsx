import { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowRight, Code2, Download, ExternalLink } from "lucide-react";
import { Locale } from "@/@types/types";
import { SITE_URL } from "@/constant/seo";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigations";
import {
  FEATURED_ORDER,
  getProjectBySlug,
  getProjectSlugs,
  getProjectsData,
} from "@/data/getProjects";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";
import { isDownloadUrl } from "@/utils/isDownloadUrl";
import { StatusBadge } from "@/featured/Projects/catalog/StatusBadge";
import { CatalogCard } from "@/featured/Projects/catalog/CatalogCard";
import { FeatureList } from "@/featured/ProjectDetail/FeatureList";
import { ScreenshotGallery } from "@/featured/ProjectDetail/ScreenshotGallery";
import { AccountList } from "@/featured/ProjectDetail/AccountList";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const description = getInternationalizationValue(project.shortDesc, locale as Locale);

  return {
    title: project.title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/projects/${slug}`,
      languages: {
        en: `${SITE_URL}/en/projects/${slug}`,
        id: `${SITE_URL}/id/projects/${slug}`,
      },
    },
    openGraph: {
      title: project.title,
      description,
      images: [{ url: project.image.imageSrc, alt: project.image.imageAlt }],
    },
  };
}

/** Bagian halaman detail. Bagian tanpa data tidak dirender sama sekali (lihat pemanggilnya). */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className={cn(fontCinzel.className, "mb-4 text-xl font-bold text-white sm:text-2xl")}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: "ProjectDetail" });
  const tCatalog = await getTranslations({ locale, namespace: "ProjectsCatalog" });

  const shortDesc = getInternationalizationValue(project.shortDesc, locale);
  const fullDesc = project.fullDesc
    ? getInternationalizationValue(project.fullDesc, locale)
    : "";
  const why = project.why ? getInternationalizationValue(project.why, locale) : "";
  const paragraphs = (fullDesc || shortDesc).split("\n\n").filter(Boolean);
  const demos = (project.subDemos ?? []).filter((d) => d.videoUrl);
  const screenshots = (project.screenshots ?? [])
    .filter((s) => s.src)
    .map((s) => ({
      src: s.src,
      alt: s.alt ?? project.title,
      caption: s.caption ? getInternationalizationValue(s.caption, locale) : undefined,
    }));
  const features = (project.features ?? [])
    .map((f) => ({ key: f._key, text: f[locale] }))
    .filter((f) => f.text);
  const accounts = (project.accounts ?? [])
    .map((g) => ({ ...g, links: g.links.filter((l) => l.url) }))
    .filter((g) => g.links.length > 0);

  // Urutan sebelum/berikutnya dan proyek lainnya mengikuti urutan "Unggulan" di halaman Projects.
  const all = getProjectsData();
  const ordered = FEATURED_ORDER.map((s) => all.find((p) => p.slug === s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const pos = ordered.findIndex((p) => p.slug === slug);
  const prev = ordered[(pos - 1 + ordered.length) % ordered.length];
  const next = ordered[(pos + 1) % ordered.length];
  const others = [1, 2, 3].map((d) => ordered[(pos + d) % ordered.length]);

  const jumps = [
    { id: "tentang", label: t("jumpAbout"), show: true },
    { id: "screenshot", label: t("jumpGallery"), show: screenshots.length > 0 },
    { id: "demo", label: t("jumpDemos"), show: demos.length > 0 },
    { id: "fitur", label: t("jumpFeatures"), show: features.length > 0 },
    { id: "akun", label: t("jumpAccounts"), show: accounts.length > 0 },
    { id: "teknologi", label: t("jumpTech"), show: true },
  ].filter((j) => j.show);

  const facts = [
    { label: t("featureCount"), value: features.length },
    { label: t("demoCount"), value: demos.length },
    { label: t("techCount"), value: project.techStack.length },
  ].filter((f) => f.value > 0);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "id" ? "Beranda" : "Home", item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: locale === "id" ? "Proyek" : "Projects", item: `${SITE_URL}/${locale}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/${locale}/projects/${slug}` },
    ],
  };

  const actions = (
    <>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#183852] transition hover:bg-white/90 sm:flex-none"
        >
          {isDownloadUrl(project.liveUrl) ? (
            <>
              <Download className="size-4" /> {t("download")}
            </>
          ) : (
            <>
              <ExternalLink className="size-4" /> {t("visit")}
            </>
          )}
        </a>
      )}
      {project.websiteUrl && project.websiteUrl !== project.liveUrl && (
        <a
          href={project.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:flex-none"
        >
          <ExternalLink className="size-4" /> {t("visit")}
        </a>
      )}
      {project.sourceCode && (
        <a
          href={project.sourceCode}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:flex-none"
        >
          <Code2 className="size-4" /> {t("source")}
        </a>
      )}
    </>
  );
  const hasActions = Boolean(project.liveUrl || project.websiteUrl || project.sourceCode);

  return (
    <>
      <Script
        id={`breadcrumb-project-${slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <article className="mx-auto w-full max-w-[1200px] px-4 pt-20 pb-24 text-white sm:px-6 lg:px-10 lg:pt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 py-2 text-sm text-white/70 hover:text-white"
        >
          <ArrowLeft className="size-4" /> {t("back")}
        </Link>

        <header className="mt-3 lg:flex lg:items-end lg:gap-10">
          <div className="min-w-0 flex-1">
            <StatusBadge status={project.status} />
            <h1
              className={cn(
                fontCinzel.className,
                "mt-3 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl"
              )}
            >
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-[15px] font-light leading-relaxed text-white/85 sm:text-lg">
              {shortDesc}
            </p>
            {why && (
              <div className="mt-5 max-w-3xl rounded-r-xl border-l-4 border-amber-200/70 bg-white/[0.06] px-4 py-3">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-amber-200">
                  {t("why")}
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/90">{why}</p>
              </div>
            )}
          </div>
          {hasActions && <div className="mt-5 flex flex-wrap gap-2 lg:mt-0 lg:shrink-0">{actions}</div>}
        </header>

        <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 bg-white/5 sm:aspect-[2/1]">
          <Image
            src={project.image.imageSrc}
            alt={project.image.imageAlt ?? project.title}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover object-top"
          />
        </div>

        {facts.length > 0 && (
          <div
            className={cn(
              "mt-4 grid gap-2 lg:hidden",
              facts.length === 3 ? "grid-cols-3" : facts.length === 2 ? "grid-cols-2" : "grid-cols-1"
            )}
          >
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-white/15 bg-white/[0.05] px-2 py-2.5 text-center"
              >
                <b className={cn(fontCinzel.className, "block text-xl")}>{f.value}</b>
                <span className="text-[11.5px] text-white/65">{f.label}</span>
              </div>
            ))}
          </div>
        )}

        {jumps.length > 2 && (
          <nav className="sticky top-0 z-30 -mx-4 mt-5 flex gap-5 overflow-x-auto border-b border-white/15 bg-[#234C6A]/95 px-4 pr-[4.5rem] backdrop-blur-md [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden">
            {jumps.map((j) => (
              <a
                key={j.id}
                href={`#${j.id}`}
                className="shrink-0 py-3 text-sm text-white/75 hover:text-white"
              >
                {j.label}
              </a>
            ))}
          </nav>
        )}

        <div className="mt-8 flex flex-col gap-10 lg:mt-12 lg:flex-row lg:items-start lg:gap-12">
          <div className="min-w-0 flex-1 space-y-12">
            <Section id="tentang" title={t("about")}>
              <div className="space-y-4">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-7 text-white/85">
                    {p}
                  </p>
                ))}
              </div>
            </Section>

            {screenshots.length > 0 && (
              <Section id="screenshot" title={t("screenshots")}>
                <ScreenshotGallery items={screenshots} />
              </Section>
            )}

            {demos.length > 0 && (
              <Section id="demo" title={t("demos")}>
                <div className="grid gap-4 md:grid-cols-2">
                  {demos.map((d, i) => (
                    <figure
                      key={d.videoUrl}
                      className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05]"
                    >
                      <video
                        src={`${d.videoUrl}#t=0.5`}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full bg-black object-contain"
                      />
                      <figcaption className="p-4">
                        <span className="text-[15px] font-semibold">
                          {i + 1}. {d.title}
                        </span>
                        <p className="mt-1 text-[13px] leading-relaxed text-white/70">
                          {getInternationalizationValue(d.description, locale)}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Section>
            )}

            {features.length > 0 && (
              <Section id="fitur" title={t("features")}>
                <FeatureList items={features} />
              </Section>
            )}

            {accounts.length > 0 && (
              <Section id="akun" title={t("accounts")}>
                <p className="-mt-2 mb-4 text-sm text-white/70">{t("accountsNote")}</p>
                <AccountList groups={accounts} />
              </Section>
            )}
          </div>

          <aside id="teknologi" className="scroll-mt-28 lg:sticky lg:top-6 lg:w-[340px] lg:shrink-0">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                {t("summary")}
              </h2>
              <dl className="mt-2 text-sm">
                <div className="flex items-center border-b border-white/10 py-2.5">
                  <dt className="text-white/60">{tCatalog("status")}</dt>
                  <dd className="ml-auto">
                    <StatusBadge status={project.status} />
                  </dd>
                </div>
                {facts.map((f) => (
                  <div key={f.label} className="flex border-b border-white/10 py-2.5">
                    <dt className="text-white/60">{f.label}</dt>
                    <dd className="ml-auto font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>

              {project.categories.length > 0 && (
                <>
                  <h3 className="mt-5 mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                    {tCatalog("category")}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((c) => (
                      <Link
                        key={c}
                        href={`/projects?category=${c.toLowerCase().replace(/\s+/g, "-")}`}
                        className="rounded-full border border-white/20 px-2.5 py-1.5 text-xs text-white/85 hover:border-white/50"
                      >
                        {c}
                      </Link>
                    ))}
                  </div>
                </>
              )}

              <h3 className="mt-5 mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                {tCatalog("tech")}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <Link
                    key={tech}
                    href={`/projects?tech=${encodeURIComponent(tech.toLowerCase().replace(/\s+/g, "-"))}`}
                    className="rounded-md border border-white/20 bg-white/5 px-2 py-1.5 text-xs text-white/85 hover:border-white/50"
                  >
                    {tech}
                  </Link>
                ))}
              </div>

              {hasActions && (
                <div className="mt-5 flex flex-wrap gap-2 [&>a]:flex-1">{actions}</div>
              )}
            </div>
          </aside>
        </div>

        <nav className="mt-14 flex gap-4 border-t border-white/15 pt-6">
          <Link href={`/projects/${prev.slug}`} className="group min-w-0 flex-1">
            <span className="flex items-center gap-1 text-[13px] text-white/60">
              <ArrowLeft className="size-3.5" /> {t("prev")}
            </span>
            <span className={cn(fontCinzel.className, "mt-1 block truncate text-lg font-bold group-hover:underline sm:text-xl")}>
              {prev.title}
            </span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group min-w-0 flex-1 text-right">
            <span className="flex items-center justify-end gap-1 text-[13px] text-white/60">
              {t("next")} <ArrowRight className="size-3.5" />
            </span>
            <span className={cn(fontCinzel.className, "mt-1 block truncate text-lg font-bold group-hover:underline sm:text-xl")}>
              {next.title}
            </span>
          </Link>
        </nav>

        <section className="mt-12">
          <h2 className={cn(fontCinzel.className, "mb-4 text-xl font-bold sm:text-2xl")}>
            {t("others")}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {others.map((p) => (
              <CatalogCard key={p.slug} project={p} view="grid" />
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
