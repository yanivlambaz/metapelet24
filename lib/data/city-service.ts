/**
 * WP-SEO-LANDING-01 — city × service landing pages.
 *
 * High-intent combos: night caregiver and hospital caregiver in each of the
 * eight service cities. Content is composed from the verified city data
 * (neighborhoods, hospitals, FAQs) so every page stays factually grounded.
 * Honest-availability language is mandatory — never promise a specific
 * caregiver before a service-coordinator conversation.
 */

import { cities, type CityData } from "./cities";
import type { FAQItem } from "./faq";

export const COMBO_SERVICE_SLUGS = ["night-caregiver", "hospital-caregiver"] as const;
export type ComboServiceSlug = (typeof COMBO_SERVICE_SLUGS)[number];

export type CityServiceCombo = {
  citySlug: string;
  cityName: string;
  serviceSlug: ComboServiceSlug;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  formTitle: string;
  careType: string;
  body: string[];
  faqs: FAQItem[];
  whatsappMessage: string;
};

const hospitalNames = (city: CityData) => city.hospitals.map((h) => h.name).join(", ");
const firstNeighborhoods = (city: CityData) => {
  const list = city.neighborhoods.slice(0, 3);
  return list.join(", ");
};

function nightFaqs(city: CityData): FAQItem[] {
  const fromCity = city.faqs.filter((f) => f.question.includes("לילה"));
  const base: FAQItem[] = [
    {
      question: `כמה עולה מטפלת ללילה ב${city.name}?`,
      answer: "המחיר נע בין 90 ל-100 ₪ לשעה, בהתאם לסוג הטיפול, לשעות ולאזור. הצעת מחיר מדויקת בטלפון, לפני כל התחייבות.",
    },
    {
      question: `האם אפשר לקבל מטפלת לילה ב${city.name} רק ללילה אחד?`,
      answer: "כן. אפשר לבקש השגחה ללילה אחד, לסוף שבוע או לרצף — לפי הצורך והזמינות באזור.",
    },
    {
      question: "מה מטפלת הלילה עושה בפועל?",
      answer:
        "השגחה צמודה בשעות הלילה, עזרה בקימה ובהליכה לשירותים, והתערבות מהירה אם משהו משתנה. המטפלת מזכירה תרופות בלבד ואינה נותנת אותן.",
    },
  ];
  return [...fromCity, ...base].slice(0, 5);
}

function hospitalFaqs(city: CityData): FAQItem[] {
  const fromCity = city.faqs.filter(
    (f) => f.question.includes("בית חולים") || city.hospitals.some((h) => f.question.includes(h.name.split(" ")[0]))
  );
  const base: FAQItem[] = [
    {
      question: `כמה עולה מטפל לבית חולים ב${city.name}?`,
      answer: "המחיר נע בין 90 ל-100 ₪ לשעה, בהתאם לסוג הטיפול, לשעות ולאזור. הצעת מחיר מדויקת בטלפון, לפני כל התחייבות.",
    },
    {
      question: "האם המטפל הוא חלק מהצוות של בית החולים?",
      answer:
        "לא. מטפל פרטי אינו אח ואינו רופא, ואין לנו הסכם עם בית החולים. הוא יושב ליד בן המשפחה, מסייע בפעולות שהמחלקה מתירה, ונותן תזכורת לתרופות בלבד. את כללי המחלקה בודקים מראש.",
    },
    {
      question: "אפשר לבקש מטפל לבית חולים גם בלילה?",
      answer: "כן, אם המחלקה מתירה נוכחות מלווה פרטי בלילה ויש מטפל זמין באזור. בשיחה בודקים מה אפשרי.",
    },
  ];
  return [...fromCity, ...base].slice(0, 5);
}

function nightCombo(city: CityData): CityServiceCombo {
  const name = city.name;
  return {
    citySlug: city.slug,
    cityName: name,
    serviceSlug: "night-caregiver",
    seoTitle: `מטפלת ללילה ב${name} | השגחת לילה בבית ובבית חולים`,
    metaDescription: `מחפשים מטפלת ללילה ב${name}? מטפלות לילה ישראליות להשגחה בבית ובבתי החולים באזור (${hospitalNames(city)}). השאירו פרטים — רכז שירות יחזור אליכם.`,
    h1: `מטפלת ללילה ב${name} — השגחה בשעות הלילה`,
    lede: `צריכים מישהו שיהיה ער ליד יקירכם בלילה? מטפלות לילה ישראליות, דוברות עברית — בבית ובבתי החולים באזור ${name}. השאירו שם וטלפון, ורכז שירות יבדוק זמינות.`,
    formTitle: `מחפשים מטפלת לילה ב${name}?`,
    careType: `מטפלת לילה ב${name}`,
    body: [
      `לילות הם השעות שבהן המשפחה הכי פחות יכולה להיות שם. ב${name} — בשכונות כמו ${firstNeighborhoods(city)} ובסביבתן — משפחות רבות מתאמות מטפלת לילה כשההורה קם בלילה, מתבלבל, נוטה ליפול או זקוק לעזרה בהליכה לשירותים. השגחת לילה נותנת למשפחה לישון, ולהורה — מישהו לידו בכל רגע.`,
      `מטפלת הלילה יושבת ליד ההורה בבית או בבית החולים, לפי מה שסוכם. היא מסייעת בקימה ובהתניידות, משגיחה על נפילות ומצבי חירום, ומזכירה תרופות בלבד — בלי לתת אותן. אין טיפול רפואי. אפשר לתאם לילה אחד, סוף שבוע, או רצף של לילות, לפי הזמינות באזור.`,
      `גם בבתי החולים באזור — ${hospitalNames(city)} — אפשר לתאם השגחת לילה, אם המחלקה מתירה נוכחות מלווה פרטי. במקרים דחופים מתאמים הגעה בתוך עד 5 שעות, בהתאם לזמינות מטפלים באזור. בשיחה עם רכז שירות בודקים מה אפשרי — בלי הבטחות מראש.`,
    ],
    faqs: nightFaqs(city),
    whatsappMessage: `שלום, אני מחפש/ת מטפלת ללילה ב${name}`,
  };
}

