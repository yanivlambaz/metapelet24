import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BrandFrame, IncludedExcluded, PlaceList, RelatedLinks } from "@/components/brand/BrandLocal";
import { ContextualCallback } from "@/components/brand/ContextualCallback";
import { CityArticle, CityBreadcrumb } from "@/components/brand/CityArticle";
import { Reviews } from "@/components/brand/Reviews";
import { LICENSE, PROMISES } from "@/components/brand/content";
import {
  LandingFinal,
  LandingFaq,
  LandingHero,
  LandingLicenseTrust,
  LandingProcess,
} from "@/components/brand/LandingPage";
import { cityLanding } from "@/lib/data/landing-content";
import { cityScope } from "@/lib/data/service-cro";
import { cityHospitalPages } from "@/lib/data/hospital-pages";
import { getHospital } from "@/lib/data/hospitals";
import { getCityGuide } from "@/lib/data/city-guides";
import { citySlugs, getCity } from "@/lib/data/cities";
import { breadcrumbSchema, cityServiceSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/constants";

type PageProps = {
  params: Promise<{ city: string }>;
};

export function generateStaticParams() {
  return citySlugs.map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  const guide = getCityGuide(slug);
  if (!city || !guide) return {};

  const title = guide.seoTitle;
  const description = guide.metaDescription;
  const url = `${SITE_URL}/${slug}`;

  return {
    title: { absolute: `${title} – המרכז הארצי` },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${title} – המרכז הארצי`,
      description,
      locale: "he_IL",
      url,
    },
  };
}

const SECTION = "mx-auto max-w-[1240px] px-5 lg:px-8";

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const guide = getCityGuide(slug);
  if (!city || !guide) notFound();

  const scope = cityScope(city.name);
  const pageUrl = `${SITE_URL}/${slug}`;
  const whatsappMessage = guide.whatsappMessage;
  const hospitalNames = city.hospitals.map((h) => h.name).join(", ");
  const landing = cityLanding({ name: city.name, hospitals: city.hospitals, neighborhoods: city.neighborhoods });
  const cityHospitalLinks = (cityHospitalPages[slug] ?? []).map((id) => {
    const hospital = getHospital(id);
    return { href: `/hospitals/${id}`, label: `מטפל ל${hospital.shortName}` };
  });

  return (
    <BrandFrame>
      <JsonLd
        data={[
          webPageSchema(guide.h1, guide.metaDescription, pageUrl),
          breadcrumbSchema([
            { name: "דף הבית", url: SITE_URL },
            { name: `מטפלת פרטית ב${city.name}`, url: pageUrl },
          ]),
          cityServiceSchema(`מטפלת פרטית ב${city.name}`, guide.metaDescription, pageUrl, city.name),
          faqSchema(guide.faqs),
        ]}
      />
      <main>
        <CityBreadcrumb cityName={city.name} />

        <LandingHero
          eyebrow={landing.eyebrow}
          title={guide.h1}
          lede={landing.lede}
          support={landing.support}
          bullets={landing.bullets}
          formType={`city-${city.slug}`}
          city={city.name}
          formTitle={`מחפשים מטפל או מטפלת ב${city.name}?`}
          formDescription="השאירו שם ומספר טלפון, ורכז שירות יחזור אליכם לבדיקת זמינות באזור."
          mobileFormCopy="השאירו שם ומספר - רכז שירות יבדוק זמינות באזור."
          buttonLabel="השאירו פרטים ונחזור אליכם"
          showPrice
          whatsappMessage={whatsappMessage}
        />

        <Reviews />

        <section className="bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 text-[13px] font-semibold text-(--nc-teal)">
                <span className="h-px w-8 bg-current opacity-50" />
                מה כולל השירות
              </p>
              <h2 className="mt-3 text-[25px] font-bold leading-tight lg:text-[38px]">מה כן - ומה לא</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">
                שקיפות מלאה לפני שמתחייבים - מה נעשה ב{city.name}, ומה נשאר בידי אנשי מקצוע רפואיים.
              </p>
            </div>
            <div className="mt-6 lg:col-span-8 lg:mt-0">
              <IncludedExcluded included={scope.included} excluded={scope.excluded} />
            </div>
          </div>
        </section>

        <CityArticle guide={guide} cityName={city.name} />
        <PlaceList
          title={`באילו שכונות ואזורים ב${city.name} ניתן להזמין מטפל?`}
          places={city.neighborhoods}
          note={guide.areasNote}
        />

        {/* Consolidated targeting: מטפלת ללילה ב{city} */}
        <section id="night-care" className="scroll-mt-24 border-t border-(--nc-line) bg-white">
          <div className={`${SECTION} py-10 lg:py-14`}>
            <h2 className="text-[24px] font-bold lg:text-[32px]">מטפלת ללילה ב{city.name}</h2>
            <div className="mt-4 space-y-4 text-[16.5px] leading-[1.75] text-(--nc-ink)/90 lg:text-[18px]">
              <p>
                בלילות שבהם אף אחד מהבית לא יכול להישאר ליד ההורה, אפשר לתאם מטפלת לילה ישראלית ב{city.name} - בבית או
                בבית החולים. מטפלת הלילה משגיחה, מסייעת בקימה ובהליכה לשירותים, ומזכירה תרופות בלבד - בלי מתן התרופה.
                אפשר לתאם לילה אחד, סוף שבוע או רצף של לילות, לפי הזמינות באזור.
              </p>
              <p>
                גם באשפוז - ב{hospitalNames} - אפשר לתאם השגחת לילה, אם המחלקה מתירה נוכחות מלווה פרטי. את כללי המחלקה
                בודקים מראש, ואת הזמינות בודקים בשיחה עם רכז שירות - בלי הבטחות מראש.{" "}
                <Link href="/services/night-caregiver" className="font-semibold text-(--nc-teal) hover:underline">
                  מידע מלא על השגחת לילה
                </Link>
                .
              </p>
            </div>
            <div className="mt-6">
              <ContextualCallback
                formType={`city-${city.slug}-night`}
                heading={`צריכים מטפלת לילה ב${city.name}?`}
                copy="השאירו שם וטלפון. רכז שירות יבדוק מי זמין ללילות באזור, לפני כל התחייבות."
                cta="בקשו שיחה על השגחת לילה"
                city={city.name}
                careType={`מטפלת לילה ב${city.name}`}
              />
            </div>
          </div>
        </section>

        {/* Consolidated targeting: מטפל לבית חולים ב{city} */}
        <section id="hospital-care" className="scroll-mt-24 border-t border-(--nc-line) bg-(--nc-stone)">
          <div className={`${SECTION} py-10 lg:py-14`}>
            <h2 className="text-[24px] font-bold lg:text-[32px]">מטפל לבית חולים ב{city.name}</h2>
            <div className="mt-4 space-y-4 text-[16.5px] leading-[1.75] text-(--nc-ink)/90 lg:text-[18px]">
              <p>
                כשבן משפחה מאושפז ב{city.name} ובסביבתה, היום במחלקה ארוך - ולא תמיד יש מי שיישאר ליד המיטה. מטפל פרטי
                לבית חולים יושב ליד המטופל, מסייע באכילה ובשתייה לפי מה שהמחלקה מתירה, מלווה לבדיקות ומעדכן את המשפחה.
                מטפל פרטי אינו חלק מהצוות הרפואי, נותן תזכורת לתרופות בלבד, והכניסה תלויה בכללי המחלקה.
              </p>
            </div>
            <ul className="mt-5 border-t border-(--nc-line)">
              {city.hospitals.map((hospital) => (
                <li key={hospital.name} className="border-b border-(--nc-line) py-3">
                  <p className="text-[16px] font-bold">{hospital.name}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-(--nc-muted)">{hospital.description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ContextualCallback
                formType={`city-${city.slug}-hospital`}
                heading={`צריכים מטפל לבית חולים ב${city.name}?`}
                copy={`ספרו באיזה בית חולים ובאילו שעות צריך מישהו - ${PROMISES.human}, ונבדוק זמינות באזור.`}
                cta="בקשו שיחה על ליווי בבית חולים"
                city={city.name}
                careType={`מטפל לבית חולים ב${city.name}`}
              />
            </div>
          </div>
        </section>

        <LandingProcess
          callout={landing.processCallout}
          callbackHeading={`מתלבטים איזה מטפל מתאים ב${city.name}?`}
          callbackCopy="ספרו לנו בקצרה מה אתם צריכים, ונחזור אליכם עם האפשרויות המתאימות."
          callbackCta="השאירו פרטים לשיחה חוזרת"
          formType={`city-${city.slug}-process`}
          city={city.name}
        />

        <RelatedLinks
          title="עוד על השירות"
          links={[
            { href: "/", label: "למידע נוסף על השירותים שלנו" },
            { href: "/services/hospital-caregiver", label: "מטפל לבית חולים" },
            { href: "/services/night-caregiver", label: "השגחה בלילה" },
            { href: "/services/elderly", label: "טיפול בקשישים" },
          ]}
        />
        {cityHospitalLinks.length > 0 ? (
          <RelatedLinks title={`בתי חולים באזור ${city.name}`} links={cityHospitalLinks} />
        ) : null}

        <LandingLicenseTrust
          callbackHeading={`רוצים לבדוק זמינות ב${city.name}?`}
          callbackCopy="רכז שירות יבדוק איתכם מי זמין באזור - זו שיחה אנושית, לא בדיקה אוטומטית."
          callbackCta="בדקו זמינות עם רכז שירות"
          formType={`city-${city.slug}-license`}
        />

        <LandingFaq index="-" label="שאלות" heading={`שאלות על מטפלת פרטית ב${city.name}`} items={guide.faqs.map((f) => ({ q: f.question, a: f.answer }))} />

        <LandingFinal
          formType={`city-${city.slug}-final`}
          formTitle={`מחפשים מטפל או מטפלת ב${city.name}?`}
          city={city.name}
          whatsappMessage={whatsappMessage}
        />
      </main>
    </BrandFrame>
  );
}
