
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export async function saveLead(lead: Record<string, unknown>) {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error("Supabase environment variables are missing.");
  }

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/website_leads`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(lead),
      cache: "no-store",
    }
  );

  const responseText = await response.text();

  if (!response.ok) {
    let result: any;

    try {
      result = responseText ? JSON.parse(responseText) : null;
    } catch {
      result = responseText;
    }

    console.error("Supabase insert error:", {
      status: response.status,
      result,
    });

    throw new Error(
      result?.message ||
      result?.details ||
      "Database insertion failed."
    );
  }

  console.log("[Supabase] Lead inserted successfully.");

  return { success: true };
}
