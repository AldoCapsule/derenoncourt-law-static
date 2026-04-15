import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { practiceAreas } from "@/data/practice-areas";
import { Link } from "@/i18n/navigation";
import { CheckCircle } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function PracticeAreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const t = await getTranslations("PracticeAreas");
  const tCTA = await getTranslations("CTA");

  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  const services: string[] = [];
  for (let i = 0; i < 10; i++) {
    try {
      const item = t(`${area.key}.services.items.${i}` as any);
      if (item && !item.startsWith("PracticeAreas.")) services.push(item);
    } catch {
      break;
    }
  }

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <div className="flex items-center gap-4">
            <area.icon className="h-14 w-14 text-teal" />
            <h1 className="font-serif text-4xl text-navy md:text-5xl">
              {t(`${area.key}.title` as any)}
            </h1>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-charcoal/80">
            {t(`${area.key}.intro` as any)}
          </p>

          <div className="mt-12 rounded-xl border border-navy/10 bg-white p-8">
            <h2 className="font-serif text-2xl text-navy">
              {t(`${area.key}.services.heading` as any)}
            </h2>
            <ul className="mt-6 space-y-3">
              {services.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <span className="text-charcoal/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <h2 className="font-serif text-2xl text-navy">
              {t(`${area.key}.approach.heading` as any)}
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              {t(`${area.key}.approach.text` as any)}
            </p>
          </div>

          <div className="mt-12 rounded-xl bg-navy/5 p-8 text-center">
            <p className="text-lg font-medium text-navy">
              {tCTA("subtitle")}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block rounded-lg bg-teal-dark px-8 py-3 font-semibold text-white transition-colors hover:bg-teal"
            >
              {tCTA("button")}
            </Link>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
