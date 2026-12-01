"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  FileText,
  Layers,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { TransformerDiagram } from "@/components/about/transformer-diagram";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TRADITIONAL_STAGES = [
  {
    step: "01",
    title: "Text Preprocessing",
    dotColor: "#62aef0",
    detail:
      "Cleans whitespace, normalizes text casing, removes punctuation noise, and strips low-signal stop words.",
  },
  {
    step: "02",
    title: "Tokenization",
    dotColor: "#2a9d99",
    detail:
      "Segments documents into individual sentences and word tokens using NLTK tokenizers.",
  },
  {
    step: "03",
    title: "TF-IDF Vectorization",
    dotColor: "#dd5b00",
    detail:
      "Computes Term Frequency–Inverse Document Frequency weights to quantify term salience.",
  },
  {
    step: "04",
    title: "Sentence Scoring",
    dotColor: "#d6b6f6",
    detail:
      "Aggregates normalized TF-IDF weights across each sentence to rank importance.",
  },
  {
    step: "05",
    title: "Extractive Summary",
    dotColor: "#1aae39",
    detail:
      "Selects top-ranked sentences in original order—preserving verbatim facts and terminology.",
  },
];

const SYSTEM_TIMELINE = [
  {
    phase: "Phase 01",
    title: "Document Ingestion & Validation",
    dotColor: "#62aef0",
    description:
      "Users paste articles or drop .pdf, .docx, and .txt files into the Next.js workspace with instant word counts and file validation.",
  },
  {
    phase: "Phase 02",
    title: "Typed FastAPI Service Layer",
    dotColor: "#2a9d99",
    description:
      "Requests pass through an isolated TypeScript API client ready for /api/summarize/traditional, /api/summarize/transformer, and /api/summarize/compare.",
  },
  {
    phase: "Phase 03",
    title: "Extractive or Custom Transformer Inference",
    dotColor: "#d6b6f6",
    description:
      "Traditional mode scores sentences with NLTK & Scikit-learn TF-IDF, while Transformer mode runs our from-scratch PyTorch encoder-decoder.",
  },
  {
    phase: "Phase 04",
    title: "Compression Analytics & Export",
    dotColor: "#1aae39",
    description:
      "Summaries return with word counts, compression ratios, side-by-side ROUGE evaluations, clipboard copy, and TXT/PDF downloads.",
  },
];

const TECH_STACK = [
  {
    name: "Next.js",
    role: "App Router Frontend",
    dotColor: "#62aef0",
    detail: "Hybrid server/client rendering, routing, and static optimization.",
  },
  {
    name: "TypeScript",
    role: "End-to-End Contracts",
    dotColor: "#0075de",
    detail: "Typed models across UI components, mock datasets, and API client.",
  },
  {
    name: "Tailwind CSS",
    role: "Design System",
    dotColor: "#2a9d99",
    detail: "Warm paper light canvas and charcoal dark surfaces with hairline borders.",
  },
  {
    name: "Python",
    role: "NLP Engineering",
    dotColor: "#dd5b00",
    detail: "Text preprocessing, vocabulary building, and model training scripts.",
  },
  {
    name: "FastAPI",
    role: "Inference REST API",
    dotColor: "#1aae39",
    detail: "Planned backend endpoints serving summarization and health routes.",
  },
  {
    name: "PyTorch",
    role: "Custom Transformer",
    dotColor: "#ff64c8",
    detail: "Encoder-decoder attention layers trained from scratch without pretrained weights.",
  },
  {
    name: "NLTK",
    role: "Classical Tokenization",
    dotColor: "#d6b6f6",
    detail: "Sentence boundary detection, word tokenization, and stop-word filtering.",
  },
  {
    name: "Scikit-learn",
    role: "TF-IDF Scoring",
    dotColor: "#62aef0",
    detail: "Sparse term weighting and sentence ranking for extractive baselines.",
  },
];

const PLANNED_ENDPOINTS = [
  { method: "POST", path: "/api/summarize/traditional" },
  { method: "POST", path: "/api/summarize/transformer" },
  { method: "POST", path: "/api/summarize/compare" },
  { method: "GET", path: "/api/health" },
];

