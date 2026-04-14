import { useTranslations } from "next-intl";

export default function PrivacyPolicyPage() {
  const t = useTranslations("Privacy");

  const sections = [
    { title: t("collection"), text: t("collectionText") },
    { title: t("use"), text: t("useText") },
    { title: t("protection"), text: t("protectionText") },
    { title: t("rights"), text: t("rightsText") },
    { title: t("cookies"), text: t("cookiesText") },
    { title: t("officer"), text: t("officerText") },
    { title: t("changes"), text: t("changesText") },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy">{t("title")}</h1>
        <p className="mt-2 text-sm text-charcoal/60">{t("lastUpdated", { date: "2026-04-14" })}</p>
        <p className="mt-6 leading-relaxed text-charcoal/80">{t("intro")}</p>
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
