import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import type { Locale } from "@/i18n/routing";
import { getDocumentBySlug } from "@/data/documents";
import {
  PreviewContent,
  type PreviewProps,
} from "@/components/preview/preview-content";
import { PreviewFallback } from "@/components/preview/preview-fallback";

export async function generateMetadata({
  params,
  searchParams,
}: PreviewProps): Promise<Metadata> {
  const { locale, file } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const sParams = await searchParams;
  const doc = getDocumentBySlug(file, sParams.title, sParams.url);

  if (!doc) {
    return pageMetadata(
      locale as Locale,
      `/preview/${file}`,
      t("notFoundTitle"),
      t("notFoundDescription"),
    );
  }

  return pageMetadata(
    locale as Locale,
    `/preview/${file}`,
    `${t("previewPrefix")} - ${doc.title}`,
    t("previewDescription", { title: doc.title }),
  );
}

export default function DocumentPreviewPage({
  params,
  searchParams,
}: PreviewProps) {
  return (
    <Suspense fallback={<PreviewFallback />}>
      <PreviewContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
