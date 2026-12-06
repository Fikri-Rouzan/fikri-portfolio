import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { ProjectsContent } from "@/components/projects/projects-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return pageMetadata(
    locale as Locale,
    "/projects",
    t("projectsTitle"),
    t("projectsDescription"),
  );
}

export default function ProjectsPage() {
  return <ProjectsContent />;
}
