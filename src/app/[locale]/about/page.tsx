import { useTranslations } from "next-intl";
import { MapPin, BookOpen, Users, Award } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function AboutPage() {
  const t = useTranslations("About");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>

          <div className="mt-8 grid gap-12 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="text-lg leading-relaxed text-charcoal/80">{t("bio")}</p>

              <div className="mt-12">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-gold" />
                  <h2 className="font-serif text-2xl text-navy">{t("philosophy")}</h2>
                </div>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t("philosophyText")}</p>
              </div>

              <div className="mt-12">
                <div className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-gold" />
                  <h2 className="font-serif text-2xl text-navy">{t("jurisdictions")}</h2>
                </div>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t("jurisdictionsText")}</p>
              </div>

              <div className="mt-12">
                <div className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-gold" />
                  <h2 className="font-serif text-2xl text-navy">{t("growing")}</h2>
                </div>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t("growingText")}</p>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl bg-navy p-6 text-white">
                <Award className="mb-3 h-8 w-8 text-gold" />
                <h3 className="font-serif text-lg">{t("jurisdictions")}</h3>
                <ul className="mt-3 space-y-1 text-sm text-white/80">
                  <li>Ontario (Home Base)</li>
                  <li>All Canadian Provinces</li>
                  <li>Law Society of Ontario</li>
                </ul>
              </div>

              <div className="rounded-xl border border-navy/10 bg-white p-6">
                <h3 className="font-serif text-lg text-navy">Languages</h3>
                <ul className="mt-3 space-y-1 text-sm text-charcoal/70">
                  <li>English</li>
                  <li>Français</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
