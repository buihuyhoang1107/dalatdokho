import type React from "react";
import { cn } from "@/lib/utils/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-[var(--radius-md)] bg-background px-3.5 text-sm text-foreground ring-1 ring-border transition placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-400/60",
        className
      )}
      {...props}
    />
  );
}

