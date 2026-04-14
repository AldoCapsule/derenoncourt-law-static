# Derenoncourt Law / Derenoncourt Droit — Website Design Spec

**Date**: 2026-04-14
**Status**: Approved
**Author**: Marie Goethie Derenoncourt (with Claude)

---

## 1. Overview

Professional, bilingual (EN/FR) website for **Derenoncourt Law / Derenoncourt Droit**, a solo law practice operated by Marie Goethie Derenoncourt. The site targets Canadian clients (Quebec-first), emphasizing accessible pricing and cross-border legal expertise. Built on Next.js with a growth path toward a full platform (client portal, booking, US expansion with brother Max Herby Derenoncourt).

## 2. Lawyer Profile

- **Name**: Marie Goethie Derenoncourt
- **Firm**: Derenoncourt Law / Derenoncourt Droit
- **Future Partner**: Max Herby Derenoncourt (US-side lawyer, future expansion)
- **Licensed**: All Canadian provinces including Quebec + US
- **Languages**: English, French (bilingual practice)
- **Location**: Canada (primary), US (future expansion)

## 3. Practice Areas

1. **International Trade Law** — cross-border transactions, trade compliance, import/export, sanctions, customs
2. **IP & Tech Law** — AI regulation, SaaS agreements, patent/trademark, data privacy, tech contracts
3. **Corporate & Business Law** — incorporation, shareholder agreements, M&A, compliance, commercial contracts
4. **General Legal Services** — criminal defense, real estate transactions, wills & estates, general counsel

## 4. Target Audience & Positioning

- **Primary market**: Canadian individuals and businesses, especially in Quebec
- **Secondary market**: US clients (future, via Max Herby)
- **USP**: Affordable, accessible legal services — free initial consultations + transparent flat-fee packages
- **Differentiator**: Bilingual, cross-border expertise at competitive rates; positioned against the perception that lawyers are too expensive
- **Tone**: Approachable on pricing/accessibility messaging, authoritative on expertise pages

## 5. Brand Identity

### Firm Name
**Derenoncourt Law / Derenoncourt Droit** — scales to "Derenoncourt & Derenoncourt" when Max joins.

### Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | Deep Navy | `#1B2A4A` |
| Secondary | Warm Gold | `#C8963E` |
| Accent | Teal | `#2A7D7B` |
| Background | Off-white | `#FAFAF8` |
| Text | Charcoal | `#2D2D2D` |
| CTA | Deep Teal | `#1F6B69` |

**Rationale**: Navy + gold = trust and established authority. Teal = modern/tech-forward for IP/AI practice. Dual tone matches approachable + authoritative positioning.

### Typography

- **Headings**: DM Serif Display — elegant serif, full French accent support
- **Body**: Inter — clean sans-serif, highly legible in both languages
- **Code/Tech**: JetBrains Mono — for IP/tech practice content where relevant

### Logo Direction

Monogram "D" or "DL" in minimal geometric style. Navy + gold. Potential subtle balance scale or globe element. Must scale from favicon to letterhead.

## 6. Site Architecture

### Sitemap

```
/
├── / (Home)
├── /about
├── /practice-areas
│   ├── /practice-areas/international-trade
│   ├── /practice-areas/ip-tech
│   ├── /practice-areas/corporate-business
│   └── /practice-areas/general-legal
├── /services
├── /testimonials
├── /resources (blog)
│   └── /resources/[slug]
├── /contact
├── /privacy-policy
├── /terms-of-service
└── /disclaimer
```

All routes mirrored under `/fr/` with localized slugs (e.g., `/fr/domaines-de-pratique/droit-commercial-international`).

### Page Details

#### Home (`/`)
- Hero: tagline + CTA ("Book a Free Consultation")
- Value bar: "Accessible Rates | Bilingual Service | Cross-Border Expertise"
- 4 practice area cards (icon + short description)
- Flat-fee pricing teaser linking to Services
- Trust signals: bar admissions, jurisdictions served
- Testimonial carousel (2-3 quotes)
- Final CTA block

#### About (`/about`)
- Professional photo + bio of Marie Goethie
- Education, bar admissions, languages spoken
- Philosophy: why accessible legal services matter
- "Growing team" mention for future expansion
- Jurisdictions listed

#### Practice Areas (`/practice-areas`)
- Overview page with 4 cards linking to sub-pages
- Each sub-page: detailed description, common client scenarios, FAQ, CTA

#### Services (`/services`)
- Free consultation explanation + booking CTA
- Flat-fee package cards with pricing
- Hourly rate explanation
- Comparison table: flat fees vs. traditional billing

#### Testimonials (`/testimonials`)
- Client quotes (anonymized, placeholder initially)
- Categorized by practice area
- Star ratings or outcome highlights

