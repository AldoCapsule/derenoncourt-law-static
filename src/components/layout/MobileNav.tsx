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
    <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-72 bg-navy p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="mb-8 ml-auto block" aria-label="Close menu">
          <X className="h-6 w-6 text-white" />
        </button>

        <nav className="flex flex-col gap-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href as any}
              onClick={onClose}
              className="rounded-lg px-3 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={onClose}
            className="mt-4 rounded-lg bg-gold px-4 py-3 text-center font-semibold text-navy"
          >
            {t("freeConsultation")}
          </Link>
        </nav>
      </div>
    </div>
  );
}
