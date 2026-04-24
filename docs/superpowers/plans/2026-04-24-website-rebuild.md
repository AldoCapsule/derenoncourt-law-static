# Derenoncourt Law Website Rebuild — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix 404s, remove QC/NY pending references, add Framer Motion animations, create Team/Expertise/Notary pages, and polish the UI to boutique law firm standard — all bilingual EN/FR.

**Architecture:** Incremental enhancement of existing Next.js 16 App Router + next-intl + Tailwind v4 codebase. New `"use client"` wrapper components for Framer Motion animations. New page routes added to next-intl routing config with localized pathnames. All text via i18n message files.

**Tech Stack:** Next.js 16, React 19, next-intl 4.x, Tailwind CSS v4, Framer Motion, lucide-react

---

## File Structure

### Files to Create
- `src/components/ui/MotionWrapper.tsx` — Reusable `"use client"` Framer Motion scroll-reveal wrapper
- `src/app/[locale]/team/page.tsx` — Team bio page for Goethie
- `src/app/[locale]/expertise/privacy-data/page.tsx` — Privacy & Data Compliance expertise page
- `src/app/[locale]/notary/page.tsx` — Ontario Notary Services landing page (hidden from nav)

### Files to Modify
- `package.json` — Add framer-motion dependency
- `messages/en.json` — Add new page translations, update existing sections, remove QC/NY references
- `messages/fr.json` — Add new page translations, update existing sections, remove QC/NY references
- `src/i18n/routing.ts` — Add new localized pathname routes
- `src/components/sections/Hero.tsx` — Add radial gradient, Framer Motion entrance animation
- `src/components/sections/Authority.tsx` — Reduce to 2 premium badges (CIPP + Ontario), redesign as pills
- `src/components/sections/TriJurisdiction.tsx` — Replace with "Why Derenoncourt Law" section
- `src/components/sections/Insights.tsx` — 3 distinct article stubs instead of identical placeholders
- `src/components/sections/PracticeAreaCards.tsx` — Use translations, add Framer Motion stagger
- `src/components/layout/Footer.tsx` — Remove QC/NY pending references, update description
- `src/app/[locale]/about/page.tsx` — Remove QC/NY pending admissions
- `src/app/[locale]/page.tsx` — Update import names
- `src/app/[locale]/practice-areas/[slug]/page.tsx` — Remove tri-jurisdiction reference

---

### Task 1: Install Framer Motion

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install framer-motion**

Run from project root `/c/Users/bibac/derenoncourt-law`:
```bash
npm install framer-motion
```

Expected: Package added to `dependencies` in `package.json`. No errors.

- [ ] **Step 2: Verify installation**

```bash
node -e "require('framer-motion'); console.log('OK')"
```

