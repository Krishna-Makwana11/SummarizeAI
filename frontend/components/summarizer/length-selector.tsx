"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SummaryLength } from "@/types/summarizer";

interface LengthSelectorProps {
  value: SummaryLength;
  onChange: (length: SummaryLength) => void;
  layoutGroupId?: string;
}

const LENGTH_OPTIONS: Array<{
  id: SummaryLength;
  label: string;
  hint: string;
}> = [
  { id: "short", label: "Short", hint: "~25% length" },
  { id: "medium", label: "Medium", hint: "~45% length" },
  { id: "long", label: "Long", hint: "~65% length" },
];

export function LengthSelector({
  value,
  onChange,
  layoutGroupId = "summary-length-pill",
}: LengthSelectorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-foreground">
          Summary Length
        </label>
        <span className="text-xs text-muted-foreground">
          Target compression
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Summary length"
        className="grid grid-cols-3 gap-1 rounded-[10px] border border-border bg-muted/70 p-1"
      >
        {LENGTH_OPTIONS.map((option) => {
          const isSelected = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.id)}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-[8px] px-3 py-1.5 text-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0075de]",
                isSelected
                  ? "text-[#0075de] dark:text-[#62aef0]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId={layoutGroupId}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-[8px] border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                />
              )}
              <span className="relative z-10 text-sm font-semibold">
                {option.label}
              </span>
              <span className="relative z-10 text-[11px] text-muted-foreground">
                {option.hint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
