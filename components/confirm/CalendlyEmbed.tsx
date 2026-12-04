"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const CAL_URL =
  "https://calendly.com/shitanshu-digital/30min?hide_gdpr_banner=1&hide_landing_page_details=1&background_color=0a0a0c&text_color=f5f5f7&primary_color=ff791b";

/** Calendly events mapped to the dataLayer events GTM listens for. */
const EVENT_MAP: Record<string, string> = {
  "calendly.profile_page_viewed": "ty_calendar_loaded",
  "calendly.date_and_time_selected": "ty_time_selected",
  "calendly.event_scheduled": "ty_call_scheduled",
};

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void };
  }
}

/** Inline Calendly diary with a loading placeholder and GTM tracking. */
export default function CalendlyEmbed() {
  const [ready, setReady] = useState(false);
  const widget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!e.data || typeof e.data.event !== "string") return;
      if (String(e.origin).indexOf("calendly.com") === -1) return;
      if (e.data.event === "calendly.profile_page_viewed") setReady(true);
      const mapped = EVENT_MAP[e.data.event];
      if (mapped) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: mapped });
      }
    };
    window.addEventListener("message", onMessage);
    // Drop the placeholder after six seconds whatever happens.
    const t = window.setTimeout(() => setReady(true), 6000);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(t);
    };
  }, []);

  // widget.js fills .calendly-inline-widget on its own the first time it loads.
  // When the script was already loaded (client-side navigation) fill it here.
  const ensureWidget = () => {
    window.setTimeout(() => {
      const el = widget.current;
      if (!el || el.querySelector("iframe") || !window.Calendly) return;
      window.Calendly.initInlineWidget({ url: CAL_URL, parentElement: el });
    }, 300);
  };

  return (
    <>
      <div className={ready ? "cal ready" : "cal"} id="cal">
        <div className="ph">
          <div className="sp" />
          <span>Loading the diary</span>
        </div>
        <div
          ref={widget}
          className="cw calendly-inline-widget"
          data-url={CAL_URL}
          style={{ minWidth: "100%", height: "640px" }}
        />
      </div>
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" onReady={ensureWidget} />
    </>
  );
}
