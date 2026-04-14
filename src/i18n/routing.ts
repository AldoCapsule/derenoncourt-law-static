import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "fr",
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
    "/practice-areas/[slug]": {
      en: "/practice-areas/[slug]",
      fr: "/domaines-de-pratique/[slug]",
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
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathnames = keyof typeof routing.pathnames;
