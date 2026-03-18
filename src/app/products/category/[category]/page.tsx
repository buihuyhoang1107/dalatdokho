import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo/metadata";
import { categories, products as allProducts } from "@/data/products";
import type { ProductCategory } from "@/types/product";
import { collectionPageSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";
import { ProductToolbar } from "@/components/product/ProductToolbar";
import {
  filterAndSortProducts,
  parseCatalogSearchParams,
} from "@/lib/products/catalog";
import { Suspense } from "react";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = categories.find((c) => c.id === category);
  if (!cat) {
    return createMetadata({
      title: "Không tìm thấy danh mục | Đặc Sản Nhà Đà Lạt",
      description: "Danh mục không tồn tại hoặc đã được cập nhật.",
      path: `/products/category/${category}` as `/${string}`,
      noIndex: true,
    });
  }

  return createMetadata({
    title: `${cat.name} | Đặc Sản Nhà Đà Lạt`,
    description: `${cat.description} Khám phá các sản phẩm ${cat.name.toLowerCase()} được chọn lọc, đóng gói chỉn chu.`,
    path: `/products/category/${cat.id}`,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: ProductCategory }>;
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const { category } = await params;
  const cat = categories.find((c) => c.id === category);
  if (!cat) notFound();

  const search = parseCatalogSearchParams({
    ...searchParams,
    category,
  });
  const filtered = filterAndSortProducts(allProducts, search);

  const jsonLd = collectionPageSchema({
    name: `Danh mục: ${cat.name}`,
    description: cat.description,
    url: `${siteConfig.url}/products/category/${cat.id}`,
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
            { label: cat.name, href: cat.href },
          ]}
        />

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Danh mục"
            title={cat.name}
            description={cat.description}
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
              defaultCategory={category}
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
                Chưa có sản phẩm trong danh mục này
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">
                Bạn có thể xem các danh mục khác hoặc quay lại tất cả sản phẩm.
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
