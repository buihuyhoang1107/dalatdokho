import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo/metadata";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { PolicyHighlights } from "@/components/sections/PolicyHighlights";
import { CategoryHighlights } from "@/components/sections/CategoryHighlights";
import { ProductCollectionSection } from "@/components/sections/ProductCollectionSection";
import { BrandStorySection } from "@/components/sections/BrandStorySection";
import { CTASection } from "@/components/sections/CTASection";
import { getFeaturedProducts, products } from "@/data/products";

export const metadata: Metadata = createMetadata({
  title: "Đặc Sản Nhà Đà Lạt | Đặc sản Đà Lạt premium, quà tặng tinh tế",
  description:
    "Khám phá đặc sản Đà Lạt chọn lọc: bánh tráng chuối, hồng sấy, trái cây sấy, mứt và trà thảo mộc. Trải nghiệm mua sắm cao cấp, đóng gói chỉn chu.",
  path: "/",
});

export default function HomePage() {
  const featured = getFeaturedProducts(6);
  const seasonal = products.slice(0, 6);

  return (
    <>
      <HeroBanner />
      <PolicyHighlights />
      <CategoryHighlights />
      <ProductCollectionSection
        eyebrow="Nổi bật"
        title="Bán chạy & được chọn làm quà nhiều"
        description="Những món có vị “dễ tặng”: thơm vừa đủ, ngọt vừa đủ, cảm giác chỉn chu."
        products={featured}
        viewAllHref="/products?sort=featured"
      />
      <ProductCollectionSection
        eyebrow="Theo mùa"
        title="Gợi ý theo mùa Đà Lạt"
        description="Một vài lựa chọn được phối vị để hợp khí hậu se lạnh và thói quen biếu tặng."
        products={seasonal}
        viewAllHref="/products"
      />
      <BrandStorySection />
      <CTASection />
    </>
  );
}
