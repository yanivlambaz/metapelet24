import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BrandFrame, RuledFacts } from "@/components/brand/BrandLocal";
import { Reviews } from "@/components/brand/Reviews";
import { LICENSE } from "@/components/brand/content";
import {
  LandingBenefits,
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
import { HOSPITAL_COMPANION_RULE, getCityGuide } from "@/lib/data/city-guides";
import { hospitalLanding, hospitalUnique } from "@/lib/data/landing-content";
import { getHospitalPage, hospitalPageSlugs, hospitalRecordFor } from "@/lib/data/hospital-pages";
import { cities } from "@/lib/data/cities";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/constants";

type PageProps = {
  params: Promise<{ hospital: string }>;
};

export function generateStaticParams() {
  return hospitalPageSlugs.map((hospital) => ({ hospital }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { hospital: id } = await params;
  const page = getHospitalPage(id);
  if (!page) return {};

  const url = `${SITE_URL}/hospitals/${id}`;

  return {
    title: { absolute: `${page.seoTitle}` },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: page.seoTitle,
      description: page.metaDescription,
      locale: "he_IL",
      url,
    },
  };
}

const HOSPITAL_SCOPE = {
  included: [
    "השגחה וישיבה ליד המטופל במחלקה",
    "עזרה באכילה, בשתייה ובהתניידות — לפי מה שהמחלקה מתירה",
    "ליווי לבדיקות בתוך בית החולים",
    "תזכורת לתרופות בלבד, בלי מתן התרופה",
  ],
  excluded: [
    "טיפול רפואי או החלפת הצוות הרפואי",
    "מתן תרופות",
    "הבטחת כניסה בלי אישור המחלקה",
  ],
};

export default async function HospitalPage({ params }: PageProps) {
  const { hospital: id } = await params;
  const page = getHospitalPage(id);
  if (!page) notFound();

  const record = hospitalRecordFor(page);
  const city = cities[page.citySlug];
  const pageUrl = `${SITE_URL}/hospitals/${id}`;
  const unique = hospitalUnique[id];
  if (!unique) notFound();

  const landing = hospitalLanding({
    hospitalName: record.name,
    shortName: record.shortName,
    city: record.city,
    citySlug: page.citySlug,
    region: city?.name ?? record.city,
    uniqueIntro: unique.intro,
    uniqueGuide: unique.guide,
  });

  // Unique, verified paragraphs about this hospital from the city guide (if present).
  const guideBlock = getCityGuide(page.citySlug)?.hospitalBlocks.find((block) => block.hospitalId === id);
  const guideParagraphs = guideBlock?.paragraphs ?? [];

  const otherHospitals = hospitalPageSlugs
    .filter((slug) => slug !== id)
    .map((slug) => {
      const other = getHospitalPage(slug);
      return other ? { href: `/hospitals/${slug}`, label: `מטפל ל${hospitalRecordFor(other).shortName}` } : null;
    })
    .filter((item): item is { href: string; label: string } => item !== null);

  return (
    <BrandFrame>
      <JsonLd
        data={[
          webPageSchema(landing.h1, page.metaDescription, pageUrl),
          breadcrumbSchema([
            { name: "דף הבית", url: SITE_URL },
            ...(city ? [{ name: `מטפלת פרטית ב${city.name}`, url: `${SITE_URL}/${page.citySlug}` }] : []),
            { name: `מטפל ל${record.shortName}`, url: pageUrl },
          ]),
          serviceSchema(`מטפל פרטי ל${record.shortName}`, page.metaDescription, pageUrl),
          faqSchema(page.faqs),
        ]}
      />
      <main>
        <nav aria-label="מיקום בעמוד" className="border-b border-(--nc-line) bg-white">
          <ol className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2 px-5 py-3 text-[13px] text-(--nc-muted) lg:px-8">
            <li>
              <Link href="/" className="font-semibold text-(--nc-ink) hover:text-(--nc-teal)">
                דף הבית
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            {city ? (
              <>
                <li>
                  <Link href={`/${page.citySlug}`} className="font-semibold text-(--nc-ink) hover:text-(--nc-teal)">
                    מטפלת פרטית ב{city.name}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
              </>
            ) : null}
            <li aria-current="page">מטפל ל{record.shortName}</li>
          </ol>
        </nav>

        <LandingHero
          eyebrow={landing.eyebrow}
          title={landing.h1}
          lede={landing.lede}
          support={landing.support}
          bullets={landing.bullets}
          formType={`hospital-${id}`}
          city={record.city}
          careType={page.careType}
          formTitle={page.formTitle}
          formDescription="השאירו שם ומספר טלפון, ורכז שירות יחזור אליכם לבדיקת זמינות באזור."
          mobileFormCopy="השאירו שם ומספר — רכז שירות אנושי יחזור אליכם."
          showPrice
          whatsappMessage={page.whatsappMessage}
        />

        <Reviews />

        {/* Verified hospital facts — visually distinct from company CTAs */}
        <section className="bg-white" aria-label={`פרטי ${record.name}`}>
          <div className="mx-auto max-w-[1240px] px-5 py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 text-[13px] font-semibold text-(--nc-muted)">
                <span className="h-px w-8 bg-current opacity-50" />
                פרטי בית החולים
              </p>
              <h2 className="mt-3 text-[25px] font-bold leading-tight lg:text-[38px]">{record.name}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">
                הפרטים אומתו מול מקורות רשמיים. לבירורי המחלקה כדאי לפנות ישירות לבית החולים — המספר מופיע משמאל.
              </p>
            </div>
            <div className="mt-6 lg:col-span-8 lg:mt-0">
              <RuledFacts
                items={[
                  { title: "כתובת", line: record.address },
                  ...(record.phoneDisplay
                    ? [{ title: "מרכזיית בית החולים", line: `${record.phoneDisplay} — לבירורי מחלקה וכללי כניסה.` }]
                    : []),
                  { title: "סוג מוסד", line: record.summary },
                ]}
              />
              <a
                href={record.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-(--nc-teal) underline decoration-(--nc-teal)/40 underline-offset-4 hover:decoration-(--nc-teal)"
              >
                אתר בית החולים הרשמי
              </a>
            </div>
          </div>
        </section>

        <LandingBenefits
          index="01"
          label="השירות"
          heading={landing.benefitsHeading}
          intro="המטפל אינו חלק מהצוות הרפואי — הוא שם בשביל המטופל והמשפחה."
          items={landing.benefits}
        />

        <LandingHuman
          heading="מאחורי כל פנייה עומד אדם שמקשיב"
          copy={`כשאתם פונים אלינו לגבי ליווי ב${record.shortName}, אתם מדברים עם רכז או רכזת שירות שמבינים את הצורך, בודקים את האפשרויות ומסייעים לכם למצוא פתרון מתאים.`}
          afterCopy="אחרי שליחת הפרטים: רכז חוזר אליכם, שואל באיזו מחלקה המטופל מאושפז ובאילו שעות צריך מישהו — ובודק מי פנוי באזור, בלי התחייבות בשיחה הראשונה."
        />

        <LandingScope index="02" label="מה כולל השירות" heading="מה כן — ומה לא" included={HOSPITAL_SCOPE.included} excluded={HOSPITAL_SCOPE.excluded} />

        <LandingProcess
          callout={landing.processCallout}
          callbackHeading={page.formTitle}
          callbackCopy={`ספרו באיזו מחלקה ב${record.shortName} ובאילו שעות צריך מישהו, ונחזור אליכם עם האפשרויות.`}
          callbackCta="השאירו פרטים לשיחה חוזרת"
          formType={`hospital-${id}-process`}
          city={record.city}
          careType={page.careType}
        />

        <LandingGuide
          index="03"
          label="מדריך למשפחות"
          heading={landing.guideHeading}
          intro={[...landing.guideIntro, ...guideParagraphs]}
          facts={landing.guide}
        >
          <div className="mt-8 border-r-[3px] border-(--nc-teal) bg-(--nc-stone) px-5 py-4 lg:px-6 lg:py-5">
            <p className="text-[14.5px] leading-relaxed text-(--nc-muted) lg:text-[15.5px]">
              <span className="font-semibold text-(--nc-ink)">חשוב לדעת: </span>
              {HOSPITAL_COMPANION_RULE}
            </p>
          </div>
        </LandingGuide>

        <LandingRelated
          index="04"
          label="עוד בנושא"
          heading="קישורים שימושיים"
          links={[
            { href: "/services/hospital-caregiver", label: "מטפל לבית חולים — מידע כללי" },
            ...(city
              ? [
                  { href: `/${page.citySlug}`, label: `מטפלת פרטית ב${city.name}` },
                  { href: `/${page.citySlug}#hospital-care`, label: `מטפל לבית חולים ב${city.name}` },
                ]
              : []),
            { href: "/services/night-caregiver", label: "השגחה בלילה בבית חולים" },
          ]}
          note={`ליווי פרטי זמין גם בבתי חולים נוספים: ${otherHospitals.map((h) => h.label).join(" · ")}.`}
        />

        <LandingLicenseTrust
          callbackHeading={`רוצים לבדוק זמינות ליד המיטה ב${record.shortName}?`}
          callbackCopy="רכז שירות יבדוק איתכם מי זמין באזור — זו שיחה אנושית, לא בדיקה אוטומטית."
          callbackCta="בדקו זמינות עם רכז שירות"
          formType={`hospital-${id}-license`}
        />

        <LandingFaq index="05" label="שאלות" heading={`שאלות על מטפל ל${record.shortName}`} items={page.faqs.map((f) => ({ q: f.question, a: f.answer }))} />

        <LandingFinal
          formType={`hospital-${id}-final`}
          formTitle={page.formTitle}
          city={record.city}
          careType={page.careType}
          whatsappMessage={page.whatsappMessage}
        />
      </main>
    </BrandFrame>
  );
}
