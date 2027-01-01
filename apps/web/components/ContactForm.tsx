"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useRef, useState } from "react";
import { buildMailtoFallback } from "../lib/contact";

const SUBJECT_OPTIONS = [
  "Professional Opportunity",
  "AI/ML Engineering Collaboration",
  "Backend or Infrastructure Project",
  "Research Discussion",
  "Technical Consultation",
  "General Inquiry",
] as const;

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  isDeliveryConfigured: boolean;
  recipientEmail: string;
};

export default function ContactForm({
  isDeliveryConfigured,
  recipientEmail,
}: ContactFormProps) {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [bannerMessage, setBannerMessage] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const focusFirstInvalid = (errs: Record<string, string>) => {
    if (errs.name) {
      nameRef.current?.focus();
    } else if (errs.email) {
      emailRef.current?.focus();
    } else if (errs.subject) {
      subjectRef.current?.focus();
    } else if (errs.message) {
      messageRef.current?.focus();
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateClient = (requireSenderEmail: boolean): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (
      requireSenderEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      errs.subject = "Please select a subject.";
    }
    if (formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    } else if (formData.message.length > 5000) {
      errs.message = "Message cannot exceed 5,000 characters.";
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBannerMessage("");
    setMailtoFallback(null);

    const clientErrs = validateClient(isDeliveryConfigured);
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      setStatus("error");
      setBannerMessage("Please fix the highlighted fields before continuing.");
      focusFirstInvalid(clientErrs);
      return;
    }

    if (!isDeliveryConfigured) {
      const mailto = buildMailtoFallback(recipientEmail, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });
      setStatus("success");
      setBannerMessage(
        "Your pre-filled message is ready. Launch your email client below or copy the address directly."
      );
      setMailtoFallback(mailto);
      window.location.href = mailto;
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
        errors?: Record<string, string>;
        mailtoUrl?: string;
      };

      if (response.ok && data.success) {
        setStatus("success");
        setBannerMessage(
          data.message || "Message sent! I typically respond within 24–48 hours."
        );
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
      } else {
        setStatus("error");
        if (data.errors) {
          setFieldErrors(data.errors);
          focusFirstInvalid(data.errors);
        }
        setBannerMessage(data.error || "Unable to send message right now.");
        if (data.mailtoUrl) {
          setMailtoFallback(data.mailtoUrl);
        }
      }
    } catch {
      setStatus("error");
      setBannerMessage(
        "Network error. Check your connection or use direct email."
      );
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    });
    setFieldErrors({});
    setStatus("idle");
    setBannerMessage("");
    setMailtoFallback(null);
  };

  const charCount = formData.message.length;

  return (
    <form onSubmit={handleSubmit} className="contact-form-panel" noValidate>
      {!isDeliveryConfigured ? (
        <div className="form-banner" role="note">
          <strong>Direct Email Composer:</strong> Fill out the fields below to
          open a pre-addressed draft to{" "}
          <code className="inline-code">{recipientEmail}</code> in your email
          app.
        </div>
      ) : null}

      <div className="sr-only-honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <input
            ref={nameRef}
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength={100}
            disabled={status === "submitting"}
            className={`form-input${fieldErrors.name ? " input-error" : ""}`}
            placeholder="Your full name…"
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
          />
          {fieldErrors.name ? (
            <p className="form-field-error" role="alert">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            <span>Email Address</span>
            {!isDeliveryConfigured ? <span>Optional</span> : null}
          </label>
          <input
            ref={emailRef}
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required={isDeliveryConfigured}
            maxLength={254}
            spellCheck={false}
            disabled={status === "submitting"}
            className={`form-input${fieldErrors.email ? " input-error" : ""}`}
            placeholder="your@email.com"
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
          />
          {fieldErrors.email ? (
            <p className="form-field-error" role="alert">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="subject" className="form-label">
          Subject
        </label>
        <select
          ref={subjectRef}
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          disabled={status === "submitting"}
          className={`form-select${fieldErrors.subject ? " input-error" : ""}`}
          aria-invalid={Boolean(fieldErrors.subject)}
        >
          <option value="">Select an inquiry topic…</option>
          {SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldErrors.subject ? (
          <p className="form-field-error" role="alert">
            {fieldErrors.subject}
          </p>
        ) : null}
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          <span>Message</span>
          <span className={`char-count${charCount > 4500 ? " warn" : ""}`}>
            {charCount} / 5000
          </span>
        </label>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          maxLength={5000}
          rows={5}
          disabled={status === "submitting"}
          className={`form-textarea${fieldErrors.message ? " input-error" : ""}`}
          placeholder="Share details on your AI system, architecture problem, or role…"
          aria-invalid={Boolean(fieldErrors.message)}
        />
        {fieldErrors.message ? (
          <p className="form-field-error" role="alert">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {bannerMessage ? (
        <div
          className={`form-banner ${status === "success" ? "form-banner-success" : "form-banner-error"}`}
          role="status"
          aria-live="polite"
        >
          <p>{bannerMessage}</p>
          {mailtoFallback ? (
            <a href={mailtoFallback} className="btn btn-sm form-fallback-btn">
              Open Pre-filled Email →
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="form-actions">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn"
        >
          {status === "submitting"
            ? "Sending…"
            : isDeliveryConfigured
              ? "Send Message →"
              : "Compose Email →"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={status === "submitting"}
          className="btn btn-ghost"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
