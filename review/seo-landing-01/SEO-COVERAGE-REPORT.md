# WP-SEO-LANDING-01 — SEO Coverage Report

> **⚠️ Superseded by WP-SEO-LANDING-02 (Final QA):** during final review, the 16 city×service
> combo pages were found to be near-duplicates (60–68% similarity) and were **consolidated into
> the city pages**; hospital pages were enriched; pricing accuracy was fixed. The final architecture
> is 14 new pages + enhanced city/service pages, sitemap = 33 URLs.
> See `review/seo-landing-02/FINAL-QA-REPORT.md` for the authoritative final state.

**Branch:** `feature/high-intent-seo-landings` (baseline `47cb6c2`)
**Date:** 2026-12-28
**Status:** Implementation complete — awaiting Founder review. Not merged, not deployed, not pushed.

---

## 1. Executive summary

- **56 high-intent Hebrew search terms** mapped to concrete pages (single source of truth: `lib/data/seo-keywords.ts`).
- **30 new landing pages** created, all reusing the approved homepage visual design and conversion infrastructure (`BrandFrame`, `LocalHero`, `LeadCaptureCard`, `LocalClose`, WhatsApp/call actions, honest-availability copy).
- **8 existing pages enhanced** with long-tail FAQs and internal links; sitewide footer now exposes all 10 services automatically.
- Sitemap grew from 19 to **49 URLs**; every new page ships canonical URL, Open Graph, breadcrumbs (visual + `BreadcrumbList`), `Service`/`WebPage` schema and `FAQPage` schema.
- Production build passes; TypeScript passes; all 49 routes verified locally (200); no new ESLint errors.

## 2. The 56-term keyword map

Full machine-readable map: `lib/data/seo-keywords.ts`. Summary by cluster:

| Cluster | Terms | Coverage |
|---|---|---|
| National service terms | 14 | 7 existing pages, 4 new pages, 3 enhanced |
| City terms (8 cities) | 8 | 8 existing city pages, enhanced with combo + hospital links |
| Night caregiver × city | 8 | 8 new combo pages `/{city}/night-caregiver` |
| Hospital caregiver × city | 8 | 8 new combo pages `/{city}/hospital-caregiver` |
| Hospital-specific | 10 | 10 new pages `/hospitals/{hospital}` |
| Situational long-tail | 8 | 2 new pages cover them, 5 enhanced FAQs, 1 already covered |

Actions: **30 new** · **16 enhanced** · **10 existing** = 56.

### Cluster 1 — national service terms
| # | Term | Target | Action |
|---|---|---|---|
| 1 | מטפלת פרטית | `/` | existing |
| 2 | מטפלת ללילה | `/services/night-caregiver` | existing |
| 3 | מטפל לבית חולים | `/services/hospital-caregiver` | existing |
| 4 | מטפל אחרי ניתוח | `/services/post-surgery` | existing |
| 5 | מטפל לדמנציה | `/services/dementia` | existing |
| 6 | מטפל לקשיש | `/services/elderly` | existing |
| 7 | מטפל מחליף | `/services/substitute-caregiver` | existing |
| 8 | מטפלת סיעודית | `/services/nursing-caregiver` | **new** |
| 9 | מטפלת לשעות | `/services/hourly-caregiver` | **new** |
| 10 | מטפלת 24/7 | `/services/live-in-caregiver` | **new** |
| 11 | מטפלת לשבת וחגים | `/services/weekend-caregiver` | **new** |
| 12 | מטפלת לאחר אשפוז | `/services/post-surgery` | enhanced (FAQ) |
| 13 | מחיר מטפלת פרטית | service pages | enhanced (pricing FAQs) |
| 14 | מטפלת ישראלית דוברת עברית | `/` | existing |

### Cluster 2 — city terms
| # | Term | Target | Action |
|---|---|---|---|
| 15–22 | מטפלת פרטית ב{תל אביב, ירושלים, חיפה, פתח תקווה, ראשון לציון, באר שבע, נתניה, אשדוד} | `/{city}` | enhanced (combo + hospital links) |

### Cluster 3 — night caregiver × city (all new)
| # | Term | Target |
|---|---|
| 23–30 | מטפלת ללילה ב{city} | `/{city}/night-caregiver` |

### Cluster 4 — hospital caregiver × city (all new)
| # | Term | Target |
|---|---|
| 31–38 | מטפל לבית חולים ב{city} | `/{city}/hospital-caregiver` |

### Cluster 5 — hospital-specific (all new)
| # | Term | Target |
|---|---|
| 39 | מטפל לאיכילוב | `/hospitals/ichilov` |
| 40 | מטפל לשיבא תל השומר | `/hospitals/sheba` |
| 41 | מטפל לוולפסון | `/hospitals/wolfson` |
| 42 | מטפל להדסה עין כרם | `/hospitals/hadassah-ein-kerem` |
| 43 | מטפל לשערי צדק | `/hospitals/shaare-zedek` |
| 44 | מטפל לרמב"ם | `/hospitals/rambam` |
| 45 | מטפל לבילינסון | `/hospitals/beilinson` |
| 46 | מטפל לקפלן | `/hospitals/kaplan` |
| 47 | מטפל לסורוקה | `/hospitals/soroka` |
| 48 | מטפל לאסותא אשדוד | `/hospitals/assuta-ashdod` |

