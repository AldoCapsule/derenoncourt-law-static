"use client";

import { useTranslations } from "next-intl";
import { MapPin, Shield, Languages, Globe } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function WhyUs() {
  const t = useTranslations("WhyUs");

  const features = [
    { icon: MapPin, titleKey: "ontario" as const },
    { icon: Shield, titleKey: "cipp" as const },
    { icon: Languages, titleKey: "bilingual" as const },
    { icon: Globe, titleKey: "crossBorder" as const },
  ];

  return (
    <section className="section-padding bg-midnight">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeInUp>
            <div className="mb-4 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-3xl text-cream md:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              {t("description")}
            </p>
          </FadeInUp>

          <StaggerChildren className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <StaggerItem key={feature.titleKey}>
                <div className="group border border-slate/10 bg-midnight-light p-6 transition-all duration-300 hover:border-gold/30">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-gold/10">
                    <feature.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-cream">
                    {t(`${feature.titleKey}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {t(`${feature.titleKey}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
