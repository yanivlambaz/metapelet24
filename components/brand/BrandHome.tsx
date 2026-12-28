import Link from "next/link";
import Image from "next/image";
import { PHONE_HREF } from "@/lib/constants";
import { cities } from "@/lib/data/cities";
import BrandHeader from "./BrandHeader";
import { CallButton, MobileCallBar, TrackedPhoneLink, WhatsAppLink } from "./actions";
import { ContextualCallback } from "./ContextualCallback";
import {
  COVERAGE_HEADLINE,
  HOME_FAQ,
  IMAGES,
  LICENSE,
  PROMISES,
  PROMISE_LEDGER,
  SITUATIONS,
  TRUST_POINTS,
  type PromiseId,
  type SituationId,
} from "./content";
import {
  IconBed,
  IconCheck,
  IconChevron,
  IconClock,
  IconDocument,
  IconExternal,
  IconHands,
  IconHome,
  IconMap,
  IconMoon,
  IconPerson,
  IconRefresh,
} from "./icons";
import { LeadCaptureCard } from "./lead-forms";
import { Reviews } from "./Reviews";
import { TRUST_STATS } from "@/lib/cro/settings";
import { SECOND_FAMILY_IMAGES } from "./second-family-copy";
import {
  BrandFooter,
  BrandRoot,
  CroppedImage,
  FaqList,
  LicensePanel,
  LicenseStrip,
  ProcessList,
  SectionLabel,
} from "./ui";

const PROMISE_ICONS: Record<PromiseId, typeof IconClock> = {
  license: IconDocument,
  human: IconPerson,
  urgent: IconClock,
  coverage: IconMap,
  sameDay: IconCheck,
};

const SITUATION_ICONS: Record<SituationId, typeof IconClock> = {
  hospital: IconBed,
  discharge: IconHome,
  elderly: IconHands,
  night: IconMoon,
  dementia: IconPerson,
  replacement: IconRefresh,
};

const SECTION = "mx-auto max-w-[1240px] px-5 lg:px-8";
const H2 = "mt-3 text-[25px] font-bold leading-tight lg:text-[38px]";

