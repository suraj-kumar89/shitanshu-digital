import type { Metadata, Viewport } from "next";
import FontLinks from "@/components/shared/FontLinks";
import { GoogleTagManager, GoogleTagManagerNoScript, HubSpot } from "@/components/shared/Analytics";
import "./home.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shitanshu.digital"),
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/** Root layout for the homepage (and any future pages that share its styles). */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <GoogleTagManager />
        <FontLinks jakarta />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        {children}
        <HubSpot />
      </body>
    </html>
  );
}
