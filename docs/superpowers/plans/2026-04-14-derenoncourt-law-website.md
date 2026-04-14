# Derenoncourt Law Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bilingual (EN/FR) professional law firm website for Derenoncourt Law / Derenoncourt Droit using Next.js 14, Tailwind CSS, and next-intl.

**Architecture:** Next.js App Router with `[locale]` dynamic segment for bilingual routing. All UI strings live in `messages/en.json` and `messages/fr.json`. Components are split into layout (Header, Footer), sections (Hero, PracticeAreaCards, etc.), and ui (Button, Card, ContactForm). Localized pathnames via `next-intl/routing`.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS v4, next-intl, React Hook Form, Zod, Lucide React, Google Fonts (DM Serif Display, Inter)

---

## Task 1: Project Scaffolding & Dependencies

**Files:**
- Create: `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `src/app/globals.css`, `postcss.config.mjs`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /c/Users/bibac/derenoncourt-law
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes --turbopack
```

Expected: Project files created in the current directory.

- [ ] **Step 2: Install additional dependencies**

```bash
cd /c/Users/bibac/derenoncourt-law
npm install next-intl lucide-react react-hook-form @hookform/resolvers zod
```

Expected: Packages added to `package.json`.

- [ ] **Step 3: Configure Tailwind with brand tokens**

Replace the content of `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          light: "#2A3D6A",
          dark: "#111D35",
        },
        gold: {
          DEFAULT: "#C8963E",
          light: "#D4AC6A",
          dark: "#A67B2E",
        },
        teal: {
          DEFAULT: "#2A7D7B",
          dark: "#1F6B69",
          light: "#3A9D9B",
        },
        offwhite: "#FAFAF8",
        charcoal: "#2D2D2D",
      },
      fontFamily: {
        serif: ["DM Serif Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 4: Set up global CSS with fonts**

Replace the content of `src/app/globals.css`:

```css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;500;600;700&display=swap");

@theme {
  --color-navy: #1B2A4A;
  --color-navy-light: #2A3D6A;
  --color-navy-dark: #111D35;
  --color-gold: #C8963E;
  --color-gold-light: #D4AC6A;
  --color-gold-dark: #A67B2E;
  --color-teal: #2A7D7B;
  --color-teal-dark: #1F6B69;
  --color-teal-light: #3A9D9B;
  --color-offwhite: #FAFAF8;
  --color-charcoal: #2D2D2D;
  --font-serif: "DM Serif Display", Georgia, serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}

body {
  font-family: var(--font-sans);
  color: var(--color-charcoal);
  background-color: var(--color-offwhite);
}

h1, h2, h3, h4 {
  font-family: var(--font-serif);
}
```

- [ ] **Step 5: Verify project runs**

```bash
cd /c/Users/bibac/derenoncourt-law && npm run dev
```

Expected: Dev server starts at `http://localhost:3000`.

- [ ] **Step 6: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: scaffold Next.js project with Tailwind brand tokens and dependencies"
```

---

## Task 2: i18n Setup with next-intl

**Files:**
- Create: `src/i18n/routing.ts`, `src/i18n/navigation.ts`, `src/i18n/request.ts`, `messages/en.json`, `messages/fr.json`, `src/middleware.ts`, `global.d.ts`
- Modify: `next.config.ts`

- [ ] **Step 1: Create routing configuration**

Create `src/i18n/routing.ts`:

```typescript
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
```

- [ ] **Step 2: Create navigation helpers**

Create `src/i18n/navigation.ts`:

```typescript
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
```

- [ ] **Step 3: Create request config**

Create `src/i18n/request.ts`:

```typescript
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
```

- [ ] **Step 4: Create middleware**

Create `src/middleware.ts`:

```typescript
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
```

- [ ] **Step 5: Update next.config.ts**

Replace `next.config.ts`:

```typescript
import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {};

