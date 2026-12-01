import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#0075de]/25 bg-[#0075de]/10 text-[#0075de] dark:border-[#62aef0]/25 dark:bg-[#0075de]/15 dark:text-[#62aef0]",
        blue: "border-[#62aef0]/35 bg-[#62aef0]/12 text-[#0075de] dark:text-[#62aef0]",
        violet:
          "border-[#d6b6f6]/45 bg-[#d6b6f6]/20 text-[#5c3d99] dark:border-[#d6b6f6]/25 dark:bg-[#d6b6f6]/12 dark:text-[#d6b6f6]",
        amber:
          "border-[#dd5b00]/30 bg-[#dd5b00]/10 text-[#b54700] dark:border-[#dd5b00]/35 dark:bg-[#dd5b00]/15 dark:text-[#ff9c59]",
        emerald:
          "border-[#1aae39]/30 bg-[#1aae39]/10 text-[#13852b] dark:border-[#1aae39]/35 dark:bg-[#1aae39]/15 dark:text-[#57d16f]",
        outline: "border-border bg-card text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
