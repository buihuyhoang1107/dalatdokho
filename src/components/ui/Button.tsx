import type React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] text-sm font-semibold tracking-[-0.01em] transition will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-700 text-white shadow-[var(--shadow-sm)] hover:bg-brand-800 active:translate-y-px",
  secondary:
    "bg-surface text-foreground shadow-[var(--shadow-sm)] ring-1 ring-border hover:bg-surface-2 active:translate-y-px",
  outline:
    "bg-transparent text-foreground ring-1 ring-border hover:bg-surface active:translate-y-px",
  ghost: "bg-transparent text-foreground hover:bg-surface active:translate-y-px",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5",
  md: "h-11 px-4.5",
  lg: "h-12 px-5 text-[15px]",
};

export function Button(props: ButtonAsLink): React.ReactElement;
export function Button(props: ButtonAsButton): React.ReactElement;
export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const cls = cn(base, variants[variant], sizes[size], props.className);

  if ("href" in props) {
    const { href, variant: _variant, size: _size, className: _className, ...linkProps } =
      props as ButtonAsLink;
    void _variant;
    void _size;
    void _className;
    return <Link href={href} className={cls} {...linkProps} />;
  }

  const { variant: _variant, size: _size, className: _className, ...buttonProps } =
    props as ButtonAsButton;
  void _variant;
  void _size;
  void _className;
  return <button className={cls} {...buttonProps} />;
}

