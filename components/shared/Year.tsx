"use client";

import { useEffect, useState } from "react";

/** The current year, refreshed in the browser so a cached build never shows a stale one. */
export default function Year({ id, fallback = 2026 }: { id?: string; fallback?: number }) {
  const [year, setYear] = useState(fallback);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span id={id}>{year}</span>;
}
