
import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/supabase";
import { sendLeadNotification } from "@/lib/lead-notification";

export const runtime = "nodejs";

// Safely clean optional string values
const cleanString = (value: unknown): string | null => {
  if (typeof value !== "string") return null;

  const cleaned = value.trim();
  return cleaned.length > 0 ? cleaned : null;
};

// Safely clean PostgreSQL text[] values
const cleanStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (item): item is string =>
        typeof item === "string" && item.trim().length > 0
    )
    .map((item) => item.trim());
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validate required fields
    const name = cleanString(body.name);
    const email = cleanString(body.email);

    if (!name || !email) {
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: "Name and email are required.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          saved: false,
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // 2. Prepare lead data
    const problem = cleanString(body.problem);
    const message = cleanString(body.message);

    const problems = cleanStringArray(body.problems);

    const finalProblems =
      problems.length > 0
        ? problems
        : problem
          ? [problem]
          : message
            ? [message]
            : [];

    const lead: Record<string, unknown> = {
      // Required database fields
      name,
      email: email.toLowerCase(),
      phone: cleanString(body.phone) ?? "",

      // PostgreSQL text[] fields
      channels: cleanStringArray(body.channels),
      problems: finalProblems,

      // Optional fields
      website: cleanString(body.website),
      spend: cleanString(body.spend),
      service: cleanString(body.service),
      message,
      problem,
      context: cleanString(body.context),
      interest: cleanString(body.interest),

      // Form identification
      source_form:
        cleanString(body.source_form) || "nextjs_start_form",

      // Page tracking
      landing_page: cleanString(body.landing_page),
      referrer: cleanString(body.referrer),

      // UTM tracking
      utm_source: cleanString(body.utm_source),
      utm_medium: cleanString(body.utm_medium),
      utm_campaign: cleanString(body.utm_campaign),
      utm_term: cleanString(body.utm_term),
      utm_id: cleanString(body.utm_id),
    };

    console.log("[Enquiry] Submission received:", {
      source_form: lead.source_form,
      phoneProvided: Boolean(lead.phone),
      channelsCount: (lead.channels as string[]).length,
      problemsCount: (lead.problems as string[]).length,
    });

    // 3. Save lead in existing Supabase table
    await saveLead(lead);

    console.log("[Enquiry] Lead saved successfully:", {
      email: lead.email,
      source_form: lead.source_form,
    });

    // 4. Trigger existing HubSpot + Resend Edge Function
    let notificationSent = false;

    try {
      const notificationResult = await sendLeadNotification(lead);

      notificationSent = notificationResult?.success === true;

      if (!notificationSent) {
        console.error(
          "[Enquiry] Notification integration reported failure:",
          notificationResult?.results || notificationResult
        );
      } else {
        console.log(
          "[Enquiry] HubSpot + Resend notification completed."
        );
      }
    } catch (notificationError) {
      console.error(
        "[Enquiry] Notification failed:",
        notificationError
      );
    }

    // 5. Return successful database submission
    return NextResponse.json(
      {
        success: true,
        saved: true,
        notificationSent,
        message: "Your enquiry has been submitted successfully.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("[Enquiry API] Error:", error);

    return NextResponse.json(
      {
        success: false,
        saved: false,
        notificationSent: false,
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
