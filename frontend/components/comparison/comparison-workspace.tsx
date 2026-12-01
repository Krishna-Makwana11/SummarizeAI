"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Check,
  Copy,
  FileText,
  GitCompare,
  Info,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { RougeChart } from "@/components/comparison/rouge-chart";
import { PageHeader } from "@/components/layout/page-header";
import { LengthSelector } from "@/components/summarizer/length-selector";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useClipboard } from "@/hooks/use-clipboard";
import { compareModels } from "@/lib/api/summarizer-service";
import {
  ILLUSTRATIVE_ROUGE_SCORES,
  PRESET_MOCK_SUMMARIES,
  SAMPLE_DOCUMENTS,
} from "@/lib/mock-data";
import { calculateCompressionPercentage, countWords } from "@/lib/utils";
import type { CompareResponse, SummaryLength } from "@/types/summarizer";

function buildInitialComparison(): CompareResponse {
  const defaultPreset = SAMPLE_DOCUMENTS[0];
  const length: SummaryLength = "medium";
  const tradText = PRESET_MOCK_SUMMARIES[defaultPreset.id].traditional[length];
  const transText = PRESET_MOCK_SUMMARIES[defaultPreset.id].transformer[length];
  const origWords = countWords(defaultPreset.text);
  const tradWords = countWords(tradText);
  const transWords = countWords(transText);

  return {
    originalText: defaultPreset.text,
    traditional: {
      summary: tradText,
      method: "traditional",
      length,
      metrics: {
        originalWordCount: origWords,
        summaryWordCount: tradWords,
        compressionPercentage: calculateCompressionPercentage(
          origWords,
          tradWords
        ),
        processingTimeMs: 185,
        isDemoMetrics: false,
      },
      isMock: true,
      mockNotice:
        "Demo Mode: Sample Traditional NLP output for side-by-side comparison.",
    },
    transformer: {
      summary: transText,
      method: "transformer",
      length,
      metrics: {
        originalWordCount: origWords,
        summaryWordCount: transWords,
        compressionPercentage: calculateCompressionPercentage(
          origWords,
          transWords
        ),
        processingTimeMs: 640,
        isDemoMetrics: false,
      },
      isMock: true,
      mockNotice:
        "Demo Mode: Sample Transformer output for side-by-side comparison.",
    },
    evaluationStats: {
      rougeScores: ILLUSTRATIVE_ROUGE_SCORES,
      traditionalCompressionPct: calculateCompressionPercentage(
        origWords,
        tradWords
      ),
      transformerCompressionPct: calculateCompressionPercentage(
        origWords,
        transWords
      ),
      isDemoData: true,
      disclaimer:
        "Illustrative demo values shown for ROUGE-1, ROUGE-2, and ROUGE-L (actual ROUGE evaluation requires reference summaries on the Python backend). Compression ratios reflect live word counts of the active texts.",
    },
  };
}

