import type { Metadata, Viewport } from "next";
import FontLinks from "@/components/shared/FontLinks";
import Year from "@/components/shared/Year";
import { GoogleTagManager, GoogleTagManagerNoScript, HubSpot } from "@/components/shared/Analytics";
import "./confirm.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shitanshu.digital"),
  icons: { icon: "/favicon.svg" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/**
 * Root layout for the confirmation pages (/thank-you/ and /meeting-booked/).
 * It is a separate root layout so its stylesheet never mixes with the homepage's.
 */
export default function ConfirmLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <GoogleTagManager />
        <FontLinks />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        <header className="hd">
          <div className="wrap in">
            <a className="mk" href="/">
              <span className="chrome">Shitanshu Kumar</span>
            </a>
            <a className="back" href="/">Back to the site</a>
          </div>
        </header>
        {children}
        <div className="foot">
          {"© "}
          <Year id="yr" /> Shitanshu Kumar {"· "}
          <a href="/privacy/">Privacy</a>
        </div>
        <HubSpot />
      </body>
    </html>
  );
}
