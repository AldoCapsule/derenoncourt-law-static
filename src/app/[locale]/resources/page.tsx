import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function ResourcesPage() {
  const t = useTranslations("Nav");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("resources")}</h1>
          <div className="mt-12 flex flex-col items-center justify-center rounded-xl border border-navy/10 bg-white p-12 text-center">
            <FileText className="mb-4 h-12 w-12 text-navy/20" />
            <p className="text-lg text-charcoal/60">Coming soon — Legal guides and articles</p>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
