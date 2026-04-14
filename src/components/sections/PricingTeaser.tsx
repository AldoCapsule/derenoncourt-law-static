import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MessageCircle, Package, TrendingDown } from "lucide-react";

export default function PricingTeaser() {
  const t = useTranslations("Pricing");

  const items = [
    { icon: MessageCircle, title: t("freeConsultation"), desc: t("freeConsultationDesc") },
    { icon: Package, title: t("flatFee"), desc: t("flatFeeDesc") },
    { icon: TrendingDown, title: t("competitive"), desc: t("competitiveDesc") },
  ];

  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-charcoal/70">{t("subtitle")}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy/5">
                <item.icon className="h-7 w-7 text-gold" />
              </div>
              <h3 className="font-serif text-lg text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="rounded-lg bg-teal-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-teal"
          >
            {t("viewServices")}
          </Link>
        </div>
      </div>
    </section>
  );
}
