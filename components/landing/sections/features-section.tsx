"use client";

import { Feather, GitFork, Heart, Terminal } from "lucide-react";
import { useTranslations } from "next-intl";

const CATEGORIES = [
  { icon: Terminal, key: "category1" },
  { icon: Heart, key: "category2" },
  { icon: GitFork, key: "category3" },
  { icon: Feather, key: "category4" },
];

export function CategoriesSection() {
  const t = useTranslations("Landing");

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        return (
          <span
            key={cat.key}
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary select-none"
          >
            <Icon className="h-3.5 w-3.5" />
            {t(cat.key)}
          </span>
        );
      })}
    </div>
  );
}
