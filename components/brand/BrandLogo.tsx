import Image from "next/image";
import { Wordmark } from "./ui";

/**
 * WP-BRAND-LOGO-01 — the approved logo (female caregiver assisting an elderly
 * man with glasses, framed by a house and a teal heart), implemented once and
 * shared by every customer-facing branding location.
 *
 * - header: desktop shows the full horizontal logo; mobile shows a compact,
 *   legible presentation (emblem + existing brand wordmark) so the Hebrew
 *   lettering never becomes unreadably small.
 * - footer: full logo on a white card so it stays clear against the dark
 *   footer background without altering brand colors.
 *
 * The component is purely visual — callers wrap it in their own link to "/".
 */

const FULL_LOGO = { src: "/brand/logo.png", width: 987, height: 375 };
const EMBLEM = { src: "/brand/logo-mark.png", width: 375, height: 375 };

export function BrandLogo({ variant = "header" }: { variant?: "header" | "footer" }) {
  if (variant === "footer") {
    return (
      <span className="inline-block rounded-[4px] bg-white px-4 py-2.5">
        <Image
          src={FULL_LOGO.src}
          alt="המרכז הארצי למטפלים - הלוגו הרשמי"
          width={FULL_LOGO.width}
          height={FULL_LOGO.height}
          className="h-[46px] w-auto lg:h-[52px]"
        />
      </span>
    );
  }

  return (
    <>
      {/* Desktop: full horizontal logo */}
      <Image
        src={FULL_LOGO.src}
        alt="המרכז הארצי למטפלים"
        width={FULL_LOGO.width}
        height={FULL_LOGO.height}
        priority
        className="hidden h-[46px] w-auto lg:block lg:h-[54px]"
      />
      {/* Mobile: compact presentation — emblem + readable brand text */}
      <span className="flex items-center gap-2.5 lg:hidden">
        <Image
          src={EMBLEM.src}
          alt=""
          aria-hidden="true"
          width={EMBLEM.width}
          height={EMBLEM.height}
          priority
          className="h-[42px] w-[42px]"
        />
        <Wordmark />
      </span>
    </>
  );
}
