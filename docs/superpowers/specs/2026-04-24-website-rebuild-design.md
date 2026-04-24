# Derenoncourt Law Website Rebuild — Design Spec

## Overview

Rebuild derelaw.com from its current incomplete state (404s on critical pages, placeholder content, pending jurisdiction references) into a polished, conversion-optimized bilingual (EN/FR) law firm website. Incremental enhancement of the existing Next.js 16 + next-intl + Tailwind v4 codebase.

## Decisions

- **Jurisdictions**: Ontario only. All Quebec and New York "pending" references removed.
- **TriJurisdiction section**: Replaced with "Why Derenoncourt Law" — highlights Ontario license, CIPP certification, bilingual capability, cross-border experience.
- **Notary page**: Calendly embed with placeholder URL (option A). Stripe payment link button placeholder.
- **No visual companion**: Text-only brainstorming process.
- **Animation library**: Framer Motion (`whileInView` pattern for scroll reveals).

## Phase 1: Design System & UI Polish

### Typography
- Load Google Fonts (Playfair Display + Inter) in root layout `<head>`.
- Already configured in Tailwind — just needs the actual font import.

### Color Palette
- Keep existing tokens: midnight, charcoal, gold, sage, cream.
- Standardize on `gold` as primary interactive accent (currently inconsistent).

### Hero Upgrade
- Radial gradient overlay (midnight-light center to midnight edges).
- Animated decorative geometric lines (gold at 30% opacity) via Framer Motion.
- Existing SVG texture kept, opacity bumped slightly.

### Micro-interactions (Framer Motion)
- `whileInView` fade-in-up on section headings and card grids.
- Staggered children on practice area cards (0.1s delay each).
- Hover: scale + shadow lift on cards and buttons.
- Header: enhanced scroll-triggered background transition.

### Authority Badges
- Reduce to 2 badges: **CIPP Certified** + **Licensed in Ontario**.
- Pill-shaped with icon, gold border, shimmer hover effect.
- No dates, no "pending" qualifiers.

### Insights Section
- 3 distinct article stubs (replacing 3 identical placeholders):
  1. "Preparing for Quebec's Law 25" — PRIVACY
  2. "SaaS Contracts & Cross-Border Data" — TECH
  3. "Francophone Express Entry Pathways" — IMMIGRATION

## Phase 2: New Pages

### /team (EN) / /fr/equipe (FR)
- Editorial layout: portrait placeholder left, bio right.
- Goethie's credentials: J.D. Ottawa, B.A. Honours UdeM, CIPP.
- Jurisdiction: Ontario (licensed).
- Narrative: privacy, tech, cross-border focus.

### /expertise/privacy-data (EN) / /fr/expertise/confidentialite-donnees (FR)
- Hero: title + summary.
- "How We Help" grid: Law 25, PIPEDA, AI Governance, PIAs, Data Breach, Cross-Border Transfers.
- "Why Derenoncourt Law" callout: CIPP + bilingual + Ontario.
- CTA: Schedule a Consultation.

### /notary (EN) / /fr/notaire (FR)
- Hidden from main nav (lead-gen funnel).
- Transactional landing page for Ontario notary/commissioning.
- Service list + pricing placeholders.
- Calendly embed (placeholder URL).
- Stripe payment link button (placeholder href).

## Phase 3: Routing & i18n

### New Routes (next-intl)
```
'/team': { en: '/team', fr: '/equipe' }
'/expertise/privacy-data': { en: '/expertise/privacy-data', fr: '/expertise/confidentialite-donnees' }
'/notary': { en: '/notary', fr: '/notaire' }
```

### Translation Updates
- Full EN/FR for all new pages and modified sections.
- Remove all QC/NY pending references from both message files.

## Phase 4: Cleanup
- Fix PracticeAreaCards to use translations (currently hardcoded English).
- Remove testimonials nav reference if lingering.
- Verify `next build` passes.
