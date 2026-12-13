import { readStoredConsent } from "../consent";

export const ATTRIBUTION_STORAGE_KEY = "siudi-attribution";
export const ATTRIBUTION_PARAM_KEYS = ["utm_source", "utm_medium", "campaign_id", "adgroup_id", "ad_id", "keyword", "match_type", "target_id", "network", "device", "gclid", "gbraid", "wbraid"] as const;
type AttributionParamKey = (typeof ATTRIBUTION_PARAM_KEYS)[number];

export type LeadAttribution = Partial<Record<AttributionParamKey, string>>;

const PLACEHOLDER_PATTERN = /^\{[^}]+\}$/;

/** Google Ads ValueTrack placeholders that must never be stored. */
const PLACEHOLDER_VALUES = new Set([
  "{campaignid}",
  "{adgroupid}",
  "{creative}",
  "{keyword}",
  "{matchtype}",
  "{targetid}",
  "{network}",
  "{device}",
  "{gclid}",
]);

const MAX_VALUE_LENGTH = 500;

/** Normalize and validate a single attribution value. Returns null if invalid. */
export function normalizeAttributionValue(raw: string): string | null {
  let value = raw.trim();
  if (!value) return null;

  try {
    value = decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    // Keep the raw value when decoding fails.
  }

  value = value.trim();
  if (!value) return null;
  if (PLACEHOLDER_PATTERN.test(value)) return null;
  if (PLACEHOLDER_VALUES.has(value.toLowerCase())) return null;
  if (value.length > MAX_VALUE_LENGTH) {
    value = value.slice(0, MAX_VALUE_LENGTH);
  }

  return value;
}

/** Parse attribution parameters from a URL search string. */
export function parseAttributionFromSearchParams(search: string): LeadAttribution {
  const normalized = search.startsWith("?") ? search : search ? `?${search}` : "";
  const params = new URLSearchParams(normalized);
  const result: LeadAttribution = {};

  for (const key of ATTRIBUTION_PARAM_KEYS) {
    const raw = params.get(key);
    if (!raw) continue;
    const value = normalizeAttributionValue(raw);
    if (value) result[key] = value;
  }

  return result;
}

/** True when at least one attribution field has a value. */
export function hasAttributionFields(data: LeadAttribution | null | undefined): boolean {
  if (!data) return false;
  return ATTRIBUTION_PARAM_KEYS.some((key) => Boolean(data[key]?.trim()));
}

/** Sanitize an attribution object — unknown keys dropped, invalid values removed. */
export function validateAttribution(input: unknown): LeadAttribution | undefined {
  if (!input || typeof input !== "object") return undefined;

  const source = input as Record<string, unknown>;
  const result: LeadAttribution = {};

  for (const key of ATTRIBUTION_PARAM_KEYS) {
    const raw = source[key];
    if (typeof raw !== "string") continue;
    const value = normalizeAttributionValue(raw);
    if (value) result[key] = value;
  }

  return hasAttributionFields(result) ? result : undefined;
}

/** Spread attribution fields to the webhook root for GHL custom-field mapping. */
export function flattenAttribution(
  attribution: LeadAttribution,
): Partial<Record<AttributionParamKey, string>> {
  const flat: Partial<Record<AttributionParamKey, string>> = {};
  for (const key of ATTRIBUTION_PARAM_KEYS) {
    const value = attribution[key];
    if (value) flat[key] = value;
  }
  return flat;
}

function readSessionAttribution(): LeadAttribution | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return undefined;
    return validateAttribution(JSON.parse(raw));
  } catch {
    return undefined;
  }
}

/** Persist first-touch attribution for the browser session (sessionStorage after marketing consent). */
export function persistAttribution(data: LeadAttribution): void {
  if (typeof window === "undefined" || !readStoredConsent()?.preferences.marketing || !hasAttributionFields(data)) return;

  const existing = readSessionAttribution();
  if (existing) return;

  try {
    sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable — lead submission still works.
  }
}

/** Capture valid URL parameters and persist first-touch attribution. */
export function captureAttributionFromSearch(search: string): void {
  const parsed = parseAttributionFromSearchParams(search);
  if (hasAttributionFields(parsed)) {
    persistAttribution(parsed);
  }
}

/** Read stored attribution for lead submission (SSR-safe). */
export function getStoredAttribution(): LeadAttribution | undefined {
  if (!readStoredConsent()?.preferences.marketing) return undefined;
  return readSessionAttribution();
}