Expected: `OK`

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "feat: add framer-motion for scroll animations"
```

---

### Task 2: Create MotionWrapper Component

**Files:**
- Create: `src/components/ui/MotionWrapper.tsx`

- [ ] **Step 1: Create the motion wrapper component**

Create `src/components/ui/MotionWrapper.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeInUp({ children, className, delay = 0 }: MotionWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({ children, className, delay = 0 }: MotionWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChildren({ children, className }: Omit<MotionWrapperProps, "delay">) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: Omit<MotionWrapperProps, "delay">) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

```bash
npx tsc --noEmit src/components/ui/MotionWrapper.tsx 2>&1 || echo "Check errors above"
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/MotionWrapper.tsx
git commit -m "feat: add reusable Framer Motion wrapper components"
```

---

### Task 3: Update i18n Routing Config

**Files:**
- Modify: `src/i18n/routing.ts:1-65`

- [ ] **Step 1: Add new routes**

In `src/i18n/routing.ts`, add these entries to the `pathnames` object (inside `defineRouting`), after the existing entries and before the closing `}` of `pathnames`:

```typescript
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
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd /c/Users/bibac/derenoncourt-law && npx tsc --noEmit src/i18n/routing.ts 2>&1 | head -20
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add src/i18n/routing.ts
git commit -m "feat: add team, expertise, and notary routes to i18n config"
```

---

### Task 4: Update EN Translation File

**Files:**
- Modify: `messages/en.json`

- [ ] **Step 1: Update messages/en.json**

Replace the entire `messages/en.json` with the following content. Key changes:
- `Metadata.description`: Remove "Quebec, New York" — Ontario only
- `Hero.subtitle`: Remove tri-jurisdictional references
- `Authority`: Remove `quebecPending` and `nyPending`, keep `cipp` and `ontario`
- `TriJurisdiction` → renamed to `WhyUs` with new content
- `Insights`: Add 3 distinct article entries
- `Pillars`: Add translations for titles/descriptions/links
- `Team.goethie`: Remove pending admissions, update bio
- `PracticeAreas.privacy`: Remove tri-jurisdiction reference
- New keys: `TeamPage`, `ExpertisePrivacy`, `Notary`

```json
{
  "Metadata": {
    "title": "Derenoncourt Law LLP — Privacy, Tech & Immigration Counsel",
    "description": "Specialized counsel in Privacy & Data Compliance, Cross-Border Tech, and Francophone Business Immigration. Licensed in Ontario."
  },
  "Nav": {
    "expertise": "Expertise",
    "team": "Team",
    "insights": "Insights",
    "contact": "Contact",
    "scheduleConsultation": "Schedule a Consultation"
  },
  "Hero": {
    "title": "Navigating Complexity Across Borders",
    "subtitle": "Specialized counsel in Privacy, Tech, and Immigration for a connected world. Expert legal guidance for clients with cross-border needs.",
    "cta": "Schedule a Consultation",
    "learnMore": "Explore Our Expertise"
  },
  "Authority": {
    "cipp": "CIPP Certified",
    "ontario": "Licensed in Ontario"
  },
  "Pillars": {
    "privacy": {
      "title": "Privacy & Data Compliance",
      "description": "Law 25, PIPEDA compliance, AI governance frameworks for the modern enterprise.",
      "link": "Learn More"
    },
    "tech": {
      "title": "Cross-Border Tech & Commercial",
      "description": "SaaS contracts, CUSMA negotiations, and international transactions.",
      "link": "Learn More"
    },
    "immigration": {
      "title": "Francophone Business Immigration",
      "description": "Corporate mobility, Express Entry, and Francophone community pathways.",
      "link": "Learn More"
    }
  },
  "WhyUs": {
    "title": "Why Derenoncourt Law",
    "description": "We combine deep privacy expertise with cross-border commercial acumen and bilingual fluency to deliver counsel that truly understands the complexity of modern business.",
    "ontario": {
      "title": "Ontario-Licensed Counsel",
      "description": "Regulated by the Law Society of Ontario. Accountable, insured, and held to the highest professional standards."
    },
    "cipp": {
      "title": "CIPP Privacy Expertise",
      "description": "Certified by the International Association of Privacy Professionals. Deep command of global data protection frameworks."
    },
    "bilingual": {
      "title": "Fully Bilingual Practice",
      "description": "Fluent in English and French. Serve clients across linguistic boundaries without friction."
    },
    "crossBorder": {
      "title": "Cross-Border Capability",
      "description": "Experienced in navigating multi-jurisdictional legal landscapes for clients with international operations."
    }
  },
  "Insights": {
    "title": "Recent Insights",
    "viewAll": "View All",
    "articles": [
      {
        "category": "PRIVACY",
        "title": "Preparing for Quebec's Law 25: A Practical Guide",
        "excerpt": "Understanding the new obligations and preparing your organization for enhanced data protection requirements under Quebec's privacy legislation."
      },
      {
        "category": "TECH",
        "title": "SaaS Contracts & Cross-Border Data Flows",
        "excerpt": "Key considerations when negotiating SaaS agreements that involve personal data transfers across Canadian and international borders."
      },
      {
        "category": "IMMIGRATION",
        "title": "Francophone Express Entry Pathways",
        "excerpt": "How French-speaking professionals and entrepreneurs can leverage Francophone immigration streams for Canadian permanent residence."
      }
    ]
  },
  "Footer": {
    "disclaimer": "Legal Disclaimer",
    "privacy": "Privacy Policy",
    "terms": "Terms of Service",
    "rights": "All rights reserved.",
    "description": "Specialized counsel in Privacy, Tech, and Immigration. Licensed in Ontario.",
    "barNotice": "Goethie Derenoncourt is licensed by the Law Society of Ontario."
  },
  "PracticeAreas": {
    "title": "Our Expertise",
    "subtitle": "Specialized legal counsel across privacy, technology, and immigration law for clients operating across borders.",
    "learnMore": "Learn More",
    "privacy": {
      "title": "Privacy & Data Compliance",
      "subtitle": "Comprehensive data protection counsel for the digital age",
      "howWeHelp": "How We Help",
      "services": [
        "Law 25 compliance (Québec)",
        "PIPEDA compliance (Canada)",
        "AI governance & risk frameworks",
        "Privacy impact assessments",
        "Data breach response & reporting",
        "Cross-border data transfer agreements"
      ],
      "whyDerenoncourt": "Why Derenoncourt Law",
      "cipp": "CIPP certification provides unmatched expertise in global privacy frameworks",
      "bilingual": "Bilingual counsel fluent in French and English",
      "ontarioLicensed": "Licensed in Ontario with deep cross-border experience"
    }
  },
  "Team": {
    "goethie": {
      "name": "Goethie Derenoncourt",
      "title": "Principal Attorney",
      "bio": "Goethie Derenoncourt is a privacy and technology lawyer specializing in cross-border data compliance and international commercial transactions. Holding a CIPP certification from the International Association of Privacy Professionals, Goethie brings a unique blend of technical fluency and legal rigour to every engagement.",
      "admissions": {
        "current": "Law Society of Ontario"
      },
      "certifications": "CIPP — Certified Information Privacy Professional",
      "education": "J.D., University of Ottawa | B.A. Honours, Université de Montréal"
    }
  },
  "TeamPage": {
    "subtitle": "THE TEAM",
    "credentials": "Credentials",
    "barAdmissions": "Bar Admissions",
    "education": "Education",
    "certifications": "Certifications",
    "narrative": "With a practice rooted in privacy law, technology transactions, and cross-border commercial work, Goethie serves corporate clients, tech founders, and growing businesses navigating complex regulatory landscapes. Her CIPP certification and bilingual fluency allow her to bridge the gap between legal compliance and business strategy — in both English and French.",
    "ctaTitle": "Work with counsel who understands your cross-border needs",
    "ctaSubtitle": "Schedule a consultation to discuss your legal requirements.",
    "ctaButton": "Schedule a Consultation"
  },
  "ExpertisePrivacy": {
    "heroTitle": "Privacy & Data Compliance",
    "heroSubtitle": "Navigate the evolving landscape of data protection with counsel who holds CIPP certification and deep expertise in Canadian and international privacy frameworks.",
    "howWeHelp": "How We Help",
    "services": {
      "law25": {
        "title": "Law 25 Compliance",
        "description": "Full compliance programs for Quebec's privacy legislation — policies, governance frameworks, and privacy impact assessments."
      },
      "pipeda": {
        "title": "PIPEDA Compliance",
        "description": "Ensuring your organization meets federal privacy obligations for commercial activities across Canada."
      },
      "aiGovernance": {
        "title": "AI Governance",
        "description": "Responsible AI frameworks, algorithmic impact assessments, and compliance with emerging AI regulations."
      },
      "privacyImpact": {
        "title": "Privacy Impact Assessments",
        "description": "Thorough PIAs that identify risks early and demonstrate accountability to regulators."
      },
      "dataBreach": {
        "title": "Data Breach Response",
        "description": "Incident response planning, breach notification procedures, and regulatory reporting obligations."
      },
      "crossBorder": {
        "title": "Cross-Border Data Transfers",
        "description": "Structuring lawful international data flows with appropriate contractual and technical safeguards."
      }
    },
    "whyTitle": "Why Derenoncourt Law",
    "whyItems": {
      "cipp": "CIPP-certified counsel with deep expertise in global privacy frameworks",
      "bilingual": "Bilingual practice — serve clients in English and French",
      "ontario": "Licensed in Ontario with cross-border commercial experience"
    },
    "ctaTitle": "Ready to discuss your privacy compliance needs?",
    "ctaSubtitle": "Schedule a consultation to discuss how we can help protect your organization's data.",
    "ctaButton": "Schedule a Consultation"
  },
  "Notary": {
    "heroTitle": "Ontario Notary & Commissioning Services",
    "heroSubtitle": "Fast, professional notarization and commissioning of documents. Available in English and French.",
    "servicesTitle": "Our Notary Services",
    "services": {
      "notarization": {
        "title": "Notarization of Documents",
        "description": "Certified true copies, notarized declarations, and document authentication for domestic and international use."
      },
      "commissioning": {
        "title": "Commissioning of Oaths & Affidavits",
        "description": "Statutory declarations, affidavits, and sworn statements for court, immigration, and business purposes."
      },
      "certified": {
        "title": "Certified True Copies",
        "description": "Official certification of document copies for government, corporate, and personal use."
      },
      "international": {
        "title": "International Documents",
        "description": "Document preparation and notarization for use in foreign jurisdictions, including apostille guidance."
      }
    },
    "bookTitle": "Book Your Appointment",
    "bookSubtitle": "Schedule your notary appointment online. Most appointments take 15–30 minutes.",
    "bookButton": "Book via Calendly",
    "payTitle": "Pay for Services",
    "paySubtitle": "Secure online payment for your notary services.",
    "payButton": "Pay Now",
    "contactNote": "Questions? Contact us at info@derelaw.com"
  }
}
```

- [ ] **Step 2: Validate JSON syntax**

```bash
cd /c/Users/bibac/derenoncourt-law && node -e "JSON.parse(require('fs').readFileSync('messages/en.json','utf8')); console.log('Valid JSON')"
```

Expected: `Valid JSON`

- [ ] **Step 3: Commit**

```bash
git add messages/en.json
git commit -m "feat: update EN translations — remove QC/NY, add new pages"
```

---

### Task 5: Update FR Translation File

**Files:**
- Modify: `messages/fr.json`

- [ ] **Step 1: Update messages/fr.json**

Replace the entire `messages/fr.json`. Key changes mirror EN: remove all QC/NY pending references, add new page keys (`WhyUs`, `TeamPage`, `ExpertisePrivacy`, `Notary`, `Insights.articles`), update `Authority`, update `Hero`, update `Footer`.

```json
{
  "Metadata": {
    "title": "Derenoncourt Droit S.R.L. — Vie privée, tech et immigration",
    "description": "Conseils spécialisés en conformité des données, technologie transfrontalière et immigration francophone. Membre du Barreau de l'Ontario."
  },
  "Nav": {
    "home": "Accueil",
    "about": "À propos",
    "expertise": "Expertise",
    "team": "Équipe",
    "practiceAreas": "Domaines de pratique",
    "services": "Services",
    "testimonials": "Témoignages",
    "resources": "Ressources",
    "insights": "Perspectives",
    "contact": "Contact",
    "freeConsultation": "Consultation gratuite",
    "scheduleConsultation": "Prendre rendez-vous"
  },
  "Hero": {
    "title": "Naviguer la complexité au-delà des frontières",
    "subtitle": "Conseils spécialisés en vie privée, technologie et immigration pour un monde connecté. Expertise juridique pour les clients ayant des besoins transfrontaliers.",
    "cta": "Prendre rendez-vous",
    "learnMore": "Découvrir notre expertise"
  },
  "Authority": {
    "cipp": "Certifié CIPP",
    "ontario": "Membre du Barreau de l'Ontario"
  },
  "Pillars": {
    "privacy": {
      "title": "Vie privée et conformité des données",
      "description": "Loi 25, conformité LPRPDE, cadres de gouvernance de l'IA pour l'entreprise moderne.",
      "link": "En savoir plus"
    },
    "tech": {
      "title": "Technologie transfrontalière et commercial",
      "description": "Contrats SaaS, négociations ACEUM et transactions internationales.",
      "link": "En savoir plus"
    },
    "immigration": {
      "title": "Immigration francophone d'affaires",
      "description": "Mobilité d'entreprise, Entrée express et parcours de la communauté francophone.",
      "link": "En savoir plus"
    }
  },
  "WhyUs": {
    "title": "Pourquoi Derenoncourt Droit",
    "description": "Nous combinons une expertise approfondie en vie privée avec un sens commercial transfrontalier et une parfaite maîtrise du bilinguisme pour offrir des conseils qui comprennent véritablement la complexité des affaires modernes.",
    "ontario": {
      "title": "Membre du Barreau de l'Ontario",
      "description": "Réglementé par le Barreau de l'Ontario. Responsable, assuré et tenu aux plus hauts standards professionnels."
    },
    "cipp": {
      "title": "Expertise CIPP en vie privée",
      "description": "Certifié par l'International Association of Privacy Professionals. Maîtrise approfondie des cadres mondiaux de protection des données."
    },
    "bilingual": {
      "title": "Cabinet entièrement bilingue",
      "description": "Maîtrise de l'anglais et du français. Service aux clients sans barrière linguistique."
    },
    "crossBorder": {
      "title": "Capacité transfrontalière",
      "description": "Expérience dans la navigation des paysages juridiques multi-juridictionnels pour les clients ayant des opérations internationales."
    }
  },
  "Insights": {
    "title": "Perspectives récentes",
    "viewAll": "Voir tout",
    "articles": [
      {
        "category": "VIE PRIVÉE",
        "title": "Se préparer à la Loi 25 du Québec : Guide pratique",
        "excerpt": "Comprendre les nouvelles obligations et préparer votre organisation aux exigences renforcées de protection des données sous la législation québécoise."
      },
      {
        "category": "TECH",
        "title": "Contrats SaaS et flux de données transfrontaliers",
        "excerpt": "Considérations clés lors de la négociation d'accords SaaS impliquant des transferts de données personnelles à travers les frontières canadiennes et internationales."
      },
      {
        "category": "IMMIGRATION",
        "title": "Parcours Entrée express francophone",
        "excerpt": "Comment les professionnels et entrepreneurs francophones peuvent tirer parti des volets d'immigration francophone pour la résidence permanente canadienne."
      }
    ]
  },
  "Footer": {
    "description": "Conseils spécialisés en vie privée, technologie et immigration. Membre du Barreau de l'Ontario.",
    "practiceAreas": "Domaines de pratique",
    "quickLinks": "Liens rapides",
    "legal": "Juridique",
    "privacyPolicy": "Politique de confidentialité",
    "termsOfService": "Conditions d'utilisation",
    "disclaimer": "Avis juridique",
    "privacy": "Politique de confidentialité",
    "terms": "Conditions d'utilisation",
    "copyright": "© {year} Derenoncourt Droit S.R.L. Tous droits réservés.",
    "rights": "Tous droits réservés.",
    "barNotice": "Goethie Derenoncourt est membre du Barreau de l'Ontario.",
    "disclaimerNotice": "Ce site Web est à titre informatif seulement et ne constitue pas un avis juridique."
  },
  "PracticeAreas": {
    "title": "Notre expertise",
    "subtitle": "Conseils juridiques spécialisés en vie privée, technologie et immigration pour les clients opérant au-delà des frontières.",
    "learnMore": "En savoir plus",
    "privacy": {
      "title": "Vie privée et conformité des données",
      "subtitle": "Conseils complets en protection des données pour l'ère numérique",
      "howWeHelp": "Comment nous aidons",
      "services": [
        "Conformité à la Loi 25 (Québec)",
        "Conformité LPRPDE (Canada)",
        "Gouvernance de l'IA et cadres de risque",
        "Évaluations d'impact sur la vie privée",
        "Réponse aux atteintes et signalement",
        "Accords de transfert de données transfrontaliers"
      ],
      "whyDerenoncourt": "Pourquoi Derenoncourt Droit",
      "cipp": "La certification CIPP offre une expertise inégalée en cadres mondiaux de vie privée",
      "bilingual": "Conseils bilingues maîtrisant le français et l'anglais",
      "ontarioLicensed": "Membre du Barreau de l'Ontario avec expérience transfrontalière approfondie"
    },
    "internationalTrade": {
      "title": "Commerce international",
      "description": "Transactions transfrontalières, conformité commerciale, réglementation import/export et droit douanier.",
      "intro": "Dans une économie mondiale de plus en plus connectée, les entreprises ont besoin de conseils juridiques qui transcendent les frontières.",
      "services": {
        "heading": "Nos domaines d'intervention",
        "items": [
          "Conformité import/export et réglementation douanière",
          "Accords commerciaux et contrats transfrontaliers",
          "Procédures antidumping et droits compensateurs",
          "Contrôles à l'exportation et sanctions",
          "Arbitrage commercial international",
          "Examen des investissements étrangers"
        ]
      },
      "approach": {
        "heading": "Notre approche",
        "text": "Nous combinons une perspective pratique avec une connaissance approfondie des cadres commerciaux canadiens et internationaux."
      }
    },
    "ipTech": {
      "title": "PI et droit technologique",
      "description": "Réglementation de l'IA, contrats SaaS, brevets, marques, protection des données.",
      "intro": "La technologie évolue rapidement — votre stratégie juridique doit suivre le rythme.",
      "services": {
        "heading": "Nos domaines d'intervention",
        "items": [
          "Brevets, marques de commerce et droits d'auteur",
          "Gouvernance de l'IA et conformité",
          "Contrats SaaS et licences logicielles",
          "Conformité en matière de protection des données",
          "Transfert de technologie et licences",
          "Logiciels libres"
        ]
      },
      "approach": {
        "heading": "Notre approche",
        "text": "Nous parlons à la fois le langage juridique et technique."
      }
    },
    "corporateBusiness": {
      "title": "Droit corporatif et des affaires",
      "description": "Constitution en société, conventions d'actionnaires, fusions et acquisitions.",
      "intro": "De la constitution initiale aux transactions de croissance.",
      "services": {
        "heading": "Nos domaines d'intervention",
        "items": [
          "Constitution et structuration d'entreprise",
          "Conventions d'actionnaires",
          "Fusions, acquisitions et cessions",
          "Contrats commerciaux",
          "Gouvernance d'entreprise",
          "Planification de la relève"
        ]
      },
      "approach": {
        "heading": "Notre approche",
        "text": "Nous croyons que des fondations juridiques solides ne devraient pas être un luxe."
      }
    },
    "generalLegal": {
      "title": "Services juridiques généraux",
      "description": "Droit criminel, transactions immobilières, testaments et successions.",
      "intro": "Les besoins juridiques de la vie ne rentrent pas toujours dans une spécialité.",
      "services": {
        "heading": "Nos domaines d'intervention",
        "items": [
          "Défense criminelle",
          "Transactions immobilières",
          "Testaments et successions",
          "Droit de la famille",
          "Petites créances",
          "Conseils juridiques généraux"
        ]
      },
      "approach": {
        "heading": "Notre approche",
        "text": "Nous traitons chaque dossier avec le même niveau de soin."
      }
    }
  },
  "Team": {
    "goethie": {
      "name": "Goethie Derenoncourt",
      "title": "Avocate principale",
      "bio": "Goethie Derenoncourt est une avocate spécialisée en vie privée et en technologie, axée sur la conformité transfrontalière des données et les transactions commerciales internationales. Titulaire de la certification CIPP de l'International Association of Privacy Professionals, Goethie apporte un mélange unique de maîtrise technique et de rigueur juridique à chaque mandat.",
      "admissions": {
        "current": "Barreau de l'Ontario"
      },
      "certifications": "CIPP — Certified Information Privacy Professional",
      "education": "J.D., Université d'Ottawa | B.A. Honours, Université de Montréal"
    }
  },
  "TeamPage": {
    "subtitle": "L'ÉQUIPE",
    "credentials": "Accréditations",
    "barAdmissions": "Admissions au barreau",
    "education": "Formation",
    "certifications": "Certifications",
    "narrative": "Avec une pratique ancrée dans le droit de la vie privée, les transactions technologiques et le droit commercial transfrontalier, Goethie dessert des clients corporatifs, des fondateurs tech et des entreprises en croissance naviguant des paysages réglementaires complexes. Sa certification CIPP et sa maîtrise du bilinguisme lui permettent de faire le pont entre la conformité juridique et la stratégie d'affaires — en anglais comme en français.",
    "ctaTitle": "Travaillez avec une avocate qui comprend vos besoins transfrontaliers",
    "ctaSubtitle": "Prenez rendez-vous pour discuter de vos besoins juridiques.",
    "ctaButton": "Prendre rendez-vous"
  },
  "ExpertisePrivacy": {
    "heroTitle": "Vie privée et conformité des données",
    "heroSubtitle": "Naviguez le paysage évolutif de la protection des données avec une avocate certifiée CIPP possédant une expertise approfondie des cadres de vie privée canadiens et internationaux.",
    "howWeHelp": "Comment nous aidons",
    "services": {
      "law25": {
        "title": "Conformité Loi 25",
        "description": "Programmes de conformité complets pour la législation québécoise sur la vie privée — politiques, cadres de gouvernance et évaluations d'impact."
      },
      "pipeda": {
        "title": "Conformité LPRPDE",
        "description": "Assurer que votre organisation respecte les obligations fédérales en matière de vie privée pour les activités commerciales au Canada."
      },
      "aiGovernance": {
        "title": "Gouvernance de l'IA",
        "description": "Cadres d'IA responsable, évaluations d'impact algorithmique et conformité aux réglementations émergentes."
      },
      "privacyImpact": {
        "title": "Évaluations d'impact sur la vie privée",
        "description": "Des ÉIVP approfondies qui identifient les risques tôt et démontrent la responsabilité aux régulateurs."
      },
      "dataBreach": {
        "title": "Réponse aux atteintes",
        "description": "Planification de la réponse aux incidents, procédures de notification et obligations de signalement réglementaire."
      },
      "crossBorder": {
        "title": "Transferts de données transfrontaliers",
        "description": "Structuration de flux de données internationaux licites avec des garanties contractuelles et techniques appropriées."
      }
    },
    "whyTitle": "Pourquoi Derenoncourt Droit",
    "whyItems": {
      "cipp": "Avocate certifiée CIPP avec expertise approfondie en cadres mondiaux de vie privée",
      "bilingual": "Cabinet bilingue — service en anglais et en français",
      "ontario": "Membre du Barreau de l'Ontario avec expérience commerciale transfrontalière"
    },
    "ctaTitle": "Prêt à discuter de vos besoins en conformité?",
    "ctaSubtitle": "Prenez rendez-vous pour discuter de la protection des données de votre organisation.",
    "ctaButton": "Prendre rendez-vous"
  },
  "Notary": {
    "heroTitle": "Services de notaire et commissaire en Ontario",
    "heroSubtitle": "Notarisation et commissionnement de documents rapides et professionnels. Disponible en anglais et en français.",
    "servicesTitle": "Nos services de notaire",
    "services": {
      "notarization": {
        "title": "Notarisation de documents",
        "description": "Copies certifiées conformes, déclarations notariées et authentification de documents pour usage national et international."
      },
      "commissioning": {
        "title": "Commissionnement de serments et affidavits",
        "description": "Déclarations solennelles, affidavits et déclarations sous serment pour les tribunaux, l'immigration et les affaires."
      },
      "certified": {
        "title": "Copies certifiées conformes",
        "description": "Certification officielle de copies de documents pour usage gouvernemental, corporatif et personnel."
      },
      "international": {
        "title": "Documents internationaux",
        "description": "Préparation et notarisation de documents pour utilisation dans des juridictions étrangères, y compris conseils sur l'apostille."
      }
    },
    "bookTitle": "Prenez rendez-vous",
    "bookSubtitle": "Planifiez votre rendez-vous de notaire en ligne. La plupart des rendez-vous prennent 15 à 30 minutes.",
    "bookButton": "Réserver via Calendly",
    "payTitle": "Payer pour les services",
    "paySubtitle": "Paiement en ligne sécurisé pour vos services de notaire.",
    "payButton": "Payer maintenant",
    "contactNote": "Questions? Contactez-nous à info@derelaw.com"
  },
  "Pricing": {
    "title": "Tarification transparente et accessible",
    "subtitle": "Nous croyons que tous méritent une représentation juridique de qualité",
    "freeConsultation": "Consultation initiale gratuite",
    "freeConsultationDesc": "Discutez de vos besoins juridiques sans obligation.",
    "flatFee": "Forfaits à tarif fixe",
    "flatFeeDesc": "Connaissez vos coûts à l'avance.",
    "competitive": "Tarifs horaires compétitifs",
    "competitiveDesc": "Nos tarifs restent bien en dessous de la moyenne du marché.",
    "viewServices": "Voir tous les services"
  },
  "CTA": {
    "title": "Prêt à discuter de vos besoins juridiques?",
    "subtitle": "Prenez rendez-vous pour une consultation. Sans obligation.",
    "button": "Prendre rendez-vous"
  },
  "About": {
    "title": "À propos de Goethie Derenoncourt",
    "bio": "Goethie Derenoncourt est l'avocate fondatrice de Derenoncourt Droit S.R.L., spécialisée en vie privée, technologie et transactions transfrontalières.",
    "philosophy": "Notre philosophie",
    "philosophyText": "Nous croyons que l'accès à la justice ne devrait pas être un privilège.",
    "jurisdictions": "Juridictions",
    "jurisdictionsText": "Membre du Barreau de l'Ontario. Service en français et en anglais.",
    "growing": "Une équipe en croissance",
    "growingText": "Derenoncourt Droit S.R.L. bâtit une équipe de professionnels dévoués."
  },
  "ValueBar": {
    "rates": "Tarifs accessibles",
    "bilingual": "Service bilingue",
    "crossBorder": "Expertise transfrontalière"
  },
  "Services": {
    "title": "Nos services",
    "subtitle": "Tarification claire. Pas de surprises.",
    "freeConsultation": "Consultation initiale gratuite",
    "freeConsultationDesc": "Une rencontre sans obligation pour comprendre vos besoins.",
    "flatFeeTitle": "Forfaits à tarif fixe",
    "hourlyTitle": "Tarifs horaires compétitifs",
    "hourlyDesc": "Pour les dossiers complexes, nos tarifs restent bien en dessous de la moyenne.",
    "packages": {
      "incorporation": {
        "title": "Constitution en société",
        "description": "Constitution, statuts, résolutions initiales et livre des minutes."
      },
      "contractReview": {
        "title": "Révision de contrats",
        "description": "Révision approfondie de contrats commerciaux et ententes."
      },
      "trademark": {
        "title": "Dépôt de marque de commerce",
        "description": "Recherche, préparation et dépôt auprès de l'OPIC."
      },
      "realEstate": {
        "title": "Clôture immobilière",
        "description": "Clôture résidentielle, examen des titres et préparation des documents."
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
      "success": "Message envoyé! Nous vous contacterons sous peu.",
      "error": "Erreur. Veuillez réessayer ou nous appeler."
    },
    "info": {
      "phone": "Téléphone",
      "email": "Courriel",
      "address": "Adresse",
      "hours": "Heures d'ouverture",
      "hoursValue": "Lundi – Vendredi, 9h00 – 17h00 HE"
    },
    "cta": "Prendre rendez-vous"
  },
  "Testimonials": {
    "title": "Ce que disent nos clients",
    "subtitle": "La confiance bâtie par les résultats"
  },
  "Disclaimer": {
    "title": "Avis juridique",
    "noRelationship": "Aucune relation avocat-client",
    "noRelationshipText": "Visiter ce site ne crée pas de relation avocat-client.",
    "results": "Aucune garantie de résultats",
    "resultsText": "Les résultats passés ne garantissent pas les résultats futurs.",
    "informational": "À titre informatif seulement",
    "informationalText": "Le contenu de ce site est fourni à des fins d'information générale.",
    "jurisdiction": "Portée juridictionnelle",
    "jurisdictionText": "Goethie Derenoncourt est membre du Barreau de l'Ontario.",
    "pricing": "Avis concernant la tarification",
    "pricingText": "Les tarifs fixes s'appliquent aux services standards. Les dossiers complexes peuvent nécessiter des devis personnalisés."
  },
  "Privacy": {
    "title": "Politique de confidentialité",
    "lastUpdated": "Dernière mise à jour : {date}",
    "intro": "Derenoncourt Droit S.R.L. s'engage à protéger votre vie privée.",
    "collection": "Renseignements recueillis",
    "collectionText": "Nous recueillons les renseignements fournis via notre formulaire de contact.",
    "use": "Utilisation de vos renseignements",
    "useText": "Nous utilisons vos renseignements pour répondre à vos demandes et fournir des services.",
    "protection": "Protection des données",
    "protectionText": "Nous mettons en œuvre des mesures de sécurité appropriées.",
    "rights": "Vos droits",
    "rightsText": "En vertu de la LPRPDE, vous avez le droit d'accéder à vos renseignements.",
    "cookies": "Témoins (cookies)",
    "cookiesText": "Nous utilisons uniquement des témoins essentiels.",
    "officer": "Responsable de la protection de la vie privée",
    "officerText": "Goethie Derenoncourt agit comme responsable.",
    "changes": "Modifications à cette politique",
    "changesText": "Nous pouvons mettre à jour cette politique de temps à autre."
  },
  "Resources": {
    "title": "Actualités juridiques et ressources",
    "subtitle": "Restez informé des derniers développements juridiques.",
    "noArticles": "Aucun article disponible. Veuillez revenir plus tard."
  },
  "Terms": {
    "title": "Conditions d'utilisation",
    "lastUpdated": "Dernière mise à jour : {date}",
    "acceptance": "Acceptation des conditions",
    "acceptanceText": "En accédant à ce site, vous acceptez ces conditions.",
    "use": "Utilisation du site Web",
    "useText": "Ce site est fourni à des fins d'information uniquement.",
    "ip": "Propriété intellectuelle",
    "ipText": "Tout le contenu est la propriété de Derenoncourt Droit S.R.L.",
    "limitation": "Limitation de responsabilité",
    "limitationText": "Derenoncourt Droit S.R.L. ne sera pas responsable des dommages.",
    "governing": "Droit applicable",
    "governingText": "Ces conditions sont régies par les lois de l'Ontario.",
    "changes": "Modifications aux conditions",
    "changesText": "Nous nous réservons le droit de modifier ces conditions."
  }
}
```

- [ ] **Step 2: Validate JSON syntax**

```bash
cd /c/Users/bibac/derenoncourt-law && node -e "JSON.parse(require('fs').readFileSync('messages/fr.json','utf8')); console.log('Valid JSON')"
```

Expected: `Valid JSON`

- [ ] **Step 3: Commit**

```bash
git add messages/fr.json
git commit -m "feat: update FR translations — remove QC/NY, add new pages"
```

---

### Task 6: Upgrade Hero Component

**Files:**
- Modify: `src/components/sections/Hero.tsx:1-56`

- [ ] **Step 1: Rewrite Hero with Framer Motion and radial gradient**

Replace the entire contents of `src/components/sections/Hero.tsx` with:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-midnight">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />

      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] [repeat]" />
      </div>

      {/* Decorative gold lines */}
      <motion.div
        className="absolute left-[10%] top-[20%] h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      />
      <motion.div
        className="absolute right-[15%] bottom-[30%] h-px w-24 bg-gradient-to-r from-transparent via-gold/20 to-transparent"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1.2 }}
      />
      <motion.div
        className="absolute right-[10%] top-[40%] h-24 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent"
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 1.5, delay: 1.0 }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center">
        {/* Decorative line */}
        <motion.div
          className="mx-auto mb-8 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        <motion.h1
          className="font-serif text-4xl leading-[1.15] text-cream md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {t("title")}
        </motion.h1>

        <motion.p
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link href="/contact" className="btn-primary">
            {t("cta")}
          </Link>
          <Link href="/practice-areas" className="btn-secondary">
            {t("learnMore")}
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs tracking-widest text-slate">SCROLL</span>
          <svg className="h-4 w-4 text-slate" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Hero.tsx
