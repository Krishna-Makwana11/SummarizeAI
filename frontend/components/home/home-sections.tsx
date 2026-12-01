"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Check,
  CopyCheck,
  FileSearch,
  FileText,
  FileUp,
  GitCompare,
  Layers,
  SlidersHorizontal,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    title: "Intelligent Text Summarization",
    description:
      "Distill dense articles, essays, and long-form papers into clear takeaways aligned to Short, Medium, or Long length targets.",
    icon: Sparkles,
    tileBg: "bg-[#62aef0]/15 text-[#0075de] dark:text-[#62aef0]",
  },
  {
    title: "PDF and Word Document Support",
    description:
      "Drag and drop .pdf, .docx, or .txt files with instant validation, upload progress feedback, and clean document previews.",
    icon: FileUp,
    tileBg: "bg-[#2a9d99]/15 text-[#2a9d99]",
  },
  {
    title: "Traditional NLP Summarization",
    description:
      "Extractive sentence ranking powered by NLTK tokenization and TF-IDF weighting for faithful, verbatim key-sentence selection.",
    icon: FileText,
    tileBg: "bg-[#dd5b00]/12 text-[#dd5b00]",
  },
  {
    title: "Transformer-Based Summarization",
    description:
      "Abstractive synthesis built around a custom PyTorch encoder-decoder Transformer with multi-head self-attention.",
    icon: BrainCircuit,
    tileBg: "bg-[#d6b6f6]/25 text-[#7c4dff] dark:text-[#d6b6f6]",
  },
  {
    title: "Model Comparison",
    description:
      "Inspect Traditional NLP and Transformer summaries side by side alongside illustrative ROUGE-1, ROUGE-2, and ROUGE-L benchmarks.",
    icon: GitCompare,
    tileBg: "bg-[#ff64c8]/15 text-[#c93696] dark:text-[#ff64c8]",
  },
  {
    title: "Summary Analytics",
    description:
      "Track original word counts, summary word counts, compression percentages, and simulated latency across every run.",
    icon: BarChart3,
    tileBg: "bg-[#1aae39]/14 text-[#1aae39]",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Upload or paste your document",
    description:
      "Paste any passage directly or drop a PDF, Word (.docx), or TXT document into the workspace.",
    visual: "Input · 1,420 words",
    accentColor: "#62aef0",
    icon: FileSearch,
  },
  {
    step: "02",
    title: "Choose your summarization method",
    description:
      "Pick Traditional Extractive NLP (TF-IDF, NLTK) or our custom PyTorch Transformer, plus your target length.",
    visual: "Method · TF-IDF / Attention",
    accentColor: "#d6b6f6",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title: "Generate your summary",
    description:
      "Run the pipeline to reveal a concise summary alongside compression ratio and word-count analytics.",
    visual: "Output · 78% compressed",
    accentColor: "#2a9d99",
    icon: Workflow,
  },
  {
    step: "04",
    title: "Copy or download the result",
    description:
      "Copy to clipboard in one click or export cleanly as a TXT or PDF report.",
    visual: "Export · TXT / PDF",
    accentColor: "#1aae39",
    icon: CopyCheck,
  },
];

const TECHNOLOGIES = [
  {
    name: "Next.js",
    role: "App Router Framework",
    detail: "Hybrid server/client rendering and smooth multi-page routing.",
    dotColor: "#62aef0",
  },
  {
    name: "TypeScript",
    role: "End-to-End Type Safety",
    detail: "Typed request/response contracts across UI and API service layers.",
    dotColor: "#0075de",
  },
  {
    name: "Tailwind CSS",
    role: "Editorial Design System",
    detail: "Warm paper light canvas and refined dark charcoal surfaces.",
    dotColor: "#2a9d99",
  },
  {
    name: "Python",
    role: "Core NLP Ecosystem",
    detail: "Powers text preprocessing, corpus pipelines, and model training.",
    dotColor: "#dd5b00",
  },
  {
    name: "FastAPI",
    role: "REST Inference Backend",
    detail: "Planned high-speed API serving /api/summarize/* endpoints.",
    dotColor: "#1aae39",
  },
  {
    name: "PyTorch",
    role: "Custom Transformer",
    detail: "Encoder-decoder attention architecture implemented from scratch.",
    dotColor: "#ff64c8",
  },
  {
    name: "NLTK",
    role: "Linguistic Preprocessing",
    detail: "Sentence boundary detection, tokenization, and stop-word filtering.",
    dotColor: "#d6b6f6",
  },
  {
    name: "Scikit-learn",
    role: "TF-IDF Vectorization",
    detail: "Term-frequency matrix scoring for extractive sentence selection.",
    dotColor: "#62aef0",
  },
];

