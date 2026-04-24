"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield, FileCheck, Bot, Search, AlertTriangle, Globe, CheckCircle, ArrowLeft } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function ExpertisePrivacyPage() {
  const t = useTranslations("ExpertisePrivacy");

  const services = [
    { key: "law25" as const, icon: FileCheck },
    { key: "pipeda" as const, icon: Shield },
    { key: "aiGovernance" as const, icon: Bot },
    { key: "privacyImpact" as const, icon: Search },
    { key: "dataBreach" as const, icon: AlertTriangle },
    { key: "crossBorder" as const, icon: Globe },
  ];

  const whyItems = ["cipp", "bilingual", "ontario"] as const;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] [repeat]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <Link href="/practice-areas" className="mb-8 inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-gold">
            <ArrowLeft className="h-4 w-4" />
            All Practice Areas
          </Link>

          <FadeInUp>
            <div className="mb-6 flex h-16 w-16 items-center justify-center bg-gold/10">
              <Shield className="h-8 w-8 text-gold" />
            </div>

            <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
              {t("heroTitle")}
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-slate md:text-xl">
              {t("heroSubtitle")}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* How We Help */}
      <section className="section-padding bg-cream">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp>
            <div className="mb-2 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-2xl text-midnight md:text-3xl">
              {t("howWeHelp")}
            </h2>
          </FadeInUp>

          <StaggerChildren className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.key}>
                <div className="group border border-charcoal-muted/10 bg-cream-dark p-6 transition-all duration-300 hover:border-gold/30 hover:shadow-lg">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-gold/10">
                    <service.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-midnight">
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {t(`services.${service.key}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Why Derenoncourt Law */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp>
            <div className="mb-2 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-2xl text-midnight md:text-3xl">
              {t("whyTitle")}
            </h2>

            <ul className="mt-8 space-y-4">
              {whyItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-charcoal">{t(`whyItems.${item}`)}</span>
                </li>
              ))}
            </ul>
          </FadeInUp>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-midnight">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeInUp>
            <h3 className="font-serif text-2xl text-cream md:text-3xl">
              {t("ctaTitle")}
            </h3>
            <p className="mt-4 text-slate">
              {t("ctaSubtitle")}
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              {t("ctaButton")}
            </Link>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
