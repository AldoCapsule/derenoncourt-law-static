"use client";

import { useTranslations } from "next-intl";
import { FileText, Scale, Copy, Globe, Calendar, CreditCard } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

const CALENDLY_URL = "https://calendly.com/derenoncourt-law/notary";
const STRIPE_URL = "https://buy.stripe.com/PLACEHOLDER";

export default function NotaryPage() {
  const t = useTranslations("Notary");

  const services = [
    { key: "notarization" as const, icon: FileText },
    { key: "commissioning" as const, icon: Scale },
    { key: "certified" as const, icon: Copy },
    { key: "international" as const, icon: Globe },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeInUp>
            <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate md:text-xl">
              {t("heroSubtitle")}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-cream">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp>
            <div className="mb-2 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-2xl text-midnight md:text-3xl">
              {t("servicesTitle")}
            </h2>
          </FadeInUp>

          <StaggerChildren className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <StaggerItem key={service.key}>
                <div className="group border border-charcoal-muted/10 bg-cream-dark p-6 transition-all duration-300 hover:border-gold/30">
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

      {/* Book + Pay */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <FadeInUp>
              <div className="bg-cream p-8 text-center">
                <Calendar className="mx-auto h-10 w-10 text-gold" />
                <h3 className="mt-4 font-serif text-xl text-midnight">{t("bookTitle")}</h3>
                <p className="mt-2 text-sm text-charcoal-muted">{t("bookSubtitle")}</p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  {t("bookButton")}
                </a>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <div className="bg-cream p-8 text-center">
                <CreditCard className="mx-auto h-10 w-10 text-gold" />
                <h3 className="mt-4 font-serif text-xl text-midnight">{t("payTitle")}</h3>
                <p className="mt-2 text-sm text-charcoal-muted">{t("paySubtitle")}</p>
                <a
                  href={STRIPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  {t("payButton")}
                </a>
              </div>
            </FadeInUp>
          </div>

          <p className="mt-8 text-center text-sm text-charcoal-muted">
            {t("contactNote")}
          </p>
        </div>
      </section>
    </>
  );
}
