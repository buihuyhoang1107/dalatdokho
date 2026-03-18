import type React from "react";
import { cn } from "@/lib/utils/cn";

type ContainerProps<T extends React.ElementType> = {
  as?: T;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Container<T extends React.ElementType = "div">({
  className,
  children,
  as,
  ...rest
}: ContainerProps<T>) {
  const Comp = as ?? "div";
  return (
    <Comp
      className={cn(
        "mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8",
        className
      )}
      {...rest}
    >
      {children}
    </Comp>
  );
}

