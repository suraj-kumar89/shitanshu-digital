
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export async function sendLeadNotification(
  lead: Record<string, unknown>
) {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error("Supabase environment variables are missing.");
  }

  const response = await fetch(
    `${SUPABASE_URL}/functions/v1/send-lead-notification`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lead }),
      cache: "no-store",
    }
  );

  const responseText = await response.text();

  let result: any;

  try {
    result = responseText ? JSON.parse(responseText) : null;
  } catch {
    result = responseText;
  }

  if (!response.ok) {
    console.error("Edge Function error:", result);

    throw new Error(
      result?.error ||
      result?.message ||
      "Lead notification request failed."
    );
  }

  return result;
}
