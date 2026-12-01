"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  CheckCircle2,
  FileText,
  Sparkles,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-blue-500/20 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/95 p-5 shadow-2xl shadow-indigo-500/10 backdrop-blur-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-medium text-muted-foreground">
              SummarAI Pipeline Preview
            </span>
          </div>
          <Badge variant="violet">Dual NLP Engine</Badge>
        </div>

        <div className="space-y-4">
          {/* Source Document Card */}
          <div className="rounded-2xl border border-border/70 bg-muted/40 p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <FileText className="h-4 w-4 text-indigo-500" />
                <span>Research_Paper_Draft.pdf</span>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                1,420 words
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-300/70 dark:bg-slate-700/70" />
              <div className="h-2 w-11/12 rounded-full bg-slate-300/70 dark:bg-slate-700/70" />
              <div className="h-2 w-4/5 rounded-full bg-indigo-400/45 dark:bg-indigo-500/40" />
              <div className="h-2 w-10/12 rounded-full bg-slate-300/60 dark:bg-slate-700/60" />
            </div>
          </div>

          {/* Processing Bridge */}
          <div className="flex items-center justify-between gap-3 px-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/40 to-indigo-500" />
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300"
            >
              <BrainCircuit className="h-3.5 w-3.5" />
              <span>TF-IDF / PyTorch Attention</span>
            </motion.div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-violet-500/40 to-violet-500" />
          </div>

          {/* Generated Summary Card */}
          <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/[0.06] via-card to-violet-500/[0.06] p-4">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Concise Summary Output</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                78% compressed
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Encoder-decoder Transformers replace sequential recurrence with
              scaled dot-product self-attention, enabling parallel sequence
              modeling and fluent abstractive synthesis alongside dependable
              TF-IDF extractive baselines.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-background/80 px-2 py-1 text-[11px] font-medium text-foreground border border-border/70">
                <Zap className="h-3 w-3 text-amber-500" />
                Demo Sample
              </span>
              <span className="rounded-md bg-background/80 px-2 py-1 text-[11px] font-mono text-muted-foreground border border-border/70">
                34 summary words
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
