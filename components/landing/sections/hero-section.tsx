"use client";

import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("Landing");

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        {t("title")}
      </h1>
      <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
    </div>
  );
}
