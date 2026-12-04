import type { Metadata } from "next";
import ConfirmMark from "@/components/confirm/ConfirmMark";
import ConversionEvent from "@/components/confirm/ConversionEvent";
import CalendlyEmbed from "@/components/confirm/CalendlyEmbed";

export const metadata: Metadata = {
  title: "Thank you | Shitanshu Kumar",
  description: "Your enquiry has reached Shitanshu Kumar.",
  alternates: { canonical: "https://shitanshu.digital/thank-you/" },
  openGraph: {
    type: "website",
    title: "Thank you | Shitanshu Kumar",
    description: "Your enquiry has reached Shitanshu Kumar.",
    url: "https://shitanshu.digital/thank-you/",
  },
};

export default function ThankYouPage() {
  return (
    <>
      <ConversionEvent event="enquiry_received" storageKey="sd_enq" idPrefix="enq" pagePath="/thank-you/" />
      <main>
        <div className="wrap">
          <ConfirmMark />
          <h1>
            <span className="chrome">Thank you.</span>
          </h1>
          <p className="sub">I have your enquiry and I will message you on WhatsApp, usually within a few hours.</p>
          <p className="or">Or take a slot now</p>
          <CalendlyEmbed />
        </div>
      </main>
    </>
  );
}
