import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BrandFrame, IncludedExcluded, LocalClose, LocalHero, LocalStory, RelatedLinks, RuledFacts } from "@/components/brand/BrandLocal";
import { LICENSE, PROMISES } from "@/components/brand/content";
import { HOSPITAL_COMPANION_RULE, HOSPITAL_GUIDE_STEPS, getCityGuide } from "@/lib/data/city-guides";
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
          webPageSchema(page.h1, page.metaDescription, pageUrl),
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
          <ol className="mx-auto flex max-w-[820px] flex-wrap items-center gap-2 px-5 py-3 text-[13px] text-(--nc-muted) lg:max-w-[1100px] lg:px-8">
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
        <LocalHero
          kicker={`${LICENSE.statement} · רישיון ${LICENSE.number}`}
          title={page.h1}
          lede={page.lede}
          whatsappMessage={page.whatsappMessage}
          formType={`hospital-${id}`}
          city={record.city}
          careType={page.careType}
          formTitle={page.formTitle}
          formDescription="השאירו שם ומספר טלפון, ורכז שירות יחזור אליכם לבדיקת זמינות באזור."
          showPrice
        />
        <section className="bg-white">
          <div className="mx-auto max-w-[820px] px-5 py-8 lg:max-w-[1100px] lg:px-8">
            <IncludedExcluded included={HOSPITAL_SCOPE.included} excluded={HOSPITAL_SCOPE.excluded} />
          </div>
        </section>
        <section className="bg-white">
          <div className="mx-auto max-w-[820px] px-5 py-8 lg:max-w-[1100px] lg:px-8">
            <h2 className="text-[22px] font-bold">{record.name} — פרטים למשפחות</h2>
            <div className="mt-3">
              <RuledFacts
                items={[
                  { title: "כתובת", line: `${record.address}. הפרטים אומתו מול מקורות רשמיים.` },
                  ...(record.phoneDisplay ? [{ title: "מרכזיית בית החולים", line: `${record.phoneDisplay} — לבירורי מחלקה כדאי להתקשר ישירות לבית החולים.` }] : []),
                  { title: "סוג בית חולים", line: record.summary },
                ]}
              />
            </div>
          </div>
        </section>
        <LocalStory
          heading={`ליווי פרטי ב${record.shortName} — איך זה עובד`}
          body={[...guideParagraphs, ...page.body].join(" ")}
          asideTitle="לפני שמזמינים מטפל לבית חולים"
          aside={HOSPITAL_GUIDE_STEPS.slice(0, 4).map((step, index) => ({
            name: `${index + 1}. ${step.split(":")[0]}`,
            description: step.split(":").slice(1).join(":").trim(),
          }))}
          formType={`hospital-${id}-story`}
          city={record.city}
          careType={page.careType}
          callbackHeading={page.formTitle}
          callbackCopy="ספרו באיזו מחלקה ובאילו שעות צריך מישהו, ונחזור אליכם עם האפשרויות."
          callbackCta="השאירו פרטים לשיחה חוזרת"
        />
        <section className="bg-(--nc-stone)">
          <div className="mx-auto max-w-[820px] px-5 py-10 lg:max-w-[1100px] lg:px-8 lg:py-14">
            <h2 className="text-[24px] font-bold lg:text-[32px]">חשוב לדעת על מלווה פרטי בבית חולים</h2>
            <p className="mt-4 text-[16.5px] leading-[1.75] text-(--nc-ink)/90 lg:text-[18px]">{HOSPITAL_COMPANION_RULE}</p>
          </div>
        </section>
        <RelatedLinks
          title="עוד בנושא"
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
        />
        <RelatedLinks title="בתי חולים נוספים" links={otherHospitals} />
        <LocalClose
          heading={`שאלות על מטפל ל${record.shortName}`}
          faqs={page.faqs.map((item) => ({ q: item.question, a: item.answer }))}
          defaultCity={record.city}
          whatsappMessage={page.whatsappMessage}
          formType={`hospital-${id}-final`}
          formTitle={page.formTitle}
        />
      </main>
    </BrandFrame>
  );
}