export default withNextIntl(nextConfig);
```

- [ ] **Step 6: Create initial message files**

Create `messages/en.json`:

```json
{
  "Metadata": {
    "title": "Derenoncourt Law — Accessible Legal Services",
    "description": "Bilingual legal services across Canada. International trade, IP & tech, corporate law, and general legal services. Free initial consultation."
  },
  "Nav": {
    "home": "Home",
    "about": "About",
    "practiceAreas": "Practice Areas",
    "services": "Services",
    "testimonials": "Testimonials",
    "resources": "Resources",
    "contact": "Contact",
    "freeConsultation": "Free Consultation"
  },
  "Hero": {
    "title": "Justice Accessible to All",
    "subtitle": "Expert legal counsel at fair, transparent prices. Bilingual service across all Canadian provinces.",
    "cta": "Book a Free Consultation",
    "learnMore": "Learn More"
  },
  "ValueBar": {
    "rates": "Accessible Rates",
    "bilingual": "Bilingual Service",
    "crossBorder": "Cross-Border Expertise"
  },
  "PracticeAreas": {
    "title": "Practice Areas",
    "subtitle": "Comprehensive legal services tailored to your needs",
    "internationalTrade": {
      "title": "International Trade",
      "description": "Cross-border transactions, trade compliance, import/export regulations, and customs law."
    },
    "ipTech": {
      "title": "IP & Tech Law",
      "description": "AI regulation, SaaS agreements, patents, trademarks, data privacy, and technology contracts."
    },
    "corporateBusiness": {
      "title": "Corporate & Business",
      "description": "Incorporation, shareholder agreements, mergers & acquisitions, and commercial contracts."
    },
    "generalLegal": {
      "title": "General Legal Services",
      "description": "Criminal defense, real estate transactions, wills & estates, and general counsel."
    },
    "learnMore": "Learn More"
  },
  "Pricing": {
    "title": "Transparent, Accessible Pricing",
    "subtitle": "We believe everyone deserves quality legal representation",
    "freeConsultation": "Free Initial Consultation",
    "freeConsultationDesc": "Discuss your legal needs with no obligation or cost.",
    "flatFee": "Flat-Fee Packages",
    "flatFeeDesc": "Know your costs upfront. No surprises, no hidden fees.",
    "competitive": "Competitive Hourly Rates",
    "competitiveDesc": "When flat fees don't apply, our rates remain well below market average.",
    "viewServices": "View All Services"
  },
  "Testimonials": {
    "title": "What Our Clients Say",
    "subtitle": "Trust built through results"
  },
  "CTA": {
    "title": "Ready to Discuss Your Legal Needs?",
    "subtitle": "Book a free consultation today. No obligation, no cost.",
    "button": "Book Your Free Consultation"
  },
  "About": {
    "title": "About Marie Goethie Derenoncourt",
    "bio": "Marie Goethie Derenoncourt is the founding lawyer of Derenoncourt Law, a bilingual legal practice serving clients across all Canadian provinces including Quebec. With expertise spanning international trade, intellectual property, technology law, corporate matters, and general legal services, she is committed to making quality legal counsel accessible to everyone.",
    "philosophy": "Our Philosophy",
    "philosophyText": "We believe that access to justice should not be a privilege. Legal services should be transparent, affordable, and delivered in the language you are most comfortable with. That is why we offer free initial consultations and flat-fee packages — so you always know what to expect.",
    "jurisdictions": "Jurisdictions",
    "jurisdictionsText": "Licensed to practice in all Canadian provinces, including Quebec's civil law jurisdiction. We serve clients in both English and French.",
    "growing": "A Growing Team",
    "growingText": "Derenoncourt Law is growing. We are building a team of dedicated legal professionals committed to accessible, cross-border legal services."
  },
  "Services": {
    "title": "Our Services",
    "subtitle": "Clear pricing. No surprises.",
    "freeConsultation": "Free Initial Consultation",
    "freeConsultationDesc": "A no-obligation meeting to understand your legal needs and how we can help.",
    "flatFeeTitle": "Flat-Fee Packages",
    "hourlyTitle": "Competitive Hourly Rates",
    "hourlyDesc": "For complex matters that require ongoing attention, we offer hourly rates well below the market average. You will always receive a clear estimate before we begin.",
    "packages": {
      "incorporation": {
        "title": "Business Incorporation",
        "description": "Federal or provincial incorporation, articles, initial resolutions, and minute book setup."
      },
      "contractReview": {
        "title": "Contract Review",
        "description": "Thorough review and markup of commercial contracts, NDAs, and service agreements."
      },
      "trademark": {
        "title": "Trademark Filing",
        "description": "Canadian trademark search, application preparation, and filing with CIPO."
      },
      "realEstate": {
        "title": "Real Estate Closing",
        "description": "Residential purchase or sale closing, title review, and document preparation."
      }
    },
    "contactForPricing": "Contact us for pricing",
    "getStarted": "Get Started"
  },
  "Contact": {
    "title": "Contact Us",
    "subtitle": "We would love to hear from you",
    "form": {
      "name": "Full Name",
      "email": "Email Address",
      "phone": "Phone Number",
      "practiceArea": "Practice Area",
      "selectArea": "Select a practice area",
      "language": "Preferred Language",
      "message": "Message",
      "submit": "Send Message",
      "sending": "Sending...",
      "success": "Message sent successfully! We will be in touch shortly.",
      "error": "Something went wrong. Please try again or call us directly."
    },
    "info": {
      "phone": "Phone",
      "email": "Email",
      "address": "Address",
      "hours": "Business Hours",
      "hoursValue": "Monday – Friday, 9:00 AM – 5:00 PM ET"
    },
    "cta": "Book Your Free Consultation"
  },
  "Footer": {
    "description": "Bilingual legal services across all Canadian provinces. Accessible, transparent, and dedicated to your rights.",
    "practiceAreas": "Practice Areas",
    "quickLinks": "Quick Links",
    "legal": "Legal",
    "privacyPolicy": "Privacy Policy",
    "termsOfService": "Terms of Service",
    "disclaimer": "Disclaimer",
    "copyright": "© {year} Derenoncourt Law. All rights reserved.",
    "barNotice": "Marie Goethie Derenoncourt — Member of the Barreau du Québec",
    "disclaimerNotice": "This website is for informational purposes only and does not constitute legal advice. No attorney-client relationship is formed by visiting this site."
  },
  "Disclaimer": {
    "title": "Legal Disclaimer",
    "noRelationship": "No Attorney-Client Relationship",
    "noRelationshipText": "Visiting this website, sending an inquiry through the contact form, or communicating with Derenoncourt Law through any medium does not create a lawyer-client relationship. A lawyer-client relationship is only established through a signed engagement letter.",
    "results": "No Guarantee of Results",
    "resultsText": "Past results do not guarantee future outcomes. Every legal matter is unique, and results depend on the specific facts and circumstances of each case.",
    "informational": "Informational Purposes Only",
    "informationalText": "The content on this website is provided for general informational purposes only and does not constitute legal advice. You should consult with a qualified lawyer for advice specific to your situation.",
    "jurisdiction": "Jurisdictional Scope",
    "jurisdictionText": "Marie Goethie Derenoncourt is licensed to practice law in all Canadian provinces, including Quebec. Legal services outside these jurisdictions are provided in collaboration with licensed local counsel.",
    "pricing": "Pricing Disclaimer",
    "pricingText": "Flat-fee pricing applies to specified standard services only. Complex matters may require custom quotes based on scope and complexity. All fees will be clearly communicated and agreed upon before any work begins."
  },
  "Privacy": {
    "title": "Privacy Policy",
    "lastUpdated": "Last updated: {date}",
    "intro": "Derenoncourt Law (\"we\", \"us\", or \"our\") is committed to protecting your privacy. This Privacy Policy describes how we collect, use, and protect your personal information.",
    "collection": "Information We Collect",
    "collectionText": "We collect information you voluntarily provide through our contact form: your name, email address, phone number, and the details of your legal inquiry. We also collect basic analytics data about website visits using privacy-friendly analytics.",
    "use": "How We Use Your Information",
    "useText": "We use your information to respond to your inquiries, schedule consultations, and provide legal services. We do not sell, rent, or share your personal information with third parties except as required by law.",
    "protection": "Data Protection",
    "protectionText": "We implement appropriate security measures to protect your personal information. However, no method of electronic transmission or storage is 100% secure.",
    "rights": "Your Rights",
    "rightsText": "Under PIPEDA (Canada) and Quebec's Law 25, you have the right to access, correct, and request deletion of your personal information. To exercise these rights, contact our Privacy Officer.",
    "cookies": "Cookies",
    "cookiesText": "We use only essential cookies for website functionality. Analytics cookies require your explicit consent and can be declined without affecting your use of the website.",
    "officer": "Privacy Officer",
    "officerText": "Marie Goethie Derenoncourt serves as our Privacy Officer. For privacy-related inquiries, contact us at the information provided on our Contact page.",
    "changes": "Changes to This Policy",
    "changesText": "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date."
  },
  "Terms": {
    "title": "Terms of Service",
    "lastUpdated": "Last updated: {date}",
    "acceptance": "Acceptance of Terms",
    "acceptanceText": "By accessing and using this website, you accept and agree to be bound by these Terms of Service.",
    "use": "Use of Website",
    "useText": "This website is provided for informational purposes only. The content does not constitute legal advice and should not be relied upon as such.",
    "ip": "Intellectual Property",
    "ipText": "All content on this website, including text, graphics, logos, and design, is the property of Derenoncourt Law and is protected by applicable intellectual property laws.",
    "limitation": "Limitation of Liability",
    "limitationText": "Derenoncourt Law shall not be liable for any damages arising from the use of this website or the information contained herein.",
    "governing": "Governing Law",
    "governingText": "These Terms are governed by the laws of the Province of Quebec and the federal laws of Canada applicable therein.",
    "changes": "Changes to Terms",
    "changesText": "We reserve the right to modify these Terms at any time. Changes take effect immediately upon posting."
  }
}
```

Create `messages/fr.json`:

```json
{
  "Metadata": {
    "title": "Derenoncourt Droit — Services juridiques accessibles",
    "description": "Services juridiques bilingues à travers le Canada. Commerce international, PI et technologie, droit corporatif et services juridiques généraux. Consultation initiale gratuite."
  },
  "Nav": {
    "home": "Accueil",
    "about": "À propos",
    "practiceAreas": "Domaines de pratique",
    "services": "Services",
    "testimonials": "Témoignages",
    "resources": "Ressources",
    "contact": "Contact",
    "freeConsultation": "Consultation gratuite"
  },
  "Hero": {
    "title": "La justice accessible à tous",
    "subtitle": "Conseils juridiques experts à des prix justes et transparents. Service bilingue dans toutes les provinces canadiennes.",
    "cta": "Réserver une consultation gratuite",
    "learnMore": "En savoir plus"
  },
  "ValueBar": {
    "rates": "Tarifs accessibles",
    "bilingual": "Service bilingue",
    "crossBorder": "Expertise transfrontalière"
  },
  "PracticeAreas": {
    "title": "Domaines de pratique",
    "subtitle": "Des services juridiques complets adaptés à vos besoins",
    "internationalTrade": {
      "title": "Commerce international",
      "description": "Transactions transfrontalières, conformité commerciale, réglementation import/export et droit douanier."
    },
    "ipTech": {
      "title": "PI et droit technologique",
      "description": "Réglementation de l'IA, contrats SaaS, brevets, marques, protection des données et contrats technologiques."
    },
    "corporateBusiness": {
      "title": "Droit corporatif et des affaires",
      "description": "Constitution en société, conventions d'actionnaires, fusions et acquisitions, et contrats commerciaux."
    },
    "generalLegal": {
      "title": "Services juridiques généraux",
      "description": "Droit criminel, transactions immobilières, testaments et successions, et conseils juridiques généraux."
    },
    "learnMore": "En savoir plus"
  },
  "Pricing": {
    "title": "Tarification transparente et accessible",
    "subtitle": "Nous croyons que tous méritent une représentation juridique de qualité",
    "freeConsultation": "Consultation initiale gratuite",
    "freeConsultationDesc": "Discutez de vos besoins juridiques sans obligation ni frais.",
    "flatFee": "Forfaits à tarif fixe",
    "flatFeeDesc": "Connaissez vos coûts à l'avance. Pas de surprises, pas de frais cachés.",
    "competitive": "Tarifs horaires compétitifs",
    "competitiveDesc": "Lorsque les forfaits ne s'appliquent pas, nos tarifs restent bien en dessous de la moyenne du marché.",
    "viewServices": "Voir tous les services"
  },
  "Testimonials": {
    "title": "Ce que disent nos clients",
    "subtitle": "La confiance bâtie par les résultats"
  },
  "CTA": {
    "title": "Prêt à discuter de vos besoins juridiques?",
    "subtitle": "Réservez une consultation gratuite aujourd'hui. Sans obligation, sans frais.",
    "button": "Réserver votre consultation gratuite"
  },
  "About": {
    "title": "À propos de Marie Goethie Derenoncourt",
    "bio": "Marie Goethie Derenoncourt est l'avocate fondatrice de Derenoncourt Droit, un cabinet juridique bilingue servant des clients dans toutes les provinces canadiennes, y compris le Québec. Avec une expertise en commerce international, propriété intellectuelle, droit technologique, affaires corporatives et services juridiques généraux, elle s'engage à rendre les conseils juridiques de qualité accessibles à tous.",
    "philosophy": "Notre philosophie",
    "philosophyText": "Nous croyons que l'accès à la justice ne devrait pas être un privilège. Les services juridiques doivent être transparents, abordables et offerts dans la langue avec laquelle vous êtes le plus à l'aise. C'est pourquoi nous offrons des consultations initiales gratuites et des forfaits à tarif fixe — pour que vous sachiez toujours à quoi vous attendre.",
    "jurisdictions": "Juridictions",
    "jurisdictionsText": "Autorisée à exercer dans toutes les provinces canadiennes, y compris le système de droit civil du Québec. Nous servons nos clients en français et en anglais.",
    "growing": "Une équipe en croissance",
    "growingText": "Derenoncourt Droit est en pleine croissance. Nous bâtissons une équipe de professionnels juridiques dévoués, engagés à offrir des services juridiques accessibles et transfrontaliers."
  },
  "Services": {
    "title": "Nos services",
    "subtitle": "Tarification claire. Pas de surprises.",
    "freeConsultation": "Consultation initiale gratuite",
    "freeConsultationDesc": "Une rencontre sans obligation pour comprendre vos besoins juridiques et comment nous pouvons vous aider.",
    "flatFeeTitle": "Forfaits à tarif fixe",
    "hourlyTitle": "Tarifs horaires compétitifs",
    "hourlyDesc": "Pour les dossiers complexes nécessitant un suivi continu, nous offrons des tarifs horaires bien en dessous de la moyenne du marché. Vous recevrez toujours une estimation claire avant que nous commencions.",
    "packages": {
      "incorporation": {
        "title": "Constitution en société",
        "description": "Constitution fédérale ou provinciale, statuts, résolutions initiales et mise en place du livre des minutes."
      },
      "contractReview": {
        "title": "Révision de contrats",
        "description": "Révision approfondie et annotation de contrats commerciaux, ententes de confidentialité et contrats de service."
      },
      "trademark": {
        "title": "Dépôt de marque de commerce",
        "description": "Recherche de marque canadienne, préparation de la demande et dépôt auprès de l'OPIC."
      },
      "realEstate": {
        "title": "Clôture immobilière",
        "description": "Clôture d'achat ou de vente résidentielle, examen des titres et préparation des documents."
      }
    },
    "contactForPricing": "Contactez-nous pour les tarifs",
    "getStarted": "Commencer"
  },
  "Contact": {
    "title": "Contactez-nous",
    "subtitle": "Nous serions ravis de vous entendre",
    "form": {
      "name": "Nom complet",
      "email": "Adresse courriel",
      "phone": "Numéro de téléphone",
      "practiceArea": "Domaine de pratique",
      "selectArea": "Sélectionnez un domaine",
      "language": "Langue préférée",
      "message": "Message",
      "submit": "Envoyer le message",
      "sending": "Envoi en cours...",
      "success": "Message envoyé avec succès! Nous vous contacterons sous peu.",
      "error": "Une erreur est survenue. Veuillez réessayer ou nous appeler directement."
    },
    "info": {
      "phone": "Téléphone",
      "email": "Courriel",
      "address": "Adresse",
      "hours": "Heures d'ouverture",
      "hoursValue": "Lundi – Vendredi, 9h00 – 17h00 HE"
    },
    "cta": "Réserver votre consultation gratuite"
  },
  "Footer": {
    "description": "Services juridiques bilingues dans toutes les provinces canadiennes. Accessibles, transparents et dévoués à vos droits.",
    "practiceAreas": "Domaines de pratique",
    "quickLinks": "Liens rapides",
    "legal": "Juridique",
    "privacyPolicy": "Politique de confidentialité",
    "termsOfService": "Conditions d'utilisation",
    "disclaimer": "Avis juridique",
    "copyright": "© {year} Derenoncourt Droit. Tous droits réservés.",
    "barNotice": "Marie Goethie Derenoncourt — Membre du Barreau du Québec",
    "disclaimerNotice": "Ce site Web est à titre informatif seulement et ne constitue pas un avis juridique. Aucune relation avocat-client n'est créée par la visite de ce site."
  },
  "Disclaimer": {
    "title": "Avis juridique",
    "noRelationship": "Aucune relation avocat-client",
    "noRelationshipText": "Visiter ce site Web, envoyer une demande via le formulaire de contact ou communiquer avec Derenoncourt Droit par quelque moyen que ce soit ne crée pas de relation avocat-client. Une relation avocat-client n'est établie que par la signature d'une lettre de mandat.",
    "results": "Aucune garantie de résultats",
    "resultsText": "Les résultats passés ne garantissent pas les résultats futurs. Chaque affaire juridique est unique et les résultats dépendent des faits et circonstances spécifiques de chaque cas.",
    "informational": "À titre informatif seulement",
    "informationalText": "Le contenu de ce site Web est fourni à des fins d'information générale uniquement et ne constitue pas un avis juridique. Vous devriez consulter un avocat qualifié pour obtenir des conseils adaptés à votre situation.",
    "jurisdiction": "Portée juridictionnelle",
    "jurisdictionText": "Marie Goethie Derenoncourt est autorisée à exercer le droit dans toutes les provinces canadiennes, y compris le Québec. Les services juridiques hors de ces juridictions sont fournis en collaboration avec des avocats locaux autorisés.",
    "pricing": "Avis concernant la tarification",
    "pricingText": "Les tarifs fixes s'appliquent aux services standards spécifiés uniquement. Les dossiers complexes peuvent nécessiter des devis personnalisés basés sur la portée et la complexité. Tous les honoraires seront clairement communiqués et convenus avant le début de tout travail."
  },
  "Privacy": {
    "title": "Politique de confidentialité",
    "lastUpdated": "Dernière mise à jour : {date}",
    "intro": "Derenoncourt Droit (« nous ») s'engage à protéger votre vie privée. Cette politique de confidentialité décrit comment nous recueillons, utilisons et protégeons vos renseignements personnels.",
    "collection": "Renseignements recueillis",
    "collectionText": "Nous recueillons les renseignements que vous fournissez volontairement via notre formulaire de contact : votre nom, adresse courriel, numéro de téléphone et les détails de votre demande juridique. Nous recueillons également des données analytiques de base sur les visites du site Web à l'aide d'analyses respectueuses de la vie privée.",
    "use": "Utilisation de vos renseignements",
    "useText": "Nous utilisons vos renseignements pour répondre à vos demandes, planifier des consultations et fournir des services juridiques. Nous ne vendons, ne louons ni ne partageons vos renseignements personnels avec des tiers, sauf si la loi l'exige.",
    "protection": "Protection des données",
    "protectionText": "Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos renseignements personnels. Cependant, aucune méthode de transmission électronique ou de stockage n'est sécuritaire à 100 %.",
    "rights": "Vos droits",
    "rightsText": "En vertu de la LPRPDE (Canada) et de la Loi 25 du Québec, vous avez le droit d'accéder à vos renseignements personnels, de les corriger et d'en demander la suppression. Pour exercer ces droits, contactez notre responsable de la protection de la vie privée.",
    "cookies": "Témoins (cookies)",
    "cookiesText": "Nous utilisons uniquement des témoins essentiels au fonctionnement du site Web. Les témoins analytiques nécessitent votre consentement explicite et peuvent être refusés sans affecter votre utilisation du site.",
    "officer": "Responsable de la protection de la vie privée",
    "officerText": "Marie Goethie Derenoncourt agit comme responsable de la protection de la vie privée. Pour les demandes liées à la confidentialité, contactez-nous aux coordonnées fournies sur notre page Contact.",
    "changes": "Modifications à cette politique",
    "changesText": "Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Les modifications seront publiées sur cette page avec une date de révision mise à jour."
  },
  "Terms": {
    "title": "Conditions d'utilisation",
    "lastUpdated": "Dernière mise à jour : {date}",
    "acceptance": "Acceptation des conditions",
    "acceptanceText": "En accédant et en utilisant ce site Web, vous acceptez d'être lié par ces conditions d'utilisation.",
    "use": "Utilisation du site Web",
    "useText": "Ce site Web est fourni à des fins d'information uniquement. Le contenu ne constitue pas un avis juridique et ne devrait pas être considéré comme tel.",
    "ip": "Propriété intellectuelle",
    "ipText": "Tout le contenu de ce site Web, y compris le texte, les graphiques, les logos et le design, est la propriété de Derenoncourt Droit et est protégé par les lois applicables en matière de propriété intellectuelle.",
    "limitation": "Limitation de responsabilité",
    "limitationText": "Derenoncourt Droit ne sera pas responsable des dommages découlant de l'utilisation de ce site Web ou des informations qu'il contient.",
    "governing": "Droit applicable",
    "governingText": "Ces conditions sont régies par les lois de la province de Québec et les lois fédérales du Canada qui s'y appliquent.",
    "changes": "Modifications aux conditions",
    "changesText": "Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications prennent effet immédiatement dès leur publication."
  }
}
```

- [ ] **Step 7: Create TypeScript declaration for next-intl**

Create `global.d.ts` in project root:

```typescript
import { routing } from "@/i18n/routing";
import messages from "../messages/en.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
```

- [ ] **Step 8: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: configure next-intl with bilingual routing, messages, and middleware"
```

