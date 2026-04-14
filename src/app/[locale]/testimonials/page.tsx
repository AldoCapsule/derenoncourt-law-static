"use client";

import { useTranslations, useLocale } from "next-intl";
import { testimonials } from "@/data/testimonials";
import { Quote } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function TestimonialsPage() {
  const t = useTranslations("Testimonials");
  const tPA = useTranslations("PracticeAreas");
  const locale = useLocale();

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

          <div className="mt-12 space-y-6">
            {testimonials.map((item) => (
              <div key={item.id} className="rounded-xl border border-navy/10 bg-white p-8">
                <Quote className="mb-3 h-8 w-8 text-gold/40" />
                <p className="text-lg leading-relaxed text-charcoal/80">
                  {locale === "fr" ? item.quoteFR : item.quoteEN}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-semibold text-navy">— {item.name}</p>
                  <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy">
                    {tPA(`${item.area}.title` as any)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
