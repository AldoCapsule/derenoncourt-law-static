import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MessageCircle, Package, Clock } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function ServicesPage() {
  const t = useTranslations("Services");

  const packages = ["incorporation", "contractReview", "trademark", "realEstate"] as const;

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

          {/* Free Consultation */}
          <div className="mt-12 rounded-xl bg-navy p-8 text-white">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-8 w-8 text-gold" />
              <h2 className="font-serif text-2xl">{t("freeConsultation")}</h2>
            </div>
            <p className="mt-3 text-white/80">{t("freeConsultationDesc")}</p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-lg bg-gold px-6 py-3 font-semibold text-navy transition-colors hover:bg-gold-light"
            >
              {t("getStarted")}
            </Link>
          </div>

          {/* Flat-Fee Packages */}
          <div className="mt-12">
            <div className="flex items-center gap-3">
              <Package className="h-8 w-8 text-teal" />
              <h2 className="font-serif text-2xl text-navy">{t("flatFeeTitle")}</h2>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {packages.map((pkg) => (
                <div key={pkg} className="rounded-xl border border-navy/10 bg-white p-6">
                  <h3 className="font-serif text-lg text-navy">
                    {t(`packages.${pkg}.title` as any)}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/70">
                    {t(`packages.${pkg}.description` as any)}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-teal-dark">
                    {t("contactForPricing")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hourly Rates */}
          <div className="mt-12">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-teal" />
              <h2 className="font-serif text-2xl text-navy">{t("hourlyTitle")}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-charcoal/80">{t("hourlyDesc")}</p>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
