"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  Download,
  FileDown,
  FileText,
  Gauge,
  Info,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useClipboard } from "@/hooks/use-clipboard";
import { downloadAsPdf, downloadAsTxt } from "@/lib/export";
import type { SummarizeResponse } from "@/types/summarizer";

interface SummaryResultsProps {
  result: SummarizeResponse | null;
  isLoading: boolean;
}

export function SummaryResults({ result, isLoading }: SummaryResultsProps) {
  const { copiedKey, copy } = useClipboard();

  const handleDownloadTxt = () => {
    if (!result) return;
    const header = [
      `SummarAI — Summary Export${result.isMock ? " (Demo Mode)" : ""}`,
      `Method: ${
        result.method === "traditional"
          ? "Traditional NLP (Extractive)"
          : "Transformer Model (Abstractive)"
      }`,
      `Length: ${result.length}`,
      `Original Words: ${result.metrics.originalWordCount}`,
      `Summary Words: ${result.metrics.summaryWordCount}`,
      `Compression: ${result.metrics.compressionPercentage}%`,
      "--------------------------------------------------",
      "",
    ].join("\n");

    downloadAsTxt(
      `summarai-${result.method}-${result.length}.txt`,
      header + result.summary
    );
    toast.success("Downloaded summary as TXT");
  };

  const handleDownloadPdf = () => {
    if (!result) return;
    downloadAsPdf(
      `summarai-${result.method}-${result.length}.pdf`,
      "SummarAI — Summary Report",
      result.summary,
      [
        `Method: ${
          result.method === "traditional"
            ? "Traditional NLP (TF-IDF, NLTK)"
            : "Transformer Model (PyTorch)"
        } | Target Length: ${result.length.toUpperCase()}`,
        `Original Words: ${result.metrics.originalWordCount} | Summary Words: ${result.metrics.summaryWordCount} | Compression: ${result.metrics.compressionPercentage}%`,
      ]
    );
    toast.success("Downloaded summary as PDF");
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="paper-card flex min-h-[460px] flex-col justify-center rounded-2xl">
            <CardContent className="flex flex-col items-center justify-center space-y-5 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#0075de]/10 text-[#0075de] dark:text-[#62aef0]">
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <div className="max-w-xs space-y-1.5">
                <h3 className="text-base font-semibold text-foreground">
                  Generating Summary...
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Preparing your summary and computing document statistics.
                </p>
              </div>
              <div className="w-56 space-y-2.5 pt-1">
                <div className="h-2.5 w-full animate-pulse rounded-full bg-muted" />
                <div className="h-2.5 w-5/6 animate-pulse rounded-full bg-muted" />
                <div className="h-2.5 w-4/6 animate-pulse rounded-full bg-muted" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : !result ? (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="paper-card flex min-h-[460px] flex-col justify-center rounded-2xl border-dashed">
            <CardContent className="flex flex-col items-center justify-center space-y-4 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-border bg-muted/60 text-muted-foreground">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="max-w-sm space-y-1.5">
                <h3 className="text-base font-semibold text-foreground">
                  Ready for your document
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Paste text or upload a file on the left, choose your NLP
                  method and length, then click{" "}
                  <span className="font-medium text-foreground">
                    Generate Summary
                  </span>
                  .
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          key={`${result.method}-${result.length}-${result.metrics.originalWordCount}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Card className="paper-card overflow-hidden rounded-2xl">
            <CardHeader className="border-b border-border bg-muted/30 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#0075de] dark:text-[#62aef0]" />
                  <CardTitle className="text-base">Generated Summary</CardTitle>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="outline">
                    {result.method === "traditional"
                      ? "Traditional NLP"
                      : "Transformer Model"}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {result.length}
                  </Badge>
                  {result.isMock && <Badge variant="amber">Mock Sample</Badge>}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
              {result.isMock && (
                <div className="flex items-start gap-2.5 rounded-[8px] border border-[#dd5b00]/25 bg-[#dd5b00]/8 p-3 text-xs leading-relaxed text-[#9e4000] dark:text-[#ffb07a]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#dd5b00]" />
                  <span>{result.mockNotice}</span>
                </div>
              )}

              {/* Summary Prose */}
              <div className="rounded-xl border border-border bg-background p-5">
                <p className="text-base leading-[1.65] text-foreground whitespace-pre-line">
                  {result.summary}
                </p>
              </div>

              {!result.isMock && result.method === "transformer" && (
                <div className="flex items-start gap-2.5 rounded-[8px] border border-[#dd5b00]/25 bg-[#dd5b00]/8 p-3 text-xs leading-relaxed text-[#9e4000] dark:text-[#ffb07a]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#dd5b00]" />
                  <span>
                    This small Transformer was trained from scratch on 60,000
                    news articles. Its text is fluent but may not match the
                    facts in your input. See Compare Models for ROUGE scores.
                  </span>
                </div>
              )}

              {/* Utility Buttons */}
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    copy(result.summary, "workspace-summary", "Summary")
                  }
                >
                  {copiedKey === "workspace-summary" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1aae39]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Summary
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadTxt}
                >
                  <Download className="h-3.5 w-3.5" />
                  Download TXT
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadPdf}
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Download PDF
                </Button>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-border bg-background p-3.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Original Words
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-foreground">
                    {result.metrics.originalWordCount.toLocaleString()}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-background p-3.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Summary Words
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#0075de] dark:text-[#62aef0]">
                    {result.metrics.summaryWordCount.toLocaleString()}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-background p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    <Gauge className="h-3.5 w-3.5 text-[#1aae39]" />
                    Compression
                  </div>
                  <p className="mt-1 font-mono text-xl font-bold text-[#1aae39]">
                    {result.metrics.compressionPercentage}%
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-background p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-[#dd5b00]" />
                    Processing Time
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-mono text-xl font-bold text-foreground">
                      {result.metrics.processingTimeMs} ms
                    </span>
                    {result.metrics.isDemoMetrics && (
                      <span className="text-[10px] font-medium text-muted-foreground">
                        (Demo)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}