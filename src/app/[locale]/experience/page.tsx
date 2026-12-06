import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { ExperienceContent } from "@/components/experience/experience-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return pageMetadata(
    locale as Locale,
    "/experience",
    t("experienceTitle"),
    t("experienceDescription"),
  );
}

export default function ExperiencePage() {
  return <ExperienceContent />;
}
