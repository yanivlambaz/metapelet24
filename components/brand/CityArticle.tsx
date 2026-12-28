import Link from "next/link";
import { HOSPITAL_COMPANION_RULE, HOSPITAL_GUIDE_STEPS, type CityGuide, type HospitalRelation } from "@/lib/data/city-guides";
import { getHospital } from "@/lib/data/hospitals";
import { CallButton, TrackedPhoneLink, WhatsAppLink } from "./actions";
import { ContextualCallback } from "./ContextualCallback";

const SECTION = "mx-auto max-w-[820px] px-5 lg:max-w-[1100px] lg:px-8";

const RELATION_LABEL: Record<HospitalRelation, string> = {
  "in-city": "בית חולים בעיר",
  nearby: "בית חולים בעיר סמוכה",
  regional: "בית חולים באזור, לא בתחום העיר",
};

const SERVICE_LINKS = [
  { href: "/services/hospital-caregiver", label: "מטפל לבית חולים" },
  { href: "/services/night-caregiver", label: "מטפלת ללילה" },
  { href: "/services/post-surgery", label: "מטפל אחרי ניתוח וליווי אחרי אשפוז" },
  { href: "/services/elderly", label: "טיפול בקשישים" },
  { href: "/services/nursing-caregiver", label: "מטפלת סיעודית" },
  { href: "/services/hourly-caregiver", label: "מטפלת לשעות" },
  { href: "/services/live-in-caregiver", label: "מטפלת 24/7 לשהות מלאה" },
  { href: "/services/weekend-caregiver", label: "מטפלת לשבת וחגים" },
  { href: "/services/substitute-caregiver", label: "מטפל מחליף" },
];

