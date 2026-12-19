import { Locale } from "@/@types/types";
import { generateOGImage } from "@/app/og/generator";
import { getProjectBySlug } from "@/data/getProjects";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  const desc = project
    ? getInternationalizationValue(project.shortDesc, locale as Locale)
    : "";

  return generateOGImage({
    title: project?.title ?? "Project",
    subtitle: desc.length > 160 ? `${desc.slice(0, 157).trimEnd()}…` : desc,
  });
}
