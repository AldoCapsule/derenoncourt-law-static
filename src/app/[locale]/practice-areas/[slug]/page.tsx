import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { practiceAreas } from "@/data/practice-areas";
import { Link } from "@/i18n/navigation";
import { CheckCircle, Shield, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function PracticeAreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const t = await getTranslations("PracticeAreas");

  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  const services = [
    "Law 25 compliance (Québec)",
    "PIPEDA compliance (Canada)",
    "AI governance & risk frameworks",
    "Privacy impact assessments",
    "Data breach response & reporting",
    "Cross-border data transfer agreements",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')]"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6">
          <Link href="/practice-areas" className="absolute left-6 top-8 flex items-center gap-2 text-sm text-slate transition-colors hover:text-gold">
            <ArrowLeft className="h-4 w-4" />
            All Practice Areas
          </Link>
          
          <div className="mt-16">
            <div className="mb-6 flex h-16 w-16 items-center justify-center bg-gold/10">
              <Shield className="h-8 w-8 text-gold" />
            </div>
            
            <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
              {t("privacy.title")}
            </h1>
            
            <p className="mt-6 max-w-2xl text-lg text-slate md:text-xl">
              {t("privacy.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-cream">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* How We Help */}
            <div>
              <div className="mb-2 h-1 w-16 bg-gold"></div>
              <h2 className="font-serif text-2xl text-midnight">
                {t("privacy.howWeHelp")}
              </h2>
              
              <ul className="mt-8 space-y-4">
                {services.map((service, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-gold" />
                    <span className="text-charcoal">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Derenoncourt Law */}
            <div>
              <div className="mb-2 h-1 w-16 bg-gold"></div>
              <h2 className="font-serif text-2xl text-midnight">
                {t("privacy.whyDerenoncourt")}
              </h2>
              
              <ul className="mt-8 space-y-6">
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold/10">
                    <span className="text-xs font-bold text-gold">C</span>
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("privacy.cipp")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      CIPP certification provides unmatched expertise in global privacy frameworks
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold/10">
                    <span className="text-xs font-bold text-gold">F</span>
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("privacy.bilingual")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      Bilingual counsel fluent in French and English
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold/10">
                    <span className="text-xs font-bold text-gold">O</span>
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("privacy.ontarioLicensed")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      Licensed in Ontario with deep cross-border experience
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-none bg-midnight p-12 text-center">
            <h3 className="font-serif text-2xl text-cream">
              Ready to discuss your privacy compliance needs?
            </h3>
            <p className="mt-4 text-slate">
              Schedule a consultation to discuss how we can help protect your organization's data.
            </p>
            <Link
              href="/contact"
              className="btn-primary mt-8"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}