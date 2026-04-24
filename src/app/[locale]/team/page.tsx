"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin, Award, GraduationCap, ArrowRight } from "lucide-react";
import { FadeInUp, FadeIn } from "@/components/ui/MotionWrapper";

export default function TeamPage() {
  const tGoethie = useTranslations("Team.goethie");
  const t = useTranslations("TeamPage");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] [repeat]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <FadeInUp className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="text-xs font-medium tracking-widest text-gold">{t("subtitle")}</span>
              </div>

              <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
                {tGoethie("name")}
              </h1>
              <p className="mt-2 text-lg text-slate">{tGoethie("title")}</p>

              <p className="mt-8 text-lg leading-relaxed text-cream/80">
                {t("narrative")}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-3 border border-gold/30 bg-gold/5 px-5 py-3">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-cream">{tGoethie("admissions.current")}</span>
                </div>
              </div>
            </FadeInUp>

            <FadeIn delay={0.3} className="lg:col-span-5">
              <div className="aspect-[3/4] bg-charcoal-light/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto h-32 w-32 rounded-full bg-charcoal-light/20 flex items-center justify-center">
                    <span className="font-serif text-4xl text-gold">GD</span>
                  </div>
                  <p className="mt-4 text-sm text-slate">[Professional Portrait]</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeInUp>
              <div className="mb-2 h-1 w-16 bg-gold" />
              <h2 className="font-serif text-2xl text-midnight">{t("credentials")}</h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold/10">
                    <Award className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{tGoethie("certifications")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      International Association of Privacy Professionals (IAPP)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold/10">
                    <GraduationCap className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("education")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      {tGoethie("education")}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <div className="mb-2 h-1 w-16 bg-gold" />
              <h2 className="font-serif text-2xl text-midnight">{t("barAdmissions")}</h2>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-gold" />
                    <span className="font-medium text-midnight">{tGoethie("admissions.current")}</span>
                  </div>
                  <span className="text-sm text-gold">LICENSED</span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-midnight">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeInUp>
            <h2 className="font-serif text-3xl text-cream md:text-4xl">
              {t("ctaTitle")}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate">
              {t("ctaSubtitle")}
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              {t("ctaButton")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
