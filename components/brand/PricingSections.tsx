import { IconCheck, IconDocument } from "./icons";
import { ContextualCallback } from "./ContextualCallback";

/**
 * WP-SEO-PRICING-01 - pricing-specific sections.
 *
 * Follows the approved homepage design system (LandingPage.tsx):
 * same palette, typography, section rhythm and conversion architecture.
 */

const SECTION = "mx-auto max-w-[1240px] px-5 lg:px-8";
const H2 = "mt-3 text-[25px] font-bold leading-tight lg:text-[38px]";

/* ---------- Employment framework - the major differentiator ---------- */

export function PricingEmployment({
  intro,
  points,
  formType,
}: {
  intro: string;
  points: { title: string; line: string }[];
  formType: string;
}) {
  return (
    <section id="employment" className="scroll-mt-24 border-y border-(--nc-line) bg-white">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-20`}>
        <div className="lg:col-span-4">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold text-(--nc-teal)">
            <span className="h-px w-6 bg-(--nc-teal)" aria-hidden="true" />
            מה כלול במחיר
          </p>
          <h2 className={H2}>לא רק שכר לשעה - מעטפת העסקה ושירות במקום אחד</h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">{intro}</p>
          <div className="mt-6 border-r-[3px] border-(--nc-teal) bg-(--nc-teal-tint) px-4 py-3.5">
            <p className="text-[15px] font-bold leading-snug">יותר שקט נפשי, פחות התעסקות בהעסקת המטפל</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-(--nc-muted)">
              החברה מספקת מעטפת שירות הכוללת תיאום, טיפול בהתחייבויות החלות עליה בקשר להעסקת המטפל וכיסויים ביטוחיים בהתאם לתנאי
              ההתקשרות. כך ניתן לצמצם את העיסוק הישיר בענייני העסקה ולהתמקד בצרכי המטופל.
            </p>
          </div>
        </div>
        <div className="mt-6 lg:col-span-8 lg:mt-0">
          <ul className="grid gap-5 border-t border-(--nc-line) pt-6 sm:grid-cols-2 lg:gap-x-10">
            {points.map((p) => (
              <li key={p.title} className="flex gap-3">
                <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-(--nc-teal)" stroke={2} />
                <div>
                  <p className="text-[16px] font-semibold lg:text-[17.5px]">{p.title}</p>
                  <p className="mt-0.5 text-[14.5px] leading-relaxed text-(--nc-muted) lg:text-[15.5px]">{p.line}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-[13px] leading-relaxed text-(--nc-muted)">
            <IconDocument className="mt-0.5 h-4 w-4 shrink-0 text-(--nc-muted)" />
            הרכיבים המפורטים כאן הם החלים על החברה בהתאם לתנאי ההתקשרות. היקף הכיסוי הביטוחי, הסדרי ההעסקה והתנאים המדויקים
            מפורטים בהסכם השירות שמוצג לפני ההזמנה.
          </p>
        </div>
      </div>
      <div className={`${SECTION} pb-10 lg:pb-16`}>
        <ContextualCallback
          formType={formType}
          heading="רוצים הצעת מחיר מסודרת?"
          copy="ספרו מה דרוש - ורכז שירות יחזור אליכם עם תעריף שכולל את כל המעטפת."
          cta="קבלו הצעת מחיר מסודרת"
        />
      </div>
    </section>
  );
}

/* ---------- Comparison: direct hiring vs company service ---------- */

export function PricingComparison({
  intro,
  direct,
  viaCompany,
  note,
}: {
  intro: string;
  direct: string[];
  viaCompany: string[];
  note: string;
}) {
  return (
    <section id="comparison" className="scroll-mt-24 bg-(--nc-stone)">
      <div className={`${SECTION} py-10 lg:py-20`}>
        <p className="flex items-center gap-2.5 text-[14px] font-semibold text-(--nc-teal)">
          <span className="h-px w-6 bg-(--nc-teal)" aria-hidden="true" />
          השוואה
        </p>
        <h2 className={`${H2} max-w-3xl`}>מה ההבדל בין העסקת מטפל באופן ישיר להזמנת שירות באמצעות חברה?</h2>
        <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">{intro}</p>

        <div className="mt-7 grid gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-8">
          <div className="border border-(--nc-line) bg-white p-5 lg:p-7">
            <h3 className="text-[19px] font-bold lg:text-[21px]">העסקה ישירה של המטפל</h3>
            <ul className="mt-4 border-t border-(--nc-line)">
              {direct.map((item) => (
                <li key={item.slice(0, 24)} className="border-b border-(--nc-line) py-3 text-[14.5px] leading-relaxed text-(--nc-muted) lg:text-[15.5px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-(--nc-teal)/40 bg-white p-5 lg:p-7">
            <h3 className="text-[19px] font-bold text-(--nc-navy) lg:text-[21px]">הזמנת שירות באמצעות החברה</h3>
            <ul className="mt-4 border-t border-(--nc-line)">
              {viaCompany.map((item) => (
                <li key={item.slice(0, 24)} className="flex gap-2.5 border-b border-(--nc-line) py-3 text-[14.5px] leading-relaxed lg:text-[15.5px]">
                  <IconCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-(--nc-teal)" stroke={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-[13px] leading-relaxed text-(--nc-muted)">{note}</p>
      </div>
    </section>
  );
}
