"use client";

import { startTransition, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { SOCIAL_CONTACTS } from "@/data/socials";

const MotionLink = motion.create("a");

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  const t = useTranslations("common");
  const tAbout = useTranslations("about");
  const tFooter = useTranslations("footer");

  useEffect(() => {
    startTransition(() => {
      setCurrentYear(new Date().getFullYear());
    });
  }, []);

  return (
    <footer className="w-full border-t-2 border-border bg-secondary-background mt-auto pt-7 sm:pt-9 pb-24 sm:pb-32">
      <div className="w-full px-4 sm:px-8 md:px-12 flex flex-col md:grid md:grid-cols-3 items-center gap-6">
        {/* Copyright */}
        <div
          translate="no"
          className="text-xs sm:text-sm font-mono text-foreground text-center md:text-left md:justify-self-start order-1"
        >
          {tFooter("copyright", {
            year: currentYear ? String(currentYear) : "",
            name: tAbout("name"),
          })}
        </div>

        {/* Social contacts */}
        <div className="flex items-center gap-3 md:justify-self-center order-2">
          {SOCIAL_CONTACTS.map((item) => {
            const Icon = item.icon;
            const socialKey =
              item.name === "Google Scholar"
                ? "scholar"
                : (item.name.toLowerCase() as "email" | "linkedin" | "github");
            const label = t(`social.${socialKey}`);
            return (
              <div key={item.name} className="relative group">
                <MotionLink
                  href={item.href}
                  aria-label={label}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  whileHover={{
                    x: -2,
                    y: -3,
                    transition: { duration: 0.15, ease: "easeOut" },
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="p-2.5 rounded-base border-2 border-border bg-background text-foreground shadow-shadow-sm hover:shadow-shadow hover:bg-main hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <Icon
                    className="w-4 h-4 pointer-events-none"
                    aria-hidden="true"
                    {...(item.variant ? { variant: item.variant } : {})}
                  />
                </MotionLink>

                {/* Tooltip */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-neutral-900 text-white text-[11px] font-mono rounded border border-border opacity-0 pointer-events-none group-hover:opacity-100 group-has-focus-visible:opacity-100 transition-opacity z-10 shadow-shadow-sm whitespace-nowrap"
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Open to work badge */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border-2 border-border bg-background shadow-shadow-sm font-mono text-xs text-foreground md:justify-self-end order-3">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="uppercase">{t("openToWork")}</span>
        </div>
      </div>
    </footer>
  );
}
