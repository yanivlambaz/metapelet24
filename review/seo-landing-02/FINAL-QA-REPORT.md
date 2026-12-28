# WP-SEO-LANDING-02 — Final Quality & Conversion Review

**Branch:** `feature/high-intent-seo-landings` (on top of WP-01 commit `a7faf8b`)
**Date:** 2026-12-28
**Status:** QA complete with corrections implemented. Not merged, not deployed, not pushed.

---

## 1. Executive summary

The QA found **one material issue**: the 16 city×service combo pages were 60–68% similar to each other — a textbook doorway-page pattern. Per the review criteria ("do not rely on changing only city name… consolidate rather than publish thin pages"), **all 16 combo pages were consolidated into the 8 existing city pages** as anchored, content-rich sections. The 10 hospital pages and 4 national service pages were **retained and enriched**. Commercial-accuracy fixes were applied to pricing on non-hourly arrangements. All technical, conversion, mobile and SEO checks now pass.

**Final architecture: 14 new landing pages (was 30) + 8 enhanced city pages + 10 enhanced existing service pages.**

## 2. All 30 original URLs — final disposition

### Approved as-is (4)
| URL | Notes |
|---|---|
| `/services/nursing-caregiver` | Unique hand-written copy; 34% max sibling similarity |
| `/services/hourly-caregiver` | Unique hand-written copy |
| `/services/live-in-caregiver` | Unique copy; pricing fixed in QA (see §6) |
| `/services/weekend-caregiver` | Unique copy; pricing fixed in QA (see §6) |

### Improved during QA (10)
| URL | Improvement |
|---|---|
| `/hospitals/ichilov` | +2 unique verified guide paragraphs; record-driven FAQs (address, city, phone) |
| `/hospitals/sheba` | Same enrichment |
| `/hospitals/wolfson` | Same enrichment |
| `/hospitals/hadassah-ein-kerem` | Same enrichment + campus-separation FAQ |
| `/hospitals/shaare-zedek` | Same enrichment |
| `/hospitals/rambam` | Same enrichment |
| `/hospitals/beilinson` | Same enrichment |
| `/hospitals/kaplan` | Same enrichment |
| `/hospitals/soroka` | Same enrichment |
| `/hospitals/assuta-ashdod` | Same enrichment |

### Consolidated — removed as standalone pages (16)
| Removed URL | New target |
|---|---|
| `/{city}/night-caregiver` × 8 cities | `/{city}#night-care` — dedicated H2 section on the city page |
| `/{city}/hospital-caregiver` × 8 cities | `/{city}#hospital-care` — dedicated H2 section + hospital list on the city page |

All 16 terms remain fully mapped in `lib/data/seo-keywords.ts` (action: `consolidated`). The removed routes return **404** (verified).

## 3. Duplicate-content findings (quantitative)

6-gram shingle Jaccard similarity, page text with shared chrome stripped:

| Family | Before QA | After QA | Verdict |
|---|---|---|---|
| Night combos (8) | 60–66% pairwise | — | ❌ Doorway risk → consolidated |
| Hospital combos (8) | 63–68% pairwise | — | ❌ Doorway risk → consolidated |
| Hospital pages (10) | 50–64% pairwise | **max 55.6%** | ✅ Retained: unique verified facts (address/phone/type), 2 unique guide paragraphs each, record-driven FAQs; remaining overlap is shared disclaimers (companion rule) and UI structure — standard for entity pages |
| New services (4) | 34–37% | 34% | ✅ Unique copy |
| City pages (8) | — | **max 36.6%**, 1,514–2,061 words | ✅ Strong, now with night + hospital sections |

**Cannibalization check:** city pages target "מטפלת פרטית ב{city}" (page-level) while night/hospital terms are targeted via distinct H2 sections on the same page — no competing URLs for the same query. Hospital pages target hospital names only; service pages target service terms only; footer/cross-links use consistent anchors.

## 4. Commercial accuracy findings & fixes

| Finding | Fix |
|---|---|
| Live-in (24/7) page showed the 90–100 ₪/hour price line under the hero form | `showPrice` now false for `live-in-caregiver` and `weekend-caregiver`; hourly "from" price only shown on hourly-priced services |
| Live-in price FAQ quoted the hourly range | Replaced with: pricing set per-case in a conversation (scope, nights, area, home conditions), quote before any commitment |
| Weekend/Shabbat price FAQ quoted the hourly range | Replaced with per-case pricing language |
| Hourly page FAQ implied "no minimum hours" | Reworded: minimum set in the coordinator conversation, per service/area |
| Hospital page price FAQ | Clarified: *day* supervision is hourly (90–100 ₪/שעה); exact quote by phone |
| 24/7 availability claims | Page explicitly conditions live-in on home conditions (sleeping arrangements), caregiver rest, and coordinator assessment — no unconditional promises |
| Medical/medication disclaimers | Preserved everywhere: medication-reminder-only, no medical treatment, no hospital partnership, department-permission checks |

