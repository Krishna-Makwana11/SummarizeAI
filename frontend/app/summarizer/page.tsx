import type { Metadata } from "next";
import { SummarizerWorkspace } from "@/components/summarizer/summarizer-workspace";

export const metadata: Metadata = {
  title: "Summarizer Workspace",
  description:
    "Paste text or upload documents and generate summaries using Traditional NLP or our custom PyTorch Transformer model.",
};

export default function SummarizerPage() {
  return <SummarizerWorkspace />;
}
