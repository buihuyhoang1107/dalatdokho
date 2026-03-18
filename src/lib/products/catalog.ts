import type { Product, ProductCategory, ProductSort } from "@/types/product";
import { categories } from "@/data/products";

export type CatalogSearch = {
  category?: ProductCategory;
  sort: ProductSort;
  query?: string;
};

const allowedSort: ProductSort[] = [
  "featured",
  "price-asc",
  "price-desc",
  "updated-desc",
];

export function parseCatalogSearchParams(input?: Record<string, unknown>): CatalogSearch {
  const get = (key: string) => {
    const v = input?.[key];
    return Array.isArray(v) ? v[0] : v;
  };

  const category = get("category");
  const sort = get("sort");
  const query = get("query");

  const safeCategory = categories.some((c) => c.id === category)
    ? (category as ProductCategory)
    : undefined;
  const safeSort = allowedSort.includes(sort as ProductSort)
    ? (sort as ProductSort)
    : "featured";
  const safeQuery =
    typeof query === "string" && query.trim().length ? query.trim() : undefined;

  return { category: safeCategory, sort: safeSort, query: safeQuery };
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}

export function filterAndSortProducts(
  allProducts: Product[],
  search: CatalogSearch
) {
  let filtered = allProducts;

  if (search.category) {
    filtered = filtered.filter((p) => p.category === search.category);
  }

  if (search.query) {
    const q = normalize(search.query);
    filtered = filtered.filter((p) => {
      const hay = normalize(
        `${p.name} ${p.shortDescription} ${p.tags.join(" ")}`
      );
      return hay.includes(q);
    });
  }

  const items = [...filtered];
  switch (search.sort) {
    case "price-asc":
      return items.sort((a, b) => a.price.amount - b.price.amount);
    case "price-desc":
      return items.sort((a, b) => b.price.amount - a.price.amount);
    case "updated-desc":
      return items.sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    case "featured":
    default:
      return items.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

