"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { captureAttributionFromSearch, ATTRIBUTION_STORAGE_KEY } from "@/lib/leads/attribution";
import { readStoredConsent, CONSENT_UPDATED_EVENT } from "@/lib/consent";

function Capture() {
  const searchParams = useSearchParams();
  useEffect(() => {
    const capture = () => {
      if (readStoredConsent()?.preferences.marketing) {
        captureAttributionFromSearch(searchParams.toString());
      } else {
        try { sessionStorage.removeItem(ATTRIBUTION_STORAGE_KEY); } catch { /* storage unavailable */ }
      }
    };
    capture();
    window.addEventListener(CONSENT_UPDATED_EVENT, capture);
    return () => window.removeEventListener(CONSENT_UPDATED_EVENT, capture);
  }, [searchParams]);
  return null;
}

export default function AttributionCapture() {
  return <Suspense fallback={null}><Capture /></Suspense>;
}