function PromiseLedger() {
  return (
    <ol className="grid border-t border-(--nc-line) sm:grid-cols-2">
      {PROMISE_LEDGER.map((item, i) => {
        const Icon = PROMISE_ICONS[item.id];
        return (
          <li key={item.id} className="flex gap-3.5 border-b border-(--nc-line) py-4 sm:odd:border-l sm:odd:pl-5 sm:even:pr-5">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-(--nc-teal)" />
            <div>
              <p className="flex items-baseline gap-2 text-[16px] font-bold leading-snug">
                <span className="text-[12px] font-semibold tabular-nums text-(--nc-teal)">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </p>
              <p className="mt-0.5 text-[14px] leading-snug text-(--nc-muted)">{item.line}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function BrandHome() {
  return (
    <BrandRoot>
      <LicenseStrip />
      <BrandHeader variant="home" />

      <main>
        {/* HERO - form above the fold */}
        <section>
          <div className={`${SECTION} lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-14`}>
            {/* RIGHT (RTL first): copy */}
            <div className="pt-4 lg:col-span-6 lg:pt-2">
              <p className="hidden items-center gap-2.5 text-[14px] font-semibold text-(--nc-teal) lg:flex">
                <span className="h-px w-6 bg-(--nc-teal)" />
                {LICENSE.statement}
              </p>
              <h1 className="text-[26px] font-bold leading-[1.18] tracking-[-0.015em] text-balance min-[390px]:text-[28px] lg:mt-5 lg:text-[44px] lg:leading-[1.1]">
                {COVERAGE_HEADLINE}
              </h1>
              <p className="mt-2 text-[16px] leading-normal text-(--nc-muted) lg:mt-5 lg:text-[19px]">
                <span className="font-semibold text-(--nc-ink)">{PROMISES.human}.</span>{" "}
                <span className="font-semibold text-(--nc-ink)">{PROMISES.urgent}</span>, בהתאם לזמינות באזור.
              </p>
              <p className="mt-3 hidden text-[16.5px] leading-relaxed text-(--nc-muted) lg:block">
                כשמישהו יקר צריך השגחה - רכז שירות אנושי מקשיב, מבין מה קרה ומתאים מטפל לבית או לבית החולים. בלי התחייבות מראש.
              </p>

              {/* Mobile: form immediately after headline - before imagery */}
              <div className="mt-3 lg:hidden">
                <LeadCaptureCard
                  formId="home-hero-mobile"
                  formType="home-hero"
                  className="!p-4 shadow-sm"
                  description="השאירו שם ומספר - רכז שירות אנושי יחזור אליכם."
                  showPrice
                />
              </div>

              <div className="mt-4 hidden lg:block lg:max-w-[30rem]">
                <CallButton id="hero-call" size="lg" label="צריכים מטפלת? דברו איתנו" />
                <div className="mt-3 flex items-center justify-between gap-3 text-[14px] text-(--nc-muted)">
                  <span>עונה לכם אדם, לא מרכזייה</span>
                  <WhatsAppLink location="hero" className="!text-[14px]" />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 text-[13px] text-(--nc-muted) lg:hidden">
                <TrackedPhoneLink
                  href={PHONE_HREF}
                  clickLocation="hero-mobile"
                  className="font-semibold text-(--nc-teal) underline decoration-(--nc-teal)/40 underline-offset-4"
                >
                  או התקשרו עכשיו
                </TrackedPhoneLink>
                <WhatsAppLink location="hero-mobile" className="!text-[13px]" />
              </div>

              <div className="mt-8 hidden lg:block">
                <PromiseLedger />
              </div>
            </div>

            {/* LEFT: desktop form + imagery */}
            <div className="mt-6 lg:col-span-6 lg:mt-0">
              <div className="hidden lg:block">
                <LeadCaptureCard formId="home-hero-desktop" formType="home-hero" showPrice />
              </div>
              <div className="-mx-5 mt-5 lg:mx-0 lg:mt-6">
                <CroppedImage
                  alt={IMAGES.heroAlt}
                  mobile={IMAGES.heroMobile}
                  desktop={IMAGES.heroDesktop}
                  sizes="(max-width: 767px) 420px, (max-width: 1023px) 768px, 720px"
                  eager
                />
              </div>
            </div>
          </div>
        </section>

        <Reviews />

        {/* PROMISES - mobile */}
        <section aria-label="מה חשוב לדעת" className={`${SECTION} mt-7 lg:hidden`}>
          <PromiseLedger />
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-24 border-b border-(--nc-line) lg:bg-(--nc-stone)">
          <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-24`}>
            <div className="lg:col-span-4">
              <SectionLabel index="01">שירותים</SectionLabel>
              <h2 className={H2}>כל משפחה מגיעה אלינו ממקום אחר</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">
                לא צריך לדעת מראש איזה שירות מתאים. מספיק לספר מה קורה, ונבנה את זה יחד.
              </p>
            </div>
            <ul className="mt-5 border-t border-(--nc-line) lg:col-span-8 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:border-t-0">
              {SITUATIONS.map((s) => {
                const Icon = SITUATION_ICONS[s.id];
                const body = (
                  <>
                    <Icon className="h-6 w-6 shrink-0 text-(--nc-navy) lg:h-7 lg:w-7" />
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="block text-[16.5px] font-semibold leading-snug lg:text-[19px]">{s.title}</span>
                      <span className="block text-[14px] font-medium leading-snug text-(--nc-teal) lg:text-[15px]">{s.tag}</span>
                    </span>
                  </>
                );
                return (
                  <li key={s.id} className="border-b border-(--nc-line) lg:border-t lg:border-b-0 lg:border-(--nc-ink)/15">
                    {s.href ? (
                      <Link href={s.href} className="group flex items-center gap-3.5 py-4 lg:items-start lg:py-6">
                        {body}
                        <IconChevron className="h-5 w-5 shrink-0 text-(--nc-muted) group-hover:text-(--nc-teal)" />
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3.5 py-4 lg:items-start lg:py-6">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={`${SECTION} pb-10 lg:pb-16`}>
            <ContextualCallback
              formType="home-services"
              heading="מתלבטים איזה מטפל מתאים?"
              copy="ספרו לנו בקצרה מה אתם צריכים, ונחזור אליכם עם האפשרויות המתאימות."
              cta="השאירו פרטים לשיחה חוזרת"
            />
          </div>
        </section>

        {/* PROCESS */}
        <section id="how-it-works" className="scroll-mt-24 bg-(--nc-stone) lg:bg-white">
          <div className={`${SECTION} py-10 lg:py-24`}>
            <div className="lg:flex lg:items-end lg:justify-between">
              <div>
                <SectionLabel index="02">איך זה עובד</SectionLabel>
                <h2 className={H2}>מה קורה אחרי שמשאירים פרטים</h2>
              </div>
              <p className="mt-2 text-[15px] text-(--nc-muted) lg:mt-0 lg:max-w-sm lg:text-[16px]">
                משאירים שם וטלפון - רכז שירות חוזר אליכם, מבין את הצורך ובודק אפשרויות מתאימות.
              </p>
            </div>
            <div className="mt-7 lg:mt-12">
              <ProcessList />
            </div>
            <div className="mt-8 flex gap-3 border-r-[3px] border-(--nc-teal) bg-white px-4 py-3.5 lg:mt-14 lg:max-w-3xl lg:bg-(--nc-teal-tint) lg:px-6 lg:py-5">
              <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-(--nc-teal)" />
              <p className="text-[14.5px] leading-relaxed lg:text-[16px]">
                <span className="font-semibold">{PROMISES.urgent}</span>, לבית המטופל או לבית החולים, {PROMISES.urgentQualifier}.
              </p>
            </div>
            <div className="mt-8 lg:mt-12">
              <ContextualCallback
                formType="home-process"
                heading="אפשר להתחיל בשיחה קצרה"
                copy="אין צורך לדעת מראש איזה שירות מתאים. נשמח להבין את הצורך ולסייע."
                cta="בקשו שיחזרו אליכם"
                className="bg-white lg:bg-(--nc-teal-tint)"
              />
            </div>
          </div>
        </section>

        {/* HUMAN */}
        <section className="lg:bg-(--nc-ink) lg:text-white">
          <div className="mx-auto max-w-[1240px] lg:grid lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <CroppedImage
                alt={IMAGES.humanAlt}
                mobile={IMAGES.human}
                sizes="(max-width: 767px) 420px, (max-width: 1023px) 768px, 720px"
              />
            </div>
            <div className="px-5 py-9 lg:col-span-5 lg:px-14 lg:py-12">
              <SectionLabel index="03" className="lg:text-[#7FC8BC]">
                אנשים, לא מוקד
              </SectionLabel>
              <h2 className="mt-3 text-[24px] font-bold leading-snug lg:text-[32px]">
                מאחורי כל פנייה עומד אדם שמקשיב
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:mt-5 lg:text-[17px] lg:text-white/75">
                כשאתם פונים אלינו, אתם מדברים עם רכז או רכזת שירות שמבינים את הצורך, בודקים את האפשרויות ומסייעים לכם למצוא פתרון מתאים.
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-(--nc-muted) lg:text-[15.5px] lg:text-white/65">
                אחרי שליחת הפרטים: רכז חוזר אליכם, שואל מה קרה ואיפה המטופל, ומציע אפשרויות לפי הזמינות באזור - בלי התחייבות בשיחה הראשונה.
              </p>
              {TRUST_STATS ? <p className="mt-4 text-[15px] font-semibold">{TRUST_STATS}</p> : null}
            </div>
          </div>
        </section>

        {/* LICENSE & TRUST */}
        <section id="license" className="scroll-mt-24 border-y border-(--nc-line) bg-white">
          <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-24`}>
            <div className="lg:col-span-7">
              <SectionLabel index="04">רישיון ופיקוח</SectionLabel>
              <h2 className={H2}>למה משפחות סומכות עלינו</h2>
              <ul className="mt-6 grid gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-8">
                {TRUST_POINTS.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-(--nc-teal)" stroke={2} />
                    <div>
                      <p className="text-[16px] font-semibold lg:text-[18px]">{p.title}</p>
                      <p className="mt-0.5 text-[14.5px] text-(--nc-muted) lg:text-[15.5px]">{p.line}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 lg:col-span-5 lg:mt-0">
              <LicensePanel />
            </div>
          </div>
          <div className={`${SECTION} pb-10 lg:pb-16`}>
            <ContextualCallback
              formType="home-availability"
              heading="רוצים לבדוק זמינות באזור שלכם?"
              copy="רכז שירות יבדוק איתכם מי זמין באזור - זו שיחה אנושית, לא בדיקה אוטומטית."
              cta="בדקו זמינות עם רכז שירות"
            />
          </div>
        </section>

        {/* COVERAGE */}
        <section id="coverage" className="scroll-mt-24 bg-(--nc-stone)">
          <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-20`}>
            <div className="lg:col-span-4">
              <SectionLabel index="05">פריסה ארצית</SectionLabel>
              <h2 className={H2}>מטפלים ומטפלות בכל הארץ</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">
                בערים, ביישובים, בבית ובבית החולים. בשיחה נבדוק מי זמין באזור שלכם.
              </p>
            </div>
            <div className="mt-6 lg:col-span-8 lg:mt-0">
              <ul className="grid grid-cols-2 border-t border-(--nc-line) sm:grid-cols-4">
                {Object.values(cities).map((city) => (
                  <li key={city.slug} className="border-b border-(--nc-line)">
                    <Link href={`/${city.slug}`} className="flex items-center justify-between gap-2 py-3.5 pl-3 text-[15.5px] font-semibold hover:text-(--nc-teal)">
                      מטפלים ב{city.name}
                      <IconChevron className="h-4 w-4 shrink-0 text-(--nc-muted)" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[14.5px] text-(--nc-muted)">
                לא מצאתם את האזור שלכם?{" "}
                <TrackedPhoneLink href={PHONE_HREF} clickLocation="coverage" className="font-semibold text-(--nc-ink) underline decoration-(--nc-line) underline-offset-4 hover:decoration-(--nc-ink)">
                  התקשרו ונבדוק זמינות
                </TrackedPhoneLink>
              </p>
            </div>
          </div>
        </section>

        <section id="second-family" className="scroll-mt-24 border-t border-(--nc-line) bg-white">
          <div className={`${SECTION} py-7 lg:py-10`}>
            <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
              <div className="contents lg:block">
                <div className="order-1 border-r-[3px] border-(--nc-teal)/70 pr-4 lg:border-0 lg:pr-0">
                  <div className="lg:border-r-[3px] lg:border-(--nc-teal)/70 lg:pr-5">
                    <p className="text-[12px] font-semibold leading-snug tracking-wide text-(--nc-muted) lg:text-[13px]">
                      שירות משלים מבית המרכז הארצי לשירותי מטפלים
                    </p>
                    <h2 className="mt-1.5 text-[20px] font-bold leading-snug text-(--nc-ink) lg:text-[24px]">
                      משפחה שנייה - דואגים להורים גם כשאתם לא יכולים להיות שם
                    </h2>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-(--nc-muted) lg:text-[16px]">
                      לא כל הורה זקוק למטפל במשמרת של 8 שעות. לפעמים כל מה שצריך הוא מישהו שיגיע בקביעות, ישב עם ההורה, יארח לו חברה וידאג לדברים הקטנים.
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-(--nc-muted) lg:text-[16px]">
                      משפחה שנייה הוא שירות נפרד במסגרת חבילה חודשית, הכוללת ביקורי בית פעם עד פעמיים בשבוע, קשר במהלך השבוע ועדכונים שוטפים למשפחה.
                    </p>
                  </div>
                </div>
                <Link
                  href="/mishpacha-shniya"
                  className="order-3 mt-4 inline-flex items-center gap-1.5 pr-4 text-[15px] font-semibold text-(--nc-teal) underline decoration-(--nc-teal)/40 underline-offset-4 hover:text-(--nc-teal-dark) hover:decoration-(--nc-teal) lg:mt-3 lg:pr-5"
                >
                  הכירו את שירות משפחה שנייה
                  <IconChevron className="h-4 w-4" />
                </Link>
              </div>
              <Image
                src={SECOND_FAMILY_IMAGES.desktop.src}
                alt={SECOND_FAMILY_IMAGES.alt}
                width={SECOND_FAMILY_IMAGES.desktop.width}
                height={SECOND_FAMILY_IMAGES.desktop.height}
                sizes="(max-width: 767px) 420px, (max-width: 1023px) 768px, 720px"
                className="order-2 mt-4 h-auto w-full rounded-[4px] lg:mt-0"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 bg-white">
          <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-24`}>
            <div className="lg:col-span-4">
              <SectionLabel index="06">שאלות</SectionLabel>
              <h2 className={H2}>מה משפחות שואלות אותנו</h2>
            </div>
            <div className="mt-5 lg:col-span-8 lg:mt-0">
              <FaqList items={HOME_FAQ} />
              <p className="mt-5 text-[14.5px] text-(--nc-muted)">
                שואלים כמה זה עולה?{" "}
                <Link href="/prices/caregiver" className="font-semibold text-(--nc-ink) underline decoration-(--nc-ink)/30 underline-offset-4 hover:text-(--nc-teal)">
                  עלות מטפלת סיעודית - מבנה התמחור המלא
                </Link>{" "}
                - מה כלול במחיר ומתי נוספות תוספות.
              </p>
            </div>
          </div>
        </section>

        {/* FINAL + CALLBACK */}
        <section id="lead-form" className="scroll-mt-24 bg-(--nc-ink) text-white">
          <div className={`${SECTION} py-11 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-20`}>
            <div className="lg:col-span-5">
              <h2 className="text-[27px] font-bold leading-tight lg:text-[40px]">השאירו מספר טלפון - ונחזור אליכם</h2>
              <p className="mt-2.5 text-[16px] text-white/75 lg:mt-4 lg:text-[18px]">
                שם ומספר מספיקים. רכז שירות יבין את הצורך ויבדוק אפשרויות מתאימות. שיחה ראשונית ללא התחייבות.
              </p>
              <CallButton location="close" size="lg" className="mt-6 lg:mt-9 lg:max-w-[30rem]" label="התקשרו עכשיו" />
              <WhatsAppLink location="close" tone="light" className="mt-4" />
              <a
                href={LICENSE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 hidden items-center gap-1.5 text-[14px] text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white lg:flex"
              >
                <IconDocument className="h-4 w-4 text-[#7FC8BC]" />
                {LICENSE.statement} · רישיון מס&apos; {LICENSE.number}
                <IconExternal className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-9 lg:col-span-7 lg:mt-0">
              <LeadCaptureCard
                formId="home-final"
                formType="home-final"
                title="מעדיפים שנחזור אליכם?"
                description="השאירו שם ומספר טלפון בלבד. בלי בחירת שירות ובלי טפסים ארוכים."
                tone="light"
                className="border-0"
              />
            </div>
          </div>
        </section>
      </main>

      <BrandFooter variant="full" />
      <MobileCallBar />
    </BrandRoot>
  );
}
