/**
 * Conversion copy and proof that must stay empty until the Founder supplies real data.
 * Components hide themselves when a value is empty.
 */

/** Default submit label for caregiver callback forms. */
export const FORM_BUTTON_TEXT = "חזרו אליי עם פרטים על מטפל/ת";

export const CALLBACK_PROMISE =
  "נחזור אליכם תוך שעות ספורות. שיבוץ מטפל אפשרי כבר באותו יום.";

/** Second Family form only. No caregiver-placement promise. */
export const SECOND_FAMILY_CALLBACK_LINE = "נחזור אליכם תוך שעות ספורות";

export const PRICE_FROM_TEXT =
  "המחיר נע בין 90 ל-100 ₪ לשעה, בהתאם לסוג הטיפול, לשעות ולאזור. הצעת מחיר מדויקת בטלפון, לפני כל התחייבות.";

/** Example shape: "X משפחות ליווינו השנה". Empty hides the line. */
export const TRUST_STATS = "";

export type ReviewItem = {
  name: string;
  rating: number;
  date: string;
  text: string;
  sourceUrl: string;
};

/** Real reviews only. An empty list hides the Reviews block. Do not add samples. */
export const REVIEWS: ReviewItem[] = [];
