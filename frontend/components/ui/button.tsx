import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0075de] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-45 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-[#0075de] text-white shadow-[0_1px_2px_rgba(0,0,0,0.1)] hover:bg-[#0066c2] active:scale-[0.98]",
        primaryPill:
          "rounded-full bg-[#0075de] text-white shadow-[0_2px_8px_rgba(0,117,222,0.24)] hover:bg-[#0066c2] active:scale-[0.98]",
        secondary:
          "rounded-full border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-muted",
        glass:
          "rounded-full border border-black/[0.1] bg-white/85 text-[#191918] backdrop-blur-md hover:bg-white dark:border-white/[0.16] dark:bg-[#1f1f1f]/80 dark:text-[#f2f2f0] dark:hover:bg-[#2a2a2a]/90",
        outline:
          "rounded-[8px] border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:bg-muted/80",
        ghost:
          "rounded-[8px] text-muted-foreground hover:bg-muted hover:text-foreground",
        destructive:
          "rounded-[8px] bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        default: "h-10 px-5 py-2 text-sm",
        sm: "h-8.5 px-3 text-xs rounded-[8px]",
        lg: "h-11.5 px-6.5 text-[15px]",
        icon: "h-9 w-9 rounded-[8px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