## 5. Homepage design parity

All retained new pages are built from the same brand components as the homepage (`BrandFrame`, `LocalHero`, `LeadCaptureCard`, `LocalClose`, `MobileCallBar`): identical license banner, header, typography (Heebo), color system, two-field form (name + phone), price/trust lines, WhatsApp + phone CTAs, sticky mobile bar, footer. Verified visually at 1440px desktop for all three families — see screenshots (§7). The 320px form position on new pages (604–627px) matches the pre-existing production service-page pattern (570px) — no regression.

## 6. Conversion-path verification

Per page (all three families): hero lead form ✅, name+phone fields ✅, contextual callback CTA (modal) ✅, phone CTA ✅, WhatsApp CTA ✅, final lead capture ✅, sticky mobile bar ✅. `formType` attribution per page (`service-*`, `hospital-*`, `city-*`, `city-*-night`, `city-*-hospital`) — all plain strings, compatible with the existing `/api/leads` API (validated server-side, defaults to "unknown").

**Mock submission test (no CRM contact):** filled the hero form with test data and submitted → request reached `/api/leads` → graceful error shown (`WEBHOOK_CONFIG_MISSING`, since `GHL_LEAD_WEBHOOK` is intentionally unset locally) → form remained usable. Zero requests to any external CRM.

## 7. Mobile & desktop quality

- **Overflow:** 0px horizontal overflow at **320, 360, 390, 412, 430px** on all families (measured `scrollWidth` vs `clientWidth`).
- **Above-the-fold form:** visible at 390×844 (484px < 844px viewport) on all families; at the legacy 320×568 the form sits ~36px below fold — identical to the existing production service pages, compensated by the sticky CTA bar.
- **Cookie banner:** shows once, then persists; "העדפות עוגיות" button available in footer. ✅
- **Screenshots:** `desktop-homepage-baseline.png`, `desktop-service-nursing.png`, `desktop-hospital-rambam.png`, `desktop-city-haifa.png`, `qa-mobile-service-390.png` (this folder).

## 8. Internal linking, sitemap, canonicals, schema

- **Sitemap: 33 URLs** (1 home + 8 cities + 10 services + 10 hospitals + 1 mishpacha-shniya + 3 legal). Every URL returns 200; no combo URLs remain.
- **Canonicals:** unique and correct on all 33 pages.
- **Titles & meta descriptions:** all unique (programmatic check across all pages).
- **JSON-LD:** WebPage/Service + FAQPage on all pages; BreadcrumbList on all pages — including a fix adding it to the service-page template (pre-existing gap on all 10 service pages).
- **404s:** verified for `/haifa/night-caregiver`, `/haifa/dementia`, `/hospitals/unknown`, `/services/fake`, `/not-a-city`.
- **Link economy:** homepage unchanged (6 situations, city grid); footer auto-lists 10 services; city pages link to their hospitals + relevant services; hospital pages cross-link hospitals + city + service. No excessive link blocks added to the homepage.

## 9. Build & test results

| Check | Result |
|---|---|
| `next build` | ✅ 40/40 static pages |
| TypeScript | ✅ 0 errors |
| ESLint (app source) | ✅ 0 new findings (1 pre-existing error in untouched `SocialProof.tsx`) |
| All 33 URLs | ✅ 200 |
| Invalid routes | ✅ 404 |
| Lead API (mock) | ✅ fails safe, no CRM contact |

## 10. Exact files changed in this QA (vs WP-01 commit)

**Modified:** `app/[city]/page.tsx` (consolidated night/hospital sections), `app/hospitals/[hospital]/page.tsx` (guide paragraphs, links), `app/services/[service]/page.tsx` (conditional pricing, form titles, breadcrumb schema), `app/sitemap.ts` (33 URLs), `lib/data/seo-keywords.ts` (consolidated actions), `lib/data/hospital-pages.ts` (record-driven FAQs, city mapping), `lib/data/services.ts` (pricing accuracy), `lib/data/service-cro.ts` (minimum-hours FAQ)
**Deleted:** `app/[city]/[service]/page.tsx`, `lib/data/city-service.ts`
**Added:** `review/seo-landing-02/*` (this report + 5 screenshots)

## 11. Final release recommendation

**Release-ready after Founder approval of two decisions:**
1. **Consolidation** — confirm acceptance of 14 new pages (not 30), with the 16 city×service terms targeted via city-page sections. This is the professionally safer SEO architecture.
2. **Pricing language** — confirm the per-case pricing wording for live-in/weekend arrangements.

After approval: push branch → PR → merge → Vercel deploy → submit `sitemap.xml` in Search Console. Recommended follow-up: monitor Search Console for the hospital pages' indexing and the city-page section rankings after 2–4 weeks.