---

## Task 3: Layout Components (Header, Footer, Root Layout)

**Files:**
- Create: `src/components/layout/Header.tsx`, `src/components/layout/MobileNav.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/LanguageSwitcher.tsx`
- Modify: `src/app/[locale]/layout.tsx`
- Delete: `src/app/layout.tsx`, `src/app/page.tsx` (replaced by `[locale]` versions)

- [ ] **Step 1: Create LanguageSwitcher component**

Create `src/components/layout/LanguageSwitcher.tsx`:

```tsx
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
    router.replace(pathname, { locale: otherLocale });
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
```

- [ ] **Step 2: Create Header component**

Create `src/components/layout/Header.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileNav from "./MobileNav";
import { Scale } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const t = useTranslations("Nav");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/" as const, label: t("home") },
    { href: "/about" as const, label: t("about") },
    { href: "/practice-areas" as const, label: t("practiceAreas") },
    { href: "/services" as const, label: t("services") },
    { href: "/testimonials" as const, label: t("testimonials") },
    { href: "/resources" as const, label: t("resources") },
    { href: "/contact" as const, label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-offwhite/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Scale className="h-7 w-7 text-navy" />
          <span className="font-serif text-xl text-navy">
            Derenoncourt <span className="text-gold">Law</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal transition-colors hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="hidden rounded-lg bg-teal-dark px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal sm:inline-block"
          >
            {t("freeConsultation")}
          </Link>
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden"
            aria-label="Open menu"
          >
            <svg className="h-6 w-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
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
```

