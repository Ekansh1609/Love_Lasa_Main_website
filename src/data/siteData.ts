import { Product, EditorialItem, ValueProp, NavLink, MegaMenuData } from "@/types";

export const SITE_METADATA = {
  brandName: "LOVE LASA",
  tagline: "Lorem Ipsum Dolor Sit Amet",
  currency: "INR",
  currencySymbol: "Rs.",
};

export const HERO_DATA = {
  videoUrl: "https://www.szabosihag.com/cdn/shop/videos/c/vp/c30a58f2169d46e990d265c513db927f/c30a58f2169d46e990d265c513db927f.HD-1080p-7.2Mbps-98948259.mp4?v=0",
  rightImage: "/placeholder-portrait.svg",
  rightImageAlt: "Lorem ipsum placeholder",
  overlayTitle: '"lorem ipsum dolor sit amet"',
  overlaySubtitle: "Lorem Ipsum Edit",
  link: "/products/lorem-ipsum-dolor-coat",
};

export const FEATURED_PRODUCTS_GRID_1: Product[] = [
  {
    id: "lorem-ipsum-dolor-coat",
    title: "Lorem Ipsum Dolor Coat",
    price: "Rs. 65,000.00",
    priceNumber: 65000,
    href: "/products/lorem-ipsum-dolor-coat",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Lorem ipsum dolor coat placeholder",
    category: "Coats & Jackets",
  },
  {
    id: "consectetur-adipiscing-denim",
    title: "Consectetur Adipiscing Denim",
    price: "Rs. 45,000.00",
    priceNumber: 45000,
    href: "/products/consectetur-adipiscing-denim",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Consectetur adipiscing denim placeholder",
    category: "Trousers",
  },
  {
    id: "sed-do-eiusmod-jacket",
    title: "Sed Do Eiusmod Jacket",
    price: "Rs. 68,500.00",
    priceNumber: 68500,
    href: "/products/sed-do-eiusmod-jacket",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Sed do eiusmod jacket placeholder",
    category: "Coats & Jackets",
  },
  {
    id: "tempor-incididunt-skirt",
    title: "Tempor Incididunt Skirt",
    price: "Rs. 27,500.00",
    priceNumber: 27500,
    href: "/products/tempor-incididunt-skirt",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Tempor incididunt skirt placeholder",
    category: "Skirts",
  },
];

export const EDITORIAL_COLUMNS_1: EditorialItem[] = [
  {
    id: "ed-1",
    title: '"lorem ipsum dolor sit amet"',
    subtitle: "Lorem Ipsum",
    href: "/collections/coats-jackets",
    image: "/placeholder-editorial.svg",
    alt: "Lorem ipsum editorial placeholder",
  },
  {
    id: "ed-2",
    title: '"consectetur adipiscing elit"',
    subtitle: "Consectetur",
    href: "/products/consectetur-adipiscing-shawl",
    image: "/placeholder-editorial.svg",
    alt: "Consectetur editorial placeholder",
  },
];

export const FEATURED_PRODUCTS_GRID_2: Product[] = [
  {
    id: "ut-labore-et-dolore-dress",
    title: "Ut Labore Et Dolore Dress",
    price: "Rs. 52,500.00",
    priceNumber: 52500,
    href: "/products/ut-labore-et-dolore-dress",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Ut labore et dolore dress placeholder",
    category: "Dresses",
  },
  {
    id: "magna-aliqua-mini-dress",
    title: "Magna Aliqua Mini Dress",
    price: "Rs. 55,300.00",
    priceNumber: 55300,
    href: "/products/magna-aliqua-mini-dress",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Magna aliqua mini dress placeholder",
    category: "Dresses",
  },
  {
    id: "duis-aute-irure-jacket",
    title: "Duis Aute Irure Jacket",
    price: "Rs. 52,500.00",
    priceNumber: 52500,
    href: "/products/duis-aute-irure-jacket",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Duis aute irure jacket placeholder",
    category: "Coats & Jackets",
  },
  {
    id: "reprehenderit-voluptate-top",
    title: "Reprehenderit Voluptate Top",
    price: "Rs. 37,500.00",
    priceNumber: 37500,
    href: "/products/reprehenderit-voluptate-top",
    primaryImage: "/placeholder-portrait.svg",
    alt: "Reprehenderit voluptate top placeholder",
    category: "Tops",
  },
];

