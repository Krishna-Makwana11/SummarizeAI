import type { Metadata } from "next";
import { ComparisonWorkspace } from "@/components/comparison/comparison-workspace";

export const metadata: Metadata = {
  title: "Compare Models",
  description:
    "Compare Traditional NLP extractive summarization against custom PyTorch Transformer abstractive summarization side by side.",
};

export default function ComparePage() {
  return <ComparisonWorkspace />;
}