export function AboutContent() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      <div className="relative z-10 mx-auto max-w-5xl space-y-24 px-4 pt-28 pb-24 sm:px-6 sm:pt-32 lg:px-8">
        {/* Editorial Intro */}
        <PageHeader
          badge="About SummarAI"
          badgeIcon={
            <Sparkles className="h-3.5 w-3.5 text-[#0075de]" aria-hidden="true" />
          }
          titlePrefix="Making Long-Form Information"
          titleHighlight="Easier to Understand."
          description="An academic NLP project exploring traditional extractive summarization and Transformer-based abstractive summarization."
          align="center"
          className="border-b-0 pb-2"
          actions={
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button asChild variant="primaryPill" size="lg">
                <Link href="/summarizer">
                  Open Workspace
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/compare">Compare Models</Link>
              </Button>
            </div>
          }
        />

        {/* 1. Project Overview & 2. Why Text Summarization Matters */}
        <section className="grid gap-10 border-t border-border pt-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0075de] dark:text-[#62aef0]">
              01 · Project Overview
            </p>
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-[32px] lg:text-[36px] lg:leading-[1.15]">
              Two paradigms of machine comprehension in one unified workspace.
            </h2>
            <p className="text-base leading-[1.65] text-muted-foreground">
              SummarAI brings together classical statistical NLP and custom
              neural sequence modeling so readers and researchers can move from
              dense documents to structured insight—and directly inspect the
              trade-offs between extractive selection and abstractive synthesis.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="paper-card space-y-4 rounded-2xl p-7 lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 text-base font-semibold text-foreground">
              <BookOpen className="h-4.5 w-4.5 text-[#0075de]" />
              <span>02 · Why Text Summarization Matters</span>
            </div>
            <p className="text-base leading-[1.65] text-muted-foreground">
              Research literature, policy briefings, and technical reports grow
              faster than human reading bandwidth. Automated summarization turns
              multi-page documents into verifiable focal points—saving review
              time while preserving core arguments.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl border border-border bg-background p-3.5">
                <p className="text-xs font-semibold text-foreground">
                  Extractive Precision
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Zero paraphrasing drift—ideal for exact figures and quotes.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-3.5">
                <p className="text-xs font-semibold text-foreground">
                  Abstractive Fluency
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Synthesizes dispersed ideas into concise, cohesive prose.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. Traditional NLP Approach */}
        <section className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-[#2a9d99]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2a9d99]">
                03 · Traditional NLP Approach
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
              Statistical TF-IDF Sentence Extraction
            </h2>
            <p className="text-base leading-[1.6] text-muted-foreground">
              Fast, interpretable, and deterministic: the traditional pipeline
              ranks existing sentences without generating new tokens.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TRADITIONAL_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="paper-card flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {stage.step}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: stage.dotColor }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold text-foreground">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {stage.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. Transformer Architecture (Centerpiece Visual Diagram) */}
        <section className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl space-y-2.5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0075de] dark:text-[#62aef0]">
              04 · Transformer Architecture
            </span>
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
              Custom PyTorch Sequence-to-Sequence Design
            </h2>
            <p className="text-base leading-[1.6] text-muted-foreground">
              Our Transformer is built and trained from scratch using PyTorch,
              exploring attention mechanics from first principles rather than
              relying on pretrained summarization checkpoints.
            </p>
          </motion.div>

          <TransformerDiagram />
        </section>

        {/* 5. How Our System Works – Editorial Timeline */}
        <section className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <Workflow className="h-4.5 w-4.5 text-[#0075de]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0075de] dark:text-[#62aef0]">
                05 · How Our System Works
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
              From Document Input to Verifiable Summary
            </h2>
          </motion.div>

          <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-px before:bg-border sm:pl-10 sm:before:left-4">
            {SYSTEM_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative"
              >
                <span
                  className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-background sm:-left-[30px]"
                  style={{ backgroundColor: item.dotColor }}
                />
                <div className="paper-card rounded-xl p-6">
                  <span className="font-mono text-xs font-medium text-muted-foreground">
                    {item.phase}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-foreground sm:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-[1.6] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. Technologies Used + FastAPI Contract */}
        <section className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Cpu className="h-4.5 w-4.5 text-[#0075de]" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0075de] dark:text-[#62aef0]">
                  06 · Technologies Used
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
                Full Engineering &amp; ML Stack
              </h2>
            </div>
            <Badge variant="amber">Frontend Demo Mode Active</Badge>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className="paper-card rounded-xl p-5"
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

          {/* FastAPI Contract Strip */}
          <div className="paper-card rounded-2xl p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0075de]/10 text-[#0075de] dark:text-[#62aef0]">
                  <Server className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    FastAPI Integration Contract
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Isolated in the service layer via{" "}
                    <code className="font-mono">NEXT_PUBLIC_API_BASE_URL</code>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {PLANNED_ENDPOINTS.map((ep) => (
                  <span
                    key={ep.path}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-border bg-background px-3 py-1 font-mono text-[11px] text-foreground"
                  >
                    <span className="font-semibold text-[#0075de] dark:text-[#62aef0]">
                      {ep.method}
                    </span>
                    {ep.path}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
