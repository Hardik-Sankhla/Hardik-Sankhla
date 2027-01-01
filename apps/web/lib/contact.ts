export type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
};

export type ValidatedContact = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactValidationResult =
  | { ok: true; data: ValidatedContact }
  | { ok: false; status: 400; error: string; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isContactDeliveryConfigured(
  env: Record<string, string | undefined> = process.env
): boolean {
  return Boolean(
    env.RESEND_API_KEY?.trim() ||
      env.WEB3FORMS_ACCESS_KEY?.trim() ||
      env.CONTACT_WEBHOOK_URL?.trim()
  );
}

export function validateContactPayload(
  payload: ContactPayload | null | undefined
): ContactValidationResult {
  if (!payload || typeof payload !== "object") {
    return {
      ok: false,
      status: 400,
      error: "Invalid request payload.",
      errors: { form: "JSON object required." },
    };
  }

  const website = typeof payload.website === "string" ? payload.website.trim() : "";
  if (website.length > 0) {
    return {
      ok: false,
      status: 400,
      error: "Invalid submission.",
      errors: { form: "Automated submission rejected." },
    };
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = "Full name is required.";
  } else if (name.length < 2 || name.length > 100) {
    errors.name = "Name must be between 2 and 100 characters.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_RE.test(email)) {
    errors.email = "Please provide a valid email address.";
  }

  if (!subject) {
    errors.subject = "Subject is required.";
  } else if (subject.length < 2 || subject.length > 150) {
    errors.subject = "Subject must be between 2 and 150 characters.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 5000) {
    errors.message = "Message cannot exceed 5,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      status: 400,
      error: "Please correct the highlighted fields.",
      errors,
    };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

export function buildMailtoFallback(
  toEmail: string,
  data: ValidatedContact
): string {
  const subject = encodeURIComponent(`[Portfolio] ${data.subject}`);
  const senderLine = data.email ? `From: ${data.name} (${data.email})` : `From: ${data.name}`;
  const body = encodeURIComponent(`${senderLine}\n\n${data.message}`);
  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
}

export class SlidingWindowLimiter {
  private readonly hits = new Map<string, number[]>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests = 10, windowMs = 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, nowMs: number = Date.now()): {
    allowed: boolean;
    remaining: number;
    retryAfterSeconds: number;
  } {
    const cutoff = nowMs - this.windowMs;
    const timestamps = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);

    if (timestamps.length >= this.maxRequests) {
      const oldest = timestamps[0];
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + this.windowMs - nowMs) / 1000)
      );
      this.hits.set(key, timestamps);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds,
      };
    }

    timestamps.push(nowMs);
    this.hits.set(key, timestamps);

    if (this.hits.size > 500) {
      for (const [k, list] of this.hits.entries()) {
        if (list.every((ts) => ts <= cutoff)) {
          this.hits.delete(k);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - timestamps.length),
      retryAfterSeconds: 0,
    };
  }
}
