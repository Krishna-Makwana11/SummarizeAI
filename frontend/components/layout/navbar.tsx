"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/summarizer", label: "Summarizer" },
  { href: "/compare", label: "Compare Models" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const toggleMobile = () => {
    setOpenForPath((current) => (current === pathname ? null : pathname));
  };

  const closeMobile = () => {
    setOpenForPath(null);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4 sm:top-5">
      {/* Floating Centered Capsule */}
      <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-[#e6e6e6]/90 bg-white/82 px-3 py-2 shadow-[0_2px_12px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-colors duration-200 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]/82 dark:shadow-[0_6px_24px_rgba(0,0,0,0.4)] sm:px-4">
        <div className="pl-1">
          <BrandLogo compact />
        </div>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-0.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150",
                  isActive
                    ? "text-[#0075de] dark:text-[#62aef0]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#0075de]/10 dark:bg-[#0075de]/18"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/summarizer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0075de] px-4 py-1.5 text-[13px] font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-all duration-150 hover:bg-[#0066c2] active:scale-[0.98]"
          >
            Get Started
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Right Actions (Mobile) */}
        <div className="flex md:hidden items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMobile}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Floating Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-auto mt-2 w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    className={cn(
                      "rounded-[8px] px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#0075de]/10 text-[#0075de] dark:text-[#62aef0]"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href="/summarizer"
                onClick={closeMobile}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#0075de] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#0066c2]"
              >
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
