import { Hero } from "@/components/home/Hero";
import { ProductGrid } from "@/components/home/ProductGrid";
import { EditorialColumns } from "@/components/home/EditorialColumns";
import { ValueProps } from "@/components/home/ValueProps";
import {
  FEATURED_PRODUCTS_GRID_1,
  FEATURED_PRODUCTS_GRID_2,
  EDITORIAL_COLUMNS_1,
  EDITORIAL_COLUMNS_2,
} from "@/data/siteData";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col m-0 p-0 overflow-x-hidden">
      {/* 1. Hero 50/50 Split Screen (Full Bleed) */}
      <Hero />

      {/* 2. Featured Grid 1 (Full Bleed, 4px gap, Prices Overlaid on Dress) */}
      <ProductGrid products={FEATURED_PRODUCTS_GRID_1} />

      {/* 3. Editorial Columns 1 (Full Bleed, 0px gap, 9:16 aspect ratio) */}
      <EditorialColumns items={EDITORIAL_COLUMNS_1} />

      {/* 4. Featured Grid 2 (Full Bleed, 4px gap, Prices Overlaid on Dress) */}
      <ProductGrid products={FEATURED_PRODUCTS_GRID_2} />

      {/* 5. Editorial Columns 2 (Full Bleed, 0px gap, 9:16 aspect ratio) */}
      <EditorialColumns items={EDITORIAL_COLUMNS_2} />

      {/* Vertical spacer before Value Propositions */}
      <div className="w-full h-[2.3125rem]" />

      {/* 7. Value Propositions (3-Column White Background + 1px Divider) */}
      <ValueProps />
    </div>
  );
}
