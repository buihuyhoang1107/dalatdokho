export type ProductCategory =
  | "banh-trang-chuoi"
  | "chuoi-say"
  | "hong-say"
  | "trai-cay-say"
  | "mut-da-lat"
  | "tra-thao-moc"
  | "qua-tang";

export type ProductImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type Money = {
  amount: number;
  currency: "VND";
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  price: Money;
  compareAtPrice?: Money;
  images: ProductImage[];
  ingredients: string[];
  origin: string;
  storageInstructions: string;
  stock: number;
  featured: boolean;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  updatedAt: string; // ISO
};

export type ProductSort =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "updated-desc";

