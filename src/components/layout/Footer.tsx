import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Scale } from "lucide-react";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tPA = useTranslations("PracticeAreas");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Scale className="h-6 w-6 text-gold" />
              <span className="font-serif text-lg">
                Derenoncourt <span className="text-gold">Law</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {t("description")}
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="mb-4 font-serif text-gold">{t("practiceAreas")}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("internationalTrade.title")}</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("ipTech.title")}</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("corporateBusiness.title")}</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("generalLegal.title")}</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-gold">{t("quickLinks")}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white">{tNav("about")}</Link></li>
              <li><Link href="/services" className="hover:text-white">{tNav("services")}</Link></li>
              <li><Link href="/resources" className="hover:text-white">{tNav("resources")}</Link></li>
              <li><Link href="/contact" className="hover:text-white">{tNav("contact")}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-serif text-gold">{t("legal")}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/privacy-policy" className="hover:text-white">{t("privacyPolicy")}</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white">{t("termsOfService")}</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white">{t("disclaimer")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          <p>{t("barNotice")}</p>
          <p className="mt-2">{t("disclaimerNotice")}</p>
          <p className="mt-2">{t("copyright", { year: currentYear.toString() })}</p>
        </div>
      </div>
    </footer>
  );
}
