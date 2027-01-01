"use client";

import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  compact?: boolean;
};

export default function CopyEmailButton({
  email,
  compact = false,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn btn-secondary${compact ? " btn-sm" : ""}`}
      aria-live="polite"
    >
      {copied ? "Copied Email ✓" : "Copy Email"}
    </button>
  );
}
