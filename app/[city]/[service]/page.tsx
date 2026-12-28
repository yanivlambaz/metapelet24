import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BrandFrame, IncludedExcluded, LocalClose, LocalHero, LocalStory, PlaceList, RelatedLinks } from "@/components/brand/BrandLocal";
import { LICENSE, PROMISES } from "@/components/brand/content";
import { cityHospitalPages, comboStaticParams, getCityServiceCombo } from "@/lib/data/city-service";
import { getCity } from "@/lib/data/cities";
import { getHospital } from "@/lib/data/hospitals";
import { cityScope } from "@/lib/data/service-cro";
import { breadcrumbSchema, cityServiceSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/constants";

type PageProps = {
  params: Promise<{ city: string; service: string }>;
};

export function generateStaticParams() {
  return comboStaticParams();
}

const SERVICE_LABELS: Record<string, string> = {
  "night-caregiver": "מטפלת ללילה",
  "hospital-caregiver": "מטפל לבית חולים",
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city, service } = await params;
  const combo = getCityServiceCombo(city, service);
  if (!combo) return {};

  const title = combo.seoTitle;
  const description = combo.metaDescription;
  const url = `${SITE_URL}/${city}/${service}`;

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

export default async function CityServicePage({ params }: PageProps) {
  const { city: citySlug, service: serviceSlug } = await params;
  const combo = getCityServiceCombo(citySlug, serviceSlug);
  if (!combo) notFound();

  const scope = cityScope(combo.cityName);
  const cityRecord = getCity(citySlug);
  const pageUrl = `${SITE_URL}/${citySlug}/${serviceSlug}`;
  const serviceLabel = SERVICE_LABELS[serviceSlug] ?? "";
  const hospitalLinks = (cityHospitalPages[citySlug] ?? []).map((id) => {
    const hospital = getHospital(id);
    return { href: `/hospitals/${id}`, label: `מטפל ל${hospital.shortName}` };
  });
  const places = serviceSlug === "hospital-caregiver"
    ? (cityRecord?.hospitals ?? []).map((h) => h.name)
    : (cityRecord?.neighborhoods ?? []);

  return (
    <BrandFrame>
      <JsonLd
        data={[
          webPageSchema(combo.h1, combo.metaDescription, pageUrl),
          breadcrumbSchema([
            { name: "דף הבית", url: SITE_URL },
            { name: `מטפלת פרטית ב${combo.cityName}`, url: `${SITE_URL}/${citySlug}` },
            { name: `${serviceLabel} ב${combo.cityName}`, url: pageUrl },
          ]),
          cityServiceSchema(`${serviceLabel} ב${combo.cityName}`, combo.metaDescription, pageUrl, combo.cityName),
          faqSchema(combo.faqs),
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
            <li>
              <Link href={`/${citySlug}`} className="font-semibold text-(--nc-ink) hover:text-(--nc-teal)">
                מטפלת פרטית ב{combo.cityName}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">
              {serviceLabel} ב{combo.cityName}
            </li>
          </ol>
        </nav>
        <LocalHero
          kicker={`${LICENSE.statement} · רישיון ${LICENSE.number}`}
          title={combo.h1}
          lede={combo.lede}
          whatsappMessage={combo.whatsappMessage}
          formType={`combo-${citySlug}-${serviceSlug}`}
          city={combo.cityName}
          careType={combo.careType}
          formTitle={combo.formTitle}
          formDescription="השאירו שם ומספר טלפון, ורכז שירות יחזור אליכם לבדיקת זמינות באזור."
          showPrice
        />
        <section className="bg-white">
          <div className="mx-auto max-w-[820px] px-5 py-8 lg:max-w-[1100px] lg:px-8">
            <IncludedExcluded included={scope.included} excluded={scope.excluded} />
          </div>
        </section>
        <LocalStory
          heading={serviceSlug === "night-caregiver" ? `השגחת לילה ב${combo.cityName} — איך זה עובד` : `ליווי בבית חולים ב${combo.cityName} — איך זה עובד`}
          body={combo.body.join(" ")}
          asideTitle="מה קורה אחרי שמשאירים פרטים"
          aside={[
            { name: "משאירים שם וטלפון", description: "רכז שירות חוזר אליכם — אדם, לא מרכזייה." },
            { name: "מספרים מה קרה", description: `מספרים מה צריך ובאילו שעות — ב${combo.cityName} או בבית החולים.` },
            { name: "מתאמים הגעה", description: `${PROMISES.urgent}, ${PROMISES.urgentQualifier}.` },
          ]}
          formType={`combo-${citySlug}-${serviceSlug}-story`}
          city={combo.cityName}
          careType={combo.careType}
          callbackHeading={combo.formTitle}
          callbackCopy="ספרו בקצרה מה צריך ובאילו שעות, ונחזור אליכם עם האפשרויות המתאימות."
          callbackCta="השאירו פרטים לשיחה חוזרת"
        />
        <PlaceList
          title={serviceSlug === "hospital-caregiver" ? `בתי חולים באזור ${combo.cityName}` : `שכונות שירות ב${combo.cityName}`}
          places={places}
          note={`השירות ניתן בכל ${combo.cityName} והסביבה, לפי הזמינות באזור. בשיחה עם רכז שירות בודקים מה אפשרי.`}
        />
        {hospitalLinks.length > 0 ? (
          <RelatedLinks title={`בתי חולים באזור ${combo.cityName}`} links={hospitalLinks} />
        ) : null}
        <RelatedLinks
          title="עוד בנושא"
          links={[
            { href: `/${citySlug}`, label: `מטפלת פרטית ב${combo.cityName}` },
            { href: `/services/${serviceSlug}`, label: `${serviceLabel} — מידע כללי` },
            serviceSlug === "night-caregiver"
              ? { href: `/${citySlug}/hospital-caregiver`, label: `מטפל לבית חולים ב${combo.cityName}` }
              : { href: `/${citySlug}/night-caregiver`, label: `מטפלת ללילה ב${combo.cityName}` },
            { href: "/services/weekend-caregiver", label: "מטפלת לשבת וחגים" },
          ]}
        />
        <LocalClose
          heading={`שאלות על ${serviceLabel} ב${combo.cityName}`}
          faqs={combo.faqs.map((item) => ({ q: item.question, a: item.answer }))}
          defaultCity={combo.cityName}
          whatsappMessage={combo.whatsappMessage}
          formType={`combo-${citySlug}-${serviceSlug}-final`}
          formTitle={combo.formTitle}
        />
      </main>
    </BrandFrame>
  );
}
