import Script from "next/script";
import { getPage } from "@/lib/pages";

export default function LandingPage({ slug }: { slug: string }) {
  const page = getPage(slug);
  if (!page) return null;

  return (
    <>
      {page.css ? <style dangerouslySetInnerHTML={{ __html: page.css }} /> : null}
      <main
        className={`landing-page landing-page--${slug}`}
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: page.graph }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: page.faq }}
      />
      <Script src="/lp.js" strategy="afterInteractive" />
    </>
  );
}
