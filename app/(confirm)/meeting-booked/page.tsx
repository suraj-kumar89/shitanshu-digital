import type { Metadata } from "next";
import ConfirmMark from "@/components/confirm/ConfirmMark";
import ConversionEvent from "@/components/confirm/ConversionEvent";

export const metadata: Metadata = {
  title: "Your call is booked | Shitanshu Kumar",
  description: "Your call with Shitanshu Kumar is confirmed.",
  alternates: { canonical: "https://shitanshu.digital/meeting-booked/" },
  openGraph: {
    type: "website",
    title: "Your call is booked | Shitanshu Kumar",
    description: "Your call with Shitanshu Kumar is confirmed.",
    url: "https://shitanshu.digital/meeting-booked/",
  },
};

export default function MeetingBookedPage() {
  return (
    <>
      <ConversionEvent event="meeting_booked" storageKey="sd_mtg" idPrefix="mtg" pagePath="/meeting-booked/" />
      <main>
        <div className="wrap">
          <ConfirmMark />
          <h1>
            <span className="chrome">You are booked in.</span>
          </h1>
          <p className="sub">The invite is in your inbox with the calendar entry and the video link. See you there.</p>
        </div>
      </main>
    </>
  );
}
