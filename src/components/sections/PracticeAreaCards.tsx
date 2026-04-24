"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield, Globe, Users } from "lucide-react";
import { StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function PracticeAreaCards() {
  const t = useTranslations("Pillars");

  const pillars = [
    { key: "privacy" as const, icon: Shield, href: "/practice-areas/privacy-data-compliance" as const },
    { key: "tech" as const, icon: Globe, href: "/practice-areas/cross-border-tech" as const },
    { key: "immigration" as const, icon: Users, href: "/practice-areas/immigration" as const },
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="mx-auto max-w-7xl px-6">
        <StaggerChildren className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.key}>
              <Link href={pillar.href} className="group relative block overflow-hidden bg-cream-dark p-8 card-lift">
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 transform bg-gold transition-transform duration-300 group-hover:scale-x-100" />

                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center bg-midnight">
                  <pillar.icon className="h-6 w-6 text-gold" />
                </div>

                <h3 className="font-serif text-xl text-midnight">
                  {t(`${pillar.key}.title`)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {t(`${pillar.key}.description`)}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gold transition-colors group-hover:text-gold-dark">
                  {t(`${pillar.key}.link`)}
                  <svg className="h-4 w-4 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
