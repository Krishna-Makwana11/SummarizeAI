"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Check, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SummarizationMethod } from "@/types/summarizer";

interface MethodSelectorProps {
  value: SummarizationMethod;
  onChange: (method: SummarizationMethod) => void;
}

const METHODS: Array<{
  id: SummarizationMethod;
  title: string;
  type: string;
  description: string;
  technology: string;
  icon: typeof FileText;
}> = [
  {
    id: "traditional",
    title: "Traditional NLP",
    type: "Extractive Summarization",
    description:
      "Identifies and extracts the most important sentences from the original text.",
    technology: "TF-IDF, NLTK",
    icon: FileText,
  },
  {
    id: "transformer",
    title: "Transformer Model",
    type: "Abstractive Summarization",
    description:
      "Generates a concise summary by learning contextual relationships between words and sentences.",
    technology: "PyTorch, Transformer",
    icon: BrainCircuit,
  },
];

export function MethodSelector({ value, onChange }: MethodSelectorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-foreground">
          Summarization Method
        </label>
        <span className="text-xs text-muted-foreground">
          {value === "traditional"
            ? "Extractive · Verbatim sentences"
            : "Abstractive · Neural synthesis"}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Summarization method"
        className="grid gap-3 sm:grid-cols-2"
      >
        {METHODS.map((method) => {
          const Icon = method.icon;
          const isSelected = value === method.id;
          const isTraditional = method.id === "traditional";

          return (
            <button
              key={method.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(method.id)}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0075de]",
                isSelected
                  ? "border-[#0075de] bg-[#0075de]/[0.04] dark:bg-[#0075de]/[0.08]"
                  : "border-border bg-background/60 hover:border-foreground/20 hover:bg-muted/40"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="workspace-method-highlight"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[#0075de]"
                />
              )}

              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors",
                      isTraditional
                        ? "bg-[#2a9d99]/14 text-[#2a9d99]"
                        : "bg-[#d6b6f6]/25 text-[#6b46c1] dark:text-[#d6b6f6]"
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>

                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                      isSelected
                        ? "border-[#0075de] bg-[#0075de] text-white"
                        : "border-border bg-card"
                    )}
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {method.title}
                  </h4>
                  <p className="text-xs font-medium text-muted-foreground">
                    {method.type}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {method.description}
                </p>
              </div>

              <div className="mt-3.5 border-t border-border pt-2.5">
                <Badge variant="outline" className="text-[11px]">
                  {method.technology}
                </Badge>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