git commit -m "feat: upgrade Hero with radial gradient and Framer Motion animations"
```

---

### Task 7: Redesign Authority Badges

**Files:**
- Modify: `src/components/sections/Authority.tsx:1-45`

- [ ] **Step 1: Rewrite Authority as 2 premium badges**

Replace the entire contents of `src/components/sections/Authority.tsx` with:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Shield, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Authority() {
  const t = useTranslations("Authority");

  const badges = [
    { icon: Shield, label: t("cipp"), color: "gold" as const },
    { icon: MapPin, label: t("ontario"), color: "gold" as const },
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Authority.tsx
git commit -m "feat: redesign Authority as 2 premium badges (CIPP + Ontario)"
```

---

### Task 8: Replace TriJurisdiction with "Why Derenoncourt Law"

**Files:**
- Modify: `src/components/sections/TriJurisdiction.tsx:1-59`

- [ ] **Step 1: Rewrite TriJurisdiction as WhyUs section**

Replace the entire contents of `src/components/sections/TriJurisdiction.tsx` with:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { MapPin, Shield, Languages, Globe } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function WhyUs() {
  const t = useTranslations("WhyUs");

  const features = [
    { icon: MapPin, titleKey: "ontario" as const },
    { icon: Shield, titleKey: "cipp" as const },
    { icon: Languages, titleKey: "bilingual" as const },
    { icon: Globe, titleKey: "crossBorder" as const },
  ];

  return (
    <section className="section-padding bg-midnight">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeInUp>
            <div className="mb-4 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-3xl text-cream md:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              {t("description")}
            </p>
          </FadeInUp>

          <StaggerChildren className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <StaggerItem key={feature.titleKey}>
                <div className="group border border-slate/10 bg-midnight-light p-6 transition-all duration-300 hover:border-gold/30">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-gold/10">
                    <feature.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-cream">
                    {t(`${feature.titleKey}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {t(`${feature.titleKey}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/TriJurisdiction.tsx
git commit -m "feat: replace TriJurisdiction with WhyUs section (Ontario only)"
```

---

### Task 9: Fix Insights Section with 3 Distinct Articles

**Files:**
- Modify: `src/components/sections/Insights.tsx:1-45`

- [ ] **Step 1: Rewrite Insights with distinct article stubs and Framer Motion**

Replace the entire contents of `src/components/sections/Insights.tsx` (note: the file exports `CTABlock` but is imported as `CTABlock` in the homepage — we keep that export name):

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function CTABlock() {
  const t = useTranslations("Insights");

  const articles = [0, 1, 2];

  return (
    <section className="section-padding bg-cream-dark">
      <div className="mx-auto max-w-7xl px-6">
        <FadeInUp>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl text-midnight md:text-4xl">
                {t("title")}
              </h2>
            </div>
            <Link
              href="/resources"
              className="hidden items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-dark sm:flex"
            >
              {t("viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeInUp>

        <StaggerChildren className="mt-12 grid gap-8 md:grid-cols-3">
          {articles.map((i) => (
            <StaggerItem key={i}>
              <div className="group cursor-pointer">
                <div className="aspect-[4/3] bg-charcoal-light/5 transition-all duration-300 group-hover:bg-charcoal-light/10" />
                <div className="mt-4">
                  <span className="text-xs font-medium tracking-widest text-gold">
                    {t(`articles.${i}.category`)}
                  </span>
                  <h3 className="mt-2 font-serif text-lg text-midnight transition-colors group-hover:text-gold">
                    {t(`articles.${i}.title`)}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-muted line-clamp-2">
                    {t(`articles.${i}.excerpt`)}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Insights.tsx
git commit -m "feat: 3 distinct article stubs in Insights section"
```

---

### Task 10: Fix PracticeAreaCards to Use Translations + Add Animations

**Files:**
- Modify: `src/components/sections/PracticeAreaCards.tsx:1-60`

- [ ] **Step 1: Rewrite PracticeAreaCards with translations and stagger**

Replace the entire contents of `src/components/sections/PracticeAreaCards.tsx` with:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield, Globe, Users } from "lucide-react";
import { StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function PracticeAreaCards() {
  const t = useTranslations("Pillars");

  const pillars = [
    { key: "privacy" as const, icon: Shield, href: "/practice-areas/privacy-data-compliance" as const },
    { key: "tech" as const, icon: Globe, href: "/practice-areas/cross-border-tech" as const },
    { key: "immigration" as const, icon: Users, href: "/practice-areas/immigration" as const },
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="mx-auto max-w-7xl px-6">
        <StaggerChildren className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.key}>
              <Link href={pillar.href} className="group relative block overflow-hidden bg-cream-dark p-8 card-lift">
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 transform bg-gold transition-transform duration-300 group-hover:scale-x-100" />

                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center bg-midnight">
                  <pillar.icon className="h-6 w-6 text-gold" />
                </div>

                <h3 className="font-serif text-xl text-midnight">
                  {t(`${pillar.key}.title`)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {t(`${pillar.key}.description`)}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gold transition-colors group-hover:text-gold-dark">
                  {t(`${pillar.key}.link`)}
                  <svg className="h-4 w-4 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/PracticeAreaCards.tsx
git commit -m "feat: PracticeAreaCards uses translations and Framer Motion stagger"
```

---

### Task 11: Update Footer — Remove QC/NY References

**Files:**
- Modify: `src/components/layout/Footer.tsx:67-70`

- [ ] **Step 1: Replace the bottom disclaimer paragraph**

In `src/components/layout/Footer.tsx`, replace the last `<div>` block (lines 67–70) that contains the pending admissions text. Replace:

```tsx
        <div className="mt-8 border-t border-slate/20 pt-8 text-center text-xs text-slate/60">
          <p>Derenoncourt Law LLP is a boutique law firm. This website is for informational purposes only and does not constitute legal advice.</p>
          <p className="mt-2">Goethie Derenoncourt is licensed by the Law Society of Ontario. Admissions to the Barreau du Québec (2026) and New York Bar (2027) pending.</p>
        </div>
```

With:

```tsx
        <div className="mt-8 border-t border-slate/20 pt-8 text-center text-xs text-slate/60">
          <p>{t("barNotice")}</p>
        </div>
```

- [ ] **Step 2: Also update the footer description (line 20)**

Replace:

```tsx
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Specialized counsel serving clients across Ontario, Quebec, and New York.
            </p>
```

With:

```tsx
            <p className="mt-4 text-sm leading-relaxed text-slate">
              {t("description")}
            </p>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "fix: remove QC/NY pending references from Footer"
```

---

### Task 12: Update About Page — Remove QC/NY Pending Admissions

**Files:**
- Modify: `src/app/[locale]/about/page.tsx:35-47` and `src/app/[locale]/about/page.tsx:108-135`

- [ ] **Step 1: Remove the pending admissions badge from the hero**

In `src/app/[locale]/about/page.tsx`, replace the admissions section (lines 35–47):

```tsx
              {/* Admissions */}
              <div className="mt-10 flex flex-wrap gap-4">
                {/* Current */}
                <div className="flex items-center gap-3 rounded-none border border-gold/30 bg-gold/5 px-5 py-3">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-cream">{tGoethie("admissions.current")}</span>
                </div>
                
                {/* Pending */}
                <div className="flex items-center gap-3 rounded-none border border-sage/30 bg-sage/5 px-5 py-3">
                  <Shield className="h-5 w-5 text-sage" />
                  <span className="text-sm text-sage">{tGoethie("admissions.pending")}</span>
                </div>
              </div>
```

With:

```tsx
              {/* Admissions */}
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-3 rounded-none border border-gold/30 bg-gold/5 px-5 py-3">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-cream">{tGoethie("admissions.current")}</span>
                </div>
              </div>
```

- [ ] **Step 2: Remove Quebec and NY from Bar Admissions section**

Replace the Bar Admissions right column (lines 104–136):

```tsx
            {/* Right Column */}
            <div>
              <div className="mb-2 h-1 w-16 bg-gold"></div>
              <h2 className="font-serif text-2xl text-midnight">Bar Admissions</h2>
              
              <div className="mt-8 space-y-4">
                {/* Current */}
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-gold"></div>
                    <span className="font-medium text-midnight">Law Society of Ontario</span>
                  </div>
                  <span className="text-sm text-gold">LICENSED</span>
                </div>
                
                {/* Quebec */}
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-sage"></div>
                    <span className="font-medium text-midnight">Barreau du Québec</span>
                  </div>
                  <span className="text-sm text-sage">PENDING (2026)</span>
                </div>
                
                {/* New York */}
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-sage"></div>
                    <span className="font-medium text-midnight">New York Bar</span>
                  </div>
                  <span className="text-sm text-sage">PENDING (2027)</span>
                </div>
              </div>
            </div>
```

With:

```tsx
            {/* Right Column */}
            <div>
              <div className="mb-2 h-1 w-16 bg-gold"></div>
              <h2 className="font-serif text-2xl text-midnight">Bar Admissions</h2>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-gold"></div>
                    <span className="font-medium text-midnight">Law Society of Ontario</span>
                  </div>
                  <span className="text-sm text-gold">LICENSED</span>
                </div>
              </div>
            </div>
```

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/about/page.tsx
git commit -m "fix: remove QC/NY pending admissions from About page"
```

---

### Task 13: Update Practice Area Detail Page — Remove Tri-Jurisdiction Reference

**Files:**
- Modify: `src/app/[locale]/practice-areas/[slug]/page.tsx:110-120`

- [ ] **Step 1: Replace tri-jurisdiction bullet with Ontario-licensed**

In `src/app/[locale]/practice-areas/[slug]/page.tsx`, replace the third `<li>` in the "Why Derenoncourt" section (the one with "triJurisdiction"):

```tsx
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold/10">
                    <span className="text-xs font-bold text-gold">3</span>
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("privacy.triJurisdiction")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      Upcoming Bar admissions in Québec and New York enhance cross-border capabilities
                    </p>
                  </div>
                </li>
```

With:

```tsx
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold/10">
                    <span className="text-xs font-bold text-gold">O</span>
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("privacy.ontarioLicensed")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      Licensed in Ontario with deep cross-border experience
                    </p>
                  </div>
                </li>
```

- [ ] **Step 2: Commit**

```bash
git add src/app/[locale]/practice-areas/[slug]/page.tsx
git commit -m "fix: replace tri-jurisdiction reference with Ontario-licensed on practice area detail"
```

---

### Task 14: Create Team Page

**Files:**
- Create: `src/app/[locale]/team/page.tsx`

- [ ] **Step 1: Create the team page**

Create `src/app/[locale]/team/page.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin, Award, GraduationCap, ArrowRight } from "lucide-react";
import { FadeInUp, FadeIn } from "@/components/ui/MotionWrapper";

export default function TeamPage() {
  const tGoethie = useTranslations("Team.goethie");
  const t = useTranslations("TeamPage");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] [repeat]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <FadeInUp className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="text-xs font-medium tracking-widest text-gold">{t("subtitle")}</span>
              </div>

              <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
                {tGoethie("name")}
              </h1>
              <p className="mt-2 text-lg text-slate">{tGoethie("title")}</p>

              <p className="mt-8 text-lg leading-relaxed text-cream/80">
                {t("narrative")}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-3 border border-gold/30 bg-gold/5 px-5 py-3">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium text-cream">{tGoethie("admissions.current")}</span>
                </div>
              </div>
            </FadeInUp>

            <FadeIn delay={0.3} className="lg:col-span-5">
              <div className="aspect-[3/4] bg-charcoal-light/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto h-32 w-32 rounded-full bg-charcoal-light/20 flex items-center justify-center">
                    <span className="font-serif text-4xl text-gold">GD</span>
                  </div>
                  <p className="mt-4 text-sm text-slate">[Professional Portrait]</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeInUp>
              <div className="mb-2 h-1 w-16 bg-gold" />
              <h2 className="font-serif text-2xl text-midnight">{t("credentials")}</h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold/10">
                    <Award className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{tGoethie("certifications")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      International Association of Privacy Professionals (IAPP)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-gold/10">
                    <GraduationCap className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <span className="font-medium text-midnight">{t("education")}</span>
                    <p className="mt-1 text-sm text-charcoal-muted">
                      {tGoethie("education")}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <div className="mb-2 h-1 w-16 bg-gold" />
              <h2 className="font-serif text-2xl text-midnight">{t("barAdmissions")}</h2>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between border-b border-charcoal-muted/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-gold" />
                    <span className="font-medium text-midnight">{tGoethie("admissions.current")}</span>
                  </div>
                  <span className="text-sm text-gold">LICENSED</span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-midnight">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeInUp>
            <h2 className="font-serif text-3xl text-cream md:text-4xl">
              {t("ctaTitle")}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate">
              {t("ctaSubtitle")}
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              {t("ctaButton")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create the directory**

```bash
mkdir -p /c/Users/bibac/derenoncourt-law/src/app/\[locale\]/team
```

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/team/page.tsx
git commit -m "feat: add Team bio page for Goethie"
```

---

### Task 15: Create Expertise Privacy Page

**Files:**
- Create: `src/app/[locale]/expertise/privacy-data/page.tsx`

- [ ] **Step 1: Create the expertise privacy page**

Create `src/app/[locale]/expertise/privacy-data/page.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield, FileCheck, Bot, Search, AlertTriangle, Globe, CheckCircle, ArrowLeft } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

export default function ExpertisePrivacyPage() {
  const t = useTranslations("ExpertisePrivacy");

  const services = [
    { key: "law25" as const, icon: FileCheck },
    { key: "pipeda" as const, icon: Shield },
    { key: "aiGovernance" as const, icon: Bot },
    { key: "privacyImpact" as const, icon: Search },
    { key: "dataBreach" as const, icon: AlertTriangle },
    { key: "crossBorder" as const, icon: Globe },
  ];

  const whyItems = ["cipp", "bilingual", "ontario"] as const;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHptMCAzMmMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] [repeat]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <Link href="/practice-areas" className="mb-8 inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-gold">
            <ArrowLeft className="h-4 w-4" />
            All Practice Areas
          </Link>

          <FadeInUp>
            <div className="mb-6 flex h-16 w-16 items-center justify-center bg-gold/10">
              <Shield className="h-8 w-8 text-gold" />
            </div>

            <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
              {t("heroTitle")}
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-slate md:text-xl">
              {t("heroSubtitle")}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* How We Help */}
      <section className="section-padding bg-cream">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp>
            <div className="mb-2 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-2xl text-midnight md:text-3xl">
              {t("howWeHelp")}
            </h2>
          </FadeInUp>

          <StaggerChildren className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.key}>
                <div className="group border border-charcoal-muted/10 bg-cream-dark p-6 transition-all duration-300 hover:border-gold/30 hover:shadow-lg">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-gold/10">
                    <service.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-midnight">
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {t(`services.${service.key}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Why Derenoncourt Law */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp>
            <div className="mb-2 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-2xl text-midnight md:text-3xl">
              {t("whyTitle")}
            </h2>

            <ul className="mt-8 space-y-4">
              {whyItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-charcoal">{t(`whyItems.${item}`)}</span>
                </li>
              ))}
            </ul>
          </FadeInUp>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-midnight">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeInUp>
            <h3 className="font-serif text-2xl text-cream md:text-3xl">
              {t("ctaTitle")}
            </h3>
            <p className="mt-4 text-slate">
              {t("ctaSubtitle")}
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              {t("ctaButton")}
            </Link>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create the directory**

```bash
mkdir -p /c/Users/bibac/derenoncourt-law/src/app/\[locale\]/expertise/privacy-data
```

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/expertise/privacy-data/page.tsx
git commit -m "feat: add Privacy & Data Compliance expertise page"
```

---

### Task 16: Create Notary Landing Page

**Files:**
- Create: `src/app/[locale]/notary/page.tsx`

- [ ] **Step 1: Create the notary landing page**

Create `src/app/[locale]/notary/page.tsx`:

```tsx
"use client";

import { useTranslations } from "next-intl";
import { FileText, Scale, Copy, Globe, Calendar, CreditCard } from "lucide-react";
import { FadeInUp, StaggerChildren, StaggerItem } from "@/components/ui/MotionWrapper";

const CALENDLY_URL = "https://calendly.com/derenoncourt-law/notary";
const STRIPE_URL = "https://buy.stripe.com/PLACEHOLDER";

export default function NotaryPage() {
  const t = useTranslations("Notary");

  const services = [
    { key: "notarization" as const, icon: FileText },
    { key: "commissioning" as const, icon: Scale },
    { key: "certified" as const, icon: Copy },
    { key: "international" as const, icon: Globe },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-midnight py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-midnight-light)_0%,_var(--color-midnight)_70%)]" />

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeInUp>
            <h1 className="font-serif text-4xl text-cream md:text-5xl lg:text-6xl">
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate md:text-xl">
              {t("heroSubtitle")}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-cream">
        <div className="mx-auto max-w-7xl px-6">
          <FadeInUp>
            <div className="mb-2 h-1 w-16 bg-gold" />
            <h2 className="font-serif text-2xl text-midnight md:text-3xl">
              {t("servicesTitle")}
            </h2>
          </FadeInUp>

          <StaggerChildren className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <StaggerItem key={service.key}>
                <div className="group border border-charcoal-muted/10 bg-cream-dark p-6 transition-all duration-300 hover:border-gold/30">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-gold/10">
                    <service.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-midnight">
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {t(`services.${service.key}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Book + Pay */}
      <section className="section-padding bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Calendly Booking */}
            <FadeInUp>
              <div className="bg-cream p-8 text-center">
                <Calendar className="mx-auto h-10 w-10 text-gold" />
                <h3 className="mt-4 font-serif text-xl text-midnight">{t("bookTitle")}</h3>
                <p className="mt-2 text-sm text-charcoal-muted">{t("bookSubtitle")}</p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  {t("bookButton")}
                </a>
              </div>
            </FadeInUp>

            {/* Stripe Payment */}
            <FadeInUp delay={0.2}>
              <div className="bg-cream p-8 text-center">
                <CreditCard className="mx-auto h-10 w-10 text-gold" />
                <h3 className="mt-4 font-serif text-xl text-midnight">{t("payTitle")}</h3>
                <p className="mt-2 text-sm text-charcoal-muted">{t("paySubtitle")}</p>
                <a
                  href={STRIPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  {t("payButton")}
                </a>
              </div>
            </FadeInUp>
          </div>

          <p className="mt-8 text-center text-sm text-charcoal-muted">
            {t("contactNote")}
          </p>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create the directory**

```bash
mkdir -p /c/Users/bibac/derenoncourt-law/src/app/\[locale\]/notary
```

- [ ] **Step 3: Commit**

```bash
git add src/app/[locale]/notary/page.tsx
git commit -m "feat: add Notary Services landing page with Calendly + Stripe placeholders"
```

---

### Task 17: Update Header Nav Link (Team → /team)

**Files:**
- Modify: `src/components/layout/Header.tsx:15`

- [ ] **Step 1: Change the team nav link from /about to /team**

In `src/components/layout/Header.tsx`, change the nav items array entry for team:

Replace:
```typescript
    { href: "/about" as const, label: t("team") },
```

With:
```typescript
    { href: "/team" as const, label: t("team") },
```

- [ ] **Step 2: Also update Footer nav link**

In `src/components/layout/Footer.tsx`, change:
```tsx
              <li><Link href="/about" className="transition-colors hover:text-gold">{tNav("team")}</Link></li>
```
To:
```tsx
              <li><Link href="/team" className="transition-colors hover:text-gold">{tNav("team")}</Link></li>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Header.tsx src/components/layout/Footer.tsx
git commit -m "fix: point Team nav links to /team instead of /about"
```

---

### Task 18: Build Verification

**Files:** None (verification only)

- [ ] **Step 1: Run the build**

```bash
cd /c/Users/bibac/derenoncourt-law && npm run build 2>&1 | tail -30
```

Expected: Build succeeds with no errors. Warnings are OK.

- [ ] **Step 2: If build fails, fix errors**

Read error messages, fix the relevant files, and re-run the build.

- [ ] **Step 3: Commit any fixes**

```bash
git add -A && git commit -m "fix: resolve build errors"
```

---

### Task 19: Dev Server Smoke Test

**Files:** None (verification only)

- [ ] **Step 1: Start the dev server**

```bash
cd /c/Users/bibac/derenoncourt-law && npm run dev &
```

Wait for "Ready" message.

- [ ] **Step 2: Test critical routes**

Test these URLs in a browser or via curl — each should return 200 (no 404):
- `http://localhost:3000/en` — homepage
- `http://localhost:3000/fr` — homepage FR
- `http://localhost:3000/en/team` — team page
- `http://localhost:3000/fr/equipe` — team page FR
- `http://localhost:3000/en/expertise/privacy-data` — expertise page
- `http://localhost:3000/fr/expertise/confidentialite-donnees` — expertise page FR
- `http://localhost:3000/en/notary` — notary page
- `http://localhost:3000/fr/notaire` — notary page FR

```bash
for url in http://localhost:3000/en http://localhost:3000/fr http://localhost:3000/en/team http://localhost:3000/fr/equipe http://localhost:3000/en/expertise/privacy-data http://localhost:3000/fr/expertise/confidentialite-donnees http://localhost:3000/en/notary http://localhost:3000/fr/notaire; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$url")
  echo "$code $url"
done
```

Expected: All return `200`.

- [ ] **Step 3: Stop the dev server**

```bash
kill %1 2>/dev/null || true
```
