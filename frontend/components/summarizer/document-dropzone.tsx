"use client";

import * as React from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import {
  AlertCircle,
  CheckCircle2,
  File,
  FileSpreadsheet,
  FileText,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { buildSimulatedFilePreview } from "@/lib/mock-data";
import { cn, formatFileSize } from "@/lib/utils";
import type {
  SupportedFileExtension,
  UploadedDocumentMeta,
} from "@/types/summarizer";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ||
  "http://localhost:8000";
const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API !== "false";

interface DocumentDropzoneProps {
  uploadedFile: UploadedDocumentMeta | null;
  uploadProgress: number;
  isUploading: boolean;
  onFileAccepted: (meta: UploadedDocumentMeta) => void;
  onUploadProgress: (progress: number, uploading: boolean) => void;
  onRemoveFile: () => void;
}

function getExtension(fileName: string): SupportedFileExtension | null {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".pdf")) return ".pdf";
  if (lower.endsWith(".docx")) return ".docx";
  if (lower.endsWith(".txt")) return ".txt";
  return null;
}

function getFileTypeLabel(ext: SupportedFileExtension): string {
  switch (ext) {
    case ".pdf":
      return "PDF Document";
    case ".docx":
      return "Word (.docx)";
    case ".txt":
      return "Plain Text (.txt)";
  }
}

async function extractViaBackend(file: globalThis.File): Promise<string> {
  const form = new FormData();
  form.append("file", file);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/extract`, {
      method: "POST",
      body: form,
    });
  } catch {
    throw new Error(
      "Cannot reach the backend. Make sure the FastAPI server is running."
    );
  }

  if (!response.ok) {
    let message = `Could not read the file (${response.status})`;
    try {
      const err = await response.json();
      if (typeof err.detail === "string") message = err.detail;
    } catch {
      /* keep default */
    }
    throw new Error(message);
  }

  const data = await response.json();
  return String(data.text ?? "");
}

export function DocumentDropzone({
  uploadedFile,
  uploadProgress,
  isUploading,
  onFileAccepted,
  onUploadProgress,
  onRemoveFile,
}: DocumentDropzoneProps) {
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );

  const handleDrop = React.useCallback(
    async (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      setValidationError(null);

      if (rejectedFiles.length > 0) {
        const firstError = rejectedFiles[0]?.errors[0];
        let message =
          "Unsupported file. Please upload a .pdf, .docx, or .txt file under 10 MB.";
        if (firstError?.code === "file-too-large") {
          message = "File exceeds the 10 MB size limit.";
        } else if (firstError?.code === "file-invalid-type") {
          message = "Invalid file type. Supported formats: .pdf, .docx, .txt.";
        }
        setValidationError(message);
        toast.error(message);
        return;
      }

      const file = acceptedFiles[0];
      if (!file) return;

      const extension = getExtension(file.name);
      if (!extension) {
        const message =
          "Invalid file extension. Supported formats: .pdf, .docx, .txt.";
        setValidationError(message);
        toast.error(message);
        return;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        const message = "File exceeds the 10 MB size limit.";
        setValidationError(message);
        toast.error(message);
        return;
      }

      onUploadProgress(30, true);

      let previewText = "";
      let isSimulatedExtraction = false;

      try {
        if (extension === ".txt") {
          previewText = await file.text();
        } else if (USE_MOCK_API) {
          previewText = buildSimulatedFilePreview(file.name, extension);
          isSimulatedExtraction = true;
        } else {
          previewText = await extractViaBackend(file);
        }

        if (!previewText.trim()) {
          throw new Error("No readable text was found in this file.");
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Could not read the file.";
        onUploadProgress(0, false);
        setValidationError(message);
        toast.error(message);
        return;
      }

      onUploadProgress(100, false);
      onFileAccepted({
        id: `${file.name}-${Date.now()}`,
        name: file.name,
        sizeBytes: file.size,
        extension,
        mimeType: file.type || getFileTypeLabel(extension),
        previewText,
        isSimulatedExtraction,
      });
      toast.success(
        isSimulatedExtraction
          ? `Simulated upload complete for "${file.name}"`
          : `Loaded "${file.name}" successfully`
      );
    },
    [onFileAccepted, onUploadProgress]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop: handleDrop,
    multiple: false,
    maxSize: MAX_FILE_SIZE_BYTES,
    noClick: Boolean(uploadedFile) || isUploading,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "text/plain": [".txt"],
    },
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center transition-colors duration-200 sm:p-8",
          isDragActive
            ? "border-[#0075de] bg-[#0075de]/8"
            : "border-input bg-background/60 hover:border-[#0075de]/50 hover:bg-muted/35",
          (uploadedFile || isUploading) && "border-solid bg-card"
        )}
      >
        <input {...getInputProps()} aria-label="Upload document" />

        {isUploading ? (
          <div className="w-full max-w-sm space-y-3 py-4">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#0075de]/10 text-[#0075de]">
              <UploadCloud className="h-5 w-5 animate-pulse" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                Reading document...
              </p>
              <p className="text-xs text-muted-foreground">
                Extracting text ({uploadProgress}%)
              </p>
            </div>
            <Progress value={uploadProgress} />
          </div>
        ) : uploadedFile ? (
          <div className="w-full space-y-4 text-left">
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-muted/35 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#0075de]/10 text-[#0075de] dark:text-[#62aef0]">
                  {uploadedFile.extension === ".pdf" ? (
                    <File className="h-5 w-5" />
                  ) : uploadedFile.extension === ".docx" ? (
                    <FileSpreadsheet className="h-5 w-5" />
                  ) : (
                    <FileText className="h-5 w-5" />
                  )}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {uploadedFile.name}
                    </p>
                    <Badge variant="emerald">
                      <CheckCircle2 className="h-3 w-3" />
                      Ready
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{getFileTypeLabel(uploadedFile.extension)}</span>
                    <span>•</span>
                    <span className="font-mono">
                      {formatFileSize(uploadedFile.sizeBytes)}
                    </span>
                    <span>•</span>
                    <span className="uppercase font-mono">
                      {uploadedFile.extension.replace(".", "")}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onRemoveFile}
                className="shrink-0 text-rose-600 hover:bg-rose-500/10 hover:text-rose-700 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove File
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {uploadedFile.isSimulatedExtraction
                    ? "Sample Extracted-Text Preview (Simulated)"
                    : "Extracted Text Preview"}
                </span>
                {uploadedFile.isSimulatedExtraction && (
                  <Badge variant="amber">
                    Simulated Demo Extraction (No Backend Parser)
                  </Badge>
                )}
              </div>
              <div className="max-h-48 overflow-y-auto rounded-[6px] border border-border bg-background p-3.5 text-xs leading-relaxed text-muted-foreground whitespace-pre-line">
                {uploadedFile.previewText}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#0075de]/10 text-[#0075de] dark:text-[#62aef0]">
              <UploadCloud className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-foreground">
                {isDragActive
                  ? "Drop your document here"
                  : "Drag & drop your document here"}
              </p>
              <p className="text-xs text-muted-foreground">
                Supports <span className="font-medium">.pdf</span>,{" "}
                <span className="font-medium">.docx</span>, and{" "}
                <span className="font-medium">.txt</span> up to 10 MB
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={open}>
                Browse Files
              </Button>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Text-based PDFs only. Scanned images are not supported.
            </p>
          </div>
        )}
      </div>

      {validationError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}
    </div>
  );
}