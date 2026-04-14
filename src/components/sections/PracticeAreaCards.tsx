import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { practiceAreas } from "@/data/practice-areas";
import { ArrowRight } from "lucide-react";

export default function PracticeAreaCards() {
  const t = useTranslations("PracticeAreas");

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-charcoal/70">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {practiceAreas.map((area) => (
            <div
              key={area.key}
              className="group rounded-xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <area.icon className="mb-4 h-10 w-10 text-teal" />
              <h3 className="font-serif text-xl text-navy">{t(`${area.key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {t(`${area.key}.description`)}
              </p>
              <Link
                href={{ pathname: "/practice-areas/[slug]", params: { slug: area.slug } }}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal-dark transition-colors group-hover:text-teal"
              >
                {t("learnMore")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
