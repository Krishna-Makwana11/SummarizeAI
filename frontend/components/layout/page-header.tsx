"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  badge: string;
  badgeIcon?: React.ReactNode;
  titlePrefix: string;
  titleHighlight?: string;
  description: string;
  actions?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function PageHeader({
  badge,
  badgeIcon,
  titlePrefix,
  titleHighlight,
  description,
  actions,
  align = "left",
  className,
}: PageHeaderProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-5 border-b border-border pb-8",
        isCentered
          ? "items-center text-center"
          : "justify-between md:flex-row md:items-end",
        className
      )}
    >
      <div className={cn("space-y-3", isCentered ? "max-w-3xl" : "max-w-2xl")}>
        <Badge
          variant="outline"
          className="px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
        >
          {badgeIcon}
          {badge}
        </Badge>

        <h1 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
          {titlePrefix}{" "}
          {titleHighlight && (
            <span className="text-[#0075de] dark:text-[#62aef0]">
              {titleHighlight}
            </span>
          )}
        </h1>

        <p className="text-base leading-[1.6] text-muted-foreground">
          {description}
        </p>
      </div>

      {actions && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2",
            isCentered && "justify-center"
          )}
        >
          {actions}
        </div>
      )}
    </motion.div>
  );
}
