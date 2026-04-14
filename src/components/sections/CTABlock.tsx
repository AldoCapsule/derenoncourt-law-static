import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function CTABlock() {
  const t = useTranslations("CTA");

  return (
    <section className="bg-navy px-4 py-20 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl">{t("title")}</h2>
        <p className="mt-4 text-lg text-white/80">{t("subtitle")}</p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-lg bg-gold px-8 py-3 text-lg font-semibold text-navy transition-colors hover:bg-gold-light"
        >
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