#### Resources / Blog (`/resources`)
- Legal guides and articles by practice area
- SEO-optimized for Canadian legal queries in EN + FR
- Example: "Understanding Cross-Border Trade for Canadian SMEs"

#### Contact (`/contact`)
- Form: name, email, phone, practice area dropdown, language preference, message
- Phone, email, office address
- Google Maps embed (placeholder)
- "Book a Free Consultation" CTA
- Business hours

## 7. Tech Architecture

### Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v4 |
| i18n | `next-intl` |
| Fonts | Google Fonts (DM Serif Display, Inter) |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Email | Resend (or placeholder) |
| Hosting | Vercel (free tier) |
| Analytics | Plausible (privacy-friendly, PIPEDA compliant) |

### Project Structure

```
derenoncourt-law/
├── messages/
│   ├── en.json
│   └── fr.json
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── practice-areas/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── testimonials/page.tsx
│   │   │   ├── resources/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── terms-of-service/page.tsx
│   │   │   └── disclaimer/page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/ (Header, Footer, MobileNav)
│   │   ├── ui/ (Button, Card, ContactForm)
│   │   └── sections/ (Hero, PracticeAreaCards, PricingTeaser, TestimonialCarousel, CTABlock)
│   ├── lib/ (i18n config, utils)
│   └── data/ (practice-areas, testimonials)
├── public/images/
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

### Bilingual Strategy

- **URL structure**: `/en/about`, `/fr/a-propos` — localized slugs for SEO
- **Language switcher**: Header, persists preference via cookie
- **Content**: All UI strings in `messages/en.json` and `messages/fr.json`
- **Blog**: Each post has EN and FR versions keyed by slug
- **Default locale**: `fr` (Quebec-first) — browser detection with French fallback
- **SEO**: `hreflang` tags on every page, separate sitemaps per locale
- **Quebec terminology**: French slugs use Quebec legal terms

### Key UI Components

- **Header**: Logo left, nav center, language toggle + CTA right. Sticky. Mobile hamburger.
- **Footer**: 4 columns (Contact, Practice Areas, Quick Links, Legal). Bar admission badges.
- **Hero**: Full-width navy background, gold accent line, typographic (no stock photo).
- **Practice Area Cards**: Icon + title + 2-line desc + link. 2x2 grid desktop, stacked mobile.

## 8. Compliance & Legal

### Privacy & Data Protection

| Jurisdiction | Law | Requirements |
|---|---|---|
| Canada (federal) | PIPEDA | Privacy policy, consent, right to access/correct |
| Quebec | Law 25 | Privacy officer, explicit consent, French privacy policy mandatory |
| US | Varies (CCPA etc.) | Placeholder for state-specific addenda for future expansion |

**Privacy Policy includes**: data collected, usage, storage, third-party sharing, user rights, privacy officer contact. Available in EN and FR.

### Legal Disclaimers (on every page footer + dedicated page)

1. No attorney-client relationship from website visit or form submission
2. Past results do not guarantee future outcomes
3. Jurisdictional scope: licensed in all Canadian provinces; US services via local counsel collaboration
4. Content is informational, not legal advice
5. Flat-fee pricing applies to specified services only; complex matters may require custom quotes

### Bar Association Compliance

- Bar membership number(s) displayed in footer on every page
- No misleading claims or outcome guarantees
- Barreau du Quebec rules: no superlatives, French-language requirements met
- Jurisdictions clearly identified

### Accessibility (WCAG 2.1 AA)

- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigable with focus indicators
- Color contrast AA compliant (navy on off-white = 12:1)
- Alt text on all images
- Skip-to-content link
- Responsive text sizing
- Meets AODA (Ontario) and ADA (US future) standards

### Cookie Consent

- Consent banner (required under Quebec Law 25)
- Granular opt-in for analytics cookies
- Essential cookies only by default
- Bilingual banner text

### Terms of Service

- Website use conditions
- IP ownership (content owned by Derenoncourt Law)
- Limitation of liability
- Governing law: Province of Quebec / Canada
- Dispute resolution clause

## 9. Future Expansion Path

- **US expansion**: Add Max Herby Derenoncourt profile, US jurisdictions, rebrand to "Derenoncourt & Derenoncourt" when ready
- **Client portal**: Secure login for document sharing, case updates
- **Online booking**: Calendly or custom scheduling integration
- **CMS**: Headless CMS (e.g., Sanity) for non-technical blog/content management
- **Payment**: Online flat-fee payment processing

## 10. Out of Scope (for initial build)

- Client portal
- Online booking integration (placeholder CTA only)
- Payment processing
- CMS integration (content hardcoded initially)
- US-specific pages (added during expansion)
- Logo design (direction provided; actual design is external)
