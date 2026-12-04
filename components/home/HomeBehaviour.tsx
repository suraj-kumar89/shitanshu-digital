"use client";

import { useEffect } from "react";
import { Bag } from "@/lib/home/scope";
import { initHome } from "@/lib/home/behaviour";

/** Runs the homepage animations, carousel, forms, sticky bar and dock. Renders nothing. */
export default function HomeBehaviour() {
  useEffect(() => {
    const bag = new Bag();
    initHome(bag);
    return () => bag.dispose();
  }, []);
  return null;
}
