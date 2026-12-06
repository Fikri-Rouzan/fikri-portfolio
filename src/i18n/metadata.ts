import type { Metadata } from "next";
import { routing, type Locale } from "./routing";

export function localeAlternates(locale: Locale, pathname: string) {
  const page = pathname === "/" ? "" : pathname;

  return {
    canonical: `/${locale}${page}`,
    languages: Object.fromEntries(
      routing.locales.map((alternateLocale) => [
        alternateLocale,
        `/${alternateLocale}${page}`,
      ]),
    ),
  } satisfies NonNullable<Metadata["alternates"]>;
}

export function pageMetadata(
  locale: Locale,
  pathname: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: localeAlternates(locale, pathname),
    openGraph: {
      title,
      description,
      locale: locale === "ja" ? "ja_JP" : locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
  };
}
