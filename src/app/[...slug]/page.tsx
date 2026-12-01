import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

const VALID_STOREFRONT_PREFIXES = new Set([
  "collections",
  "products",
  "pages",
  "blogs",
  "policies",
  "account",
]);

interface StorefrontRouteProps {
  params: Promise<{
    slug: string[];
  }>;
}

function formatSlugTitle(segments: string[]): string {
  const lastSegment = segments[segments.length - 1] || "Collection";
  return lastSegment.replace(/[^a-zA-Z0-9-]/g, " ").replace(/-/g, " ").trim() || "Collection";
}

export async function generateMetadata({ params }: StorefrontRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length || !VALID_STOREFRONT_PREFIXES.has(slug[0])) {
    return { title: "Page Not Found | LOVE LASA" };
  }
  const title = formatSlugTitle(slug);
  return {
    title: `${title.replace(/\b\w/g, (c) => c.toUpperCase())} | LOVE LASA`,
    description: "Explore handcrafted garments and artisanal collections from LOVE LASA.",
  };
}

export default async function StorefrontRoutePage({ params }: StorefrontRouteProps) {
  const { slug } = await params;

  if (!slug?.length || !VALID_STOREFRONT_PREFIXES.has(slug[0])) {
    notFound();
  }

  const displayTitle = formatSlugTitle(slug);

  return (
    <div className="w-full max-w-[52rem] mx-auto px-[var(--fluid-gutter)] py-[var(--fluid-section-py)] text-center">
      <p className="text-fluid-2xs font-semibold tracking-brand uppercase text-[#666666] mb-3 font-sans">
        LOVE LASA Atelier
      </p>
      <h1 className="text-fluid-2xl font-heading uppercase tracking-widest text-black mb-4">
        {displayTitle}
      </h1>
      <p className="text-fluid-base text-[#555555] max-w-[32rem] mx-auto mb-8 font-sans">
        This LOVE LASA storefront section is currently being curated. Explore our featured silhouettes on the homepage or reach out to our atelier for inquiries.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-fluid-xs tracking-brand uppercase font-medium hover:bg-[#222222] transition-colors font-sans"
        >
          <ArrowLeft className="w-[1rem] h-[1rem]" />
          <span>Return to Homepage</span>
        </Link>
        <Link
          href="/pages/contact-us"
          className="inline-flex items-center border border-black text-black px-6 py-3 text-fluid-xs tracking-brand uppercase font-medium hover:bg-black hover:text-white transition-colors font-sans"
        >
          <span>Contact Atelier</span>
        </Link>
      </div>
    </div>
  );
}
