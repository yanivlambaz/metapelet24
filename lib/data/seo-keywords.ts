/**
 * WP-SEO-LANDING-01 - high-intent search-term map (56 terms).
 *
 * Single source of truth for the SEO landing-page expansion.
 * Every term maps to exactly one target URL with an explicit action:
 * - "existing"  - page already targets this term (verified copy/metadata).
 * - "enhanced"  - existing page extended in this task (copy/FAQ/links).
 * - "new"       - dedicated landing page created in this task.
 *
 * Keep this file in sync with the coverage report under review/seo-landing-01/.
 */

export type KeywordAction = "existing" | "enhanced" | "new" | "consolidated";

export type KeywordCluster =
  | "national-service"
  | "city"
  | "city-night"
  | "city-hospital"
  | "hospital"
  | "situational"
  | "pricing";

export type KeywordEntry = {
  id: number;
  term: string;
  cluster: KeywordCluster;
  target: string;
  action: KeywordAction;
  note: string;
};

export const KEYWORD_MAP: KeywordEntry[] = [
  // ── Cluster 1: national service terms (14) ─────────────────────────────
  { id: 1, term: "מטפלת פרטית", cluster: "national-service", target: "/", action: "existing", note: "Homepage - primary national term, existing H1 and metadata." },
  { id: 2, term: "מטפלת ללילה", cluster: "national-service", target: "/services/night-caregiver", action: "existing", note: "Dedicated service page." },
  { id: 3, term: "מטפל לבית חולים", cluster: "national-service", target: "/services/hospital-caregiver", action: "existing", note: "Dedicated service page." },
  { id: 4, term: "מטפל אחרי ניתוח", cluster: "national-service", target: "/services/post-surgery", action: "existing", note: "Dedicated service page." },
  { id: 5, term: "מטפל לדמנציה", cluster: "national-service", target: "/services/dementia", action: "existing", note: "Dedicated service page." },
  { id: 6, term: "מטפל לקשיש", cluster: "national-service", target: "/services/elderly", action: "existing", note: "Dedicated service page." },
  { id: 7, term: "מטפל מחליף", cluster: "national-service", target: "/services/substitute-caregiver", action: "existing", note: "Dedicated service page." },
  { id: 8, term: "מטפלת סיעודית", cluster: "national-service", target: "/services/nursing-caregiver", action: "new", note: "High-volume national term with no dedicated page." },
  { id: 9, term: "מטפלת לשעות", cluster: "national-service", target: "/services/hourly-caregiver", action: "new", note: "Hourly caregiver intent - distinct conversion path." },
  { id: 10, term: "מטפלת 24/7", cluster: "national-service", target: "/services/live-in-caregiver", action: "new", note: "Live-in / full-presence intent." },
  { id: 11, term: "מטפלת לשבת וחגים", cluster: "national-service", target: "/services/weekend-caregiver", action: "new", note: "Shabbat/holiday coverage - recurring seasonal need." },
  { id: 12, term: "מטפלת לאחר אשפוז", cluster: "national-service", target: "/services/post-surgery", action: "enhanced", note: "Added after-hospitalization FAQ and copy variant." },
  { id: 13, term: "מחיר מטפלת פרטית", cluster: "national-service", target: "/services/night-caregiver", action: "enhanced", note: "Transparent pricing FAQ (PRICE_FROM_TEXT) across service pages." },
  { id: 14, term: "מטפלת ישראלית דוברת עברית", cluster: "national-service", target: "/", action: "existing", note: "Homepage core differentiator." },

  // ── Cluster 2: city terms (8) ──────────────────────────────────────────
  { id: 15, term: "מטפלת פרטית בתל אביב", cluster: "city", target: "/tel-aviv", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 16, term: "מטפלת פרטית בירושלים", cluster: "city", target: "/jerusalem", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 17, term: "מטפלת פרטית בחיפה", cluster: "city", target: "/haifa", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 18, term: "מטפלת פרטית בפתח תקווה", cluster: "city", target: "/petah-tikva", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 19, term: "מטפלת פרטית בראשון לציון", cluster: "city", target: "/rishon-lezion", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 20, term: "מטפלת פרטית בבאר שבע", cluster: "city", target: "/beer-sheva", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 21, term: "מטפלת פרטית בנתניה", cluster: "city", target: "/netanya", action: "enhanced", note: "Existing city page + new combo links." },
  { id: 22, term: "מטפלת פרטית באשדוד", cluster: "city", target: "/ashdod", action: "enhanced", note: "Existing city page + new combo links." },

  // ── Cluster 3: night caregiver × city (8) - consolidated into city pages ──
  { id: 23, term: "מטפלת ללילה בתל אביב", cluster: "city-night", target: "/tel-aviv#night-care", action: "consolidated", note: "Dedicated page was 60-66% similar to siblings (doorway risk); targeting moved to a night-care section on the strong city page." },
  { id: 24, term: "מטפלת ללילה בירושלים", cluster: "city-night", target: "/jerusalem#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },
  { id: 25, term: "מטפלת ללילה בחיפה", cluster: "city-night", target: "/haifa#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },
  { id: 26, term: "מטפלת ללילה בפתח תקווה", cluster: "city-night", target: "/petah-tikva#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },
  { id: 27, term: "מטפלת ללילה בראשון לציון", cluster: "city-night", target: "/rishon-lezion#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },
  { id: 28, term: "מטפלת ללילה בבאר שבע", cluster: "city-night", target: "/beer-sheva#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },
  { id: 29, term: "מטפלת ללילה בנתניה", cluster: "city-night", target: "/netanya#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },
  { id: 30, term: "מטפלת ללילה באשדוד", cluster: "city-night", target: "/ashdod#night-care", action: "consolidated", note: "Consolidated into city page night-care section (QA WP-02)." },

  // ── Cluster 4: hospital caregiver × city (8) - consolidated into city pages ──
  { id: 31, term: "מטפל לבית חולים בתל אביב", cluster: "city-hospital", target: "/tel-aviv#hospital-care", action: "consolidated", note: "Dedicated page was 63-68% similar to siblings (doorway risk); targeting moved to a hospital-care section on the strong city page." },
  { id: 32, term: "מטפל לבית חולים בירושלים", cluster: "city-hospital", target: "/jerusalem#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },
  { id: 33, term: "מטפל לבית חולים בחיפה", cluster: "city-hospital", target: "/haifa#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },
  { id: 34, term: "מטפל לבית חולים בפתח תקווה", cluster: "city-hospital", target: "/petah-tikva#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },
  { id: 35, term: "מטפל לבית חולים בראשון לציון", cluster: "city-hospital", target: "/rishon-lezion#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },
  { id: 36, term: "מטפל לבית חולים בבאר שבע", cluster: "city-hospital", target: "/beer-sheva#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },
  { id: 37, term: "מטפל לבית חולים בנתניה", cluster: "city-hospital", target: "/netanya#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },
  { id: 38, term: "מטפל לבית חולים באשדוד", cluster: "city-hospital", target: "/ashdod#hospital-care", action: "consolidated", note: "Consolidated into city page hospital-care section (QA WP-02)." },

  // ── Cluster 5: hospital-specific terms (10) ────────────────────────────
  { id: 39, term: "מטפל לאיכילוב", cluster: "hospital", target: "/hospitals/ichilov", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 40, term: "מטפל לשיבא תל השומר", cluster: "hospital", target: "/hospitals/sheba", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 41, term: "מטפל לוולפסון", cluster: "hospital", target: "/hospitals/wolfson", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 42, term: "מטפל להדסה עין כרם", cluster: "hospital", target: "/hospitals/hadassah-ein-kerem", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 43, term: "מטפל לשערי צדק", cluster: "hospital", target: "/hospitals/shaare-zedek", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 44, term: "מטפל לרמב\"ם", cluster: "hospital", target: "/hospitals/rambam", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 45, term: "מטפל לבילינסון", cluster: "hospital", target: "/hospitals/beilinson", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 46, term: "מטפל לקפלן", cluster: "hospital", target: "/hospitals/kaplan", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 47, term: "מטפל לסורוקה", cluster: "hospital", target: "/hospitals/soroka", action: "new", note: "Hospital page built on verified hospital data." },
  { id: 48, term: "מטפל לאסותא אשדוד", cluster: "hospital", target: "/hospitals/assuta-ashdod", action: "new", note: "Hospital page built on verified hospital data." },

  // ── Cluster 6: situational long-tail (8) ───────────────────────────────
  { id: 49, term: "מטפלת לאמא / מטפלת לאבא", cluster: "situational", target: "/services/elderly", action: "enhanced", note: "Added parent-focused FAQ." },
  { id: 50, term: "מטפל אחרי שבר בצוואר הירך", cluster: "situational", target: "/services/post-surgery", action: "enhanced", note: "Added hip-fracture recovery FAQ." },
  { id: 51, term: "מטפלת לחולת אלצהיימר", cluster: "situational", target: "/services/dementia", action: "enhanced", note: "Added Alzheimer-specific FAQ." },
  { id: 52, term: "השגחה בלילה בבית חולים", cluster: "situational", target: "/services/night-caregiver", action: "enhanced", note: "Added night-in-hospital FAQ + combo links." },
  { id: 53, term: "מטפלת סיעודית לקשיש", cluster: "situational", target: "/services/nursing-caregiver", action: "new", note: "Covered by new nursing-caregiver page." },
  { id: 54, term: "מטפלת לכמה שעות בבית", cluster: "situational", target: "/services/hourly-caregiver", action: "new", note: "Covered by new hourly-caregiver page." },
  { id: 55, term: "מטפל מחליף לעובדת זרה", cluster: "situational", target: "/services/substitute-caregiver", action: "enhanced", note: "Added foreign-worker replacement FAQ." },
  { id: 56, term: "מטפל ליום אחד", cluster: "situational", target: "/services/substitute-caregiver", action: "existing", note: "Existing FAQ covers single-day replacement." },

  // ── Cluster 7: pricing terms (WP-SEO-PRICING-01) ──────────────────────
  { id: 57, term: "עלות מטפלת סיעודית", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "Dedicated general pricing page - primary keyword." },
  { id: 58, term: "כמה עולה מטפל סיעודי פרטי", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "General pricing page." },
  { id: 59, term: "מטפלת פרטית מחיר לשעה", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "General pricing page." },
  { id: 60, term: "מחיר מטפלת סיעודית ישראלית", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "General pricing page." },
  { id: 61, term: "מטפל סיעודי לפי שעות מחיר", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "General pricing page." },
  { id: 62, term: "עלות מטפלת לקשיש", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "General pricing page." },
  { id: 63, term: "טיפול סיעודי פרטי מחיר", cluster: "pricing", target: "/prices/caregiver", action: "new", note: "General pricing page." },
  { id: 64, term: "מטפלת לילה מחיר", cluster: "pricing", target: "/prices/night-caregiver", action: "new", note: "Dedicated night pricing page - primary keyword." },
  { id: 65, term: "כמה עולה מטפלת לילה", cluster: "pricing", target: "/prices/night-caregiver", action: "new", note: "Night pricing page." },
  { id: 66, term: "עלות השגחת לילה", cluster: "pricing", target: "/prices/night-caregiver", action: "new", note: "Night pricing page." },
  { id: 67, term: "מטפלת לילה למבוגר מחיר", cluster: "pricing", target: "/prices/night-caregiver", action: "new", note: "Night pricing page." },
  { id: 68, term: "מטפלת לילה לקשיש", cluster: "pricing", target: "/prices/night-caregiver", action: "new", note: "Night pricing page." },
  { id: 69, term: "מטפלת לילה בבית", cluster: "pricing", target: "/prices/night-caregiver", action: "new", note: "Night pricing page." },
  { id: 70, term: "השגחה פרטית בבית חולים מחיר", cluster: "pricing", target: "/prices/hospital-caregiver", action: "new", note: "Dedicated hospital pricing page - primary keyword." },
  { id: 71, term: "כמה עולה השגחה פרטית בבית חולים", cluster: "pricing", target: "/prices/hospital-caregiver", action: "new", note: "Hospital pricing page." },
  { id: 72, term: "מטפלת לילה בבית חולים מחיר", cluster: "pricing", target: "/prices/hospital-caregiver", action: "new", note: "Hospital pricing page." },
  { id: 73, term: "מטפל פרטי לבית חולים מחיר", cluster: "pricing", target: "/prices/hospital-caregiver", action: "new", note: "Hospital pricing page." },
  { id: 74, term: "עלות מלווה בבית חולים", cluster: "pricing", target: "/prices/hospital-caregiver", action: "new", note: "Hospital pricing page." },
  { id: 75, term: "השגחה פרטית למאושפז", cluster: "pricing", target: "/prices/hospital-caregiver", action: "new", note: "Hospital pricing page." },
];

export const KEYWORD_COUNT = KEYWORD_MAP.length;

export function keywordStats() {
  const byAction = { existing: 0, enhanced: 0, new: 0, consolidated: 0 } as Record<KeywordAction, number>;
  for (const entry of KEYWORD_MAP) byAction[entry.action] += 1;
  return { total: KEYWORD_MAP.length, ...byAction };
}
