"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileNav from "./MobileNav";
import { useState } from "react";

export default function Header() {
  const t = useTranslations("Nav");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { href: "/practice-areas" as const, label: t("expertise") },
    { href: "/team" as const, label: t("team") },
    { href: "/resources" as const, label: t("insights") },
    { href: "/contact" as const, label: t("contact") },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-cream/98 backdrop-blur-md shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center">
          <span className="font-serif text-xl tracking-tight text-midnight">
            Derenoncourt <span className="text-gold">Law</span> <span className="text-xs font-normal tracking-widest uppercase text-charcoal-muted">LLP</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal-muted transition-all duration-200 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="hidden rounded-none bg-midnight px-5 py-2.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-gold hover:text-midnight sm:inline-block"
          >
            {t("scheduleConsultation")}
          </Link>
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2"
            aria-label="Open menu"
          >
            <svg className="h-5 w-5 text-midnight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
      />
    </header>
  );
}
