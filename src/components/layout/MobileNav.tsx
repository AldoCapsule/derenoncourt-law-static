"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  items: { href: string; label: string }[];
}

export default function MobileNav({ open, onClose, items }: MobileNavProps) {
  const t = useTranslations("Nav");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex flex-col bg-navy lg:hidden">
      <div className="flex items-center justify-between px-6 py-5">
        <span className="font-serif text-xl text-white">
          Derenoncourt <span className="text-gold">Law</span>
        </span>
        <button onClick={onClose} aria-label="Close menu">
          <X className="h-7 w-7 text-white" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col items-center justify-center gap-5 px-6">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href as any}
            onClick={onClose}
            className="text-xl font-medium text-white/90 transition-colors hover:text-gold"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={onClose}
          className="mt-6 w-full max-w-xs rounded-lg bg-gold px-6 py-4 text-center text-lg font-semibold text-navy"
        >
          {t("freeConsultation")}
        </Link>
      </nav>
    </div>,
    document.body
  );
}
