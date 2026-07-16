"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export default function ConversionTracker() {
  const conversionSendTo = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source = params.get("source");
    const eventParams = source ? { form_source: source } : {};

    if (typeof window.gtag === "function") {
      window.gtag("event", "team_arora", eventParams);

      if (conversionSendTo) {
        window.gtag("event", "conversion", { send_to: conversionSendTo });
      }

      return;
    }

    if (gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "team_arora",
        ...eventParams,
      });

      if (conversionSendTo) {
        window.dataLayer.push({
          event: "conversion",
          send_to: conversionSendTo,
        });
      }
    }
  }, [conversionSendTo, gtmId]);

  return null;
}
