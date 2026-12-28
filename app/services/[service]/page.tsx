import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { BrandFrame } from "@/components/brand/BrandLocal";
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
import { SERVICE_CRO } from "@/lib/data/service-cro";
import { serviceLanding } from "@/lib/data/landing-content";
import { cities } from "@/lib/data/cities";
import { getService, serviceSlugs, services } from "@/lib/data/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { PHONE_DISPLAY, SITE_NAME, SITE_URL } from "@/lib/constants";

type PageProps = {
  params: Promise<{ service: string }>;
};

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const title = service.h1;
  const description = `${service.description}. ${LICENSE.statement}. התקשר: ${PHONE_DISPLAY}`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/services/${slug}` },
    openGraph: {
      type: "website",
      title: `${title} | ${SITE_NAME}`,
      description,
      locale: "he_IL",
      url: `${SITE_URL}/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const landing = serviceLanding[slug];
  const cro = SERVICE_CRO[service.slug];
  if (!landing) notFound();

  const pageUrl = `${SITE_URL}/services/${slug}`;
  const others = Object.values(services)
    .filter((item) => item.slug !== service.slug)
    .map((item) => ({ href: `/services/${item.slug}`, label: item.name }));

  // Contextual pricing-page link for the services with a dedicated pricing page.
  const pricingLinkByService: Record<string, { href: string; label: string }> = {
    "nursing-caregiver": { href: "/prices/caregiver", label: "כמה עולה מטפלת סיעודית? עלות ותמחור" },
    "night-caregiver": { href: "/prices/night-caregiver", label: "כמה עולה מטפלת לילה? מחיר ותוספות" },
    "hospital-caregiver": { href: "/prices/hospital-caregiver", label: "כמה עולה השגחה בבית חולים? תמחור" },
  };
  const pricingLink = pricingLinkByService[service.slug];
  const relatedLinks = pricingLink ? [pricingLink, ...others.slice(0, 5)] : others.slice(0, 6);

  // Hourly "from" pricing is only shown for services priced by the hour.
  // Live-in (24/7) and Shabbat/holiday arrangements are quoted per case in a call.
  const hourlyPriced = !["live-in-caregiver", "weekend-caregiver"].includes(service.slug);

  const faqs = [...service.faqs, ...(cro?.extraFaqs || [])];

  return (
    <BrandFrame>
      <JsonLd
        data={[
          serviceSchema(service.name, service.description, pageUrl),
          breadcrumbSchema([
            { name: "דף הבית", url: SITE_URL },
            { name: "שירותים", url: `${SITE_URL}/#services` },
            { name: service.name, url: pageUrl },
          ]),
          faqSchema(faqs),
        ]}
      />
      <main>
        <LandingHero
          eyebrow={landing.eyebrow}
          title={landing.h1}
          lede={landing.lede}
          support={landing.support}
          bullets={landing.bullets}
          formType={`service-${service.slug}`}
          careType={service.careType}
          formTitle={cro?.situationH1 || service.h1}
          formDescription="השאירו שם ומספר טלפון, ורכז שירות יחזור אליכם לבירור הצרכים והתאמת מטפל."
          mobileFormCopy="השאירו שם ומספר - רכז שירות אנושי יחזור אליכם."
          showPrice={hourlyPriced}
          whatsappMessage={`שלום, אני מחפש/ת ${service.name}`}
        />

        <Reviews />

        <LandingBenefits
          index="01"
          label="השירות"
          heading={landing.benefitsHeading}
          intro={landing.benefitsIntro}
          items={landing.benefits}
        />

        <LandingHuman
          heading="מאחורי כל פנייה עומד אדם שמקשיב"
          copy={`כשאתם פונים אלינו בנושא ${service.name}, אתם מדברים עם רכז או רכזת שירות שמבינים את הצורך, בודקים את האפשרויות ומסייעים לכם למצוא פתרון מתאים.`}
          afterCopy="אחרי שליחת הפרטים: רכז חוזר אליכם, שואל מה קרה ואיפה המטופל, ומציע אפשרויות לפי הזמינות באזור - בלי התחייבות בשיחה הראשונה."
        />

        <LandingScope
          index="02"
          label="מה כולל השירות"
          heading="מה כן - ומה לא"
          included={cro?.included ?? []}
          excluded={cro?.excluded ?? []}
        />

        <LandingProcess
          callout={landing.processCallout}
          callbackHeading={cro?.situationH1 || service.h1}
          callbackCopy="ספרו לנו בקצרה מה אתם צריכים, ונחזור אליכם עם האפשרויות המתאימות."
          callbackCta="השאירו פרטים לשיחה חוזרת"
          formType={`service-${service.slug}-process`}
          careType={service.careType}
        />

        <LandingGuide
          index="03"
          label="מדריך קצר"
          heading={landing.guideHeading}
          intro={landing.guideIntro}
          facts={landing.guide}
        />

        <LandingRelated
          index="04"
          label="עוד שירותים"
          heading="שירותים שמשפחות שואלים עליהם"
          links={relatedLinks}
          note={`מתלבטים איזה שירות מתאים? ספרו מה קורה בשיחה עם רכז השירות - ונבנה את זה יחד. השירות זמין בכל הארץ, בין היתר ב${Object.values(cities)
            .slice(0, 4)
            .map((c) => c.name)
            .join(", ")} ועוד.`}
        />

        <LandingLicenseTrust
          callbackHeading="רוצים לבדוק זמינות באזור שלכם?"
          callbackCopy="רכז שירות יבדוק איתכם מי זמין באזור - זו שיחה אנושית, לא בדיקה אוטומטית."
          callbackCta="בדקו זמינות עם רכז שירות"
          formType={`service-${service.slug}-license`}
        />

        <LandingFaq index="05" label="שאלות" heading={`שאלות על ${service.name}`} items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />

        <LandingFinal
          formType={`service-${service.slug}-final`}
          formTitle={cro?.situationH1 || service.h1}
          careType={service.careType}
          whatsappMessage={`שלום, אני מחפש/ת ${service.name}`}
        />
      </main>
    </BrandFrame>
  );
}
