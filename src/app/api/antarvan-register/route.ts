import { NextResponse } from "next/server";

type AppsScriptResponse = {
  ok: boolean;
  error?: string;
};

function isAppsScriptResponse(value: unknown): value is AppsScriptResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "ok" in value &&
    typeof value.ok === "boolean" &&
    (!("error" in value) || typeof value.error === "string")
  );
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const scriptUrl = process.env.ANTARVAN_SHEET_WEBHOOK;
  const secret = process.env.ANTARVAN_SHEET_SECRET;
  if (!scriptUrl || !secret) {
    console.error("Antarvan registration service is missing its webhook URL or secret");
    return NextResponse.json(
      { error: "The registration service is not configured." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, secret }),
      cache: "no-store",
    });
    const responseText = await response.text();

    let result: unknown;
    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Antarvan registration endpoint returned invalid JSON", response.status);
      return NextResponse.json(
        { error: "The registration service returned an invalid response." },
        { status: 502 },
      );
    }

    if (!response.ok || !isAppsScriptResponse(result) || !result.ok) {
      const message = isAppsScriptResponse(result) && result.error
        ? result.error
        : "Unable to submit your registration.";
      return NextResponse.json({ error: message }, { status: 502 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Antarvan registration submission error", error);
    return NextResponse.json(
      { error: "Unable to reach the registration service. Please try again." },
      { status: 502 },
    );
  }
}
