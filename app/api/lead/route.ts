import { NextResponse } from "next/server";

interface LeadPayload {
  contact?: string;
  email?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;
    const contact = body.contact?.trim() ?? "";
    const email = body.email?.trim() ?? "";

    if (!contact || !email) {
      return NextResponse.json(
        { error: "Please enter both your contact number and email." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact,
          email,
          submittedAt: new Date().toISOString(),
        }),
      });
    } else {
      console.info("[Lead Inquiry]", {
        contact,
        email,
        submittedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      reference: `AR-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send right now. Reach us directly below." },
      { status: 500 }
    );
  }
}
