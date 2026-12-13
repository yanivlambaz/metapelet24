/**
 * Verified hospital facts for city pages.
 *
 * Addresses for the public hospitals come from the Ministry of Health
 * institution-licensing registry, as republished on 24 September 2026:
 * https://www.netunim.co.il/briut/marpaot
 *
 * Switchboard phones were verified on 13-14 December 2026 against official
 * hospital sites or Ministry of Health / government pages. Where a number
 * could not be independently verified it is left empty and the UI hides it.
 *
 * Do not add a hospital without a source. Do not describe a partnership.
 */

export type HospitalType = "general" | "private" | "geriatric" | "children";

export type HospitalRecord = {
  id: string;
  name: string;
  /** Short name for inline CTAs. */
  shortName: string;
  city: string;
  address: string;
  /** Digits only, used in the tel: link. Empty when unverified. */
  phone: string;
  /** Formatted number shown to visitors. Empty when unverified. */
  phoneDisplay: string;
  officialWebsite: string;
  type: HospitalType;
  summary: string;
  /** Page used to verify the phone number, when different from the site. */
  phoneSource?: string;
  verifiedSources: readonly string[];
  lastVerified: "2026-12-13";
};

const REGISTRY = "https://www.netunim.co.il/briut/marpaot";
const VERIFIED = "2026-12-13" as const;

type HospitalInput = Omit<HospitalRecord, "lastVerified" | "verifiedSources"> & {
  sources?: readonly string[];
};

function hospital(record: HospitalInput): HospitalRecord {
  const { sources, ...rest } = record;
  return {
    ...rest,
    lastVerified: VERIFIED,
    verifiedSources: sources ?? [REGISTRY, record.officialWebsite],
  };
}

