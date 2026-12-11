"use client";

import { useEffect, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import Button from "@/components/common/Button";

/** Fallback for browsers or frames where the async Clipboard API is unavailable or refused. */
function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  textarea.remove();
  return ok;
}

/**
 * Copies the given text to the clipboard and briefly confirms it.
 */
export default function CopyJsonButton({ text, label, copiedLabel }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(copyWithTextarea(text));
    }
  };

  const Icon = copied ? LuCheck : LuCopy;

  return (
    <Button size="sm" onClick={handleCopy} aria-live="polite">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{copied ? copiedLabel : label}</span>
    </Button>
  );
}
