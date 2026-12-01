"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="summarai-theme"
    >
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster
          position="bottom-right"
          richColors
          closeButton
          toastOptions={{
            className:
              "rounded-2xl border border-border bg-card/95 backdrop-blur-md text-card-foreground shadow-xl",
          }}
        />
      </MotionConfig>
    </ThemeProvider>
  );
}
