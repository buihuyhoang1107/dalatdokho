import { siteConfig } from "@/config/site";
import type { Product, ProductCategory } from "@/types/product";

export type Category = {
  id: ProductCategory;
  name: string;
  description: string;
  href: string;
};

export const categories: Category[] = [
  {
    id: "banh-trang-chuoi",
    name: "Bánh tráng chuối",
    description: "Món quà ngọt bùi, thơm hương chuối chín.",
    href: "/products/category/banh-trang-chuoi",
  },
  {
    id: "chuoi-say",
    name: "Chuối sấy",
    description: "Dẻo hoặc giòn, ăn là ghiền.",
    href: "/products/category/chuoi-say",
  },
  {
    id: "hong-say",
    name: "Hồng sấy",
    description: "Mềm dẻo tự nhiên, vị ngọt thanh.",
    href: "/products/category/hong-say",
  },
  {
    id: "trai-cay-say",
    name: "Trái cây sấy",
    description: "Đủ vị: dâu, xoài… cho ngày bận rộn.",
    href: "/products/category/trai-cay-say",
  },
  {
    id: "mut-da-lat",
    name: "Mứt Đà Lạt",
    description: "Đậm vị trái cây, hợp làm quà.",
    href: "/products/category/mut-da-lat",
  },
  {
    id: "tra-thao-moc",
    name: "Trà thảo mộc",
    description: "Thơm nhẹ, uống dễ chịu mỗi ngày.",
    href: "/products/category/tra-thao-moc",
  },
  {
    id: "qua-tang",
    name: "Quà tặng",
    description: "Combo chỉn chu, tặng là sang.",
    href: "/products/category/qua-tang",
  },
];

const u = (path: string) => `${siteConfig.url}${path}`;

const img = (seed: string, alt: string): Product["images"][number] => ({
  url: `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1600&q=80`,
  alt,
  width: 1600,
  height: 1200,
});

