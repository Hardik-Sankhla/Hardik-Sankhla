import { NextRequest, NextResponse } from "next/server";
import profileJson from "../../../generated/profile.json";
import {
  SlidingWindowLimiter,
  buildMailtoFallback,
  type ContactPayload,
  type ValidatedContact,
  validateContactPayload,
} from "../../../lib/contact";
import type { ProfileData } from "../../../lib/types";

const profile = profileJson as ProfileData;
const contactLimiter = new SlidingWindowLimiter(10, 60_000);

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

async function deliverViaResend(data: ValidatedContact, toEmail: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return false;
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[Portfolio] ${data.subject}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
    }),
    signal: AbortSignal.timeout(5000),
  });

  return response.ok;
}

async function deliverViaWebhook(
  data: ValidatedContact,
  clientIp: string
): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return false;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: "hardik-sankhla-portfolio",
      receivedAt: new Date().toISOString(),
      clientIp,
      ...data,
    }),
    signal: AbortSignal.timeout(5000),
  });

  return response.ok;
}

async function deliverViaWeb3Forms(data: ValidatedContact): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return false;
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name: data.name,
      email: data.email,
      subject: `[Portfolio] ${data.subject}`,
      message: data.message,
    }),
    signal: AbortSignal.timeout(5000),
  });

  return response.ok;
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rate = contactLimiter.check(clientIp);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMITED",
        error: `Too many requests. Please wait ${rate.retryAfterSeconds}s and try again.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: "INVALID_JSON",
        error: "Request body must be valid JSON.",
      },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        success: false,
        code: "VALIDATION_ERROR",
        error: validation.error,
        errors: validation.errors,
      },
      { status: validation.status }
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || profile.identity.email;
  const mailtoUrl = buildMailtoFallback(toEmail, validation.data);

  try {
    if (await deliverViaResend(validation.data, toEmail)) {
      return NextResponse.json(
        {
          success: true,
          deliveredVia: "resend",
          message: "Message sent! I typically respond within 24–48 hours.",
        },
        { status: 201, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (await deliverViaWebhook(validation.data, clientIp)) {
      return NextResponse.json(
        {
          success: true,
          deliveredVia: "webhook",
          message: "Message delivered! I typically respond within 24–48 hours.",
        },
        { status: 201, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (await deliverViaWeb3Forms(validation.data)) {
      return NextResponse.json(
        {
          success: true,
          deliveredVia: "web3forms",
          message: "Message sent! I typically respond within 24–48 hours.",
        },
        { status: 201, headers: { "Cache-Control": "no-store" } }
      );
    }
  } catch (err) {
    console.error("Contact delivery provider error:", err);
    return NextResponse.json(
      {
        success: false,
        code: "DELIVERY_ERROR",
        error:
          "Email relay encountered a temporary error. Use the direct email button below so your message is not lost.",
        mailtoUrl,
      },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Honest fallback when no server email/webhook provider is configured in environment
  return NextResponse.json(
    {
      success: false,
      code: "DELIVERY_UNCONFIGURED",
      error:
        "Automated email relay is not configured on this environment yet. Click below to open your pre-filled message in your email client.",
      mailtoUrl,
    },
    { status: 503, headers: { "Cache-Control": "no-store" } }
  );
}