function hospitalCombo(city: CityData): CityServiceCombo {
  const name = city.name;
  return {
    citySlug: city.slug,
    cityName: name,
    serviceSlug: "hospital-caregiver",
    seoTitle: `מטפל לבית חולים ב${name} | ליווי והשגחה פרטית`,
    metaDescription: `מחפשים מטפל לבית חולים ב${name}? מטפלים ישראלים להשגחה וליווי ב${hospitalNames(city)} — ביום ובלילה, לפי זמינות. השאירו פרטים לשיחה עם רכז שירות.`,
    h1: `מטפל לבית חולים ב${name} — ליווי והשגחה פרטית`,
    lede: `יקירכם מאושפז ואין מי שיישאר ליד המיטה? מטפלים ישראלים לבתי החולים באזור ${name} — השגחה, עזרה באכילה וליווי לבדיקות, לפי כללי המחלקה והזמינות.`,
    formTitle: `צריכים מטפל לבית חולים ב${name}?`,
    careType: `מטפל לבית חולים ב${name}`,
    body: [
      `כשבן משפחה מאושפז ב${name} — ב${hospitalNames(city)} — היום במחלקה ארוך, ולא תמיד יש מי שיישאר ליד המיטה. מטפל פרטי לבית חולים יושב ליד המטופל, מסייע באכילה ובשתייה לפי מה שהמחלקה מתירה, מלווה לבדיקות, ומעביר למשפחה עדכונים. זה ליווי והשגחה — לא טיפול רפואי.`,
      `חשוב לדעת: מטפל פרטי אינו חלק מהצוות של בית החולים, ואין לנו הסכם עם בית החולים. לפני שמתאמים הגעה בודקים עם המחלקה שמלווה פרטי מורשה להיכנס, ומה מותר לו לעשות. המטפל נותן תזכורת לתרופות בלבד, ואינו נותן אותן.`,
      `אפשר לתאם נוכחות ביום, בלילה או בשעות מסוימות — לפי הצורך והזמינות באזור ${name}. במקרים דחופים מתאמים הגעה בתוך עד 5 שעות, בהתאם לזמינות. בשיחה עם רכז שירות מספרים באיזה בית חולים, באיזו מחלקה ובאילו שעות צריך מישהו — ובודקים מי פנוי.`,
    ],
    faqs: hospitalFaqs(city),
    whatsappMessage: `שלום, אני מחפש/ת מטפל לבית חולים ב${name}`,
  };
}

const comboBuilders: Record<ComboServiceSlug, (city: CityData) => CityServiceCombo> = {
  "night-caregiver": nightCombo,
  "hospital-caregiver": hospitalCombo,
};

export const cityServiceCombos: CityServiceCombo[] = Object.values(cities).flatMap((city) =>
  COMBO_SERVICE_SLUGS.map((serviceSlug) => comboBuilders[serviceSlug](city))
);

export function getCityServiceCombo(citySlug: string, serviceSlug: string): CityServiceCombo | undefined {
  return cityServiceCombos.find((combo) => combo.citySlug === citySlug && combo.serviceSlug === serviceSlug);
}

export function comboStaticParams() {
  return cityServiceCombos.map((combo) => ({ city: combo.citySlug, service: combo.serviceSlug }));
}

/** Hospital landing pages that relate to a given city (for internal links). */
export const cityHospitalPages: Record<string, string[]> = {
  "tel-aviv": ["ichilov", "sheba", "wolfson"],
  jerusalem: ["hadassah-ein-kerem", "shaare-zedek"],
  haifa: ["rambam"],
  "petah-tikva": ["beilinson"],
  "rishon-lezion": ["kaplan"],
  "beer-sheva": ["soroka"],
  netanya: [],
  ashdod: ["assuta-ashdod"],
};
