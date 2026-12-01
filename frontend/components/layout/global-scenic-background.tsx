"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type RouteVariant = "home" | "summarizer" | "compare" | "about";

function resolveRouteVariant(pathname: string): RouteVariant {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/summarizer")) return "summarizer";
  if (pathname.startsWith("/compare")) return "compare";
  if (pathname.startsWith("/about")) return "about";
  return "about";
}

/**
 * Shared global scenic background using the exact mountain landscape asset across
 * every route. Keeps the homepage hero unblurred and applies theme-aware blur
 * and translucent overlays on internal pages on a separate non-interactive layer.
 */
export function GlobalScenicBackground() {
  const pathname = usePathname();
  const variant = resolveRouteVariant(pathname);
  const isHome = variant === "home";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Unified Mountain Scenery Layer (Single Shared Image Asset) */}
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center bg-no-repeat transition-[filter,transform] duration-500 ease-out will-change-transform",
          isHome && "scale-100 blur-0",
          variant === "summarizer" && "scale-[1.06] blur-[11px]",
          variant === "compare" && "scale-[1.06] blur-[12px]",
          variant === "about" && "scale-[1.06] blur-[10px]"
        )}
      >
        <Image
          src="/images/hero-landscape.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={cn(
            "object-cover object-center transition-all duration-500",
            isHome
              ? "dark:brightness-[0.54] dark:contrast-[1.06] dark:saturate-[0.85]"
              : "saturate-[0.75] contrast-[0.94] dark:brightness-[0.42] dark:saturate-[0.7]"
          )}
        />
      </div>

      {/* Separate Theme-Aware Translucent Overlay Layer */}
      {isHome && (
        <>
          {/* Light Mode hero atmospheric sky & soft bottom paper blend */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#f6f5f4]/68 via-[#f6f5f4]/16 to-[#f6f5f4]/88 dark:hidden" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(246,245,244,0.6),transparent_62%)] dark:hidden" />

          {/* Dark Mode hero warm charcoal twilight overlay */}
          <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#161616]/72 via-[#161616]/28 to-[#161616]/92" />
          <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(0,117,222,0.12),transparent_60%)]" />
        </>
      )}

      {variant === "summarizer" && (
        <>
          <div className="absolute inset-0 bg-[#f6f5f4]/[0.78] dark:bg-[#161616]/[0.70]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,117,222,0.06),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,117,222,0.12),transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f5f4]/55 dark:to-[#161616]/65" />
        </>
      )}

      {variant === "compare" && (
        <>
          <div className="absolute inset-0 bg-[#f6f5f4]/[0.82] dark:bg-[#161616]/[0.74]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_10%,rgba(98,174,240,0.09),transparent_55%),radial-gradient(ellipse_at_70%_10%,rgba(0,117,222,0.08),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_30%_10%,rgba(98,174,240,0.1),transparent_55%),radial-gradient(ellipse_at_70%_10%,rgba(0,117,222,0.14),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f5f4]/60 dark:to-[#161616]/70" />
        </>
      )}

      {variant === "about" && (
        <>
          <div className="absolute inset-0 bg-[#f6f5f4]/[0.76] dark:bg-[#161616]/[0.68]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(255,255,255,0.28),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_50%_15%,rgba(0,117,222,0.1),transparent_65%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f6f5f4]/55 dark:to-[#161616]/65" />
        </>
      )}
    </div>
  );
}
