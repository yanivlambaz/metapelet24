# WP-SEO-LANDING-03 — Full Homepage Design Parity Report

**Branch:** `feature/high-intent-seo-landings` (on top of `f14623a`)
**Date:** 2026-12-28
**Status:** Implementation complete. Not merged, not deployed, not pushed.

---

## 1. Homepage section inventory (source of truth: `components/brand/BrandHome.tsx`)

| # | Section | Homepage implementation |
|---|---|---|
| 1 | License banner | `LicenseStrip` — navy bar, license statement + verify link |
| 2 | Header | `BrandHeader` variant="home" — logo, phone, call button |
| 3 | Hero | 12-col grid: right = eyebrow+dash, H1 (44px), bold promise line, support paragraph, desktop CallButton+WhatsApp+trust line, mobile form right after headline, PromiseLedger (5 numbered items); left = desktop form + `CroppedImage` |
| 4 | Reviews | `Reviews` (self-hides — no real reviews yet) |
| 5 | Promises (mobile) | `PromiseLedger` |
| 6 | Services | `SectionLabel 01` + H2 + intro + 2-col icon grid (SITUATIONS) + `ContextualCallback` |
| 7 | Process | `SectionLabel 02` + H2 + `ProcessList` (4 steps) + urgent callout + `ContextualCallback` |
| 8 | Human trust | Navy band: `CroppedImage` (human) + `SectionLabel 03` + H2 + copy |
| 9 | License & trust | `SectionLabel 04` + H2 + `TRUST_POINTS` checklist + `LicensePanel` + `ContextualCallback` |
| 10 | Coverage | `SectionLabel 05` + city grid + phone CTA |
| 11 | Second Family | promo band with image |
| 12 | FAQ | `SectionLabel 06` + `FaqList` |
| 13 | Final conversion | Navy section: H2 + copy + CallButton + WhatsApp + license + light `LeadCaptureCard` |
| 14 | Footer + mobile bar | `BrandFooter` full + `MobileCallBar` |

## 2. Shared components reused (production components only)

`LicenseStrip`/`BrandFrame`, `BrandHeader`, `LeadCaptureCard`, `CroppedImage`, `SectionLabel`, `ProcessList`, `FaqList`, `LicensePanel`, `IncludedExcluded`, `RuledFacts`, `ContextualCallback`, `CallButton`, `WhatsAppLink`, `TrackedPhoneLink`, `MobileCallBar`, `BrandFooter`, `Reviews`, brand icons, `TRUST_POINTS`, `PROMISES`, `IMAGES`.

## 3. New components added

`components/brand/LandingPage.tsx` — one shared template, ten homepage-parity sections:
`LandingHero` (homepage hero composition with per-page eyebrow/H1/lede/support/3–4 numbered bullets), `LandingBenefits` (services-grid style, 4–6 icon benefits), `LandingHuman` (navy human-trust band), `LandingScope` (included/excluded), `LandingProcess` (ProcessList + urgent callout + callback), `LandingGuide` (practical guidance facts), `LandingRelated` (coverage-style links), `LandingLicenseTrust` (TRUST_POINTS + LicensePanel), `LandingFaq`, `LandingFinal` (homepage final conversion section).
Plus `lib/data/landing-content.ts` — per-page editorial content (10 services + 10 hospitals + city generator).

## 4. Exact files modified

- **New:** `components/brand/LandingPage.tsx`, `lib/data/landing-content.ts`
- **Rewritten:** `app/services/[service]/page.tsx`, `app/hospitals/[hospital]/page.tsx`, `app/[city]/page.tsx`
- **Unchanged:** all data/integration files (leads API, consent, GTM, constants, sitemap, robots)

## 5. Pages visually updated

All 28 landing pages: 10 service pages (incl. the 4 new ones), 10 hospital pages, 8 city pages (hero + conversion layout upgraded; local content preserved).

## 6. Hero improvements

