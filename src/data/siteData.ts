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
  featuredProducts: ALL_PRODUCTS.slice(0, 3),
};

export const FOOTER_COLUMNS = [
  {
    title: "Customer Care",
    links: [
      { label: "All Products", href: "/collections/all-products" },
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