### Cluster 6 — situational long-tail
| # | Term | Target | Action |
|---|---|---|---|
| 49 | מטפלת לאמא / מטפלת לאבא | `/services/elderly` | enhanced (FAQ) |
| 50 | מטפל אחרי שבר בצוואר הירך | `/services/post-surgery` | enhanced (FAQ) |
| 51 | מטפלת לחולת אלצהיימר | `/services/dementia` | enhanced (FAQ) |
| 52 | השגחה בלילה בבית חולים | `/services/night-caregiver` | enhanced (FAQ) |
| 53 | מטפלת סיעודית לקשיש | `/services/nursing-caregiver` | new page covers |
| 54 | מטפלת לכמה שעות בבית | `/services/hourly-caregiver` | new page covers |
| 55 | מטפל מחליף לעובדת זרה | `/services/substitute-caregiver` | enhanced (FAQ) |
| 56 | מטפל ליום אחד | `/services/substitute-caregiver` | existing FAQ |

## 3. What was built

### New files
| File | Purpose |
|---|---|
| `lib/data/seo-keywords.ts` | 56-term map — single source of truth |
| `lib/data/city-service.ts` | 16 city×service combo definitions (content composed from verified city data) |
| `lib/data/hospital-pages.ts` | 10 hospital page definitions (facts from verified `hospitals.ts`) |
| `app/[city]/[service]/page.tsx` | Combo route (SSG, 16 pages) |
| `app/hospitals/[hospital]/page.tsx` | Hospital route (SSG, 10 pages) |
| `review/seo-landing-01/*` | This report + screenshots |

### Modified files
| File | Change |
|---|---|
| `lib/data/services.ts` | +4 services: nursing-caregiver, hourly-caregiver, live-in-caregiver, weekend-caregiver |
| `lib/data/service-cro.ts` | +4 CRO entries (included/excluded/extra FAQs); +7 long-tail FAQs on existing services |
| `app/[city]/page.tsx` | Combo links + hospital links sections |
| `components/brand/CityArticle.tsx` | Service links list now includes all 10 services |
| `app/sitemap.ts` | +26 URLs (combos + hospitals); services auto-included |

### Page anatomy (all new pages)
Approved design preserved via existing brand components: license banner → header → breadcrumb → hero with lead form (name + phone only, `formType` attribution per page) → מה כלול / מה לא כלול → body content → contextual callback → area/hospital lists → related links → FAQ → final lead form → license panel → sticky mobile call bar + WhatsApp.

## 4. Content & compliance guardrails

- **No availability promises** — every page keeps the honest language: "לפי הזמינות באזור", "בשיחה בודקים מה אפשרי", "במקרים דחופים עד 5 שעות, בהתאם לזמינות".
- **No medication administration** — medication-reminder-only disclaimer on every new page.
- **No hospital partnership claims** — hospital pages carry the companion-rule disclaimer and department-permission guidance; verified facts (address/phone) come from `lib/data/hospitals.ts` with sources.
- **No fake reviews or stats** — untouched (`REVIEWS`/`TRUST_STATS` remain empty per policy).
- **Pricing** — consistent `PRICE_FROM_TEXT` (90–100 ₪/שעה) everywhere.

## 5. Verification results

| Check | Result |
|---|---|
| Production build (`next build`) | ✅ 56/56 static pages |
| TypeScript | ✅ 0 errors |
| ESLint (app source) | ✅ No new findings (1 pre-existing error in `SocialProof.tsx` unchanged) |
| All 49 URLs (existing + new) | ✅ HTTP 200 locally |
| Invalid combo (e.g. `/haifa/dementia`) | ✅ 404 (only justified combos generated) |
| Canonical / OG / title / H1 | ✅ Verified per page type |
| JSON-LD (WebPage, Service, FAQPage, BreadcrumbList) | ✅ Present on all new pages |
| Sitemap | ✅ 49 URLs incl. all new pages |
| Lead API safety | ✅ Returns `WEBHOOK_CONFIG_MISSING` locally — nothing sent to any CRM (verified by mock test) |
| Screenshots | ✅ 3 page types captured (see below) |

## 6. Screenshots

- `service-nursing-caregiver.png` — new national service page (`/services/nursing-caregiver`)
- `combo-haifa-night-caregiver.png` — new city×service combo (`/haifa/night-caregiver`)
- `hospital-rambam.png` — new hospital page (`/hospitals/rambam`)

## 7. Safety confirmations

- No merge, no push, no deploy — all work is local commits on `feature/high-intent-seo-landings`.
- Production site, Vercel project and `origin/main` untouched.
- `GHL_LEAD_WEBHOOK` remains unset locally; no test leads were submitted to any CRM.
- `.env.local` remains git-ignored; no secrets in tracked files.

## 8. Suggested next steps (for Founder decision)

1. Review the 56-term map in `lib/data/seo-keywords.ts` — swap in your exact keyword-research list if it differs (structure supports any term/target/action).
2. Review new page copy (Hebrew) — especially the 4 new national services and hospital pages.
3. After approval: push branch, open PR, merge to `main` → Vercel auto-deploy.
4. Optional follow-ups: hospital pages for the remaining hospitals (כרמל, בני ציון, מאיר, לניאדו, ברזילי, אסף הרופא), city×service combos for the other 8 services, Search Console submission of the new sitemap.
