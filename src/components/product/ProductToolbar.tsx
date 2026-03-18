"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ProductCategory, ProductSort } from "@/types/product";
import { categories } from "@/data/products";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils/cn";

type Props = {
  defaultCategory?: ProductCategory;
  defaultSort?: ProductSort;
  defaultQuery?: string;
};

const sortOptions: Array<{ value: ProductSort; label: string }> = [
  { value: "featured", label: "Ưu tiên nổi bật" },
  { value: "updated-desc", label: "Mới cập nhật" },
  { value: "price-asc", label: "Giá tăng dần" },
  { value: "price-desc", label: "Giá giảm dần" },
];

export function ProductToolbar({
  defaultCategory,
  defaultSort = "featured",
  defaultQuery = "",
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [q, setQ] = useState(defaultQuery);

  const currentCategory = defaultCategory;
  const currentSort = defaultSort;

  const categoryLabel = useMemo(() => {
    if (!currentCategory) return "Tất cả danh mục";
    return categories.find((c) => c.id === currentCategory)?.name ?? "Danh mục";
  }, [currentCategory]);

  const navigate = (next: { category?: ProductCategory; sort?: ProductSort; query?: string }) => {
    const params = new URLSearchParams(sp?.toString());

    if (next.sort) params.set("sort", next.sort);
    else params.delete("sort");

    if (next.query !== undefined) {
      const trimmed = next.query.trim();
      if (trimmed) params.set("query", trimmed);
      else params.delete("query");
    }

    const qs = params.toString();
    startTransition(() => {
      // category pages have clean URLs; /products uses query param
      if (next.category) router.push(`/products/category/${next.category}${qs ? `?${qs}` : ""}`);
      else router.push(`${pathname}${qs ? `?${qs}` : ""}`);
    });
  };

  return (
    <div className={cn("grid gap-3 md:grid-cols-[1.2fr_0.8fr] md:items-center")}>
      <div className="relative">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate({ category: currentCategory, sort: currentSort, query: q });
          }}
          placeholder="Tìm theo tên, tag… (ví dụ: quà tặng, trà, dâu)"
          aria-label="Tìm sản phẩm"
          className={cn(isPending && "opacity-70")}
        />
        <button
          type="button"
          onClick={() => navigate({ category: currentCategory, sort: currentSort, query: q })}
          className="absolute right-1.5 top-1.5 h-8 rounded-[var(--radius-sm)] bg-brand-700 px-3 text-xs font-extrabold text-white shadow-[var(--shadow-sm)] transition hover:bg-brand-800"
        >
          Tìm
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted">
          {categoryLabel}
        </div>

        <select
          value={currentSort}
          onChange={(e) => navigate({ category: currentCategory, sort: e.target.value as ProductSort })}
          className={cn(
            "h-11 rounded-[var(--radius-md)] bg-background px-3.5 text-sm font-semibold text-foreground ring-1 ring-border transition focus:outline-none focus:ring-2 focus:ring-brand-400/60",
            isPending && "opacity-70"
          )}
          aria-label="Sắp xếp"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

