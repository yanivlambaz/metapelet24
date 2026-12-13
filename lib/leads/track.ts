type LeadTrackProps = {
  formType?: string;
  formId?: string;
  source?: string;
};

export type FormLocation = "hero" | "mid" | "footer";

function push(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

function pagePath() {
  return typeof window === "undefined" ? "" : window.location.pathname;
}

/** Map a form id/type to hero, mid-page, or footer. */
export function formLocationFromId(formId?: string, formType?: string): FormLocation {
  const key = `${formId || ""} ${formType || ""}`.toLowerCase();
  if (/hero/.test(key)) return "hero";
  if (/final|footer|close/.test(key)) return "footer";
  return "mid";
}

/** Existing funnel events. No PII. */
export function trackLeadEvent(event: string, props: LeadTrackProps = {}) {
  push({
    event,
    form_type: props.formType,
    form_id: props.formId,
    lead_source: props.source,
  });
}

/** GA4-style lead event. Call only after a successful API response. */
export function trackGenerateLead(formLocation: FormLocation) {
  push({
    event: "generate_lead",
    form_location: formLocation,
    page_path: pagePath(),
  });
}

/** Digits or display form from tel: href when phoneNumber is omitted. */
export function phoneNumberFromTelHref(href: string): string {
  if (!href.toLowerCase().startsWith("tel:")) return href;
  return href.slice(4);
}

export function trackPhoneClick(clickLocation: string, phoneNumber?: string) {
  push({
    event: "phone_click",
    click_location: clickLocation,
    phone_number: phoneNumber ?? "",
    page_path: pagePath(),
  });
}

export function trackWhatsappClick(clickLocation: string) {
  push({
    event: "whatsapp_click",
    click_location: clickLocation,
    page_path: pagePath(),
  });
}
