import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type CreateMetadataInput = {
  title?: string;
  description?: string;
  path?: `/${string}` | "/";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  noIndex?: boolean;
};

export const defaultOgImage = {
  url: `${siteConfig.url}/og.png`,
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — Đặc sản Đà Lạt cao cấp`,
} as const;

export function createMetadata(input: CreateMetadataInput = {}): Metadata {
  const title = input.title ?? `${siteConfig.name} | Đặc sản Đà Lạt premium`;
  const description =
    input.description ??
    "Đặc sản Đà Lạt chọn lọc: trái cây sấy, mứt, trà thảo mộc và quà tặng tinh tế. Trải nghiệm mua sắm cao cấp, chỉn chu từ sản phẩm đến đóng gói.";

  const canonical = `${siteConfig.url}${input.path ?? "/"}`;
  const image = input.image ?? defaultOgImage;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: { canonical },
    robots: input.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      locale: siteConfig.locale,
      images: [
        {
          url: image.url,
          width: image.width ?? 1200,
          height: image.height ?? 630,
          alt: image.alt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

