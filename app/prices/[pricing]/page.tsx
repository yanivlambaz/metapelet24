import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { BrandFrame } from "@/components/brand/BrandLocal";
import { Reviews } from "@/components/brand/Reviews";
import {
  LandingFaq,
  LandingFinal,
  LandingGuide,
  LandingHero,
  LandingHuman,
  LandingLicenseTrust,
  LandingProcess,
  LandingRelated,
  LandingScope,
} from "@/components/brand/LandingPage";
import { PricingComparison, PricingEmployment } from "@/components/brand/PricingSections";
import { getPricingPage, pricingSlugs } from "@/lib/data/pricing-pages";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

type PageProps = {
  params: Promise<{ pricing: string }>;
};

export function generateStaticParams() {
  return pricingSlugs.map((pricing) => ({ pricing }));
}

/** Pricing scope - shared commercial framing (surcharge amounts are never published). */
const SCOPE_INCLUDED = [
  "רכיבי עלות ההעסקה החלים על החברה במסגרת ההתקשרות - שכר, זכויות סוציאליות ותשלומי חובה רלוונטיים",
  "תיאום השירות וליווי שוטף של רכז או רכזת שירות",
  "כיסויים ביטוחיים בהתאם לפוליסות ולתנאי ההתקשרות החלים",
  "התאמת מטפל או מטפלת לפי הצורך, וסיוע בהחלפה כשנדרש",
  "הצעת מחיר מסודרת לפני כל התחייבות",
];

const SCOPE_EXCLUDED = [
  "תוספות עבור משמרות לילה, סופי שבוע וחגים - מתומחרות בנפרד, בהתאם לתנאי ההזמנה",
  "טיפול רפואי ומתן תרופות - נשארים בידי המשפחה והצוות הרפואי",
  "אישורים מטעם בית חולים או גורם חיצוני כלשהו",
  "התחייבות לתעריף סופי לפני בירור הצרכים בשיחה",
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pricing: slug } = await params;
  const page = getPricingPage(slug);
  if (!page) return {};

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: `${SITE_URL}/prices/${slug}` },
    openGraph: {
      type: "website",
      title: `${page.seoTitle} | ${SITE_NAME}`,
      description: page.seoDescription,
      locale: "he_IL",
      url: `${SITE_URL}/prices/${slug}`,
    },
  };
}

export default async function PricingPage({ params }: PageProps) {
  const { pricing: slug } = await params;
  const page = getPricingPage(slug);
  if (!page) notFound();

  const pageUrl = `${SITE_URL}/prices/${slug}`;
  const formType = `prices-${slug}`;

  return (
    <BrandFrame>
      <JsonLd
        data={[
          serviceSchema(`תמחור: ${page.serviceName}`, page.seoDescription, pageUrl),
          breadcrumbSchema([
            { name: "דף הבית", url: SITE_URL },
            { name: page.serviceName, url: `${SITE_URL}/services/${page.serviceSlug}` },
            { name: page.h1, url: pageUrl },
          ]),
          faqSchema(page.faqs.map((f) => ({ question: f.question, answer: f.answer }))),
        ]}
      />
      <main>
        <LandingHero
          eyebrow={page.eyebrow}
          title={page.h1}
          lede={page.lede}
          support={page.support}
          bullets={page.bullets}
          formType={formType}
          formTitle={page.formTitle}
          formDescription={page.formDescription}
          mobileFormCopy={page.mobileFormCopy}
          buttonLabel={page.buttonLabel}
          whatsappMessage={page.whatsappMessage}
        />

        <Reviews />

        {/* Detailed pricing explanation - factors and surcharge categories */}
        <LandingGuide
          index="01"
          label="מבנה התמחור"
          heading={page.factorsHeading}
          intro={page.factorsIntro}
          facts={page.factors}
        />

        {/* Major differentiator - employment framework included in the price */}
        <PricingEmployment intro={page.employmentIntro} points={page.employmentPoints} formType={`${formType}-employment`} />

        {/* Included / excluded breakdown */}
        <LandingScope
          index="02"
          label="מה כלול"
          heading="מה כלול במחיר - ומה לא"
          included={SCOPE_INCLUDED}
          excluded={SCOPE_EXCLUDED}
        />

        {/* Direct hiring vs company service */}
        <PricingComparison intro={page.comparisonIntro} direct={page.directHiring} viaCompany={page.viaCompany} note={page.comparisonNote} />

        <LandingHuman
          heading="מאחורי כל פנייה עומד אדם שמקשיב"
          copy={`כששואלים כמה עולה ${page.serviceName}, עונה לכם רכז או רכזת שירות שמבינים את הצורך - לא מחשבון מחירון. אחרי בירור קצר של הצרכים, אתם מקבלים הצעה מסודרת שמשקפת את המקרה שלכם.`}
          afterCopy="אחרי שליחת הפרטים: רכז חוזר אליכם, שואל מה קרה ומה נדרש, וחוזר עם הצעת מחיר - בלי התחייבות בשיחה הראשונה."
        />

        <LandingProcess
          callout="וגם בנושאי תמחור - רכז השירות עונה ומסייע"
          callbackHeading="רוצים לבדוק את עלות המשמרת?"
          callbackCopy="ספרו מה נדרש - ורכז שירות יחזור אליכם עם תעריף מסודר."
          callbackCta="בדקו את עלות המשמרת"
          formType={`${formType}-process`}
        />

        <LandingRelated
          index="03"
          label="עוד בנושא"
          heading={page.relatedHeading}
          links={page.relatedLinks}
          note={page.relatedNote}
        />

        <LandingLicenseTrust
          callbackHeading="רוצים לדבר עם רכז שירות על התעריף?"
          callbackCopy="שאלות על מחירים, תוספות או היקף השירות - כולן מתבררות בשיחה אחת קצרה."
          callbackCta="דברו עם רכז שירות על התעריף"
          formType={`${formType}-license`}
        />

        <LandingFaq index="04" label="שאלות" heading={page.faqHeading} items={page.faqs.map((f) => ({ q: f.question, a: f.answer }))} />

        <LandingFinal
          formType={`${formType}-final`}
          formTitle="השאירו מספר - ונחזור אליכם עם הצעת מחיר"
          whatsappMessage={page.whatsappMessage}
        />
      </main>
    </BrandFrame>
  );
}
