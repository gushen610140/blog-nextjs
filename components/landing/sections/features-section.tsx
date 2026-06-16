"use client";

import { Feather, GitFork, Heart, Terminal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/toast-alert";

const CATEGORIES = [
  { icon: Terminal, key: "category1" },
  { icon: Heart, key: "category2" },
  { icon: GitFork, key: "category3" },
  { icon: Feather, key: "category4" },
];

export function CategoriesSection() {
  const t = useTranslations("Landing");
  const { show } = useToast();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        return (
          <button
            key={cat.key}
            type="button"
            onClick={() => show(t("comingSoon"))}
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm text-muted-foreground transition-all hover:bg-secondary select-none cursor-pointer active:scale-95 active:opacity-80"
          >
            <Icon className="h-3.5 w-3.5" />
            {t(cat.key)}
          </button>
        );
      })}
    </div>
  );
}
