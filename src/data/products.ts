import { Product, ProductSize } from "@/types";

export const DEFAULT_PRODUCT_SIZES: ProductSize[] = ["XS", "S", "M", "L", "XL"];

export const DEFAULT_GALLERY_IMAGES: string[] = [
  "/placeholder-portrait.svg",
  "/placeholder-editorial.svg",
  "/placeholder-portrait.svg",
];

/**
 * Global reusable product catalog.
 * Add, edit, or remove products here — Homepage grids, All Products,
 * Mega Menu, Search Modal, and Product Detail Pages all read from this list.
 */
export const ALL_PRODUCTS: Product[] = [
  {
    id: "lorem-ipsum-dolor-coat",
    title: "Lorem Ipsum Dolor Coat",
    price: "Rs. 65,000.00",
    priceNumber: 65000,
    href: "/products/lorem-ipsum-dolor-coat",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Lorem ipsum dolor coat placeholder",
    category: "Coats & Jackets",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna",
      "Ut enim ad minim veniam, quis nostrud exercitation",
      "Handcrafted tailored silhouette",
      "Fully lined interior",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: true,
    createdAt: 8,
  },
  {
    id: "consectetur-adipiscing-denim",
    title: "Consectetur Adipiscing Denim",
    price: "Rs. 45,000.00",
    priceNumber: 45000,
    href: "/products/consectetur-adipiscing-denim",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Consectetur adipiscing denim placeholder",
    category: "Trousers",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Consectetur adipiscing elit, sed do eiusmod tempor",
      "Duis aute irure dolor in reprehenderit in voluptate",
      "Structured wide-leg tailoring",
      "100% organic handwoven cotton",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: true,
    createdAt: 7,
  },
  {
    id: "sed-do-eiusmod-jacket",
    title: "Sed Do Eiusmod Jacket",
    price: "Rs. 68,500.00",
    priceNumber: 68500,
    href: "/products/sed-do-eiusmod-jacket",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Sed do eiusmod jacket placeholder",
    category: "Coats & Jackets",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Tempor incididunt ut labore et dolore magna aliqua",
      "Excepteur sint occaecat cupidatat non proident",
      "Concealed front fastening",
      "Hand-finished seam detailing",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: true,
    createdAt: 6,
  },
  {
    id: "tempor-incididunt-skirt",
    title: "Tempor Incididunt Skirt",
    price: "Rs. 27,500.00",
    priceNumber: 27500,
    href: "/products/tempor-incididunt-skirt",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Tempor incididunt skirt placeholder",
    category: "Skirts",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Ut enim ad minim veniam, quis nostrud exercitation",
      "Ullamco laboris nisi ut aliquip ex ea commodo consequat",
      "Side zip closure",
      "Fluid midi silhouette",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: true,
    createdAt: 5,
  },
  {
    id: "ut-labore-et-dolore-dress",
    title: "Ut Labore Et Dolore Dress",
    price: "Rs. 52,500.00",
    priceNumber: 52500,
    href: "/products/ut-labore-et-dolore-dress",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Ut labore et dolore dress placeholder",
    category: "Dresses",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Duis aute irure dolor in reprehenderit in voluptate velit",
      "Esse cillum dolore eu fugiat nulla pariatur",
      "Centre back zip fastening",
      "Floor-length draped cut",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: false,
    createdAt: 4,
  },
  {
    id: "magna-aliqua-mini-dress",
    title: "Magna Aliqua Mini Dress",
    price: "Rs. 55,300.00",
    priceNumber: 55300,
    href: "/products/magna-aliqua-mini-dress",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Magna aliqua mini dress placeholder",
    category: "Dresses",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Sunt in culpa qui officia deserunt mollit anim id est",
      "Sed ut perspiciatis unde omnis iste natus error",
      "Sculpted bodice construction",
      "Fully lined",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: false,
    createdAt: 3,
  },
  {
    id: "duis-aute-irure-jacket",
    title: "Duis Aute Irure Jacket",
    price: "Rs. 52,500.00",
    priceNumber: 52500,
    href: "/products/duis-aute-irure-jacket",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Duis aute irure jacket placeholder",
    category: "Coats & Jackets",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      "Neque porro quisquam est, qui dolorem ipsum quia dolor",
      "Hand-woven wool blend",
      "Relaxed shoulder profile",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: false,
    createdAt: 2,
  },
  {
    id: "reprehenderit-voluptate-top",
    title: "Reprehenderit Voluptate Top",
    price: "Rs. 37,500.00",
    priceNumber: 37500,
    href: "/products/reprehenderit-voluptate-top",
    primaryImage: "/placeholder-portrait.svg",
    secondaryHoverImage: "/placeholder-editorial.svg",
    images: DEFAULT_GALLERY_IMAGES,
    alt: "Reprehenderit voluptate top placeholder",
    category: "Tops",
    sizes: DEFAULT_PRODUCT_SIZES,
    description: [
      "Quis autem vel eum iure reprehenderit qui in ea voluptate",
      "Velit esse quam nihil molestiae consequatur",
      "Artisanal pleated finish",
      "Breathable natural weave",
      "Made in India",
    ],
    shippingInfo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Standard delivery time is 3-8 working days.",
    sizeNote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fits true to size.",
    featured: false,
    createdAt: 1,
  },
];

export function getAllProducts(): Product[] {
  return ALL_PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((product) => product.id === slug);
}

export function getRelatedProducts(currentId: string, count = 4): Product[] {
  return ALL_PRODUCTS.filter((product) => product.id !== currentId).slice(0, count);
}
