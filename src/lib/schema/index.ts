import type { Product } from "@/types/product";
import { siteConfig } from "@/config/site";
import { productUrl } from "@/data/products";

type WithContext<T extends object> = T & { "@context": "https://schema.org" };

export function organizationSchema(): WithContext<{
  "@type": "Organization";
  name: string;
  url: string;
  logo: string;
  sameAs: string[];
  contactPoint: Array<{
    "@type": "ContactPoint";
    telephone: string;
    contactType: "customer support";
    email: string;
    areaServed: "VN";
    availableLanguage: string[];
  }>;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: "VN";
  };
}> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: Object.values(siteConfig.social),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "customer support",
        email: siteConfig.email,
        areaServed: "VN",
        availableLanguage: ["vi-VN"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Đà Lạt",
      addressRegion: "Lâm Đồng",
      addressCountry: "VN",
    },
  };
}

export function websiteSchema(): WithContext<{
  "@type": "WebSite";
  name: string;
  url: string;
  inLanguage: string;
  potentialAction: {
    "@type": "SearchAction";
    target: `${string}{search_term_string}`;
    "query-input": "required name=search_term_string";
  };
}> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.locale,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/products?query={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export type BreadcrumbItem = { name: string; url: string };

export function breadcrumbSchema(items: BreadcrumbItem[]): WithContext<{
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }>;
}> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function collectionPageSchema(input: {
  name: string;
  description: string;
  url: string;
}): WithContext<{
  "@type": "CollectionPage";
  name: string;
  description: string;
  url: string;
  isPartOf: { "@type": "WebSite"; url: string };
}> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: input.url,
    isPartOf: { "@type": "WebSite", url: siteConfig.url },
  };
}

export function productSchema(product: Product): WithContext<{
  "@type": "Product";
  name: string;
  description: string;
  image: string[];
  sku: string;
  brand: { "@type": "Brand"; name: string };
  offers: {
    "@type": "Offer";
    priceCurrency: "VND";
    price: string;
    availability: string;
    url: string;
    priceValidUntil?: string;
  };
}> {
  const url = productUrl(product.slug);
  const availability =
    product.stock > 0
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seoDescription || product.shortDescription,
    image: product.images.map((i) => i.url),
    sku: product.id,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: {
      "@type": "Offer",
      priceCurrency: product.price.currency,
      price: String(product.price.amount),
      availability,
      url,
    },
  };
}

