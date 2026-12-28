import type { ReactNode } from "react";
import Link from "next/link";
import { PHONE_HREF } from "@/lib/constants";
import { CallButton, TrackedPhoneLink, WhatsAppLink } from "./actions";
import { ContextualCallback } from "./ContextualCallback";
import { IMAGES, LICENSE, PROMISES, TRUST_POINTS, type FaqItem } from "./content";
import {
  IconAlert,
  IconBed,
  IconCheck,
  IconChevron,
  IconClock,
  IconDocument,
  IconHands,
  IconHome,
  IconMap,
  IconMoon,
  IconPerson,
  IconRefresh,
} from "./icons";
import { LeadCaptureCard } from "./lead-forms";
import { CroppedImage, FaqList, LicensePanel, ProcessList, SectionLabel } from "./ui";
import { IncludedExcluded, RuledFacts } from "./BrandLocal";

/**
 * WP-SEO-LANDING-03 — shared homepage-parity sections for internal landing pages.
 *
 * Every section mirrors the approved homepage composition (BrandHome.tsx):
 * same palette, typography, spacing, CTA styles and conversion architecture,
 * with content tailored per page. Reuses production components only.
 */

const SECTION = "mx-auto max-w-[1240px] px-5 lg:px-8";
const H2 = "mt-3 text-[25px] font-bold leading-tight lg:text-[38px]";

export type LandingIconName =
  | "bed"
  | "check"
  | "clock"
  | "person"
  | "map"
  | "home"
  | "moon"
  | "hands"
  | "refresh"
  | "alert"
  | "document";

const LANDING_ICONS: Record<LandingIconName, typeof IconClock> = {
  bed: IconBed,
  check: IconCheck,
  clock: IconClock,
  person: IconPerson,
  map: IconMap,
  home: IconHome,
  moon: IconMoon,
  hands: IconHands,
  refresh: IconRefresh,
  alert: IconAlert,
  document: IconDocument,
};

export function LandingIcon({ name, className }: { name: LandingIconName; className?: string }) {
  const Icon = LANDING_ICONS[name];
  return <Icon className={className} />;
}

/* ---------- Hero (mirrors the homepage hero composition) ---------- */

export type LandingHeroProps = {
  eyebrow: string;
  title: string;
  /** Bold promise line under the H1 (homepage: human + urgent). */
  lede: string;
  /** Desktop-only supporting paragraph. */
  support: string;
  /** 3–4 numbered hero bullets, PromiseLedger style. */
  bullets: { title: string; line: string }[];
  formType: string;
  formTitle: string;
  formDescription?: string;
  city?: string;
  careType?: string;
  buttonLabel?: string;
  showPrice?: boolean;
  whatsappMessage?: string;
  mobileFormCopy?: string;
};

