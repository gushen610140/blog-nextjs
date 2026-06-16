"use client";

import { Code2, Music2, Tv } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const SOCIAL_LINKS = [
  { icon: Code2, href: "https://github.com/gushen610140", label: "GitHub" },
  {
    icon: Tv,
    href: "https://space.bilibili.com/34875940",
    label: "BiliBili",
  },
  {
    icon: Music2,
    href: "https://www.douyin.com/user/MS4wLjABAAAAf6Q5VoHL_UfFQE8fmH3mgYCgL0tGxlpoSMLM9ZcKbpY",
    label: "RSS",
  },
];

export function FooterSection() {
  const t = useTranslations("Landing");

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        {SOCIAL_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <Button key={link.label} variant="ghost" size="icon" asChild>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                <Icon className="h-5 w-5" />
              </a>
            </Button>
          );
        })}
      </div>
      <p className="text-sm text-muted-foreground">
        <a href="https://beian.miit.gov.cn" target="_blank" rel="noopener">
          &copy; {t("recordInfo")}
        </a>
      </p>
      <span className="text-sm text-muted-foreground"></span>
    </div>
  );
}