export const hospitals: Record<string, HospitalRecord> = {
  ichilov: hospital({
    id: "ichilov",
    name: "המרכז הרפואי תל אביב ע\"ש סוראסקי (איכילוב)",
    shortName: "איכילוב",
    city: "תל אביב-יפו",
    address: "ויצמן 6, תל אביב-יפו",
    phone: "036974444",
    phoneDisplay: "03-697-4444",
    phoneSource: "https://www.tasmc.org.il/service-info/service-info/essential-phone-numbers/",
    officialWebsite: "https://www.tasmc.org.il/",
    type: "general",
    summary: "בית חולים כללי בתל אביב-יפו.",
  }),
  "assuta-ramat-hahayal": hospital({
    id: "assuta-ramat-hahayal",
    name: "אסותא רמת החייל",
    shortName: "אסותא רמת החייל",
    city: "תל אביב-יפו",
    address: "הברזל 20, רמת החייל, תל אביב-יפו",
    phone: "037644444",
    phoneDisplay: "03-764-4444",
    officialWebsite: "https://www.assuta.co.il/",
    type: "private",
    summary: "בית חולים פרטי בתל אביב, לא המיון הציבורי העירוני.",
  }),
  sheba: hospital({
    id: "sheba",
    name: "המרכז הרפואי שיבא, תל השומר",
    shortName: "שיבא",
    city: "רמת גן",
    address: "תל השומר, רמת גן",
    phone: "035305000",
    phoneDisplay: "03-530-5000",
    phoneSource: "https://eng.sheba.co.il/60064",
    officialWebsite: "https://www.sheba.co.il/",
    type: "general",
    summary: "מרכז רפואי ממשלתי ברמת גן, לא בתחום העיר תל אביב.",
  }),
  wolfson: hospital({
    id: "wolfson",
    name: "המרכז הרפואי וולפסון",
    shortName: "וולפסון",
    city: "חולון",
    address: "הלוחמים 62, חולון",
    phone: "035028778",
    phoneDisplay: "03-502-8778",
    officialWebsite: "https://www.wolfson.org.il/",
    type: "general",
    summary: "בית חולים כללי ממשלתי בחולון.",
  }),
  "hadassah-ein-kerem": hospital({
    id: "hadassah-ein-kerem",
    name: "המרכז הרפואי הדסה עין כרם",
    shortName: "הדסה עין כרם",
    city: "ירושלים",
    address: "קלמן יעקב מן, עין כרם, ירושלים",
    phone: "026777111",
    phoneDisplay: "02-677-7111",
    phoneSource: "https://he.hadassah.org.il/patient-information/contact-us/",
    officialWebsite: "https://www.hadassah.org.il/",
    type: "general",
    summary: "בית חולים כללי של הדסה בירושלים.",
  }),
  "hadassah-scopus": hospital({
    id: "hadassah-scopus",
    name: "המרכז הרפואי הדסה הר הצופים",
    shortName: "הדסה הר הצופים",
    city: "ירושלים",
    address: "הר הצופים, ירושלים",
    phone: "026777111",
    phoneDisplay: "02-677-7111",
    phoneSource: "https://he.hadassah.org.il/patient-information/contact-us/",
    officialWebsite: "https://www.hadassah.org.il/",
    type: "general",
    summary: "בית חולים כללי של הדסה במזרח ירושלים. קמפוס נפרד מעין כרם.",
  }),
  "shaare-zedek": hospital({
    id: "shaare-zedek",
    name: "המרכז הרפואי שערי צדק",
    shortName: "שערי צדק",
    city: "ירושלים",
    address: "שמואל בייט 12, ירושלים",
    phone: "026666666",
    phoneDisplay: "02-666-6666",
    phoneSource: "https://www.szmc.org.il/contact/",
    officialWebsite: "https://www.szmc.org.il/",
    type: "general",
    summary: "בית חולים כללי בירושלים.",
  }),
  herzog: hospital({
    id: "herzog",
    name: "המרכז הרפואי הרצוג",
    shortName: "הרצוג",
    city: "ירושלים",
    address: "גבעת שאול 96, ירושלים",
    phone: "025316875",
    phoneDisplay: "02-531-6875",
    phoneSource: "https://www.herzoghospital.org/contact-us/",
    officialWebsite: "https://www.herzoghospital.org/he/",
    type: "geriatric",
    summary: "מרכז רפואי בגבעת שאול. אינו בית החולים הכללי עם המיון העירוני.",
    sources: ["https://www.herzoghospital.org/directions-parking/", "https://www.herzoghospital.org/he/"],
  }),
  rambam: hospital({
    id: "rambam",
    name: "המרכז הרפואי רמב\"ם",
    shortName: "רמב\"ם",
    city: "חיפה",
    address: "העלייה השנייה 8, חיפה",
    phone: "047772222",
    phoneDisplay: "04-777-2222",
    phoneSource: "https://www.rambam.org.il/",
    officialWebsite: "https://www.rambam.org.il/",
    type: "general",
    summary: "בית חולים כללי ממשלתי בחיפה.",
  }),
  carmel: hospital({
    id: "carmel",
    name: "בית החולים כרמל",
    shortName: "כרמל",
    city: "חיפה",
    address: "מיכל 7, אחוזה, חיפה",
    phone: "048250211",
    phoneDisplay: "04-825-0211",
    phoneSource: "https://hospitals.clalit.co.il/carmel/he/Pages/default.aspx",
    officialWebsite: "https://hospitals.clalit.co.il/carmel/",
    type: "general",
    summary: "בית חולים כללי של כללית בחיפה.",
  }),
  "bnai-zion": hospital({
    id: "bnai-zion",
    name: "המרכז הרפואי בני ציון",
    shortName: "בני ציון",
    city: "חיפה",
    address: "שדרות אליהו גולומב 47, חיפה",
    phone: "048359359",
    phoneDisplay: "04-835-9359",
    phoneSource: "https://www.gov.il/he/departments/b-zion-health-center/govil-landing-page",
    officialWebsite: "https://www.b-zion.org.il/",
    type: "general",
    summary: "בית חולים כללי בחיפה.",
  }),
  beilinson: hospital({
    id: "beilinson",
    name: "המרכז הרפואי רבין, קמפוס בילינסון",
    shortName: "בילינסון",
    city: "פתח תקווה",
    address: "ז'בוטינסקי 39, פתח תקווה",
    phone: "039377377",
    phoneDisplay: "03-937-7377",
    phoneSource: "https://hospitals.clalit.co.il/rabin/he/Pages/default.aspx",
    officialWebsite: "https://hospitals.clalit.co.il/rabin/",
    type: "general",
    summary: "בית חולים כללי של כללית בפתח תקווה.",
  }),
  hasharon: hospital({
    id: "hasharon",
    name: "המרכז הרפואי רבין, קמפוס השרון (גולדה)",
    shortName: "קמפוס השרון",
    city: "פתח תקווה",
    address: "קרן קימת לישראל 7, פתח תקווה",
    phone: "039372372",
    phoneDisplay: "03-937-2372",
    phoneSource: "https://hospitals.clalit.co.il/rabin/he/Pages/default.aspx",
    officialWebsite: "https://hospitals.clalit.co.il/rabin/",
    type: "general",
    summary: "קמפוס שני של רבין בפתח תקווה. השם גולדה הוא השם הוותיק של הקמפוס.",
  }),
  schneider: hospital({
    id: "schneider",
    name: "מרכז שניידר לרפואת ילדים",
    shortName: "שניידר",
    city: "פתח תקווה",
    address: "קפלן 14, פתח תקווה",
    phone: "039253253",
    phoneDisplay: "03-925-3253",
    phoneSource: "https://www.schneider.org.il/?ArticleID=4&CategoryID=77&SourceID=77",
    officialWebsite: "https://www.schneider.org.il/",
    type: "children",
    summary: "בית חולים לילדים בפתח תקווה. השירות בעמוד הזה אינו טיפול ילדים.",
  }),
  kaplan: hospital({
    id: "kaplan",
    name: "בית החולים קפלן",
    shortName: "קפלן",
    city: "רחובות",
    address: "דרך פסטרנק, רחובות",
    phone: "089441211",
    phoneDisplay: "08-944-1211",
    phoneSource: "https://hospitals.clalit.co.il/kaplan/he/Pages/default.aspx",
    officialWebsite: "https://hospitals.clalit.co.il/kaplan/",
    type: "general",
    summary: "בית חולים כללי של כללית ברחובות, לא בראשון לציון.",
  }),
  shamir: hospital({
    id: "shamir",
    name: "המרכז הרפואי שמיר (אסף הרופא)",
    shortName: "שמיר (אסף הרופא)",
    city: "באר יעקב",
    address: "באר יעקב",
    phone: "089779999",
    phoneDisplay: "08-977-9999",
    phoneSource: "https://www.shamir.org/about/information/phones/",
    officialWebsite: "https://www.shamir.org/",
    type: "general",
    summary: "בית חולים כללי ממשלתי בבאר יעקב. אסף הרופא הוא השם הקודם.",
  }),
  laniado: hospital({
    id: "laniado",
    name: "בית החולים לניאדו",
    shortName: "לניאדו",
    city: "נתניה",
    address: "דברי חיים 16, נתניה",
    phone: "098604666",
    phoneDisplay: "09-860-4666",
    phoneSource: "https://www.laniado.org.il/en/contact/",
    officialWebsite: "https://www.laniado.org.il/",
    type: "general",
    summary: "בית חולים כללי בנתניה.",
  }),
  meir: hospital({
    id: "meir",
    name: "המרכז הרפואי מאיר",
    shortName: "מאיר",
    city: "כפר סבא",
    address: "טשרניחובסקי 59, כפר סבא",
    phone: "097472555",
    phoneDisplay: "09-747-2555",
    phoneSource: "https://hospitals.clalit.co.il/meir/he/Pages/default.aspx",
    officialWebsite: "https://hospitals.clalit.co.il/meir/",
    type: "general",
    summary: "בית חולים כללי של כללית בכפר סבא, לא בנתניה.",
  }),
  "hillel-yaffe": hospital({
    id: "hillel-yaffe",
    name: "המרכז הרפואי הלל יפה",
    shortName: "הלל יפה",
    city: "חדרה",
    address: "חדרה",
    phone: "047744304",
    phoneDisplay: "04-774-4304",
    phoneSource: "https://hymc.org.il/?ArticleID=10&CategoryID=20&SourceID=20",
    officialWebsite: "https://hymc.org.il/",
    type: "general",
    summary: "בית חולים כללי ממשלתי בחדרה.",
  }),
  "assuta-ashdod": hospital({
    id: "assuta-ashdod",
    name: "בית החולים אסותא אשדוד",
    shortName: "אסותא אשדוד",
    city: "אשדוד",
    address: "הרפואה 7, אשדוד",
    phone: "083004100",
    phoneDisplay: "08-300-4100",
    phoneSource: "https://www.assutaashdod.co.il/en/?catid=%7B1d97a7c5-85de-4048-a454-b25b02de8b80%7D",
    officialWebsite: "https://www.assutaashdod.co.il/",
    type: "general",
    summary: "בית החולים הכללי באשדוד.",
    sources: ["https://www.assutaashdod.co.il/", REGISTRY],
  }),
  barzilai: hospital({
    id: "barzilai",
    name: "המרכז הרפואי ברזילי",
    shortName: "ברזילי",
    city: "אשקלון",
    address: "ההסתדרות 2, אשקלון",
    phone: "086745555",
    phoneDisplay: "08-674-5555",
    phoneSource: "https://www.barzilaimc.org.il/",
    officialWebsite: "https://www.barzilaimc.org.il/",
    type: "general",
    summary: "בית חולים כללי ממשלתי באשקלון, לא באשדוד.",
  }),
  soroka: hospital({
    id: "soroka",
    name: "המרכז הרפואי סורוקה",
    shortName: "סורוקה",
    city: "באר שבע",
    address: "שדרות יצחק רגר 151, באר שבע",
    phone: "086400111",
    phoneDisplay: "08-640-0111",
    phoneSource: "https://hospitals.clalit.co.il/soroka/he/Pages/default.aspx",
    officialWebsite: "https://hospitals.clalit.co.il/soroka/",
    type: "general",
    summary: "בית החולים הכללי של כללית בבאר שבע.",
  }),
};

export function getHospital(id: string): HospitalRecord {
  const hospitalRecord = hospitals[id];
  if (!hospitalRecord) throw new Error(`Unknown hospital: ${id}`);
  return hospitalRecord;
}