export const products: Product[] = [
  {
    id: "p_btct",
    slug: "banh-trang-chuoi-truyen-thong",
    name: "Bánh tráng chuối truyền thống",
    category: "banh-trang-chuoi",
    shortDescription:
      "Lớp chuối chín thơm ngọt trên nền bánh mỏng, nướng nhẹ cho dậy mùi.",
    description:
      "Phiên bản “nguyên bản” dành cho người mê vị chuối chín tự nhiên. Bánh được nướng ở nhiệt vừa để giữ độ dẻo, thơm, ngọt thanh. Phù hợp dùng kèm trà thảo mộc hoặc làm quà biếu tinh tế.",
    price: { amount: 69000, currency: "VND" },
    compareAtPrice: { amount: 89000, currency: "VND" },
    images: [
      img("photo-1511689660979-10d2b1aada49", "Bánh tráng chuối truyền thống"),
      img("photo-1505576391880-b3f9d713dc0b", "Cận cảnh bánh tráng chuối"),
    ],
    ingredients: [
      "Chuối chín",
      "Bột gạo",
      "Mè rang (tùy mẻ)",
      "Một chút muối biển",
    ],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Bảo quản nơi khô ráo, tránh nắng. Đóng kín sau khi mở. Ngon nhất trong 14 ngày.",
    stock: 42,
    featured: true,
    tags: ["quà tặng", "đà lạt", "snack", "ngọt thanh"],
    seoTitle: "Bánh tráng chuối truyền thống | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Bánh tráng chuối truyền thống thơm chuối chín, nướng nhẹ dậy mùi. Hợp ăn vặt và làm quà đặc sản Đà Lạt.",
    updatedAt: "2026-03-10T08:00:00.000Z",
  },
  {
    id: "p_btcm",
    slug: "banh-trang-chuoi-me",
    name: "Bánh tráng chuối mè",
    category: "banh-trang-chuoi",
    shortDescription: "Mè rang thơm bùi, cân bằng vị ngọt của chuối chín.",
    description:
      "Bánh tráng chuối mè mang hương mè rang rõ nét, tạo cảm giác bùi và “sang” hơn khi thưởng thức. Lớp bánh mỏng vừa phải, nướng nhẹ để giữ độ dẻo. Món này rất hợp với trà atiso hoặc trà hoa cúc.",
    price: { amount: 75000, currency: "VND" },
    compareAtPrice: { amount: 95000, currency: "VND" },
    images: [
      img("photo-1499636136210-6f4ee915583e", "Bánh tráng chuối mè"),
      img("photo-1528825871115-3581a5387919", "Mè rang và bánh nướng"),
    ],
    ingredients: ["Chuối chín", "Bột gạo", "Mè rang", "Muối biển"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Bảo quản trong túi zip/hũ kín. Tránh nơi ẩm. Ngon nhất trong 14–21 ngày.",
    stock: 37,
    featured: true,
    tags: ["mè rang", "quà tặng", "ăn vặt"],
    seoTitle: "Bánh tráng chuối mè thơm bùi | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Bánh tráng chuối mè với mè rang thơm bùi, vị ngọt cân bằng. Đóng gói chỉn chu, phù hợp làm quà.",
    updatedAt: "2026-03-12T08:00:00.000Z",
  },
  {
    id: "p_csd",
    slug: "chuoi-say-deo",
    name: "Chuối sấy dẻo",
    category: "chuoi-say",
    shortDescription: "Dẻo mềm, thơm, ngọt tự nhiên, không gắt.",
    description:
      "Chuối sấy dẻo được sấy ở nhiệt độ kiểm soát để giữ độ mềm và mùi thơm đặc trưng. Mỗi lát chuối có độ dẻo vừa, phù hợp làm snack lành mạnh hoặc dùng cùng yogurt, granola.",
    price: { amount: 82000, currency: "VND" },
    compareAtPrice: { amount: 99000, currency: "VND" },
    images: [
      img("photo-1572872454874-39f36d12d4fd", "Chuối sấy dẻo"),
      img("photo-1580915411954-282cb1f0b8c1", "Snack chuối sấy dẻo"),
    ],
    ingredients: ["Chuối chín"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Đóng kín sau khi mở. Tránh nhiệt cao. Ngon nhất trong 30 ngày.",
    stock: 58,
    featured: true,
    tags: ["healthy", "snack", "chuối"],
    seoTitle: "Chuối sấy dẻo mềm thơm | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Chuối sấy dẻo vị ngọt tự nhiên, mềm thơm, phù hợp snack lành mạnh và làm quà đặc sản.",
    updatedAt: "2026-03-11T08:00:00.000Z",
  },
  {
    id: "p_csg",
    slug: "chuoi-say-gion",
    name: "Chuối sấy giòn",
    category: "chuoi-say",
    shortDescription: "Giòn rụm, thơm bùi, hợp nhâm nhi.",
    description:
      "Chuối sấy giòn được cắt lát mỏng và sấy để đạt độ giòn rụm. Vị ngọt nhẹ, hậu bùi, ăn vui miệng nhưng không ngán. Lý tưởng cho các buổi xem phim hoặc làm topping cho salad trái cây.",
    price: { amount: 79000, currency: "VND" },
    images: [
      img("photo-1542838132-92c53300491e", "Chuối sấy giòn"),
      img("photo-1519996529931-28324d5a630e", "Chuối lát giòn vàng"),
    ],
    ingredients: ["Chuối"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Để nơi khô thoáng. Đóng kín để giữ độ giòn. Ngon nhất trong 45 ngày.",
    stock: 19,
    featured: false,
    tags: ["giòn", "snack"],
    seoTitle: "Chuối sấy giòn rụm | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Chuối sấy giòn rụm, thơm bùi, phù hợp nhâm nhi và làm topping. Đóng gói đẹp, hợp làm quà.",
    updatedAt: "2026-03-07T08:00:00.000Z",
  },
  {
    id: "p_hs",
    slug: "hong-say-deo-da-lat",
    name: "Hồng sấy dẻo Đà Lạt",
    category: "hong-say",
    shortDescription: "Ngọt thanh, dẻo mềm, hương trái cây chín dịu.",
    description:
      "Hồng sấy dẻo là “đặc sản ký ức” của Đà Lạt. Quả hồng được xử lý và sấy chậm để lên vị ngọt thanh, dẻo mềm. Phù hợp tặng người lớn tuổi hoặc khách thích vị tinh tế.",
    price: { amount: 165000, currency: "VND" },
    compareAtPrice: { amount: 189000, currency: "VND" },
    images: [
      img("photo-1519677100203-a0e668c92439", "Hồng sấy dẻo Đà Lạt"),
      img("photo-1484723091739-30a097e8f929", "Trái cây sấy cao cấp"),
    ],
    ingredients: ["Hồng"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Bảo quản mát hoặc nơi khô ráo. Đóng kín. Ngon nhất trong 60 ngày.",
    stock: 24,
    featured: true,
    tags: ["hồng", "quà biếu", "premium"],
    seoTitle: "Hồng sấy dẻo Đà Lạt | Quà tặng tinh tế",
    seoDescription:
      "Hồng sấy dẻo Đà Lạt ngọt thanh, dẻo mềm, hương trái cây chín dịu. Phù hợp làm quà biếu cao cấp.",
    updatedAt: "2026-03-13T08:00:00.000Z",
  },
  {
    id: "p_ds",
    slug: "dau-say-thom",
    name: "Dâu sấy thơm",
    category: "trai-cay-say",
    shortDescription: "Vị chua ngọt cân bằng, thơm hương dâu chín.",
    description:
      "Dâu sấy thơm cho vị chua nhẹ đặc trưng, hậu ngọt dễ chịu. Miếng dâu mềm vừa, không quá cứng. Ăn trực tiếp hoặc dùng với trà, bánh quy đều hợp.",
    price: { amount: 129000, currency: "VND" },
    images: [
      img("photo-1464306076886-da185f7f9d0a", "Dâu sấy thơm"),
      img("photo-1542444459-db63c6cc47f4", "Dâu chín đỏ"),
    ],
    ingredients: ["Dâu tây"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Để nơi khô thoáng. Đóng kín sau khi mở. Ngon nhất trong 45 ngày.",
    stock: 31,
    featured: false,
    tags: ["dâu", "chua ngọt", "topping"],
    seoTitle: "Dâu sấy thơm chua ngọt | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Dâu sấy thơm vị chua ngọt cân bằng, hương dâu chín dễ chịu. Phù hợp ăn vặt và làm quà.",
    updatedAt: "2026-03-09T08:00:00.000Z",
  },
  {
    id: "p_xs",
    slug: "xoai-say-dua",
    name: "Xoài sấy dừa",
    category: "trai-cay-say",
    shortDescription: "Vị xoài chín đậm, điểm hương dừa nhẹ nhàng.",
    description:
      "Xoài sấy dừa là sự kết hợp giữa vị xoài chín đậm và hương dừa thoang thoảng, tạo cảm giác “tropical” nhưng vẫn tinh tế. Kết cấu mềm dẻo, thích hợp cho người thích vị đậm.",
    price: { amount: 119000, currency: "VND" },
    images: [
      img("photo-1580915411954-282cb1f0b8c1", "Xoài sấy dừa"),
      img("photo-1502741338009-cac2772e18bc", "Xoài chín vàng"),
    ],
    ingredients: ["Xoài", "Dừa sấy mịn"],
    origin: "Lâm Đồng (chế biến tại Đà Lạt)",
    storageInstructions:
      "Đóng kín sau khi mở. Tránh nhiệt cao. Ngon nhất trong 45 ngày.",
    stock: 27,
    featured: false,
    tags: ["xoài", "dừa", "trái cây sấy"],
    seoTitle: "Xoài sấy dừa dẻo mềm | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Xoài sấy dừa dẻo mềm, vị xoài chín đậm, hương dừa nhẹ. Đóng gói đẹp, hợp làm quà.",
    updatedAt: "2026-03-08T08:00:00.000Z",
  },
  {
    id: "p_md",
    slug: "mut-dau-da-lat",
    name: "Mứt dâu Đà Lạt",
    category: "mut-da-lat",
    shortDescription: "Sợi mứt mềm, thơm dâu, vị ngọt dịu.",
    description:
      "Mứt dâu được sên để giữ mùi dâu rõ nét, vị ngọt dịu và hậu chua nhẹ. Dùng kèm trà nóng, hoặc làm topping cho bánh mì/bánh quy theo kiểu “quà nhà” rất duyên.",
    price: { amount: 99000, currency: "VND" },
    images: [
      img("photo-1505253716362-afaea1d3d1af", "Mứt dâu Đà Lạt"),
      img("photo-1484723091739-30a097e8f929", "Mứt và trái cây sấy"),
    ],
    ingredients: ["Dâu tây", "Đường mía", "Chanh"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Bảo quản nơi mát. Dùng tốt nhất trong 30 ngày sau khi mở.",
    stock: 16,
    featured: false,
    tags: ["mứt", "dâu", "tết", "quà biếu"],
    seoTitle: "Mứt dâu Đà Lạt thơm dịu | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Mứt dâu Đà Lạt thơm dâu rõ, vị ngọt dịu, hậu chua nhẹ. Dùng cùng trà nóng hoặc làm quà biếu.",
    updatedAt: "2026-03-05T08:00:00.000Z",
  },
  {
    id: "p_ta",
    slug: "tra-atiso-thanh-mat",
    name: "Trà atiso thanh mát",
    category: "tra-thao-moc",
    shortDescription: "Hương atiso dịu, uống nhẹ nhàng, dễ chịu.",
    description:
      "Trà atiso mang cảm giác thanh mát, phù hợp uống hằng ngày. Túi lọc tiện lợi, hương atiso dịu, dễ uống nóng hoặc lạnh. Phù hợp làm set quà cùng trái cây sấy.",
    price: { amount: 89000, currency: "VND" },
    images: [
      img("photo-1544145945-f90425340c7e", "Trà atiso thanh mát"),
      img("photo-1504386106331-3e4e71712b38", "Ly trà thảo mộc"),
    ],
    ingredients: ["Atiso", "Cam thảo (tùy blend)", "Cỏ ngọt (tùy blend)"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Bảo quản nơi khô ráo, tránh mùi mạnh. Dùng ngon trong 12 tháng.",
    stock: 73,
    featured: true,
    tags: ["trà", "atiso", "quà tặng"],
    seoTitle: "Trà atiso thanh mát | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Trà atiso túi lọc hương dịu, uống nóng/lạnh đều ngon. Phù hợp làm quà cùng set đặc sản Đà Lạt.",
    updatedAt: "2026-03-14T08:00:00.000Z",
  },
  {
    id: "p_thc",
    slug: "tra-hoa-cuc-thom-nhe",
    name: "Trà hoa cúc thơm nhẹ",
    category: "tra-thao-moc",
    shortDescription: "Thơm nhẹ, vị êm, hợp thư giãn cuối ngày.",
    description:
      "Trà hoa cúc có hương thơm dịu, vị êm, uống dễ chịu. Phù hợp dùng buổi tối hoặc khi cần thư giãn. Blend được cân bằng để không quá nồng, phù hợp cả người mới uống trà.",
    price: { amount: 95000, currency: "VND" },
    images: [
      img("photo-1551024709-8f23befc6f87", "Trà hoa cúc thơm nhẹ"),
      img("photo-1528825871115-3581a5387919", "Hoa cúc và trà"),
    ],
    ingredients: ["Hoa cúc", "Lá dứa (tùy blend)"],
    origin: "Lâm Đồng (sấy và phối trộn tại Đà Lạt)",
    storageInstructions:
      "Đóng kín sau khi mở. Tránh ẩm. Dùng ngon trong 12 tháng.",
    stock: 51,
    featured: false,
    tags: ["trà", "hoa cúc", "thư giãn"],
    seoTitle: "Trà hoa cúc thơm nhẹ | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Trà hoa cúc thơm nhẹ, vị êm, phù hợp thư giãn. Túi lọc tiện lợi, đóng gói chỉn chu.",
    updatedAt: "2026-03-06T08:00:00.000Z",
  },
  {
    id: "p_combo",
    slug: "combo-qua-da-lat-tinh-te",
    name: "Combo quà Đà Lạt tinh tế",
    category: "qua-tang",
    shortDescription: "Set quà sang gọn: trái cây sấy + trà, gói đẹp để biếu.",
    description:
      "Combo được tuyển chọn theo tiêu chí “dễ tặng – dễ dùng – cảm giác premium”. Hộp quà tối giản, màu sắc nhã, phù hợp tặng đối tác hoặc người thân. Nội dung combo có thể thay đổi theo mùa nhưng luôn giữ tinh thần cân bằng: một món sấy + một món trà.",
    price: { amount: 299000, currency: "VND" },
    compareAtPrice: { amount: 349000, currency: "VND" },
    images: [
      img("photo-1519681393784-d120267933ba", "Combo quà Đà Lạt tinh tế"),
      img("photo-1519682577862-22b62b24e493", "Hộp quà tối giản cao cấp"),
    ],
    ingredients: ["Trái cây sấy (tùy mùa)", "Trà thảo mộc (tùy blend)"],
    origin: "Đà Lạt, Lâm Đồng",
    storageInstructions:
      "Bảo quản khô ráo. Thành phần trong combo có hạn dùng riêng theo nhãn.",
    stock: 12,
    featured: true,
    tags: ["combo", "quà tặng", "premium", "biếu"],
    seoTitle: "Combo quà Đà Lạt tinh tế | Đặc Sản Nhà Đà Lạt",
    seoDescription:
      "Set quà sang gọn gồm trái cây sấy và trà thảo mộc, đóng hộp tối giản cao cấp. Phù hợp tặng đối tác và người thân.",
    updatedAt: "2026-03-15T08:00:00.000Z",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getFeaturedProducts(limit = 6) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.slug !== product.slug)
    .filter(
      (p) =>
        p.category === product.category ||
        p.tags.some((t) => product.tags.includes(t)),
    )
    .slice(0, limit);
}

export function getProductsByCategory(category: ProductCategory) {
  return products.filter((p) => p.category === category);
}

export function getCategoryById(id: ProductCategory) {
  return categories.find((c) => c.id === id) ?? null;
}

export function productUrl(slug: string) {
  return u(`/products/${slug}`);
}
