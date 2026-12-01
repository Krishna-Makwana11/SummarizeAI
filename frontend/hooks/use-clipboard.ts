"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

export function useClipboard(timeoutMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string, key = "default", label = "Summary") => {
      if (!text.trim()) {
        toast.error("Nothing to copy yet.");
        return false;
      }

      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        toast.success(`${label} copied to clipboard`);
        setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current));
        }, timeoutMs);
        return true;
      } catch {
        toast.error("Unable to access clipboard. Please copy manually.");
        return false;
      }
    },
    [timeoutMs]
  );

  return { copiedKey, copy };
}
