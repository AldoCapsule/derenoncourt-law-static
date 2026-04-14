import { useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import { practiceAreas } from "@/data/practice-areas";
import CTABlock from "@/components/sections/CTABlock";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function PracticeAreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const t = useTranslations("PracticeAreas");

  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <area.icon className="mb-4 h-14 w-14 text-teal" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">
            {t(`${area.key}.title` as any)}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
            {t(`${area.key}.description` as any)}
          </p>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
