"use client";

import { FooterSection } from "./sections/cta-section";
import { CategoriesSection } from "./sections/features-section";
import { HeroSection } from "./sections/hero-section";

export function ScrollOverlay() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      <div className="relative z-10 flex flex-col items-center gap-8 px-4">
        <HeroSection />
        <CategoriesSection />
        <FooterSection />
      </div>
    </div>
  );
}
