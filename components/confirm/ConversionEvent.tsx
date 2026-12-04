"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const pushed = new Set<string>();

/**
 * Pushes a conversion event to the GTM dataLayer once per page load, with a
 * conversion_id kept in sessionStorage so a refresh reuses the same id
 * (GTM can dedupe on it).
 */
export default function ConversionEvent({
  event,
  storageKey,
  idPrefix,
  pagePath,
}: {
  event: string;
  storageKey: string;
  idPrefix: string;
  pagePath: string;
}) {
  useEffect(() => {
    if (pushed.has(event)) return;
    pushed.add(event);
    window.dataLayer = window.dataLayer || [];
    let id: string | null = null;
    try {
      id = sessionStorage.getItem(storageKey);
      if (!id) {
        id = idPrefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
        sessionStorage.setItem(storageKey, id);
      }
    } catch {
      /* private mode: push without an id rather than not at all */
    }
    window.dataLayer.push({ event, conversion_id: id, page_path: pagePath });
  }, [event, storageKey, idPrefix, pagePath]);
  return null;
}