export function ComparisonWorkspace() {
  const [sourceText, setSourceText] = React.useState<string>(
    SAMPLE_DOCUMENTS[0].text
  );
  const [length, setLength] = React.useState<SummaryLength>("medium");
  const [comparison, setComparison] = React.useState<CompareResponse>(() =>
    buildInitialComparison()
  );
  const [isComparing, setIsComparing] = React.useState<boolean>(false);

  const { copiedKey, copy } = useClipboard();

  const runComparison = async (
    textToCompare: string,
    targetLength: SummaryLength
  ) => {
    if (!textToCompare.trim()) {
      toast.error("Please enter or select source text before comparing.");
      return;
    }

    if (countWords(textToCompare) < 12) {
      toast.warning(
        "Please enter at least 12 words for a meaningful comparison."
      );
      return;
    }

    setIsComparing(true);
    try {
      const response = await compareModels({
        text: textToCompare,
        length: targetLength,
      });
      setComparison(response);
      toast.success("Model comparison updated (demo output)");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Comparison failed."
      );
    } finally {
      setIsComparing(false);
    }
  };

  const handleSelectPreset = async (presetId: string) => {
    const preset = SAMPLE_DOCUMENTS.find((item) => item.id === presetId);
    if (!preset) return;
    setSourceText(preset.text);
    await runComparison(preset.text, length);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      <div className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8">
        <PageHeader
          badge="Model Evaluation"
          badgeIcon={
            <GitCompare className="h-3.5 w-3.5 text-[#0075de]" aria-hidden="true" />
          }
          titlePrefix="Two Approaches."
          titleHighlight="One Clear Comparison."
          description="Explore how traditional NLP and Transformer-based summarization produce different results."
          actions={
            <>
              <span className="text-xs font-medium text-muted-foreground">
                Presets:
              </span>
              {SAMPLE_DOCUMENTS.map((preset) => (
                <Button
                  key={preset.id}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectPreset(preset.id)}
                  disabled={isComparing}
                  className="text-xs"
                >
                  {preset.category}
                </Button>
              ))}
            </>
          }
        />

        {/* Source Input & Run Controls */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <Card className="paper-card rounded-2xl">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <CardTitle className="text-base">
                    Reference Source Text
                  </CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Edit the passage below or switch target summary length, then
                    run a synchronized comparison.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="w-full sm:w-72">
                    <LengthSelector
                      value={length}
                      onChange={setLength}
                      layoutGroupId="compare-length-pill"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="primaryPill"
                    size="lg"
                    onClick={() => runComparison(sourceText, length)}
                    disabled={isComparing || !sourceText.trim()}
                  >
                    {isComparing ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Evaluating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Run Comparison
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-5">
              <Textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Paste source text here to compare both models..."
                aria-label="Original text for model comparison"
                className="min-h-[140px] text-sm leading-relaxed"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-mono">
                  Original Word Count:{" "}
                  <strong className="text-foreground">
                    {countWords(sourceText).toLocaleString()}
                  </strong>{" "}
                  words
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#dd5b00]" />
                  Demo Mode — sample mock outputs shown alongside live word
                  metrics
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Two Organised Comparison Panels */}
        <section className="grid gap-6 lg:grid-cols-2 lg:gap-7">
          {/* LEFT PANEL: Traditional NLP */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="paper-card flex h-full flex-col overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-border bg-muted/25 pb-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#2a9d99]/14 text-[#2a9d99]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <CardTitle className="text-lg">Traditional NLP</CardTitle>
                      <p className="text-xs font-medium text-muted-foreground">
                        Extractive · TF-IDF Sentence Ranking
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">TF-IDF + NLTK</Badge>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={comparison.traditional.summary.slice(0, 32)}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-border bg-background p-5"
                  >
                    <p className="text-base leading-[1.65] text-foreground whitespace-pre-line">
                      {comparison.traditional.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="space-y-4 border-t border-border pt-4">
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-xl border border-border bg-background p-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Words
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-foreground">
                        {comparison.traditional.metrics.summaryWordCount}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Compressed
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-[#0075de] dark:text-[#62aef0]">
                        {comparison.traditional.metrics.compressionPercentage}%
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Demo Time
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-foreground">
                        {comparison.traditional.metrics.processingTimeMs}ms
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      copy(
                        comparison.traditional.summary,
                        "compare-traditional",
                        "Traditional NLP summary"
                      )
                    }
                    className="w-full"
                  >
                    {copiedKey === "compare-traditional" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1aae39]" />
                        Copied Traditional Summary
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Traditional Summary
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* RIGHT PANEL: Transformer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 }}
          >
            <Card className="paper-card flex h-full flex-col overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-border bg-muted/25 pb-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#d6b6f6]/25 text-[#6b46c1] dark:text-[#d6b6f6]">
                      <BrainCircuit className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <CardTitle className="text-lg">
                        Transformer Model
                      </CardTitle>
                      <p className="text-xs font-medium text-muted-foreground">
                        Abstractive · Custom PyTorch Encoder–Decoder
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">PyTorch</Badge>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={comparison.transformer.summary.slice(0, 32)}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-border bg-background p-5"
                  >
                    <p className="text-base leading-[1.65] text-foreground whitespace-pre-line">
                      {comparison.transformer.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="space-y-4 border-t border-border pt-4">
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-xl border border-border bg-background p-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Words
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-foreground">
                        {comparison.transformer.metrics.summaryWordCount}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Compressed
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-[#0075de] dark:text-[#62aef0]">
                        {comparison.transformer.metrics.compressionPercentage}%
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-2.5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Demo Time
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-bold text-foreground">
                        {comparison.transformer.metrics.processingTimeMs}ms
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      copy(
                        comparison.transformer.summary,
                        "compare-transformer",
                        "Transformer summary"
                      )
                    }
                    className="w-full"
                  >
                    {copiedKey === "compare-transformer" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1aae39]" />
                        Copied Transformer Summary
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Transformer Summary
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Evaluation Statistics & Animated Chart */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#0075de] dark:text-[#62aef0]" />
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-[26px]">
                  Evaluation Metrics &amp; Benchmarks
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                ROUGE overlap scores and compression ratios comparing both
                paradigms.
              </p>
            </div>
            <Badge variant="amber">Illustrative ROUGE Demo Values</Badge>
          </div>

          <div className="flex items-start gap-2.5 rounded-[8px] border border-[#dd5b00]/25 bg-[#dd5b00]/8 p-3.5 text-xs leading-relaxed text-[#9e4000] dark:text-[#ffb07a]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#dd5b00]" />
            <span>{comparison.evaluationStats.disclaimer}</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {comparison.evaluationStats.rougeScores.map((item) => (
              <Card key={item.metric} className="paper-card rounded-xl">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{item.metric}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">
                      Demo
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </CardHeader>
                <CardContent className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Traditional NLP
                    </span>
                    <span className="font-mono font-semibold text-foreground">
                      {item.traditional.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Transformer</span>
                    <span className="font-mono font-semibold text-[#0075de] dark:text-[#62aef0]">
                      {item.transformer.toFixed(1)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="paper-card rounded-xl">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Compression Ratio</CardTitle>
                  <Badge variant="emerald" className="text-[10px]">
                    Live Words
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Percentage reduction from original document word count.
                </p>
              </CardHeader>
              <CardContent className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Traditional NLP</span>
                  <span className="font-mono font-semibold text-foreground">
                    {comparison.evaluationStats.traditionalCompressionPct}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Transformer</span>
                  <span className="font-mono font-semibold text-[#0075de] dark:text-[#62aef0]">
                    {comparison.evaluationStats.transformerCompressionPct}%
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="paper-card rounded-2xl">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base">
                    ROUGE &amp; Compression Comparison Chart
                  </CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Comparative visualization of illustrative ROUGE metrics
                    (0–100) and active compression percentages.
                  </p>
                </div>
                <Badge variant="outline">Recharts Analytics</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <RougeChart
                scores={comparison.evaluationStats.rougeScores}
                traditionalCompressionPct={
                  comparison.evaluationStats.traditionalCompressionPct
                }
                transformerCompressionPct={
                  comparison.evaluationStats.transformerCompressionPct
                }
              />
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}
