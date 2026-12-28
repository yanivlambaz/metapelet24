import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { BrandFrame, IncludedExcluded, LocalClose, LocalHero, PlaceList, RelatedLinks } from "@/components/brand/BrandLocal";
import { CityArticle, CityBreadcrumb } from "@/components/brand/CityArticle";
import { LICENSE } from "@/components/brand/content";
import { cityScope } from "@/lib/data/service-cro";
import { cityHospitalPages } from "@/lib/data/city-service";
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

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const guide = getCityGuide(slug);
  if (!city || !guide) notFound();

  const scope = cityScope(city.name);
  const pageUrl = `${SITE_URL}/${slug}`;
  const whatsappMessage = guide.whatsappMessage;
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
        <LocalHero
          kicker={`${LICENSE.statement} · רישיון ${LICENSE.number}`}
          title={guide.h1}
          lede={guide.lede}
          whatsappMessage={whatsappMessage}
          formType={`city-${city.slug}`}
          city={city.name}
          formTitle={`מחפשים מטפל או מטפלת ב${city.name}?`}
          formDescription="השאירו שם ומספר טלפון, ורכז שירות יחזור אליכם לבדיקת זמינות באזור."
          buttonLabel="השאירו פרטים ונחזור אליכם"
          showPrice
        />
        <section className="bg-white">
          <div className="mx-auto max-w-[820px] px-5 py-8 lg:max-w-[1100px] lg:px-8">
            <IncludedExcluded included={scope.included} excluded={scope.excluded} />
          </div>
        </section>
        <CityArticle guide={guide} cityName={city.name} />
        <PlaceList
          title={`באילו שכונות ואזורים ב${city.name} ניתן להזמין מטפל?`}
          places={city.neighborhoods}
          note={guide.areasNote}
        />
        <RelatedLinks
          title="עוד על השירות"
          links={[
            { href: "/", label: "למידע נוסף על השירותים שלנו" },
            { href: `/${city.slug}/hospital-caregiver`, label: `מטפל לבית חולים ב${city.name}` },
            { href: `/${city.slug}/night-caregiver`, label: `מטפלת ללילה ב${city.name}` },
            { href: "/services/hospital-caregiver", label: "מטפל לבית חולים" },
            { href: "/services/night-caregiver", label: "השגחה בלילה" },
            { href: "/services/elderly", label: "טיפול בקשישים" },
          ]}
        />
        {cityHospitalLinks.length > 0 ? (
          <RelatedLinks title={`בתי חולים באזור ${city.name}`} links={cityHospitalLinks} />
        ) : null}
        <LocalClose
          heading={`שאלות על מטפלת פרטית ב${city.name}`}
          faqs={guide.faqs.map((item) => ({ q: item.question, a: item.answer }))}
          defaultCity={city.name}
          whatsappMessage={whatsappMessage}
          formType={`city-${city.slug}-final`}
          formTitle={`מחפשים מטפל או מטפלת ב${city.name}?`}
        />
      </main>
    </BrandFrame>
  );
}
