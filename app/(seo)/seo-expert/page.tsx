import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { getPage } from "@/lib/pages";

export function generateMetadata(): Metadata {
  const page = getPage("seo-expert");
  if (!page) return { title: "SEO Services | Shitanshu Kumar" };

  return {
    title: page.title,
    description: page.description,
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      title: page.ogTitle,
      description: page.ogDescription,
      url: page.path,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default function Page() {
  return <LandingPage slug="seo-expert" />;
}
