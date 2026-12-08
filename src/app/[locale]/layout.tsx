import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Space_Grotesk, Space_Mono, M_PLUS_Rounded_1c } from "next/font/google";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@wrksz/themes/next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { localeAlternates } from "@/i18n/metadata";
import { routing, type Locale } from "@/i18n/routing";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SoundProvider } from "@/components/sound/sound-provider";
import { ClickParticles } from "@/components/click-particles";
import { Navbar } from "@/components/navbar/navbar";
import { MusicPlayer } from "@/components/music/music-player";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const mPlusRounded = M_PLUS_Rounded_1c({
  variable: "--font-mplus-rounded-1c",
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#dcebfe" },
    { media: "(prefers-color-scheme: dark)", color: "#20294b" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;

  if (!hasLocale(routing.locales, requestedLocale)) notFound();

  const locale = requestedLocale as Locale;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const name = t("name");
  const description = t("description");

  return {
    metadataBase: new URL("https://fikri-rouzan.is-a.dev"),
    title: {
      default: name,
      template: `%s | ${name}`,
    },
    description,
    keywords: t.raw("keywords") as string[],
    authors: [
      {
        name,
        url: "https://fikri-rouzan.is-a.dev",
      },
    ],
    creator: name,
    verification: {
      google: "Jaw0HvE8K04cVyrCvwF_z6EhYqq0tF0c-1fh4k0ogRs",
    },
    alternates: localeAlternates(locale, "/"),
    openGraph: {
      title: name,
      description,
      url: `https://fikri-rouzan.is-a.dev/${locale}`,
      siteName: name,
      locale: locale === "ja" ? "ja_JP" : locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Fikri Rouzan Ash Shidik",
  alternateName: "Fikri Rouzan",
  url: "https://fikri-rouzan.is-a.dev",
  image: "https://fikri-rouzan.is-a.dev/assets/about/profile.png",
  jobTitle: ["Data Scientist", "Full-Stack Web Developer"],
  worksFor: {
    "@type": "Organization",
    name: "Syarif Hidayatullah State Islamic University Jakarta",
  },
  sameAs: [
    "https://www.linkedin.com/in/fikrirouzan",
    "https://github.com/Fikri-Rouzan",
  ],
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("common");

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${spaceMono.variable} ${mPlusRounded.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col font-sans bg-background text-foreground relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storage="localStorage"
          storageKey="theme"
        >
          <NextIntlClientProvider messages={messages}>
            <MotionProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-200 focus:px-4 focus:py-2 focus:rounded-base focus:border-2 focus:border-border focus:bg-main focus:text-white focus:font-mono focus:text-sm focus:font-bold focus:shadow-shadow"
              >
                {t("skipToContent")}
              </a>
              <ClickParticles />
              <SoundProvider />
              <Header />
              <main
                id="main-content"
                tabIndex={-1}
                className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 focus:outline-none"
              >
                {children}
              </main>
              <Navbar />
              <Suspense fallback={null}>
                <MusicPlayer />
              </Suspense>
              <Footer />
            </MotionProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