- [ ] **Step 3: Create MobileNav component**

Create `src/components/layout/MobileNav.tsx`:

```tsx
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
        className="absolute right-0 top-0 h-full w-72 bg-offwhite p-6 shadow-xl"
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
              className="text-lg font-medium text-charcoal transition-colors hover:text-navy"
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
```

- [ ] **Step 4: Create Footer component**

Create `src/components/layout/Footer.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Scale } from "lucide-react";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tPA = useTranslations("PracticeAreas");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Scale className="h-6 w-6 text-gold" />
              <span className="font-serif text-lg">
                Derenoncourt <span className="text-gold">Law</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {t("description")}
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="mb-4 font-serif text-gold">{t("practiceAreas")}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("internationalTrade.title")}</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("ipTech.title")}</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("corporateBusiness.title")}</Link></li>
              <li><Link href="/practice-areas" className="hover:text-white">{tPA("generalLegal.title")}</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-gold">{t("quickLinks")}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white">{tNav("about")}</Link></li>
              <li><Link href="/services" className="hover:text-white">{tNav("services")}</Link></li>
              <li><Link href="/resources" className="hover:text-white">{tNav("resources")}</Link></li>
              <li><Link href="/contact" className="hover:text-white">{tNav("contact")}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-serif text-gold">{t("legal")}</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/privacy-policy" className="hover:text-white">{t("privacyPolicy")}</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white">{t("termsOfService")}</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white">{t("disclaimer")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          <p>{t("barNotice")}</p>
          <p className="mt-2">{t("disclaimerNotice")}</p>
          <p className="mt-2">{t("copyright", { year: currentYear.toString() })}</p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Create root layout for [locale]**

Delete `src/app/layout.tsx` and `src/app/page.tsx`, then create `src/app/[locale]/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../globals.css";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="flex min-h-screen flex-col bg-offwhite text-charcoal antialiased">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-navy focus:p-4 focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Verify layout renders**

