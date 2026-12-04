import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import Hero from "@/components/home/Hero";
import Results from "@/components/home/Results";
import Person from "@/components/home/Person";
import WhatIWorkOn from "@/components/home/WhatIWorkOn";
import WhyWorkWithMe from "@/components/home/WhyWorkWithMe";
import HowIThink from "@/components/home/HowIThink";
import ProblemPrompt from "@/components/home/ProblemPrompt";
import Testimonials from "@/components/home/Testimonials";
import WhoThisIsFor from "@/components/home/WhoThisIsFor";
import StartForm from "@/components/home/StartForm";
import Faq from "@/components/home/Faq";
import Footer from "@/components/home/Footer";
import StickyBar from "@/components/home/StickyBar";
import WhatsAppButton from "@/components/home/WhatsAppButton";
import CtaDock from "@/components/home/CtaDock";
import HomeBehaviour from "@/components/home/HomeBehaviour";

const TITLE = "Performance Marketing Consultant in India | Shitanshu Kumar";
const SHORT = "Performance marketing judged on margin, not platform metrics.";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Shitanshu Kumar is a performance marketing consultant in India. He runs Google Ads, Meta Ads and LinkedIn Ads for D2C and lead generation businesses, and judges performance marketing on margin rather than platform metrics.",
  alternates: { canonical: "https://shitanshu.digital/" },
  authors: [{ name: "Shitanshu Kumar" }],
  // max-image-preview:large lets Google show the large thumbnail in results and Discover.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "profile",
    title: TITLE,
    description: SHORT,
    url: "https://shitanshu.digital/",
    siteName: "Shitanshu Kumar",
    locale: "en_IN",
    // 1200x630. Upload og-image.jpg to /public before launch.
    images: [
      {
        url: "https://shitanshu.digital/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shitanshu Kumar, performance marketing consultant. Performance marketing that answers to your P and L.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SHORT,
    images: ["https://shitanshu.digital/og-image.jpg"],
  },
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://shitanshu.digital/#website",
      url: "https://shitanshu.digital/",
      name: "Shitanshu Kumar",
      publisher: { "@id": "https://shitanshu.digital/#person" },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://shitanshu.digital/#profile",
      url: "https://shitanshu.digital/",
      name: TITLE,
      isPartOf: { "@id": "https://shitanshu.digital/#website" },
      mainEntity: { "@id": "https://shitanshu.digital/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://shitanshu.digital/#person",
      name: "Shitanshu Kumar",
      url: "https://shitanshu.digital/",
      jobTitle: "Performance Marketing Consultant",
      description:
        "Performance marketing consultant based in Noida, India, working with D2C and lead generation businesses on Google Ads, Meta Ads and LinkedIn Ads, judged on margin rather than platform metrics.",
      address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      knowsAbout: [
        "Performance marketing", "Performance marketing consulting", "Google Ads", "Meta Ads", "LinkedIn Ads",
        "Paid acquisition", "Conversion rate optimisation", "Marketing measurement", "Marketing attribution",
        "Break-even ROAS", "Marginal ROAS", "Customer acquisition cost", "Contribution margin",
      ],
      worksFor: { "@id": "https://bluvodigital.com/#organization" },
      founder: { "@id": "https://bluvodigital.com/#organization" },
      alumniOf: [
        { "@type": "Organization", name: "Neil Patel Digital" },
        { "@type": "Organization", name: "Outplay" },
      ],
      sameAs: ["https://www.linkedin.com/in/shitanshu-kumar1", "https://bluvodigital.com/"],
    },
    {
      "@type": "Organization",
      "@id": "https://bluvodigital.com/#organization",
      name: "Bluvo Digital",
      legalName: "Bluvo Digital Private Limited",
      url: "https://bluvodigital.com/",
      founder: { "@id": "https://shitanshu.digital/#person" },
    },
  ],
};

/*
 * The sections are direct children of <body>: the stylesheet targets
 * `body > div[data-section]`, so do not wrap them in another element.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={PERSON_SCHEMA} />
      <Hero />
      <Results />
      <Person />
      <WhatIWorkOn />
      <WhyWorkWithMe />
      <HowIThink />
      <ProblemPrompt context="performance-marketing" />
      <Testimonials />
      <WhoThisIsFor />
      <StartForm />
      <Faq />
      <Footer />
      <StickyBar />
      <WhatsAppButton />
      <CtaDock />
      <HomeBehaviour />
    </>
  );
}
