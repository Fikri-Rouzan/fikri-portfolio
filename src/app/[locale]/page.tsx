import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { HomeContent } from "@/components/home/home-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    ...pageMetadata(locale as Locale, "/", t("title"), t("homeDescription")),
    title: { absolute: t("title") },
  };
}

export default function HomePage() {
  return <HomeContent />;
}
