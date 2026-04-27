import type { Product } from "@/types/product";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Oversized Linen Blazer",
    price: 189,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&q=80",
    ],
    description:
      "A relaxed-fit blazer crafted from premium linen. Designed for effortless layering across seasons.",
    materials: "100% Linen. Dry clean only.",
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: true,
  },
  {
    id: 2,
    name: "Straight-Cut Trousers",
    price: 129,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
      "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&q=80",
    ],
    description:
      "Clean straight-cut trousers in a refined mid-weight fabric. A modern wardrobe essential.",
    materials: "68% Viscose, 32% Polyester. Machine wash cold.",
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: true,
  },
  {
    id: 3,
    name: "Merino Ribbed Knit",
    price: 149,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1564257577-3a52e6ba80d5?w=800&q=80",
      "https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=800&q=80",
    ],
    description:
      "Finely ribbed merino wool knit with a relaxed silhouette. Naturally temperature-regulating.",
    materials: "100% Merino Wool. Hand wash or dry clean.",
    sizes: ["XS", "S", "M", "L"],
    featured: true,
  },
  {
    id: 4,
    name: "Structured Canvas Tote",
    price: 89,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80",
    ],
    description:
      "Heavy-duty canvas tote with structured base and reinforced handles. Designed to carry everything.",
    materials: "100% Cotton Canvas.",
    sizes: ["One Size"],
    featured: false,
  },
  {
    id: 5,
    name: "Classic Wool Overcoat",
    price: 349,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    description:
      "A tailored overcoat in a dense wool-blend fabric. The definitive outerwear piece.",
    materials: "80% Wool, 20% Polyamide. Dry clean only.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true,
  },
  {
    id: 6,
    name: "Slim Oxford Shirt",
    price: 99,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    description:
      "Crisp Oxford weave shirt in slim cut. Transitions effortlessly from desk to evening.",
    materials: "100% Cotton. Machine wash.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    featured: false,
  },
  {
    id: 7,
    name: "Raw-Edge Denim Jacket",
    price: 219,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80",
    ],
    description:
      "Selvedge denim jacket with raw-edge detailing. Stone-washed for an lived-in feel.",
    materials: "100% Cotton Selvedge Denim. Machine wash cold.",
    sizes: ["S", "M", "L", "XL"],
    featured: false,
  },
  {
    id: 8,
    name: "Cashmere Joggers",
    price: 279,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
      "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=800&q=80",
    ],
    description:
      "Luxuriously soft cashmere blend joggers. Redefining comfort with uncompromising quality.",
    materials: "70% Cashmere, 30% Silk. Dry clean only.",
    sizes: ["S", "M", "L", "XL"],
    featured: true,
  },
  {
    id: 9,
    name: "Organic Cotton Playsuit",
    price: 69,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80",
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80",
    ],
    description:
      "Soft organic cotton playsuit with snap fastening. GOTS certified, gentle on sensitive skin.",
    materials: "100% Organic Cotton. Machine wash at 30°.",
    sizes: ["3M", "6M", "12M", "18M", "24M"],
    featured: false,
  },
  {
    id: 10,
    name: "Merino Knit Cardigan",
    price: 89,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
      "https://images.unsplash.com/photo-1485231183945-fffde7cc051e?w=800&q=80",
    ],
    description:
      "Fine merino wool cardigan with button front. Warm, lightweight and naturally soft.",
    materials: "100% Merino Wool. Hand wash.",
    sizes: ["2Y", "3Y", "4Y", "5Y", "6Y"],
    featured: false,
  },
  {
    id: 11,
    name: "Linen Wide-Leg Trousers",
    price: 79,
    category: "Sale",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=800&q=80",
    ],
    description:
      "Flowing wide-leg linen trousers. Effortless summer dressing, now reduced.",
    materials: "100% Linen. Machine wash.",
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: false,
  },
  {
    id: 12,
    name: "Silk Slip Dress",
    price: 119,
    category: "Sale",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
    ],
    description:
      "Bias-cut silk slip dress with adjustable straps. Sensuous drape, enduring elegance.",
    materials: "100% Silk. Dry clean only.",
    sizes: ["XS", "S", "M", "L"],
    featured: false,
  },
];

export const FEATURED_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.featured);

export const CATEGORIES = [
  { label: "Women", href: "/products?category=Women" },
  { label: "Men", href: "/products?category=Men" },
  { label: "Kids", href: "/products?category=Kids" },
  { label: "Sale", href: "/products?category=Sale" },
];
