import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="bg-navy px-4 py-20 text-white md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 h-1 w-16 bg-gold mx-auto" />
        <h1 className="font-serif text-4xl leading-tight md:text-6xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
          {t("subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/contact"
            className="rounded-lg bg-gold px-8 py-3 text-lg font-semibold text-navy transition-colors hover:bg-gold-light"
          >
            {t("cta")}
          </Link>
          <Link
            href="/practice-areas"
            className="rounded-lg border border-white/30 px-8 py-3 text-lg font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            {t("learnMore")}
          </Link>
        </div>
      </div>
    </section>
  );
}
