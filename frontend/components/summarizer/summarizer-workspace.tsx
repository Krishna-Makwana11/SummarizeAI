"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Eraser,
  FileText,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { DocumentDropzone } from "@/components/summarizer/document-dropzone";
import { LengthSelector } from "@/components/summarizer/length-selector";
import { MethodSelector } from "@/components/summarizer/method-selector";
import { SummaryResults } from "@/components/summarizer/summary-results";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { summarizeText } from "@/lib/api/summarizer-service";
import { SAMPLE_DOCUMENTS } from "@/lib/mock-data";
import { cn, countCharacters, countWords } from "@/lib/utils";
import type {
  SummarizationMethod,
  SummarizeResponse,
  SummaryLength,
  UploadedDocumentMeta,
} from "@/types/summarizer";

type InputTab = "paste" | "upload";

export function SummarizerWorkspace() {
  const [activeTab, setActiveTab] = React.useState<InputTab>("paste");
  const [textInput, setTextInput] = React.useState<string>("");
  const [uploadedFile, setUploadedFile] =
    React.useState<UploadedDocumentMeta | null>(null);
  const [uploadProgress, setUploadProgress] = React.useState<number>(0);
  const [isUploading, setIsUploading] = React.useState<boolean>(false);

  const [method, setMethod] = React.useState<SummarizationMethod>("transformer");
  const [length, setLength] = React.useState<SummaryLength>("medium");

  const [isGenerating, setIsGenerating] = React.useState<boolean>(false);
  const [result, setResult] = React.useState<SummarizeResponse | null>(null);
  const [validationMessage, setValidationMessage] = React.useState<string | null>(
    null
  );

  const activeSourceText =
    activeTab === "paste" ? textInput : uploadedFile?.previewText ?? "";

  const wordCount = countWords(textInput);
  const charCount = countCharacters(textInput);
  const hasInput = activeSourceText.trim().length > 0;

  const handleLoadSample = (sampleId: string) => {
    const sample = SAMPLE_DOCUMENTS.find((item) => item.id === sampleId);
    if (!sample) return;
    setActiveTab("paste");
    setTextInput(sample.text);
    setValidationMessage(null);
    toast.success(`Loaded sample: "${sample.title}"`);
  };

  const handleClearText = () => {
    if (!textInput) return;
    setTextInput("");
    setValidationMessage(null);
    toast.info("Cleared input text");
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
    setIsUploading(false);
    setValidationMessage(null);
    toast.info("Removed uploaded document");
  };

  const handleGenerate = async () => {
    if (!hasInput) {
      const msg = "Please paste text or upload a document first.";
      setValidationMessage(msg);
      toast.error(msg);
      return;
    }

    if (countWords(activeSourceText) < 12) {
      const msg =
        "Please provide at least 12 words so the summarization workspace can demonstrate meaningful compression.";
      setValidationMessage(msg);
      toast.warning(msg);
      return;
    }

    setValidationMessage(null);
    setIsGenerating(true);

    try {
      const response = await summarizeText({
        text: activeSourceText,
        method,
        length,
        sourceFileName:
          activeTab === "upload" ? uploadedFile?.name : undefined,
      });
      setResult(response);
      toast.success("Demo summary generated");
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Unable to generate summary.";
      setValidationMessage(msg);
      toast.error(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8">
        <PageHeader
          badge="AI Summarization Workspace"
          badgeIcon={<Sparkles className="h-3.5 w-3.5 text-[#0075de]" aria-hidden="true" />}
          titlePrefix="Transform Your Documents Into"
          titleHighlight="Clarity."
          description="Paste text or upload PDF, DOCX, and TXT files, switch cleanly between Traditional NLP and a custom PyTorch Transformer, and export structured results."
          actions={
            <>
              <span className="text-xs font-medium text-muted-foreground">
                Quick sample:
              </span>
              {SAMPLE_DOCUMENTS.map((sample) => (
                <Button
                  key={sample.id}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleLoadSample(sample.id)}
                  className="text-xs"
                >
                  {sample.category}
                </Button>
              ))}
            </>
          }
        />

        {/* Workspace Two-Column Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Column: Document Editor + Controls */}
          <div className="space-y-6 lg:col-span-7">
            <Card className="paper-card overflow-hidden rounded-2xl">
              <CardHeader className="border-b border-border pb-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <CardTitle className="text-base">Document Input</CardTitle>

                  <div
                    role="tablist"
                    aria-label="Input method"
                    className="inline-grid grid-cols-2 rounded-[10px] border border-border bg-muted/70 p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "paste"}
                      onClick={() => {
                        setActiveTab("paste");
                        setValidationMessage(null);
                      }}
                      className={cn(
                        "relative inline-flex items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        activeTab === "paste"
                          ? "text-[#0075de] dark:text-[#62aef0]"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {activeTab === "paste" && (
                        <motion.span
                          layoutId="workspace-input-tab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-[8px] border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                        />
                      )}
                      <FileText className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">Paste Text</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "upload"}
                      onClick={() => {
                        setActiveTab("upload");
                        setValidationMessage(null);
                      }}
                      className={cn(
                        "relative inline-flex items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        activeTab === "upload"
                          ? "text-[#0075de] dark:text-[#62aef0]"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {activeTab === "upload" && (
                        <motion.span
                          layoutId="workspace-input-tab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-[8px] border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                        />
                      )}
                      <Upload className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">Upload Document</span>
                    </button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-5">
                <AnimatePresence mode="wait">
                  {activeTab === "paste" ? (
                    <motion.div
                      key="tab-paste"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-3"
                    >
                      <Textarea
                        value={textInput}
                        onChange={(e) => {
                          setTextInput(e.target.value);
                          if (validationMessage) setValidationMessage(null);
                        }}
                        placeholder="Paste your article, research paper, or paragraph here..."
                        aria-label="Source text to summarize"
                        className="min-h-[250px] resize-y text-sm leading-relaxed"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-4 font-mono">
                          <span>
                            <strong className="text-foreground">
                              {wordCount.toLocaleString()}
                            </strong>{" "}
                            words
                          </span>
                          <span>
                            <strong className="text-foreground">
                              {charCount.toLocaleString()}
                            </strong>{" "}
                            characters
                          </span>
                        </div>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleClearText}
                          disabled={!textInput}
                          className="h-8 text-xs"
                        >
                          <Eraser className="h-3.5 w-3.5" />
                          Clear Text
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="tab-upload"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <DocumentDropzone
                        uploadedFile={uploadedFile}
                        uploadProgress={uploadProgress}
                        isUploading={isUploading}
                        onFileAccepted={(meta) => {
                          setUploadedFile(meta);
                          setValidationMessage(null);
                        }}
                        onUploadProgress={(progress, uploading) => {
                          setUploadProgress(progress);
                          setIsUploading(uploading);
                        }}
                        onRemoveFile={handleRemoveFile}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>

            {/* Method + Length + Generate Card */}
            <Card className="paper-card rounded-2xl">
              <CardContent className="space-y-6 pt-6">
                <MethodSelector value={method} onChange={setMethod} />
                <LengthSelector value={length} onChange={setLength} />

                {validationMessage && (
                  <p
                    role="alert"
                    className="rounded-[8px] border border-[#dd5b00]/30 bg-[#dd5b00]/10 px-4 py-2.5 text-xs font-medium text-[#b54700] dark:text-[#ff9c59]"
                  >
                    {validationMessage}
                  </p>
                )}

                <div className="space-y-2 pt-1">
                  <Button
                    type="button"
                    variant="primaryPill"
                    size="lg"
                    onClick={handleGenerate}
                    disabled={!hasInput || isGenerating || isUploading}
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin" />
                        Generating Summary...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4.5 w-4.5" />
                        Generate Summary
                      </>
                    )}
                  </Button>
                  {!hasInput && (
                    <p className="text-center text-xs text-muted-foreground">
                      Paste text or upload a document above to enable summary
                      generation.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Summary Result */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <SummaryResults result={result} isLoading={isGenerating} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
