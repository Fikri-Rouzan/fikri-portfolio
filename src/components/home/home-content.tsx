"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { HOME_CTA_BUTTONS } from "@/data/home";
import { TypingRoles } from "@/components/home/typing-roles";
import { TechMarquee } from "@/components/home/tech-marquee";
import { GithubContributions } from "@/components/home/github-contributions";

export function HomeContent() {
  const t = useTranslations("home");

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="py-6 sm:py-10 flex flex-col gap-8"
    >
      {/* Hero section */}
      <div className="flex flex-col items-start gap-4 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-foreground leading-tight text-balance">
          {t("greeting")}
        </h1>

        <TypingRoles />

        <p className="font-sans text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed max-w-2xl text-pretty">
          {t("description")}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-2">
          {HOME_CTA_BUTTONS.map((cta) => {
            const Icon = cta.icon;
            const isPrimary = cta.variant === "primary";

            return (
              <motion.div
                key={cta.label}
                whileHover={{
                  x: -2,
                  y: -3,
                  transition: { duration: 0.15, ease: "easeOut" },
                }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  href={cta.href}
                  target={cta.isExternal ? "_blank" : undefined}
                  rel={cta.isExternal ? "noopener noreferrer" : undefined}
                  className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-base border-2 border-border font-mono text-xs sm:text-sm font-bold shadow-shadow hover:shadow-shadow-lg flex items-center gap-2 cursor-pointer ${
                    isPrimary
                      ? "bg-main text-white"
                      : "bg-secondary-background text-foreground hover:bg-main hover:text-white"
                  }`}
                >
                  {cta.iconPosition === "left" && (
                    <Icon
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {cta.href === "/projects" ? t("viewProjects") : t("viewCv")}
                  </span>
                  {cta.iconPosition === "right" && (
                    <Icon
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Tech stack marquee */}
      <TechMarquee />

      {/* GitHub activity section */}
      <GithubContributions />
    </motion.section>
  );
}
