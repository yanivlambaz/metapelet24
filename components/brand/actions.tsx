"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, PHONE_HREF } from "@/lib/constants";
import { phoneNumberFromTelHref, trackPhoneClick, trackWhatsappClick } from "@/lib/leads/track";
import { useOptionalCallbackModal } from "./CallbackProvider";
import { CONTACT } from "./content";
import { IconPhone, IconWhatsApp } from "./icons";

export const WHATSAPP_HREF = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

export function CallButton({
  id,
  label = "התקשרו עכשיו",
  size = "md",
  className = "",
  phoneHref = PHONE_HREF,
  phoneDisplay = CONTACT.phone,
  location,
}: {
  id?: string;
  label?: string;
  size?: "md" | "lg";
  className?: string;
  phoneHref?: string;
  phoneDisplay?: string;
  location?: string;
}) {
  const h = size === "lg" ? "h-14 px-5 text-[17px] lg:h-16 lg:px-7 lg:text-[19px]" : "h-14 px-5 text-[17px]";
  return (
    <a
      id={id}
      href={phoneHref}
      aria-label={`${label}: ${phoneDisplay}`}
      onClick={() => trackPhoneClick(location || id || "call-button", phoneDisplay)}
      className={`flex w-full items-center justify-between gap-4 rounded-[4px] bg-(--nc-teal) ${h} font-semibold text-white transition-colors hover:bg-(--nc-teal-dark) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--nc-teal) ${className}`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <IconPhone className="h-5 w-5 shrink-0" stroke={1.8} />
        <span>{label}</span>
      </span>
      <span dir="ltr" className="shrink-0 font-bold tabular-nums tracking-[0.01em]">
        {phoneDisplay}
      </span>
    </a>
  );
}

export function TrackedPhoneLink({
  href,
  clickLocation,
  phoneNumber,
  className = "",
  children,
  dir,
  ariaLabel,
}: {
  href: string;
  clickLocation: string;
  phoneNumber?: string;
  className?: string;
  children: ReactNode;
  dir?: "ltr" | "rtl";
  ariaLabel?: string;
}) {
  const number = phoneNumber ?? phoneNumberFromTelHref(href);
  return (
    <a
      href={href}
      dir={dir}
      aria-label={ariaLabel}
      className={`tap-expand ${className}`}
      onClick={() => trackPhoneClick(clickLocation, number)}
    >
      {children}
    </a>
  );
}

export function TrackedWhatsAppLink({
  href,
  clickLocation,
  className = "",
  children,
}: {
  href: string;
  clickLocation: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`tap-expand ${className}`} onClick={() => trackWhatsappClick(clickLocation)}>
      {children}
    </a>
  );
}

export function WhatsAppLink({
  tone = "dark",
  className = "",
  message = DEFAULT_WHATSAPP_MESSAGE,
  location = "whatsapp-link",
}: {
  tone?: "dark" | "light";
  className?: string;
  message?: string;
  location?: string;
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappClick(location)}
      className={`tap-expand inline-flex items-center gap-1.5 text-[14px] font-semibold underline underline-offset-4 ${
        tone === "dark"
          ? "text-(--nc-ink) decoration-(--nc-line) hover:decoration-(--nc-ink)"
          : "text-white decoration-white/40 hover:decoration-white"
      } ${className}`}
    >
      <IconWhatsApp className="h-4 w-4 text-[#1DA851]" />
      כתבו לנו ב־WhatsApp
    </a>
  );
}

/**
 * Mobile-first conversion chrome:
 * - Sticky bottom bar (~50% "השאירו פרטים" + call + WhatsApp)
 * - Discreet desktop WhatsApp float (no duplicate phone bubble)
 */
export function MobileCallBar({
  whatsappMessage,
  phoneHref = PHONE_HREF,
  phoneDisplay = CONTACT.phone,
  formType = "mobile-sticky",
  callbackHeading,
  callbackDescription,
  callbackButtonLabel,
  intro,
}: {
  whatsappMessage?: string;
  phoneHref?: string;
  phoneDisplay?: string;
  formType?: string;
  callbackHeading?: string;
  callbackDescription?: string;
  callbackButtonLabel?: string;
  intro?: string;
} = {}) {
  const modal = useOptionalCallbackModal();
  const barRef = useRef<HTMLDivElement>(null);
  const whatsappHref = whatsappMessage ? buildWhatsAppUrl(whatsappMessage) : WHATSAPP_HREF;
  const modalOpen = Boolean(modal?.isOpen);

  useEffect(() => {
    const root = document.documentElement;
    function publishHeight() {
      const height = barRef.current?.offsetHeight ?? 0;
      if (height > 0) {
        root.style.setProperty("--nc-mobile-cta-h", `${height}px`);
      }
    }
    publishHeight();
    window.addEventListener("resize", publishHeight);
    return () => {
      window.removeEventListener("resize", publishHeight);
      root.style.removeProperty("--nc-mobile-cta-h");
    };
  }, [modalOpen]);

  return (
    <>
      {!modalOpen ? (
        <div
          ref={barRef}
          role="navigation"
          aria-label="יצירת קשר מהירה"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-(--nc-line) bg-white px-2.5 pt-2 lg:hidden"
          style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex max-w-lg items-center gap-2">
            <button
              type="button"
              onClick={() =>
                modal?.open({
                  formType,
                  heading: callbackHeading || "השאירו פרטים ונחזור אליכם",
                  description:
                    callbackDescription ||
                    "רכז שירות אנושי יחזור אליכם כדי להבין את הצורך ולסייע בהתאמת מטפל או מטפלת.",
              buttonLabel: callbackButtonLabel || "חזרו אליי",
              intro,
              phoneHref,
              phoneDisplay,
            })
              }
              className="flex h-12 min-w-0 flex-1 items-center justify-center rounded-[4px] bg-(--nc-ink) px-3 text-[14px] font-semibold leading-none text-white"
            >
              השאירו פרטים
            </button>
            <a
              href={phoneHref}
              aria-label={`התקשרו עכשיו: ${phoneDisplay}`}
              onClick={() => trackPhoneClick("mobile-sticky", phoneDisplay)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] bg-(--nc-teal) text-white"
            >
              <IconPhone className="h-5 w-5" stroke={1.9} />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="פתיחת שיחת WhatsApp"
              onClick={() => trackWhatsappClick("mobile-sticky")}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-(--nc-line) text-[#1DA851]"
            >
              <IconWhatsApp className="h-6 w-6" />
            </a>
          </div>
        </div>
      ) : null}

      {/* Desktop: single discreet WhatsApp float - no second phone bubble */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="פתיחת שיחת WhatsApp"
        onClick={() => trackWhatsappClick("desktop-float")}
        className="fixed bottom-6 left-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-colors hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] lg:flex"
      >
        <IconWhatsApp className="h-7 w-7 text-white" />
      </a>
    </>
  );
}
