"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/clipboard";

interface CopyPrayerButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  compact?: boolean;
}

export function CopyPrayerButton({
  text,
  label = "Sao chép lời kinh",
  copiedLabel = "Đã sao chép",
  compact = false,
}: CopyPrayerButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyToClipboard(text);
    setCopied(ok);
    if (ok) {
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`no-print inline-flex cursor-pointer items-center gap-1.5 border-b font-sans transition-colors ${
        compact ? "py-0.5 text-[11.5px]" : "py-1 text-xs"
      } ${
        copied
          ? "border-burgundy font-medium text-burgundy"
          : "border-transparent text-slate-ink hover:border-burgundy/60 hover:text-burgundy"
      }`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