export function HomeSections() {
  return (
    <div className="relative">
      {/* FULL-SCREEN MOUNTAIN SCENERY HERO (POWERED BY GLOBAL SCENIC BACKGROUND) */}
      <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-4 pt-28 pb-8 sm:px-6 sm:pt-32 sm:pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#f6f5f4]/88 via-[#f6f5f4]/45 to-transparent dark:from-[#161616]/90 dark:via-[#161616]/50"
        />

        <div className="h-2 sm:h-4" />

        {/* Centered Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#191918] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md dark:border-white/[0.15] dark:bg-[#1f1f1f]/75 dark:text-[#f2f2f0]">
              <Sparkles
                className="h-3.5 w-3.5 text-[#0075de] dark:text-[#62aef0]"
                aria-hidden="true"
              />
              AI-Powered NLP Summarization Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 text-4xl font-bold tracking-[-0.035em] text-[#191918] dark:text-[#f2f2f0] sm:text-5xl lg:text-[64px] lg:leading-[1.06]"
          >
            Turn Complexity Into{" "}
            <span className="text-[#0075de] dark:text-[#62aef0]">Clarity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-[1.6] text-[#3a3a37] dark:text-[#d4d4cf] sm:text-lg"
          >
            Transform lengthy articles, research papers, and documents into
            meaningful summaries with intelligent NLP.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button asChild variant="primaryPill" size="lg">
              <Link href="/summarizer">
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <a href="#features">Explore Features</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Bottom Supporting Elements & Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="relative z-10 mt-12 flex w-full max-w-4xl flex-col items-center gap-5"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-black/[0.08] bg-white/75 px-5 py-2 text-xs font-medium text-[#3a3a37] backdrop-blur-md dark:border-white/[0.12] dark:bg-[#1f1f1f]/75 dark:text-[#e5e5e0]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#dd5b00]"
                aria-hidden="true"
              />
              Extractive TF-IDF Summarization
            </span>
            <span className="hidden h-3 w-px bg-black/15 dark:bg-white/20 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#d6b6f6]"
                aria-hidden="true"
              />
              Custom PyTorch Transformer
            </span>
            <span className="hidden h-3 w-px bg-black/15 dark:bg-white/20 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#2a9d99]"
                aria-hidden="true"
              />
              Intelligent Model Comparison
            </span>
          </div>

          <a
            href="#features"
            aria-label="Scroll to features"
            className="group inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#191918] shadow-xs backdrop-blur-md transition-colors hover:bg-white dark:border-white/[0.14] dark:bg-[#1f1f1f]/80 dark:text-[#f2f2f0] dark:hover:bg-[#2a2a2a]"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 2.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </section>

      {/* BELOW-THE-FOLD SECTIONS OVER TRANSLUCENT SCENIC CANVAS */}
      <div className="relative bg-[#f6f5f4]/[0.88] backdrop-blur-md dark:bg-[#161616]/[0.86]">
        {/* FEATURES SECTION – WARM PAPER CANVAS */}
        <section
          id="features"
          className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
        >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl space-y-3 text-center"
        >
          <Badge variant="outline">Capabilities</Badge>
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
            Built like a calm digital workspace
          </h2>
          <p className="text-base leading-[1.6] text-muted-foreground">
            Everything you need to move from lengthy documents to verified,
            concise summaries without visual noise.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="paper-card group rounded-xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/15"
              >
                <div
                  className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-[10px] ${feature.tileBg}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-foreground sm:text-[20px]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS – EDITORIAL STEP-BY-STEP */}
      <section className="border-y border-border bg-card/55 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-xl space-y-3">
              <Badge variant="outline">Workflow</Badge>
              <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
                Four clean steps from text to clarity
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.6] text-muted-foreground">
              Designed for focus: document input on the left, model selection
              below, and crisp results right beside it.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="paper-card flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-background"
                        style={{ color: item.accentColor }}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 rounded-[6px] border border-border bg-background px-3 py-1.5 text-[11px] font-mono text-muted-foreground">
                    <Check
                      className="h-3.5 w-3.5 text-[#1aae39]"
                      aria-hidden="true"
                    />
                    <span>{item.visual}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY SECTION */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl space-y-3 text-center"
        >
          <Badge variant="outline">Technology Stack</Badge>
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
            Engineered with proven tools
          </h2>
          <p className="text-base leading-[1.6] text-muted-foreground">
            Combining an approachable TypeScript interface with classical NLTK
            statistics and a PyTorch Transformer trained from scratch.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECHNOLOGIES.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="paper-card rounded-xl p-5 transition-colors hover:border-foreground/15"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tech.dotColor }}
                    aria-hidden="true"
                  />
                  <span className="text-base font-semibold text-foreground">
                    {tech.name}
                  </span>
                </div>
                <Layers
                  className="h-4 w-4 text-muted-foreground/70"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                {tech.role}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {tech.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="paper-card relative overflow-hidden rounded-2xl"
        >
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0075de] dark:text-[#62aef0]">
                Less Reading. More Understanding.
              </p>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-[32px] lg:text-[36px] lg:leading-[1.15]">
                Try SummarAI on your next document.
              </h2>
              <p className="text-base leading-[1.6] text-muted-foreground">
                Open the document workspace to summarize articles with sample
                presets, or compare Traditional NLP and Transformer outputs side
                by side.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="primaryPill" size="lg">
                <Link href="/summarizer">
                  Launch Summarizer
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/compare">Compare Models</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
      </div>
    </div>
  );
}
