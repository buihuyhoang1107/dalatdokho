import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo/metadata";
import { categories, products as allProducts } from "@/data/products";
import { collectionPageSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";
import { ProductToolbar } from "@/components/product/ProductToolbar";
import { filterAndSortProducts, parseCatalogSearchParams } from "@/lib/products/catalog";
import { Suspense } from "react";

export const metadata: Metadata = createMetadata({
  title: "Sản phẩm | Đặc Sản Nhà Đà Lạt",
  description:
    "Tất cả đặc sản Đà Lạt chọn lọc: trái cây sấy, mứt, trà thảo mộc và set quà. Lọc theo danh mục, sắp xếp theo giá hoặc cập nhật.",
  path: "/products",
});

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const search = parseCatalogSearchParams(searchParams);
  const filtered = filterAndSortProducts(allProducts, search);

  const title = "Tất cả sản phẩm";

  const jsonLd = collectionPageSchema({
    name: title,
    description:
      "Danh sách sản phẩm đặc sản Đà Lạt chọn lọc: trái cây sấy, mứt, trà thảo mộc và quà tặng.",
    url: `${siteConfig.url}/products`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container className="py-10">
        <Breadcrumb
          items={[
            { label: "Trang chủ", href: "/" },
            { label: "Sản phẩm", href: "/products" },
          ]}
        />

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Bộ sưu tập"
            title={title}
            description={
              "Lọc theo danh mục, tìm kiếm theo nhu cầu và sắp xếp theo giá hoặc cập nhật."
            }
          />

          <div className="flex flex-wrap gap-2">
            <Button href="/products" variant="outline" size="sm">
              Tất cả
            </Button>
            {categories.slice(0, 5).map((c) => (
              <Button key={c.id} href={c.href} variant="ghost" size="sm">
                {c.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Suspense
            fallback={
              <div className="grid gap-3 md:grid-cols-[1.2fr_0.8fr] md:items-center">
                <div className="h-11 rounded-[var(--radius-md)] bg-surface ring-1 ring-border" />
                <div className="h-11 rounded-[var(--radius-md)] bg-surface ring-1 ring-border md:justify-self-end" />
              </div>
            }
          >
            <ProductToolbar
              defaultSort={search.sort}
              defaultQuery={search.query ?? ""}
            />
          </Suspense>
        </div>

        <div className="mt-8">
          {filtered.length ? (
            <ProductGrid products={filtered} />
          ) : (
            <div className="rounded-[var(--radius-xl)] bg-surface p-10 text-center ring-1 ring-border">
              <div className="text-base font-extrabold tracking-[-0.02em] text-foreground">
                Không tìm thấy sản phẩm phù hợp
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">
                Hãy thử bỏ bộ lọc hoặc quay lại xem tất cả sản phẩm.
              </p>
              <div className="mt-6 flex justify-center">
                <Button href="/products" variant="secondary">
                  Xem tất cả sản phẩm
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </>
  );
}

