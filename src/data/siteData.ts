import { EditorialItem, ValueProp, NavLink, MegaMenuData } from "@/types";
import { ALL_PRODUCTS } from "@/data/products";

export const SITE_METADATA = {
  brandName: "LOVE LASA",
  tagline: "Lorem Ipsum Dolor Sit Amet",
  currency: "INR",
  currencySymbol: "Rs.",
};

export const HERO_DATA = {
  leftImage: "/placeholder-portrait.svg",
  leftImageAlt: "Lorem ipsum placeholder",
  rightImage: "/placeholder-portrait.svg",
  rightImageAlt: "Lorem ipsum placeholder",
  overlayTitle: '"lorem ipsum dolor sit amet"',
  overlaySubtitle: "Lorem Ipsum Edit",
  link: "/products/lorem-ipsum-dolor-coat",
};

export const FEATURED_PRODUCTS_GRID_1 = ALL_PRODUCTS.slice(0, 4);

export const EDITORIAL_COLUMNS_1: EditorialItem[] = [
  {
    id: "ed-1",
    title: '"lorem ipsum dolor sit amet"',
    subtitle: "Lorem Ipsum",
    href: "/collections/all-products",
    image: "/placeholder-editorial.svg",
    alt: "Lorem ipsum editorial placeholder",
  },
  {
    id: "ed-2",
    title: '"consectetur adipiscing elit"',
    subtitle: "Consectetur",
    href: "/products/consectetur-adipiscing-denim",
    image: "/placeholder-editorial.svg",
    alt: "Consectetur editorial placeholder",
  },
];

export const FEATURED_PRODUCTS_GRID_2 = ALL_PRODUCTS.slice(4, 8);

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
  { label: "Home", href: "/" },
  { label: "Shop", href: "/collections/all-products", hasMegaMenu: true },
  { label: "Artisans", href: "/pages/artisans" },
  { label: "Story", href: "/pages/about" },
];

export const MEGA_MENU_DATA: MegaMenuData = {
  categories: [
    { label: "Shop All", href: "/collections/all-products" },
    { label: "Coats & Jackets", href: "/collections/all-products?category=Coats+%26+Jackets" },
    { label: "Dresses", href: "/collections/all-products?category=Dresses" },
    { label: "Tops", href: "/collections/all-products?category=Tops" },
    { label: "Trousers", href: "/collections/all-products?category=Trousers" },
    { label: "Skirts", href: "/collections/all-products?category=Skirts" },
  ],
  featuredProducts: ALL_PRODUCTS.slice(0, 3),
};

export const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/collections/all-products" },
      { label: "Artisans", href: "/pages/artisans" },
      { label: "Story", href: "/pages/about" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "All Products", href: "/collections/all-products" },
      { label: "Returns & Exchanges", href: "/pages/returns-exchanges" },
      { label: "Shipping", href: "/pages/shipping" },
      { label: "Size Guide", href: "/pages/size-guide" },
      { label: "Contact", href: "/pages/contact" },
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