export const EDITORIAL_COLUMNS_2: EditorialItem[] = [
  {
    id: "ed-3",
    title: '"sed do eiusmod tempor"',
    subtitle: "Sed Do Eiusmod",
    href: "/collections/skirts",
    image: "/placeholder-editorial.svg",
    alt: "Sed do eiusmod placeholder",
  },
  {
    id: "ed-4",
    title: '"incididunt ut labore"',
    subtitle: "Incididunt",
    href: "/collections/dresses",
    image: "/placeholder-editorial.svg",
    alt: "Incididunt placeholder",
  },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    heading: "Lorem Ipsum Dolor",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
  },
  {
    heading: "Consectetur Adipiscing",
    text: "Tempor incididunt ut labore et dolore magna aliqua ut enim ad minim.",
  },
  {
    heading: "Eiusmod Tempor Incididunt",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: "Shop", href: "/collections/all-products", hasMegaMenu: true },
  { label: "Retailers", href: "/pages/retailers" },
  { label: "Press", href: "/pages/press" },
  { label: "About", href: "/pages/about" },
  { label: "Odhani", href: "/pages/odhani" },
  { label: "Handwoven Wool", href: "/collections/aw-edit" },
];

export const MEGA_MENU_DATA: MegaMenuData = {
  categories: [
    { label: "New In", href: "/collections/new-product-grid-2026" },
    { label: "Handwoven", href: "/collections/khadi-collection" },
    { label: "Skirts", href: "/collections/skirts" },
    { label: "Dresses", href: "/collections/dresses" },
    { label: "Tops", href: "/collections/tops" },
    { label: "Trousers", href: "/collections/pants" },
    { label: "Coats & Jackets", href: "/collections/coats-jackets" },
    { label: "Shirts", href: "/collections/shirts" },
    { label: "Jewellery", href: "/collections/jewellery" },
    { label: "Shop All", href: "/collections/all-products" },
    { label: "Made to Order", href: "/pages/made-to-order" },
  ],
  featuredProducts: [
    {
      id: "lorem-featured-1",
      title: "Lorem Ipsum Gown",
      price: "Rs. 95,000.00",
      priceNumber: 95000,
      href: "/products/lorem-ipsum-gown",
      primaryImage: "/placeholder-portrait.svg",
      alt: "Lorem Ipsum Gown",
      category: "Gowns",
    },
    {
      id: "lorem-featured-2",
      title: "Consectetur Shirt",
      price: "Rs. 32,500.00",
      priceNumber: 32500,
      href: "/products/consectetur-shirt",
      primaryImage: "/placeholder-portrait.svg",
      alt: "Consectetur Shirt",
      category: "Shirts",
    },
    {
      id: "lorem-featured-3",
      title: "Adipiscing Top",
      price: "Rs. 37,500.00",
      priceNumber: 37500,
      href: "/products/adipiscing-top",
      primaryImage: "/placeholder-portrait.svg",
      alt: "Adipiscing Top",
      category: "Tops",
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    title: "Customer Care",
    links: [
      { label: "Returns & Exchanges", href: "/pages/returns-exchanges" },
      { label: "Shipping", href: "/pages/shipping" },
      { label: "Size Guide", href: "/pages/size-guide" },
      { label: "Contact", href: "/pages/contact" },
      { label: "Repair Service", href: "/pages/repair-service" },
      { label: "Made to Order", href: "/pages/made-to-order" },
      { label: "Blogs", href: "/blogs/news" },
    ],
  },
  {
    title: "About & Legal",
    links: [
      { label: "Sustainability", href: "/pages/sustainability" },
      { label: "Privacy Policy", href: "/policies/privacy-policy" },
      { label: "Terms of Service", href: "/policies/terms-of-service" },
    ],
  },
];

export const PROMOTIONAL_MODAL_DATA = {
  imageUrl: "/placeholder-portrait.svg",
  headline: "10% off All Products",
  body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  placeholder: "Email address",
  submitLabel: "Subscribe",
  disclaimer: "Read our privacy policy for more details.",
};
