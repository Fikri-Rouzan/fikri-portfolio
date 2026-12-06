import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { NotFoundContent } from "@/components/not-found/not-found-content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");

  return {
    title: t("notFoundTitle"),
    description: t("notFoundDescription"),
  };
}

export default function NotFound() {
  return <NotFoundContent />;
}
