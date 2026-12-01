"use client";

import { motion } from "framer-motion";

/**
 * Restrained workspace backdrop for `/summarizer`:
 * Subtle warm-neutral drafting grid with soft ambient light.
 */
export function WorkspaceAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-workspace-grid absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_50%_15%,black_20%,transparent_72%)] dark:opacity-25" />

      <motion.div
        animate={{ opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#0075de]/8 blur-[120px] dark:bg-[#0075de]/12"
      />
    </div>
  );
}

/**
 * Restrained evaluation backdrop for `/compare`:
 * Soft dual-stream ambient glow + subtle connecting line geometry.
 */
export function NetworkAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="absolute -top-32 left-1/4 h-[22rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#62aef0]/8 blur-[120px] dark:bg-[#0075de]/10" />
      <div className="absolute -top-28 right-1/4 h-[22rem] w-[28rem] translate-x-1/2 rounded-full bg-[#d6b6f6]/12 blur-[120px] dark:bg-[#d6b6f6]/8" />

      <svg
        className="absolute inset-x-0 top-0 h-[420px] w-full opacity-25 [mask-image:radial-gradient(ellipse_at_50%_25%,black_15%,transparent_70%)] dark:opacity-20"
        viewBox="0 0 1200 420"
        fill="none"
      >
        <motion.path
          d="M 160 150 C 340 90, 460 210, 600 160 C 740 110, 860 220, 1040 140"
          stroke="url(#notion-compare-line)"
          strokeWidth="1"
          strokeDasharray="5 5"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <circle cx="160" cy="150" r="3" fill="#2a9d99" fillOpacity="0.65" />
        <circle cx="600" cy="160" r="3.5" fill="#0075de" fillOpacity="0.7" />
        <circle cx="1040" cy="140" r="3" fill="#d6b6f6" fillOpacity="0.75" />
        <defs>
          <linearGradient
            id="notion-compare-line"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#2a9d99" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#0075de" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d6b6f6" stopOpacity="0.25" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Restrained editorial backdrop for `/about`:
 * Subtle dot grid + faint architectural halo.
 */
export function EditorialAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-editorial-dots absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_50%_15%,black_12%,transparent_68%)] dark:opacity-25" />
      <div className="absolute -top-44 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full border border-border/70" />
      <div className="absolute -top-28 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full border border-border/50" />
    </div>
  );
}
