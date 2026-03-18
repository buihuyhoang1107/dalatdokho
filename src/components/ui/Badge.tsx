import type React from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeVariant = "brand" | "neutral" | "accent" | "success" | "warning";

const variants: Record<BadgeVariant, string> = {
  brand: "bg-brand-100 text-brand-900 ring-1 ring-brand-200/60",
  accent: "bg-accent-100 text-accent-900 ring-1 ring-accent-200/60",
  neutral: "bg-surface text-foreground ring-1 ring-border",
  success: "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200/60",
  warning: "bg-amber-50 text-amber-900 ring-1 ring-amber-200/60",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-[-0.01em]",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

