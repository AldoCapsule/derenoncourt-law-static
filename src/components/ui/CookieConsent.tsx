"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";

const text = {
  en: {
    message: "We use essential cookies for site functionality. Analytics cookies require your consent.",
    accept: "Accept All",
    decline: "Essential Only",
  },
  fr: {
    message: "Nous utilisons des témoins essentiels pour le fonctionnement du site. Les témoins analytiques nécessitent votre consentement.",
    accept: "Tout accepter",
    decline: "Essentiels seulement",
  },
};

export default function CookieConsent() {
  const locale = useLocale() as "en" | "fr";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  function handleChoice(choice: "all" | "essential") {
    localStorage.setItem("cookie-consent", choice);
    setVisible(false);
  }

  if (!visible) return null;

  const t = text[locale] || text.fr;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-navy/10 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 sm:flex-row">
        <p className="flex-1 text-sm text-charcoal/80">{t.message}</p>
        <div className="flex gap-3">
          <button
            onClick={() => handleChoice("essential")}
            className="rounded-lg border border-navy/20 px-4 py-2 text-sm font-medium text-navy"
          >
            {t.decline}
          </button>
          <button
            onClick={() => handleChoice("all")}
            className="rounded-lg bg-teal-dark px-4 py-2 text-sm font-semibold text-white"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
