import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { practiceAreas } from "@/data/practice-areas";
import { ArrowRight } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function PracticeAreasPage() {
  const t = useTranslations("PracticeAreas");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {practiceAreas.map((area) => (
              <div
                key={area.key}
                className="group rounded-xl border border-navy/10 bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <area.icon className="mb-4 h-12 w-12 text-teal" />
                <h2 className="font-serif text-2xl text-navy">{t(`${area.key}.title` as any)}</h2>
                <p className="mt-3 leading-relaxed text-charcoal/70">
                  {t(`${area.key}.description` as any)}
                </p>
                <Link
                  href={{ pathname: "/practice-areas/[slug]", params: { slug: area.slug } }}
                  className="mt-4 inline-flex items-center gap-1 font-medium text-teal-dark transition-colors group-hover:text-teal"
                >
                  {t("learnMore")} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
