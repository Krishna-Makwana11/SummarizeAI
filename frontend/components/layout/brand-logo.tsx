import Link from "next/link";
import { Sparkles } from "lucide-react";

interface BrandLogoProps {
  showTagline?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  showTagline = false,
  compact = false,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0075de]"
    >
      <span
        className={`relative flex items-center justify-center rounded-[8px] bg-[#0075de] text-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-transform duration-200 group-hover:scale-105 ${
          compact ? "h-7 w-7" : "h-8 w-8"
        }`}
      >
        <Sparkles
          className={compact ? "h-3.5 w-3.5" : "h-4 w-4"}
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-semibold tracking-[-0.02em] text-foreground leading-none ${
            compact ? "text-sm sm:text-[15px]" : "text-base sm:text-lg"
          }`}
        >
          Summar<span className="text-[#0075de]">AI</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-normal text-muted-foreground leading-none">
            Less Reading. More Understanding.
          </span>
        )}
      </span>
    </Link>
  );
}
