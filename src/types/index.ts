export interface Product {
  id: string;
  title: string;
  price: string;
  priceNumber: number;
  href: string;
  primaryImage: string;
  secondaryHoverImage?: string;
  alt: string;
  category?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface EditorialItem {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  image: string;
  alt: string;
}

export interface ValueProp {
  heading: string;
  text: string;
}

export interface NavLink {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface MegaMenuData {
  categories: { label: string; href: string }[];
  featuredProducts: Product[];
}
