import { useTranslations } from "next-intl";
import { DollarSign, Languages, Globe } from "lucide-react";

export default function ValueBar() {
  const t = useTranslations("ValueBar");

  const items = [
    { icon: DollarSign, label: t("rates") },
    { icon: Languages, label: t("bilingual") },
    { icon: Globe, label: t("crossBorder") },
  ];

  return (
    <section className="border-b border-navy/10 bg-white py-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-6 px-4 sm:flex-row sm:gap-12">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-navy">
            <item.icon className="h-5 w-5 text-gold" />
            <span className="text-sm font-semibold">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
