import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface CatchAllPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  const { slug } = await params;
  const path = "/" + slug.join("/");

  return (
    <div className="max-w-[800px] mx-auto px-6 py-24 text-center">
      <p className="text-[11px] font-semibold tracking-brand uppercase text-[#888] mb-3">
        SZABO SIHAG Preview
      </p>
      <h1 className="text-[26px] md:text-[32px] font-heading uppercase tracking-widest text-black mb-4">
        {slug[slug.length - 1].replace(/-/g, " ")}
      </h1>
      <p className="text-[13.5px] text-[#666] leading-relaxed max-w-[480px] mx-auto mb-8">
        This subpage route (<span className="font-mono text-[12px] bg-[#f2f2f2] px-1.5 py-0.5">{path}</span>) is ready for cloning. As requested, we are focusing on perfecting the Homepage first!
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-[12px] tracking-brand uppercase font-medium hover:bg-[#222] transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
}
