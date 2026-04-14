"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const otherLocale = locale === "en" ? "fr" : "en";
  const label = locale === "en" ? "FR" : "EN";

  function handleSwitch() {
    router.replace(pathname as any, { locale: otherLocale });
  }

  return (
    <button
      onClick={handleSwitch}
      className="rounded border border-navy/20 px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
      aria-label={`Switch to ${otherLocale === "en" ? "English" : "French"}`}
    >
      {label}
    </button>
  );
}
