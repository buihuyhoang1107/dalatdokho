import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo/metadata";
import { getCategoryById, getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { formatVnd } from "@/lib/utils/format";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return createMetadata({
      title: "Không tìm thấy sản phẩm | Đặc Sản Nhà Đà Lạt",
      description: "Sản phẩm không tồn tại hoặc đã được cập nhật.",
      path: `/products/${slug}` as `/${string}`,
      noIndex: true,
    });
  }

  const main = product.images[0];
  return createMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    image: main
      ? { url: main.url, width: main.width, height: main.height, alt: main.alt }
      : undefined,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const isOut = product.stock <= 0;
  const category = getCategoryById(product.category);
  const crumbs = [
    { label: "Trang chủ", href: "/" },
    { label: "Sản phẩm", href: "/products" },
    { label: product.name, href: `/products/${product.slug}` },
  ];

  const breadcrumbLd = breadcrumbSchema(
    crumbs.map((c) => ({ name: c.label, url: `${siteConfig.url}${c.href}` }))
  );
  const productLd = productSchema(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />

      <Container className="py-10">
        <Breadcrumb items={crumbs} />

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-3">
            <div className="overflow-hidden rounded-[var(--radius-xl)] bg-surface ring-1 ring-border">
              <Image
                src={product.images[0]?.url ?? "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1600&q=80"}
                alt={product.images[0]?.alt ?? product.name}
                width={1600}
                height={1200}
                priority
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {product.images.slice(0, 3).map((im) => (
                <div
                  key={im.url}
                  className="overflow-hidden rounded-[var(--radius-lg)] bg-surface ring-1 ring-border"
                >
                  <Image
                    src={im.url}
                    alt={im.alt}
                    width={im.width}
                    height={im.height}
                    className="h-24 w-full object-cover transition duration-500 ease-[var(--ease-out)] hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {product.featured ? <Badge variant="brand">Nổi bật</Badge> : null}
              {isOut ? <Badge variant="warning">Tạm hết hàng</Badge> : <Badge variant="success">Còn hàng</Badge>}
              <Badge variant="neutral">Danh mục: {category?.name ?? "Đặc sản"}</Badge>
            </div>

            <div className="space-y-3">
              <h1 className="text-balance text-3xl font-extrabold tracking-[-0.04em] text-foreground sm:text-4xl">
                {product.name}
              </h1>
              <p className="text-pretty text-sm leading-7 text-muted sm:text-base">
                {product.shortDescription}
              </p>
            </div>

            <div className="rounded-[var(--radius-xl)] bg-surface p-5 ring-1 ring-border">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted">
                    Giá bán
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-foreground">
                    {formatVnd(product.price.amount)}
                  </div>
                  {product.compareAtPrice?.amount ? (
                    <div className="text-sm text-muted line-through">
                      {formatVnd(product.compareAtPrice.amount)}
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button href="/contact" variant="secondary">
                    Tư vấn chọn quà
                  </Button>
                  <Button
                    href="/contact"
                    className="bg-accent-600 hover:bg-accent-700"
                  >
                    Đặt hàng nhanh
                  </Button>
                </div>
              </div>

              <div className="mt-4 text-sm text-muted">
                Tồn kho (demo):{" "}
                <span className="font-semibold text-foreground">
                  {product.stock > 0 ? `${product.stock} gói` : "0"}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-sm font-extrabold text-foreground">
                  Mô tả chi tiết
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {product.description}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius-xl)] bg-background p-5 ring-1 ring-border">
                  <div className="text-sm font-extrabold text-foreground">
                    Thành phần
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-7 text-muted">
                    {product.ingredients.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[var(--radius-xl)] bg-background p-5 ring-1 ring-border">
                  <div className="text-sm font-extrabold text-foreground">
                    Nguồn gốc & bảo quản
                  </div>
                  <div className="mt-2 text-sm leading-7 text-muted">
                    <div>
                      <span className="font-semibold text-foreground">
                        Nguồn gốc:
                      </span>{" "}
                      {product.origin}
                    </div>
                    <div className="mt-2">
                      <span className="font-semibold text-foreground">
                        Bảo quản:
                      </span>{" "}
                      {product.storageInstructions}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-700">
                Gợi ý thêm
              </div>
              <div className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-foreground">
                Sản phẩm liên quan
              </div>
            </div>
            <Button href="/products" variant="outline">
              Xem tất cả
            </Button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <div key={p.id} className="h-full">
                {/* reuse ProductCard without importing to keep page lightweight */}
                <a
                  href={`/products/${p.slug}`}
                  className="block h-full overflow-hidden rounded-[var(--radius-xl)] bg-background shadow-[var(--shadow-sm)] ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
                >
                  <div className="relative overflow-hidden bg-surface">
                    <Image
                      src={
                        p.images[0]?.url ??
                        product.images[0]?.url ??
                        "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1600&q=80"
                      }
                      alt={p.images[0]?.alt ?? p.name}
                      width={1600}
                      height={1200}
                      className="h-40 w-full object-cover transition duration-500 ease-[var(--ease-out)] hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                      {p.name}
                    </div>
                    <div className="mt-2 text-sm font-extrabold text-foreground">
                      {formatVnd(p.price.amount)}
                    </div>
                    {p.compareAtPrice?.amount ? (
                      <div className="text-xs text-muted line-through">
                        {formatVnd(p.compareAtPrice.amount)}
                      </div>
                    ) : null}
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}

