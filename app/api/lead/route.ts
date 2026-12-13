import { NextResponse } from "next/server";

interface LeadPayload {
  name?: string;
  email?: string;
  company?: string;
  stack?: string;
  workflow?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const stack = body.stack?.trim() ?? "";
    const workflow = body.workflow?.trim() ?? "";

    if (!name || !email || !workflow) {
      return NextResponse.json(
        { error: "Please provide your name, work email, and workflow details." },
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
          name,
          email,
          company,
          stack,
          workflow,
          submittedAt: new Date().toISOString(),
        }),
      });
    } else {
      console.info("[Lead Inquiry]", {
        name,
        email,
        company,
        stack,
        workflow,
        submittedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      reference: `AR-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