function Paragraphs({ text }: { text: string[] }) {
  return (
    <div className="space-y-4 text-[16.5px] leading-[1.75] text-(--nc-ink)/90">
      {text.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
    </div>
  );
}

function HospitalFacts({ hospitalId }: { hospitalId: string }) {
  const hospital = getHospital(hospitalId);
  return (
    <div className="mt-4 border border-(--nc-line) bg-white px-4 py-3.5">
      <p className="text-[12.5px] font-semibold text-(--nc-muted)">פרטי התקשרות של בית החולים (לא שלנו)</p>
      <ul className="mt-2 space-y-1.5 text-[14.5px] leading-relaxed">
        <li>
          מיקום: {hospital.city} · {hospital.address}
        </li>
        {hospital.phoneDisplay ? (
          <li>
            מרכזיית בית החולים:{" "}
            <TrackedPhoneLink
              href={`tel:${hospital.phone}`}
              clickLocation="city-hospital-phone"
              phoneNumber={hospital.phoneDisplay}
              className="font-semibold text-(--nc-ink) underline decoration-(--nc-line) underline-offset-2"
            >
              {hospital.phoneDisplay}
            </TrackedPhoneLink>
          </li>
        ) : null}
        <li>
          <a
            href={hospital.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-(--nc-teal) underline underline-offset-2 hover:decoration-(--nc-ink)"
          >
            האתר הרשמי של {hospital.name}
          </a>
        </li>
      </ul>
      <p className="mt-2 text-[13px] text-(--nc-muted)">
        לתיאום מטפל פרטי דרכנו, השתמשו בכפתורים שלנו למטה או בטלפון 072-393-9494. מספר בית החולים מיועד לפניות אליו.
      </p>
    </div>
  );
}

export function CityBreadcrumb({ cityName }: { cityName: string }) {
  return (
    <nav aria-label="מיקום בעמוד" className="border-b border-(--nc-line) bg-white">
      <ol className={`${SECTION} flex flex-wrap items-center gap-2 py-3 text-[13px] text-(--nc-muted)`}>
        <li>
          <Link href="/" className="font-semibold text-(--nc-ink) hover:text-(--nc-teal)">
            דף הבית
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">מטפלת פרטית ב{cityName}</li>
      </ol>
    </nav>
  );
}

export function CityArticle({ guide, cityName }: { guide: CityGuide; cityName: string }) {
  return (
    <>
      <section className="bg-white">
        <div className={`${SECTION} py-10 lg:py-14`}>
          <h2 className="text-[26px] font-bold leading-tight lg:text-[34px]">{guide.servicesHeading}</h2>
          <div className="mt-5">
            <Paragraphs text={guide.services} />
          </div>
          <ul className="mt-6 border-t border-(--nc-line)">
            {SERVICE_LINKS.map((link) => (
              <li key={link.href} className="border-b border-(--nc-line)">
                <Link href={link.href} className="block py-3 text-[16px] font-semibold hover:text-(--nc-teal)">
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-(--nc-line)">
              <Link href="/" className="block py-3 text-[16px] font-semibold hover:text-(--nc-teal)">
                למידע נוסף על השירותים שלנו
              </Link>
            </li>
          </ul>
          <div className="mt-8">
            <ContextualCallback formType={`city-${guide.slug}-story`} city={cityName} {...guide.servicesCta} />
          </div>
        </div>
      </section>

      <section className="border-t border-(--nc-line) bg-(--nc-stone)">
        <div className={`${SECTION} py-10 lg:py-14`}>
          <h2 className="text-[26px] font-bold leading-tight lg:text-[34px]">{guide.hospitalsHeading}</h2>
          <div className="mt-5">
            <Paragraphs text={guide.hospitalsIntro} />
          </div>
          <p className="mt-4 text-[15.5px] leading-relaxed text-(--nc-muted)">{HOSPITAL_COMPANION_RULE}</p>
          <div className="mt-8 space-y-8">
            {guide.hospitalBlocks.map((block) => {
              const hospital = getHospital(block.hospitalId);
              return (
                <article key={block.hospitalId} className="border-t border-(--nc-ink) pt-6">
                  <p className="text-[13px] font-semibold text-(--nc-teal)">{RELATION_LABEL[block.relation]}</p>
                  <h3 className="mt-1 text-[22px] font-bold leading-snug">{hospital.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{hospital.summary}</p>
                  <HospitalFacts hospitalId={block.hospitalId} />
                  <div className="mt-5">
                    <Paragraphs text={block.paragraphs} />
                  </div>
                  {block.noteOnly ? (
                    <p className="mt-4 text-[15px] font-semibold">
                      <Link href="/services/hospital-caregiver" className="text-(--nc-teal) hover:underline">
                        מידע על שירות מטפל לבית חולים
                      </Link>
                    </p>
                  ) : (
                    <>
                      <p className="mt-4 text-[15px] font-semibold">
                        <Link href="/services/hospital-caregiver" className="text-(--nc-teal) hover:underline">
                          מידע על שירות מטפל לבית חולים
                        </Link>
                      </p>
                      <div className="mt-5 border-r-[3px] border-(--nc-teal) bg-white px-5 py-5 lg:px-7 lg:py-6">
                        <h4 className="text-[18px] font-bold leading-snug lg:text-[22px]">
                          צריכים מטפל פרטי להשגחה ב{hospital.shortName}?
                        </h4>
                        <div className="mt-4">
                          <ContextualCallback
                            formType={`city-${guide.slug}-story`}
                            city={cityName}
                            heading="השאירו פרטים"
                            copy="השאירו שם וטלפון. רכז שירות יחזור לברר שעות, מחלקה וזמינות."
                            cta="השאירו פרטים"
                            careType={block.careType}
                          />
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <CallButton location="mid" label="התקשרו אלינו" />
                          <WhatsAppLink
                            location="mid"
                            message={`שלום, אשמח לברר אפשרות לליווי והשגחה פרטית ב${hospital.name}.`}
                          />
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
          <div className="mt-8">
            <ContextualCallback formType={`city-${guide.slug}-story`} city={cityName} {...guide.hospitalsCta} />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${SECTION} py-10 lg:py-14`}>
          <h2 className="text-[26px] font-bold leading-tight lg:text-[34px]">איך מתאמים מטפל פרטי להשגחה בבית חולים?</h2>
          <div className="mt-5">
            <Paragraphs text={guide.guideIntro} />
          </div>
          <details className="mt-6 border border-(--nc-line) bg-white px-5 py-4">
            <summary className="cursor-pointer text-[16.5px] font-bold">
              קראו עוד: שבעת השלבים לתיאום השגחה פרטית בבית החולים
            </summary>
            <ol className="mt-4 list-decimal space-y-3 pe-5 text-[16px] leading-relaxed">
              {HOSPITAL_GUIDE_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </details>
          <div className="mt-8">
            <ContextualCallback formType={`city-${guide.slug}-story`} city={cityName} {...guide.guideCta} />
          </div>
        </div>
      </section>

      <section className="border-t border-(--nc-line) bg-white">
        <div className={`${SECTION} py-10 lg:py-14`}>
          <h2 className="text-[26px] font-bold leading-tight lg:text-[34px]">{guide.homeHeading}</h2>
          <div className="mt-5">
            <Paragraphs text={guide.home} />
          </div>
          <p className="mt-4 text-[16px] font-semibold">
            <Link href="/services/post-surgery" className="text-(--nc-teal) hover:underline">
              ליווי בבית אחרי ניתוח או אשפוז
            </Link>
          </p>
        </div>
      </section>

      {guide.nearby.length > 0 ? (
        <section className="bg-white">
          <div className={`${SECTION} pb-8`}>
            <h2 className="text-[15px] font-semibold text-(--nc-teal)">ערים סמוכות עם עמוד נפרד</h2>
            <ul className="mt-2">
              {guide.nearby.map((link) => (
                <li key={link.href} className="border-b border-(--nc-line)">
                  <Link href={link.href} className="block py-3 text-[16px] font-semibold hover:text-(--nc-teal)">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
