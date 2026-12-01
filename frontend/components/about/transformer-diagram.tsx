"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, BrainCircuit, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ArchitectureNode {
  id: string;
  label: string;
  group: "Input" | "Encoder" | "Decoder" | "Output";
  dotColor: string;
  summary: string;
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "embeddings",
    label: "Token Embeddings",
    group: "Input",
    dotColor: "#62aef0",
    summary:
      "Converts discrete subword/word indices from the source document into dense continuous feature vectors learned from scratch.",
  },
  {
    id: "positional",
    label: "Positional Encoding",
    group: "Input",
    dotColor: "#2a9d99",
    summary:
      "Adds sinusoidal sequence-order signals to each embedding so attention layers preserve word order without sequential recurrence.",
  },
  {
    id: "self-attention",
    label: "Self-Attention",
    group: "Encoder",
    dotColor: "#0075de",
    summary:
      "Computes scaled dot-product Query–Key–Value scores across every pair of tokens, capturing long-range contextual dependencies.",
  },
  {
    id: "multi-head",
    label: "Multi-Head Attention",
    group: "Encoder",
    dotColor: "#d6b6f6",
    summary:
      "Projects representations into parallel attention subspaces so the model tracks syntax, entities, and global themes simultaneously.",
  },
  {
    id: "encoder",
    label: "Encoder Stack",
    group: "Encoder",
    dotColor: "#ff64c8",
    summary:
      "Refines source context through stacked multi-head self-attention, residual connections, layer normalization, and feed-forward blocks.",
  },
  {
    id: "decoder",
    label: "Decoder Stack",
    group: "Decoder",
    dotColor: "#dd5b00",
    summary:
      "Combines masked causal self-attention with encoder-decoder cross-attention to predict summary tokens autoregressively.",
  },
  {
    id: "abstractive",
    label: "Abstractive Summarization",
    group: "Output",
    dotColor: "#1aae39",
    summary:
      "Linear projection and softmax decode fluent, newly phrased summary sentences trained end-to-end in PyTorch from scratch.",
  },
];

export function TransformerDiagram() {
  const [activeId, setActiveId] = React.useState<string>("multi-head");
  const activeNode =
    ARCHITECTURE_NODES.find((node) => node.id === activeId) ??
    ARCHITECTURE_NODES[0];

  const renderNodeButton = (id: string) => {
    const node = ARCHITECTURE_NODES.find((item) => item.id === id);
    if (!node) return null;
    const isActive = activeId === id;

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setActiveId(node.id)}
        className={cn(
          "flex w-full items-center gap-2.5 rounded-[8px] border px-3.5 py-2.5 text-left text-xs font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0075de]",
          isActive
            ? "border-[#0075de] bg-[#0075de]/[0.07] text-foreground"
            : "border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
        )}
      >
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: node.dotColor }}
          aria-hidden="true"
        />
        <span>{node.label}</span>
      </button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45 }}
      className="paper-card overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#d6b6f6]/25 text-[#6b46c1] dark:text-[#d6b6f6]">
            <BrainCircuit className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-[22px]">
              PyTorch Transformer Encoder–Decoder Diagram
            </h3>
            <p className="text-xs text-muted-foreground">
              Implemented and trained from scratch in PyTorch (click any block
              to inspect its role)
            </p>
          </div>
        </div>
        <Badge variant="outline">From-Scratch Architecture</Badge>
      </div>

      {/* Visual Block Flow */}
      <div className="mt-7 grid gap-5 lg:grid-cols-11 lg:items-center">
        {/* Input Pipeline */}
        <div className="space-y-2.5 rounded-xl border border-border bg-background p-4 lg:col-span-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            1. Input Representation
          </p>
          {renderNodeButton("embeddings")}
          <div className="flex justify-center text-muted-foreground/60">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          {renderNodeButton("positional")}
        </div>

        <div className="hidden justify-center lg:flex lg:col-span-1">
          <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        </div>

        {/* Encoder */}
        <div className="space-y-2.5 rounded-xl border border-border bg-background p-4 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              2. Encoder (N×)
            </p>
            <Layers className="h-3.5 w-3.5 text-[#0075de]" />
          </div>
          {renderNodeButton("self-attention")}
          {renderNodeButton("multi-head")}
          {renderNodeButton("encoder")}
        </div>

        <div className="hidden justify-center lg:flex lg:col-span-1">
          <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        </div>

        {/* Decoder + Output */}
        <div className="space-y-2.5 rounded-xl border border-border bg-background p-4 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              3. Decoder &amp; Output
            </p>
            <Sparkles className="h-3.5 w-3.5 text-[#1aae39]" />
          </div>
          {renderNodeButton("decoder")}
          <div className="flex justify-center text-muted-foreground/60">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          {renderNodeButton("abstractive")}
        </div>
      </div>

      {/* Selected Component Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-6 rounded-xl border border-border bg-background p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-[10px] uppercase">
              {activeNode.group} Layer
            </Badge>
            <h4 className="text-sm font-semibold text-foreground">
              {activeNode.label}
            </h4>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {activeNode.summary}
          </p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