- Desktop: balanced 12-col composition — right column (eyebrow + H1 + bold promise line + support paragraph + CallButton + WhatsApp + trust line + numbered benefits ledger), left column (form + human photography as one coherent stack). Verified geometry matches homepage (H1 right col, form left col, image below form).
- Mobile: compact — form appears **immediately after the headline** (homepage pattern), before imagery. At 320×568 the form is at 445px — **above the fold** (previously below).
- Expanded introductions per page: who the service is for, the family's difficulty, what the company provides, how matching works, what action to take.

## 7. Page-specific content improvements

- **4 new services:** full editorial treatment — night-caregiver-style openings (unique per page), 4 hero bullets, 6 benefits, 4-item practical guides (night-shift prep, ward coordination, shift-length choice, Shabbat prep, etc.).
- **6 existing services:** same rich structure with derived, rewritten copy.
- **10 hospitals:** unique intro per hospital, verified facts panel (address/switchboard/type/official website — visually distinguished from company CTAs), 4-item family guide + companion-rule callout, guide paragraphs from city guides.
- **8 city pages:** homepage hero + process + license-trust + FAQ + final conversion; all existing local content (CityArticle, hospitals, neighborhoods, night/hospital sections) preserved.

## 8. Design parity assessment

✅ Same palette, typography, header, image treatment, spacing, CTA styles, trust presentation, sticky mobile bar, lead forms, and section rhythm as the homepage. Every landing page now renders: license banner → header → rich hero (copy + form + photo) → benefits → human trust → scope → process → practical guide → related → license/trust → FAQ → final conversion → footer + mobile bar.

## 9–10. Screenshots

`review/seo-landing-03/`: after-desktop × 7 (nursing, hourly, live-in, weekend, Rambam, Ichilov, Haifa) + after-mobile-390. Before screenshots: `review/seo-landing-02/`.

## 11. Lead conversion checks

Hero form (desktop + mobile variants), contextual callback CTAs (per-section `formType`), phone CTA, WhatsApp CTA, final two-field form, sticky mobile bar — all present on every landing page. Mock submission verified: `/api/leads` returns `WEBHOOK_CONFIG_MISSING` locally — **zero CRM contact**. All integrations untouched (GHL architecture, GTM, Consent Mode, phones, WhatsApp, attribution).

## 12. SEO checks

33-URL sitemap intact; unique titles/descriptions; correct canonicals; exactly one H1 per page; no noindex; FAQPage + BreadcrumbList schema on all pages; invalid routes 404; no keyword stuffing (keywords placed naturally in title/H1/intro/H2s/FAQ); no doorway pages (WP-02 consolidation preserved).

## 13. Build and test results

| Check | Result |
|---|---|
| `next build` | ✅ 40/40 static pages |
| TypeScript | ✅ 0 errors |
| ESLint (scoped) | ✅ 0 new findings (1 pre-existing in untouched `SocialProof.tsx`) |
| Existing tests (`attribution.test.cjs`) | ✅ 7/7 pass |
| All 33 URLs | ✅ 200 |
| Mobile 320/390 (all families) | ✅ 0px overflow, form above fold |
| Desktop 1440 | ✅ Homepage hero geometry matched |
| Mock lead submission | ✅ fails safe, no CRM contact |

## 14. Git

Committed locally on `feature/high-intent-seo-landings` (hash in commit log below). Working tree clean after commit. Nothing pushed/merged/deployed.

## 15. Remaining issues

- `Reviews` block stays hidden until the Founder supplies real reviews (policy: no fake reviews).
- Hospital pages pairwise similarity ~55% — acceptable for entity pages (shared disclaimers); monitor after release.
- Pre-existing `SocialProof.tsx` lint error (untouched, out of scope).

## 16. Local preview links

- Homepage: http://localhost:3222/
- Services: /services/nursing-caregiver · /services/hourly-caregiver · /services/live-in-caregiver · /services/weekend-caregiver (+ 6 existing)
- Hospitals: /hospitals/rambam · /hospitals/ichilov (+ 8 more)
- City: /haifa (+ 7 more)
