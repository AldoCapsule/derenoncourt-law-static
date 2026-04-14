import { useTranslations } from "next-intl";

export default function DisclaimerPage() {
  const t = useTranslations("Disclaimer");

  const sections = [
    { title: t("noRelationship"), text: t("noRelationshipText") },
    { title: t("results"), text: t("resultsText") },
    { title: t("informational"), text: t("informationalText") },
    { title: t("jurisdiction"), text: t("jurisdictionText") },
    { title: t("pricing"), text: t("pricingText") },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy">{t("title")}</h1>
        {sections.map((s) => (
          <div key={s.title} className="mt-8">
            <h2 className="font-serif text-xl text-navy">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-charcoal/80">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
