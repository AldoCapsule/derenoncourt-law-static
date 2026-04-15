"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  items: { href: string; label: string }[];
}

export default function MobileNav({ open, onClose, items }: MobileNavProps) {
  const t = useTranslations("Nav");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-navy/50 lg:hidden" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-72 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="mb-8 ml-auto block" aria-label="Close menu">
          <X className="h-6 w-6 text-navy" />
        </button>

        <nav className="flex flex-col gap-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href as any}
              onClick={onClose}
              className="border-b border-navy/10 pb-3 text-lg font-medium text-navy transition-colors hover:text-teal-dark"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={onClose}
            className="mt-4 rounded-lg bg-teal-dark px-4 py-3 text-center font-semibold text-white"
          >
            {t("freeConsultation")}
          </Link>
        </nav>
      </div>
    </div>
  );
}
