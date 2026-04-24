import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin, Shield, Award, GraduationCap, ExternalLink, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const t = useTranslations("Team");
  const tGoethie = useTranslations("Team.goethie");

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')]"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Text Content */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="text-xs font-medium tracking-widest text-gold">THE TEAM</span>
              </div>
              
              <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
                {tGoethie("name")}
              </h1>
              <p className="mt-2 text-lg text-slate">{tGoethie("title")}</p>
              
              <p className="mt-8 text-lg leading-relaxed text-cream/80">
                {tGoethie("bio")}
              </p>
              
              {/* Admissions */}
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-3 rounded-none border border-gold/30 bg-gold/5 px-5 py-3">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-cream">{tGoethie("admissions.current")}</span>
                </div>
              </div>
            </div>
            
            {/* Portrait Placeholder */}
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] bg-charcoal-light/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto h-32 w-32 rounded-full bg-charcoal-light/20 flex items-center justify-center">
                    <span className="font-serif text-4xl text-gold">GD</span>
                  </div>
                  <p className="mt-4 text-sm text-slate">[Professional Portrait]</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column */}
            <div>
              <div className="mb-2 h-1 w-16 bg-gold"></div>
              <h2 className="font-serif text-2xl text-midnight">Credentials</h2>
              
              <div className="mt-8 space-y-6">
                {/* CIPP */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold/10">
                    <Award className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{tGoethie("certifications")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      International Association of Privacy Professionals (IAPP)
                    </p>
                  </div>
                </div>
                
                {/* Education */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold/10">
                    <GraduationCap className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <span className="font-medium text-midnight">Education</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      {tGoethie("education")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column */}
            <div>
              <div className="mb-2 h-1 w-16 bg-gold"></div>
              <h2 className="font-serif text-2xl text-midnight">Bar Admissions</h2>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-gold"></div>
                    <span className="font-medium text-midnight">Law Society of Ontario</span>
                  </div>
                  <span className="text-sm text-gold">LICENSED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-midnight">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-serif text-3xl text-cream md:text-4xl">
            Work with counsel who understands your cross-border needs
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate">
            Schedule a consultation to discuss your legal requirements.
          </p>
          <Link
            href="/contact"
            className="btn-primary mt-8"
          >
            Schedule a Consultation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}