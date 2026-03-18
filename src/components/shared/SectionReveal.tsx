"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

type SectionRevealProps = React.PropsWithChildren<{
  className?: string;
  once?: boolean;
  offsetPx?: number;
}>;

export function SectionReveal({
  children,
  className,
  once = true,
  offsetPx = 120,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          if (once) io.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        root: null,
        rootMargin: `0px 0px -${offsetPx}px 0px`,
        threshold: 0.12,
      }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [offsetPx, once]);

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div
        initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
        animate={
          visible
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 18, filter: "blur(4px)" }
        }
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

