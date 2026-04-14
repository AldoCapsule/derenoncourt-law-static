"use client";

import { useTranslations, useLocale } from "next-intl";
import { testimonials } from "@/data/testimonials";
import { Quote } from "lucide-react";

export default function TestimonialCarousel() {
  const t = useTranslations("Testimonials");
  const locale = useLocale();

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-charcoal/70">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-navy/10 bg-white p-6"
            >
              <Quote className="mb-3 h-8 w-8 text-gold/40" />
              <p className="text-sm leading-relaxed text-charcoal/80">
                {locale === "fr" ? item.quoteFR : item.quoteEN}
              </p>
              <p className="mt-4 font-semibold text-navy">— {item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
