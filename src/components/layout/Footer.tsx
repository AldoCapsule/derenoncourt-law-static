import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="font-serif text-xl tracking-tight">
              Derenoncourt <span className="text-gold">Law</span> <span className="text-xs font-normal tracking-widest uppercase text-slate">LLP</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              {t("description")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-serif text-sm text-gold">Navigation</h3>
            <ul className="space-y-3 text-sm text-slate">
              <li><Link href="/practice-areas" className="transition-colors hover:text-gold">{tNav("expertise")}</Link></li>
              <li><Link href="/team" className="transition-colors hover:text-gold">{tNav("team")}</Link></li>
              <li><Link href="/resources" className="transition-colors hover:text-gold">{tNav("insights")}</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-gold">{tNav("contact")}</Link></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="mb-4 font-serif text-sm text-gold">Practice</h3>
            <ul className="space-y-3 text-sm text-slate">
              <li><Link href="/practice-areas/privacy-data-compliance" className="transition-colors hover:text-gold">Privacy & Data</Link></li>
              <li><Link href="/practice-areas/cross-border-tech" className="transition-colors hover:text-gold">Cross-Border Tech</Link></li>
              <li><Link href="/practice-areas/immigration" className="transition-colors hover:text-gold">Immigration</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-sm text-gold">Contact</h3>
            <ul className="space-y-3 text-sm text-slate">
              <li>Toronto, Ontario</li>
              <li><a href="mailto:info@derelaw.com" className="transition-colors hover:text-gold">info@derelaw.com</a></li>
              <li><a href="tel:+14165550123" className="transition-colors hover:text-gold">+1 (416) 555-0123</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate/20 pt-8 md:flex-row">
          <div className="flex flex-wrap gap-6 text-xs text-slate">
            <Link href="/privacy-policy" className="transition-colors hover:text-gold">{t("privacy")}</Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-gold">{t("terms")}</Link>
            <Link href="/disclaimer" className="transition-colors hover:text-gold">{t("disclaimer")}</Link>
          </div>
          <div className="text-xs text-slate">
            <span className="text-slate">© {currentYear} Derenoncourt Law LLP. {t("rights")}</span>
          </div>
        </div>

        <div className="mt-8 border-t border-slate/20 pt-8 text-center text-xs text-slate/60">
          <p>{t("barNotice")}</p>
        </div>
      </div>
    </footer>
  );
}