import Link from "next/link";
import type { Product } from "@/types/product";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/shared/SectionReveal";

export function ProductCollectionSection({
  eyebrow,
  title,
  description,
  products,
  viewAllHref = "/products",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  products: Product[];
  viewAllHref?: string;
}) {
  return (
    <section className="bg-background">
      <Container className="py-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionReveal>
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </SectionReveal>
          <SectionReveal>
            <Button href={viewAllHref} variant="outline">
              Xem tất cả
            </Button>
          </SectionReveal>
        </div>

        <div className="mt-8">
          <SectionReveal>
            <ProductGrid products={products} />
          </SectionReveal>
        </div>

        <div className="mt-8 text-sm text-muted">
          Gợi ý: bạn có thể chọn set quà theo ngân sách tại{" "}
          <Link className="font-semibold text-brand-800 hover:underline" href="/contact">
            trang liên hệ
          </Link>
          .
        </div>
      </Container>
    </section>
  );
}