function HeroLedger({ bullets }: { bullets: { title: string; line: string }[] }) {
  return (
    <ol className="grid border-t border-(--nc-line) sm:grid-cols-2">
      {bullets.map((item, i) => (
        <li key={item.title} className="flex gap-3.5 border-b border-(--nc-line) py-4 sm:odd:border-l sm:odd:pl-5 sm:even:pr-5">
          <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-(--nc-teal)" aria-hidden="true" />
          <div>
            <p className="flex items-baseline gap-2 text-[16px] font-bold leading-snug">
              <span className="text-[12px] font-semibold tabular-nums text-(--nc-teal)">{String(i + 1).padStart(2, "0")}</span>
              {item.title}
            </p>
            <p className="mt-0.5 text-[14px] leading-snug text-(--nc-muted)">{item.line}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function LandingHero({
  eyebrow,
  title,
  lede,
  support,
  bullets,
  formType,
  formTitle,
  formDescription,
  city,
  careType,
  buttonLabel,
  showPrice = false,
  whatsappMessage,
  mobileFormCopy,
}: LandingHeroProps) {
  return (
    <section>
      <div className={`${SECTION} lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-14`}>
        {/* RIGHT (RTL first): copy */}
        <div className="pt-4 lg:col-span-6 lg:pt-2">
          <p className="hidden items-center gap-2.5 text-[14px] font-semibold text-(--nc-teal) lg:flex">
            <span className="h-px w-6 bg-(--nc-teal)" />
            {eyebrow}
          </p>
          <h1 className="text-[26px] font-bold leading-[1.18] tracking-[-0.015em] text-balance min-[390px]:text-[28px] lg:mt-5 lg:text-[42px] lg:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-2 text-[16px] leading-normal text-(--nc-muted) lg:mt-5 lg:text-[18px]">
            <span className="font-semibold text-(--nc-ink)">{lede}</span>
          </p>

          {/* Mobile: form immediately after headline — before imagery */}
          <div className="mt-3 lg:hidden">
            <LeadCaptureCard
              formId="landing-hero-mobile"
              formType={formType}
              title={formTitle}
              description={mobileFormCopy || formDescription}
              city={city}
              careType={careType}
              buttonLabel={buttonLabel}
              showPrice={showPrice}
              className="!p-4 shadow-sm"
            />
          </div>

          <div className="mt-4 hidden lg:block lg:max-w-[30rem]">
            <CallButton id="hero-call" size="lg" label="צריכים מטפלת? דברו איתנו" />
            <div className="mt-3 flex items-center justify-between gap-3 text-[14px] text-(--nc-muted)">
              <span>עונה לכם אדם, לא מרכזייה</span>
              <WhatsAppLink location="hero" message={whatsappMessage} className="!text-[14px]" />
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
            <WhatsAppLink location="hero-mobile" message={whatsappMessage} className="!text-[13px]" />
          </div>

          <p className="mt-5 hidden text-[16.5px] leading-relaxed text-(--nc-muted) lg:block">{support}</p>

          <div className="mt-8 hidden lg:block">
            <HeroLedger bullets={bullets} />
          </div>
        </div>

        {/* LEFT: desktop form + imagery */}
        <div className="mt-6 lg:col-span-6 lg:mt-0">
          <div className="hidden lg:block">
            <LeadCaptureCard
              formId="landing-hero-desktop"
              formType={formType}
              title={formTitle}
              description={formDescription}
              city={city}
              careType={careType}
              buttonLabel={buttonLabel}
              showPrice={showPrice}
            />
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
  );
}

/* ---------- Section A — benefits (homepage services-grid style) ---------- */

export function LandingBenefits({
  index,
  label,
  heading,
  intro,
  items,
}: {
  index: string;
  label: string;
  heading: string;
  intro?: string;
  items: { icon: LandingIconName; title: string; line: string }[];
}) {
  return (
    <section className="scroll-mt-24 border-b border-(--nc-line) lg:bg-(--nc-stone)" id="benefits">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-20`}>
        <div className="lg:col-span-4">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2 className={H2}>{heading}</h2>
          {intro ? <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">{intro}</p> : null}
        </div>
        <ul className="mt-5 border-t border-(--nc-line) lg:col-span-8 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:border-t-0">
          {items.map((item) => {
            const Icon = LANDING_ICONS[item.icon];
            return (
              <li key={item.title} className="border-b border-(--nc-line) lg:border-t lg:border-b-0 lg:border-(--nc-ink)/15">
                <div className="flex items-start gap-3.5 py-4 lg:py-6">
                  <Icon className="h-6 w-6 shrink-0 text-(--nc-navy) lg:h-7 lg:w-7" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="block text-[16.5px] font-semibold leading-snug lg:text-[19px]">{item.title}</span>
                    <span className="block text-[14px] font-medium leading-snug text-(--nc-muted) lg:text-[15px]">{item.line}</span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Section B — human trust (homepage navy band) ---------- */

export function LandingHuman({
  heading,
  copy,
  afterCopy,
}: {
  heading: string;
  copy: string;
  afterCopy?: string;
}) {
  return (
    <section className="lg:bg-(--nc-ink) lg:text-white">
      <div className="mx-auto max-w-[1240px] lg:grid lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <CroppedImage alt={IMAGES.humanAlt} mobile={IMAGES.human} sizes="(max-width: 767px) 420px, (max-width: 1023px) 768px, 720px" />
        </div>
        <div className="px-5 py-9 lg:col-span-5 lg:px-14 lg:py-12">
          <SectionLabel index="—" className="lg:text-[#7FC8BC]">
            אנשים, לא מוקד
          </SectionLabel>
          <h2 className="mt-3 text-[24px] font-bold leading-snug lg:text-[32px]">{heading}</h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:mt-5 lg:text-[17px] lg:text-white/75">{copy}</p>
          {afterCopy ? (
            <p className="mt-3 text-[14.5px] leading-relaxed text-(--nc-muted) lg:text-[15.5px] lg:text-white/65">{afterCopy}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- Section C — what the service includes ---------- */

export function LandingScope({
  index,
  label,
  heading,
  included,
  excluded,
}: {
  index: string;
  label: string;
  heading: string;
  included: string[];
  excluded: string[];
}) {
  return (
    <section id="scope" className="scroll-mt-24 bg-white">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-20`}>
        <div className="lg:col-span-4">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2 className={H2}>{heading}</h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">
            שקיפות מלאה לפני שמתחייבים — מה כן נעשה, ומה נשאר בידי אנשי מקצוע רפואיים.
          </p>
        </div>
        <div className="mt-6 lg:col-span-8 lg:mt-0">
          <IncludedExcluded included={included} excluded={excluded} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Section D — how the process works (homepage process) ---------- */

export function LandingProcess({
  callout,
  callbackHeading,
  callbackCopy,
  callbackCta,
  formType,
  city,
  careType,
}: {
  callout: string;
  callbackHeading: string;
  callbackCopy: string;
  callbackCta: string;
  formType: string;
  city?: string;
  careType?: string;
}) {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-(--nc-stone) lg:bg-white">
      <div className={`${SECTION} py-10 lg:py-20`}>
        <div className="lg:flex lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="—">איך זה עובד</SectionLabel>
            <h2 className={H2}>מה קורה אחרי שמשאירים פרטים</h2>
          </div>
          <p className="mt-2 text-[15px] text-(--nc-muted) lg:mt-0 lg:max-w-sm lg:text-[16px]">
            משאירים שם וטלפון — רכז שירות חוזר אליכם, מבין את הצורך ובודק אפשרויות מתאימות.
          </p>
        </div>
        <div className="mt-7 lg:mt-12">
          <ProcessList />
        </div>
        <div className="mt-8 flex gap-3 border-r-[3px] border-(--nc-teal) bg-white px-4 py-3.5 lg:mt-14 lg:max-w-3xl lg:bg-(--nc-teal-tint) lg:px-6 lg:py-5">
          <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-(--nc-teal)" />
          <p className="text-[14.5px] leading-relaxed lg:text-[16px]">
            <span className="font-semibold">{PROMISES.urgent}</span>, {callout} {PROMISES.urgentQualifier}.
          </p>
        </div>
        <div className="mt-8 lg:mt-12">
          <ContextualCallback
            formType={formType}
            heading={callbackHeading}
            copy={callbackCopy}
            cta={callbackCta}
            city={city}
            careType={careType}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Section E — practical guidance ---------- */

export function LandingGuide({
  index,
  label,
  heading,
  intro,
  facts,
  children,
}: {
  index: string;
  label: string;
  heading: string;
  intro?: string[];
  facts: { title: string; line: string }[];
  children?: ReactNode;
}) {
  return (
    <section id="guide" className="scroll-mt-24 border-y border-(--nc-line) bg-white">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-20`}>
        <div className="lg:col-span-4">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2 className={H2}>{heading}</h2>
          {intro ? (
            <div className="mt-3 space-y-3 text-[15.5px] leading-relaxed text-(--nc-muted) lg:text-[17px]">
              {intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          ) : null}
        </div>
        <div className="mt-6 lg:col-span-8 lg:mt-0">
          <RuledFacts items={facts} />
          {children}
        </div>
      </div>
    </section>
  );
}

/* ---------- Section F — related services (homepage coverage style) ---------- */

export function LandingRelated({
  index,
  label,
  heading,
  links,
  note,
}: {
  index: string;
  label: string;
  heading: string;
  links: { href: string; label: string }[];
  note?: string;
}) {
  return (
    <section className="bg-(--nc-stone)">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-16`}>
        <div className="lg:col-span-4">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2 className={H2}>{heading}</h2>
        </div>
        <div className="mt-6 lg:col-span-8 lg:mt-0">
          <ul className="grid grid-cols-1 border-t border-(--nc-line) sm:grid-cols-2">
            {links.map((link) => (
              <li key={link.href} className="border-b border-(--nc-line)">
                <Link href={link.href} className="flex items-center justify-between gap-2 py-3.5 pl-3 text-[15.5px] font-semibold hover:text-(--nc-teal)">
                  {link.label}
                  <IconChevron className="h-4 w-4 shrink-0 text-(--nc-muted)" />
                </Link>
              </li>
            ))}
          </ul>
          {note ? <p className="mt-4 text-[14.5px] text-(--nc-muted)">{note}</p> : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- Section G — license & trust (homepage section) ---------- */

export function LandingLicenseTrust({
  callbackHeading,
  callbackCopy,
  callbackCta,
  formType,
}: {
  callbackHeading: string;
  callbackCopy: string;
  callbackCta: string;
  formType: string;
}) {
  return (
    <section id="license" className="scroll-mt-24 border-y border-(--nc-line) bg-white">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-20`}>
        <div className="lg:col-span-7">
          <SectionLabel index="—">רישיון ופיקוח</SectionLabel>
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
        <ContextualCallback formType={formType} heading={callbackHeading} copy={callbackCopy} cta={callbackCta} />
      </div>
    </section>
  );
}

/* ---------- Section H — FAQ ---------- */

export function LandingFaq({ index, label, heading, items }: { index: string; label: string; heading: string; items: FaqItem[] }) {
  return (
    <section id="faq" className="scroll-mt-24 bg-white">
      <div className={`${SECTION} py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-20`}>
        <div className="lg:col-span-4">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2 className={H2}>{heading}</h2>
        </div>
        <div className="mt-5 lg:col-span-8 lg:mt-0">
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Section I — final conversion (homepage final section) ---------- */

export function LandingFinal({
  formType,
  formTitle,
  city,
  careType,
  whatsappMessage,
}: {
  formType: string;
  formTitle: string;
  city?: string;
  careType?: string;
  whatsappMessage?: string;
}) {
  return (
    <section id="lead-form" className="scroll-mt-24 bg-(--nc-ink) text-white">
      <div className={`${SECTION} py-11 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-20`}>
        <div className="lg:col-span-5">
          <h2 className="text-[27px] font-bold leading-tight lg:text-[40px]">השאירו מספר טלפון — ונחזור אליכם</h2>
          <p className="mt-2.5 text-[16px] text-white/75 lg:mt-4 lg:text-[18px]">
            שם ומספר מספיקים. רכז שירות יבין את הצורך ויבדוק אפשרויות מתאימות. שיחה ראשונית ללא התחייבות.
          </p>
          <CallButton location="close" size="lg" className="mt-6 lg:mt-9 lg:max-w-[30rem]" label="התקשרו עכשיו" />
          <div className="mt-4">
            <WhatsAppLink location="close" tone="light" message={whatsappMessage} />
          </div>
          <p className="mt-8 flex items-center gap-1.5 text-[14px] text-white/70">
            <IconDocument className="h-4 w-4 text-[#7FC8BC]" />
            {LICENSE.statement} · רישיון מס&apos; {LICENSE.number}
          </p>
        </div>
        <div className="mt-9 lg:col-span-7 lg:mt-0">
          <LeadCaptureCard
            formId="landing-final"
            formType={formType}
            title={formTitle}
            description="השאירו שם ומספר טלפון בלבד. בלי בחירת שירות ובלי טפסים ארוכים."
            city={city}
            careType={careType}
            tone="light"
            className="border-0"
          />
        </div>
      </div>
    </section>
  );
}
