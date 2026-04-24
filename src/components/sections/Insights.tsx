"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function CTABlock() {
  const t = useTranslations("Insights");

  const articles = [0, 1, 2];

  return (
    <section className="section-padding bg-cream-dark">
      <div className="mx-auto max-w-7xl px-6">
        <FadeInUp>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl text-midnight md:text-4xl">
                {t("title")}
              </h2>
            </div>
            <Link
              href="/resources"
              className="hidden items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-dark sm:flex"
            >
              {t("viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeInUp>

        <StaggerChildren className="mt-12 grid gap-8 md:grid-cols-3">
          {articles.map((i) => (
            <StaggerItem key={i}>
              <div className="group cursor-pointer">
                <div className="aspect-[4/3] bg-charcoal-light/5 transition-all duration-300 group-hover:bg-charcoal-light/10" />
                <div className="mt-4">
                  <span className="text-xs font-medium tracking-widest text-gold">
                    {t(`articles.${i}.category`)}
                  </span>
                  <h3 className="mt-2 font-serif text-lg text-midnight transition-colors group-hover:text-gold">
                    {t(`articles.${i}.title`)}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-muted line-clamp-2">
                    {t(`articles.${i}.excerpt`)}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
