import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { AboutContent } from "@/components/about/about-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return pageMetadata(
    locale as Locale,
    "/about",
    t("aboutTitle"),
    t("aboutDescription"),
  );
}

export default function AboutPage() {
  return <AboutContent />;
}
