"use client";

import { useTranslations } from "next-intl";
import { Shield, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Authority() {
  const t = useTranslations("Authority");

  const badges = [
    { icon: Shield, label: t("cipp") },
    { icon: MapPin, label: t("ontario") },
  ];

  return (
    <section className="bg-cream-dark border-y border-charcoal-muted/10">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {badges.map((badge, i) => (
            <motion.div
              key={i}
              className="group flex items-center gap-3 border border-gold/30 bg-gold/5 px-6 py-3 transition-all duration-300 hover:border-gold/60 hover:bg-gold/10"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <badge.icon className="h-5 w-5 text-gold" />
              <span className="text-sm font-medium tracking-wide text-charcoal">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