```bash
cd /c/Users/bibac/derenoncourt-law && npm run dev
```

Expected: Header + Footer visible with language switcher working.

- [ ] **Step 7: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add Header, Footer, MobileNav, LanguageSwitcher and root locale layout"
```

---

## Task 4: Home Page Sections

**Files:**
- Create: `src/app/[locale]/page.tsx`, `src/components/sections/Hero.tsx`, `src/components/sections/ValueBar.tsx`, `src/components/sections/PracticeAreaCards.tsx`, `src/components/sections/PricingTeaser.tsx`, `src/components/sections/TestimonialCarousel.tsx`, `src/components/sections/CTABlock.tsx`
- Create: `src/data/practice-areas.ts`, `src/data/testimonials.ts`

- [ ] **Step 1: Create practice areas data**

Create `src/data/practice-areas.ts`:

```typescript
import { Globe, Cpu, Building2, Scale } from "lucide-react";

export const practiceAreas = [
  {
    key: "internationalTrade" as const,
    slug: "international-trade",
    frSlug: "commerce-international",
    icon: Globe,
  },
  {
    key: "ipTech" as const,
    slug: "ip-tech",
    frSlug: "pi-technologie",
    icon: Cpu,
  },
  {
    key: "corporateBusiness" as const,
    slug: "corporate-business",
    frSlug: "droit-corporatif",
    icon: Building2,
  },
  {
    key: "generalLegal" as const,
    slug: "general-legal",
    frSlug: "services-generaux",
    icon: Scale,
  },
];
```

- [ ] **Step 2: Create testimonials data**

Create `src/data/testimonials.ts`:

```typescript
export const testimonials = [
  {
    id: 1,
    nameKey: "client1",
    name: "S. Tremblay",
    quoteEN: "Marie made the incorporation process simple and affordable. Her flat-fee approach meant no surprises. Highly recommended for any small business owner.",
    quoteFR: "Marie a rendu le processus de constitution simple et abordable. Son approche à tarif fixe signifiait aucune surprise. Hautement recommandée pour tout propriétaire de petite entreprise.",
    area: "corporateBusiness",
  },
  {
    id: 2,
    name: "A. Chen",
    quoteEN: "Outstanding expertise in tech contracts and SaaS agreements. She understood our AI product and protected our intellectual property effectively.",
    quoteFR: "Expertise exceptionnelle en contrats technologiques et ententes SaaS. Elle a compris notre produit d'IA et a protégé efficacement notre propriété intellectuelle.",
    area: "ipTech",
  },
  {
    id: 3,
    name: "M. Dubois",
    quoteEN: "Finally, a lawyer who speaks both languages fluently and doesn't charge a fortune. The free consultation helped me understand my options before committing.",
    quoteFR: "Enfin, une avocate parfaitement bilingue qui ne charge pas une fortune. La consultation gratuite m'a aidé à comprendre mes options avant de m'engager.",
    area: "generalLegal",
  },
];
```

- [ ] **Step 3: Create Hero section**

Create `src/components/sections/Hero.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="bg-navy px-4 py-20 text-white md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 h-1 w-16 bg-gold mx-auto" />
        <h1 className="font-serif text-4xl leading-tight md:text-6xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
          {t("subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/contact"
            className="rounded-lg bg-gold px-8 py-3 text-lg font-semibold text-navy transition-colors hover:bg-gold-light"
          >
            {t("cta")}
          </Link>
          <Link
            href="/practice-areas"
            className="rounded-lg border border-white/30 px-8 py-3 text-lg font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            {t("learnMore")}
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create ValueBar section**

Create `src/components/sections/ValueBar.tsx`:

```tsx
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
```

- [ ] **Step 5: Create PracticeAreaCards section**

Create `src/components/sections/PracticeAreaCards.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { practiceAreas } from "@/data/practice-areas";
import { ArrowRight } from "lucide-react";

export default function PracticeAreaCards() {
  const t = useTranslations("PracticeAreas");

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-charcoal/70">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {practiceAreas.map((area) => (
            <div
              key={area.key}
              className="group rounded-xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <area.icon className="mb-4 h-10 w-10 text-teal" />
              <h3 className="font-serif text-xl text-navy">{t(`${area.key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {t(`${area.key}.description`)}
              </p>
              <Link
                href="/practice-areas"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal-dark transition-colors group-hover:text-teal"
              >
                {t("learnMore")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Create PricingTeaser section**

Create `src/components/sections/PricingTeaser.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MessageCircle, Package, TrendingDown } from "lucide-react";

export default function PricingTeaser() {
  const t = useTranslations("Pricing");

  const items = [
    { icon: MessageCircle, title: t("freeConsultation"), desc: t("freeConsultationDesc") },
    { icon: Package, title: t("flatFee"), desc: t("flatFeeDesc") },
    { icon: TrendingDown, title: t("competitive"), desc: t("competitiveDesc") },
  ];

  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-charcoal/70">{t("subtitle")}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy/5">
                <item.icon className="h-7 w-7 text-gold" />
              </div>
              <h3 className="font-serif text-lg text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="rounded-lg bg-teal-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-teal"
          >
            {t("viewServices")}
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Create TestimonialCarousel section**

Create `src/components/sections/TestimonialCarousel.tsx`:

```tsx
"use client";

import { useTranslations, useLocale } from "next-intl";
import { testimonials } from "@/data/testimonials";
import { Quote } from "lucide-react";

export default function TestimonialCarousel() {
  const t = useTranslations("Testimonials");
  const locale = useLocale();

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-charcoal/70">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-navy/10 bg-white p-6"
            >
              <Quote className="mb-3 h-8 w-8 text-gold/40" />
              <p className="text-sm leading-relaxed text-charcoal/80">
                {locale === "fr" ? item.quoteFR : item.quoteEN}
              </p>
              <p className="mt-4 font-semibold text-navy">— {item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 8: Create CTABlock section**

Create `src/components/sections/CTABlock.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function CTABlock() {
  const t = useTranslations("CTA");

  return (
    <section className="bg-navy px-4 py-20 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl">{t("title")}</h2>
        <p className="mt-4 text-lg text-white/80">{t("subtitle")}</p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-lg bg-gold px-8 py-3 text-lg font-semibold text-navy transition-colors hover:bg-gold-light"
        >
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
```

- [ ] **Step 9: Assemble the Home page**

Create `src/app/[locale]/page.tsx`:

```tsx
import Hero from "@/components/sections/Hero";
import ValueBar from "@/components/sections/ValueBar";
import PracticeAreaCards from "@/components/sections/PracticeAreaCards";
import PricingTeaser from "@/components/sections/PricingTeaser";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import CTABlock from "@/components/sections/CTABlock";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueBar />
      <PracticeAreaCards />
      <PricingTeaser />
      <TestimonialCarousel />
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 10: Verify home page renders in both languages**

```bash
cd /c/Users/bibac/derenoncourt-law && npm run dev
```

Visit `http://localhost:3000/fr` and `http://localhost:3000/en`. Expected: Full home page with all sections, language switch works.

- [ ] **Step 11: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: build Home page with Hero, ValueBar, PracticeAreaCards, PricingTeaser, Testimonials, CTA"
```

---

## Task 5: About Page

**Files:**
- Create: `src/app/[locale]/about/page.tsx`

- [ ] **Step 1: Create About page**

Create `src/app/[locale]/about/page.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { MapPin, BookOpen, Users, Award } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function AboutPage() {
  const t = useTranslations("About");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>

          <div className="mt-8 grid gap-12 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="text-lg leading-relaxed text-charcoal/80">{t("bio")}</p>

              <div className="mt-12">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-gold" />
                  <h2 className="font-serif text-2xl text-navy">{t("philosophy")}</h2>
                </div>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t("philosophyText")}</p>
              </div>

              <div className="mt-12">
                <div className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-gold" />
                  <h2 className="font-serif text-2xl text-navy">{t("jurisdictions")}</h2>
                </div>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t("jurisdictionsText")}</p>
              </div>

              <div className="mt-12">
                <div className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-gold" />
                  <h2 className="font-serif text-2xl text-navy">{t("growing")}</h2>
                </div>
                <p className="mt-4 leading-relaxed text-charcoal/80">{t("growingText")}</p>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl bg-navy p-6 text-white">
                <Award className="mb-3 h-8 w-8 text-gold" />
                <h3 className="font-serif text-lg">{t("jurisdictions")}</h3>
                <ul className="mt-3 space-y-1 text-sm text-white/80">
                  <li>All Canadian Provinces</li>
                  <li>Quebec (Civil Law)</li>
                  <li>Barreau du Québec</li>
                </ul>
              </div>

              <div className="rounded-xl border border-navy/10 bg-white p-6">
                <h3 className="font-serif text-lg text-navy">Languages</h3>
                <ul className="mt-3 space-y-1 text-sm text-charcoal/70">
                  <li>English</li>
                  <li>Français</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add About page with bio, philosophy, jurisdictions"
```

---

## Task 6: Practice Areas Pages

**Files:**
- Create: `src/app/[locale]/practice-areas/page.tsx`, `src/app/[locale]/practice-areas/[slug]/page.tsx`

- [ ] **Step 1: Create Practice Areas overview page**

Create `src/app/[locale]/practice-areas/page.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { practiceAreas } from "@/data/practice-areas";
import { ArrowRight } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function PracticeAreasPage() {
  const t = useTranslations("PracticeAreas");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {practiceAreas.map((area) => (
              <div
                key={area.key}
                className="group rounded-xl border border-navy/10 bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <area.icon className="mb-4 h-12 w-12 text-teal" />
                <h2 className="font-serif text-2xl text-navy">{t(`${area.key}.title`)}</h2>
                <p className="mt-3 leading-relaxed text-charcoal/70">
                  {t(`${area.key}.description`)}
                </p>
                <Link
                  href={{ pathname: "/practice-areas/[slug]", params: { slug: area.slug } }}
                  className="mt-4 inline-flex items-center gap-1 font-medium text-teal-dark transition-colors group-hover:text-teal"
                >
                  {t("learnMore")} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 2: Create Practice Area detail page (placeholder)**

Create `src/app/[locale]/practice-areas/[slug]/page.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import { practiceAreas } from "@/data/practice-areas";
import CTABlock from "@/components/sections/CTABlock";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function PracticeAreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const t = useTranslations("PracticeAreas");

  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <area.icon className="mb-4 h-14 w-14 text-teal" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">
            {t(`${area.key}.title`)}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
            {t(`${area.key}.description`)}
          </p>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add Practice Areas overview and detail pages"
```

---

## Task 7: Services Page

**Files:**
- Create: `src/app/[locale]/services/page.tsx`

- [ ] **Step 1: Create Services page**

Create `src/app/[locale]/services/page.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MessageCircle, Package, Clock } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function ServicesPage() {
  const t = useTranslations("Services");

  const packages = ["incorporation", "contractReview", "trademark", "realEstate"] as const;

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

          {/* Free Consultation */}
          <div className="mt-12 rounded-xl bg-navy p-8 text-white">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-8 w-8 text-gold" />
              <h2 className="font-serif text-2xl">{t("freeConsultation")}</h2>
            </div>
            <p className="mt-3 text-white/80">{t("freeConsultationDesc")}</p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-lg bg-gold px-6 py-3 font-semibold text-navy transition-colors hover:bg-gold-light"
            >
              {t("getStarted")}
            </Link>
          </div>

          {/* Flat-Fee Packages */}
          <div className="mt-12">
            <div className="flex items-center gap-3">
              <Package className="h-8 w-8 text-teal" />
              <h2 className="font-serif text-2xl text-navy">{t("flatFeeTitle")}</h2>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {packages.map((pkg) => (
                <div key={pkg} className="rounded-xl border border-navy/10 bg-white p-6">
                  <h3 className="font-serif text-lg text-navy">
                    {t(`packages.${pkg}.title`)}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/70">
                    {t(`packages.${pkg}.description`)}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-teal-dark">
                    {t("contactForPricing")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hourly Rates */}
          <div className="mt-12">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-teal" />
              <h2 className="font-serif text-2xl text-navy">{t("hourlyTitle")}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-charcoal/80">{t("hourlyDesc")}</p>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add Services page with flat-fee packages and pricing sections"
```

---

## Task 8: Contact Page with Form

**Files:**
- Create: `src/app/[locale]/contact/page.tsx`, `src/components/ui/ContactForm.tsx`

- [ ] **Step 1: Create ContactForm component**

Create `src/components/ui/ContactForm.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  practiceArea: z.string().min(1),
  language: z.string().min(1),
  message: z.string().min(10),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const t = useTranslations("Contact.form");
  const tPA = useTranslations("PracticeAreas");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("sending");
    // Placeholder: In production, this would POST to an API route
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form submitted:", data);
    setStatus("success");
    reset();
  }

  const inputClasses =
    "w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">
          {t("name")} *
        </label>
        <input id="name" {...register("name")} className={inputClasses} />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy">
            {t("email")} *
          </label>
          <input id="email" type="email" {...register("email")} className={inputClasses} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy">
            {t("phone")}
          </label>
          <input id="phone" type="tel" {...register("phone")} className={inputClasses} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="practiceArea" className="mb-1 block text-sm font-medium text-navy">
            {t("practiceArea")} *
          </label>
          <select id="practiceArea" {...register("practiceArea")} className={inputClasses}>
            <option value="">{t("selectArea")}</option>
            <option value="internationalTrade">{tPA("internationalTrade.title")}</option>
            <option value="ipTech">{tPA("ipTech.title")}</option>
            <option value="corporateBusiness">{tPA("corporateBusiness.title")}</option>
            <option value="generalLegal">{tPA("generalLegal.title")}</option>
          </select>
          {errors.practiceArea && <p className="mt-1 text-sm text-red-600">{errors.practiceArea.message}</p>}
        </div>
        <div>
          <label htmlFor="language" className="mb-1 block text-sm font-medium text-navy">
            {t("language")} *
          </label>
          <select id="language" {...register("language")} className={inputClasses}>
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy">
          {t("message")} *
        </label>
        <textarea id="message" rows={5} {...register("message")} className={inputClasses} />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-teal-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-teal disabled:opacity-60"
      >
        {status === "sending" ? t("sending") : t("submit")}
      </button>

      {status === "success" && (
        <p className="rounded-lg bg-green-50 p-3 text-center text-sm text-green-700">{t("success")}</p>
      )}
      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-700">{t("error")}</p>
      )}
    </form>
  );
}
```

- [ ] **Step 2: Create Contact page**

Create `src/app/[locale]/contact/page.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-xl bg-navy p-6 text-white">
              <h2 className="mb-6 font-serif text-xl">{t("cta")}</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-white/60">{t("info.phone")}</p>
                    <p>(514) 000-0000</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-white/60">{t("info.email")}</p>
                    <p>info@derenoncourt.law</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-white/60">{t("info.address")}</p>
                    <p>Montréal, QC, Canada</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-white/60">{t("info.hours")}</p>
                    <p>{t("info.hoursValue")}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add Contact page with validated form and contact info sidebar"
```

---

## Task 9: Testimonials, Resources, and Legal Pages

**Files:**
- Create: `src/app/[locale]/testimonials/page.tsx`, `src/app/[locale]/resources/page.tsx`, `src/app/[locale]/privacy-policy/page.tsx`, `src/app/[locale]/terms-of-service/page.tsx`, `src/app/[locale]/disclaimer/page.tsx`

- [ ] **Step 1: Create Testimonials page**

Create `src/app/[locale]/testimonials/page.tsx`:

```tsx
"use client";

import { useTranslations, useLocale } from "next-intl";
import { testimonials } from "@/data/testimonials";
import { Quote } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function TestimonialsPage() {
  const t = useTranslations("Testimonials");
  const tPA = useTranslations("PracticeAreas");
  const locale = useLocale();

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-charcoal/70">{t("subtitle")}</p>

          <div className="mt-12 space-y-6">
            {testimonials.map((item) => (
              <div key={item.id} className="rounded-xl border border-navy/10 bg-white p-8">
                <Quote className="mb-3 h-8 w-8 text-gold/40" />
                <p className="text-lg leading-relaxed text-charcoal/80">
                  {locale === "fr" ? item.quoteFR : item.quoteEN}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-semibold text-navy">— {item.name}</p>
                  <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy">
                    {tPA(`${item.area}.title`)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 2: Create Resources page (placeholder)**

Create `src/app/[locale]/resources/page.tsx`:

```tsx
import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";
import CTABlock from "@/components/sections/CTABlock";

export default function ResourcesPage() {
  const t = useTranslations("Nav");

  return (
    <>
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 h-1 w-16 bg-gold" />
          <h1 className="font-serif text-4xl text-navy md:text-5xl">{t("resources")}</h1>
          <div className="mt-12 flex flex-col items-center justify-center rounded-xl border border-navy/10 bg-white p-12 text-center">
            <FileText className="mb-4 h-12 w-12 text-navy/20" />
            <p className="text-lg text-charcoal/60">Coming soon — Legal guides and articles</p>
          </div>
        </div>
      </section>
      <CTABlock />
    </>
  );
}
```

- [ ] **Step 3: Create Privacy Policy page**

Create `src/app/[locale]/privacy-policy/page.tsx`:

```tsx
import { useTranslations } from "next-intl";

export default function PrivacyPolicyPage() {
  const t = useTranslations("Privacy");

  const sections = [
    { title: t("collection"), text: t("collectionText") },
    { title: t("use"), text: t("useText") },
    { title: t("protection"), text: t("protectionText") },
    { title: t("rights"), text: t("rightsText") },
    { title: t("cookies"), text: t("cookiesText") },
    { title: t("officer"), text: t("officerText") },
    { title: t("changes"), text: t("changesText") },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy">{t("title")}</h1>
        <p className="mt-2 text-sm text-charcoal/60">{t("lastUpdated", { date: "2026-04-14" })}</p>
        <p className="mt-6 leading-relaxed text-charcoal/80">{t("intro")}</p>
        {sections.map((s) => (
          <div key={s.title} className="mt-8">
            <h2 className="font-serif text-xl text-navy">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-charcoal/80">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create Terms of Service page**

Create `src/app/[locale]/terms-of-service/page.tsx`:

```tsx
import { useTranslations } from "next-intl";

export default function TermsOfServicePage() {
  const t = useTranslations("Terms");

  const sections = [
    { title: t("acceptance"), text: t("acceptanceText") },
    { title: t("use"), text: t("useText") },
    { title: t("ip"), text: t("ipText") },
    { title: t("limitation"), text: t("limitationText") },
    { title: t("governing"), text: t("governingText") },
    { title: t("changes"), text: t("changesText") },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy">{t("title")}</h1>
        <p className="mt-2 text-sm text-charcoal/60">{t("lastUpdated", { date: "2026-04-14" })}</p>
        {sections.map((s) => (
          <div key={s.title} className="mt-8">
            <h2 className="font-serif text-xl text-navy">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-charcoal/80">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create Disclaimer page**

Create `src/app/[locale]/disclaimer/page.tsx`:

```tsx
import { useTranslations } from "next-intl";

export default function DisclaimerPage() {
  const t = useTranslations("Disclaimer");

  const sections = [
    { title: t("noRelationship"), text: t("noRelationshipText") },
    { title: t("results"), text: t("resultsText") },
    { title: t("informational"), text: t("informationalText") },
    { title: t("jurisdiction"), text: t("jurisdictionText") },
    { title: t("pricing"), text: t("pricingText") },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 h-1 w-16 bg-gold" />
        <h1 className="font-serif text-4xl text-navy">{t("title")}</h1>
        {sections.map((s) => (
          <div key={s.title} className="mt-8">
            <h2 className="font-serif text-xl text-navy">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-charcoal/80">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add Testimonials, Resources, Privacy Policy, Terms, and Disclaimer pages"
```

---

## Task 10: Cookie Consent Banner

**Files:**
- Create: `src/components/ui/CookieConsent.tsx`
- Modify: `src/app/[locale]/layout.tsx` (add CookieConsent)

- [ ] **Step 1: Create CookieConsent component**

Create `src/components/ui/CookieConsent.tsx`:

```tsx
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
```

- [ ] **Step 2: Add CookieConsent to layout**

In `src/app/[locale]/layout.tsx`, import and add `<CookieConsent />` after `<Footer />`:

```tsx
import CookieConsent from "@/components/ui/CookieConsent";
```

Add inside the `NextIntlClientProvider`, after `<Footer />`:

```tsx
<CookieConsent />
```

- [ ] **Step 3: Commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "feat: add bilingual cookie consent banner for Quebec Law 25 compliance"
```

---

## Task 11: Final Build Verification

- [ ] **Step 1: Run production build**

```bash
cd /c/Users/bibac/derenoncourt-law && npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 2: Fix any build errors**

Address TypeScript or build errors as they appear.

- [ ] **Step 3: Test all pages in both locales**

```bash
cd /c/Users/bibac/derenoncourt-law && npm start
```

Visit these URLs and verify they render correctly:
- `/fr` (home - French)
- `/en` (home - English)
- `/fr/a-propos` and `/en/about`
- `/fr/domaines-de-pratique` and `/en/practice-areas`
- `/fr/services` and `/en/services`
- `/fr/temoignages` and `/en/testimonials`
- `/fr/contact` and `/en/contact`
- `/fr/politique-de-confidentialite` and `/en/privacy-policy`
- `/fr/conditions-utilisation` and `/en/terms-of-service`
- `/fr/avis-juridique` and `/en/disclaimer`

- [ ] **Step 4: Final commit**

```bash
cd /c/Users/bibac/derenoncourt-law
git add -A
git commit -m "chore: verify production build succeeds across all pages and locales"
```
