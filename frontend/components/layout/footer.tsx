import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/summarizer", label: "Summarizer" },
  { href: "/compare", label: "Compare Models" },
  { href: "/about", label: "About" },
];

const TECH_TAGS = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "PyTorch",
  "NLTK",
  "Scikit-learn",
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm space-y-4">
            <BrandLogo showTagline />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Turning lengthy articles, research papers, and documents into
              concise understanding through Traditional NLP and custom PyTorch
              Transformers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-14">
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Explore
              </h4>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-[#0075de]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Stack
              </h4>
              <div className="flex max-w-[230px] flex-wrap gap-1.5">
                {TECH_TAGS.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[6px] border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; 2026 SummarAI. Academic NLP Summarization Platform — Frontend
            Demo.
          </p>
          <p>
            Backend-ready contract:{" "}
            <code className="rounded-[4px] bg-muted px-1.5 py-0.5 font-mono text-[11px]">
              /api/summarize/*
            </code>
          </p>
        </div>
      </div>
    </footer>
  );
}
