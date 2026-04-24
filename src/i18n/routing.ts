import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/about": {
      en: "/about",
      fr: "/a-propos",
    },
    "/practice-areas": {
      en: "/practice-areas",
      fr: "/domaines-de-pratique",
    },
    "/practice-areas/privacy-data-compliance": {
      en: "/practice-areas/privacy-data-compliance",
      fr: "/domaines-de-pratique/confidentialite-protection-donnees",
    },
    "/practice-areas/cross-border-tech": {
      en: "/practice-areas/cross-border-tech",
      fr: "/domaines-de-pratique/technologie-transfrontaliere",
    },
    "/practice-areas/immigration": {
      en: "/practice-areas/immigration",
      fr: "/domaines-de-pratique/immigration",
    },
    "/services": {
      en: "/services",
      fr: "/services",
    },
    "/testimonials": {
      en: "/testimonials",
      fr: "/temoignages",
    },
    "/resources": {
      en: "/resources",
      fr: "/ressources",
    },
    "/resources/[slug]": {
      en: "/resources/[slug]",
      fr: "/ressources/[slug]",
    },
    "/contact": {
      en: "/contact",
      fr: "/contact",
    },
    "/privacy-policy": {
      en: "/privacy-policy",
      fr: "/politique-de-confidentialite",
    },
    "/terms-of-service": {
      en: "/terms-of-service",
      fr: "/conditions-utilisation",
    },
    "/disclaimer": {
      en: "/disclaimer",
      fr: "/avis-juridique",
    },
    "/team": {
      en: "/team",
      fr: "/equipe",
    },
    "/expertise/privacy-data": {
      en: "/expertise/privacy-data",
      fr: "/expertise/confidentialite-donnees",
    },
    "/notary": {
      en: "/notary",
      fr: "/notaire",
    },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathnames = keyof typeof routing.pathnames;
