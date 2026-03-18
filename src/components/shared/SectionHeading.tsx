import { cn } from "@/lib/utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-700">
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-pretty text-2xl font-extrabold tracking-[-0.03em] text-foreground sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-pretty text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

