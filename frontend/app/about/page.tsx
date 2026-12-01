import type { Metadata } from "next";
import { AboutContent } from "@/components/about/about-content";

export const metadata: Metadata = {
  title: "About Project",
  description:
    "Learn about SummarAI: Traditional TF-IDF extractive NLP and custom PyTorch Transformer encoder-decoder summarization.",
};

export default function AboutPage() {
  return <AboutContent />;
}
