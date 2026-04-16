import { useTranslations } from "next-intl";
import RSSFeed from "@/components/ui/RSSFeed";
import CTABlock from "@/components/sections/CTABlock";

export default function ResourcesPage() {
  const t = useTranslations("Resources");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>
          <div className="mt-10">
            <RSSFeed />
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
