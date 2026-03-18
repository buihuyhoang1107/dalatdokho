import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatVnd } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const image = product.images[0];
  const isOut = product.stock <= 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group block overflow-hidden rounded-[var(--radius-xl)] bg-background shadow-[var(--shadow-sm)] ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]",
        className
      )}
    >
      <div className="relative overflow-hidden bg-surface">
        {image ? (
          <Image
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-56 w-full object-cover transition duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-56 w-full bg-surface" />
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.featured && <Badge variant="brand">Nổi bật</Badge>}
          {isOut && <Badge variant="warning">Tạm hết</Badge>}
        </div>
      </div>

      <div className="space-y-2 p-4">
        <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
          {product.name}
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-muted">
          {product.shortDescription}
        </p>

        <div className="flex items-end justify-between gap-3 pt-2">
          <div className="flex flex-col">
            <div className="text-base font-extrabold tracking-[-0.02em] text-foreground">
              {formatVnd(product.price.amount)}
            </div>
            {product.compareAtPrice?.amount ? (
              <div className="text-xs text-muted line-through">
                {formatVnd(product.compareAtPrice.amount)}
              </div>
            ) : null}
          </div>

          <div className="text-sm font-semibold text-brand-800 opacity-0 transition group-hover:opacity-100">
            Xem chi tiết →
          </div>
        </div>
      </div>
    </Link>
  );
}

