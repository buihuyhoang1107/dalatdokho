import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export function CategoryCard({
  title,
  description,
  href,
  className,
}: {
  title: string;
  description: string;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-[var(--radius-xl)] bg-background p-6 shadow-[var(--shadow-sm)] ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
            {title}
          </div>
          <p className="text-sm leading-7 text-muted">{description}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-[var(--radius-md)] bg-surface ring-1 ring-border transition group-hover:bg-brand-50">
          <span className="text-brand-800">→</span>
        </div>
      </div>
    </Link>
  );
}

