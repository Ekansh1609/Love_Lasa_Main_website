import React from "react";
import Image from "next/image";
import Link from "next/link";
import { EditorialItem } from "@/types";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

interface EditorialColumnsProps {
  items: EditorialItem[];
}

export function EditorialColumns({ items }: EditorialColumnsProps) {
  return (
    <section className="w-full m-0 p-0 overflow-hidden">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-0">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="relative w-full aspect-[9/16] sm:aspect-[4/5] md:aspect-[9/16] overflow-hidden bg-[#f4f4f4] block"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-full object-cover object-center block"
            />
            <PlaceholderSpecBadge src={item.image} ratio="9:16" dimensions="1080 × 1920 px" />

            {/* Centered Editorial Title */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 max-w-[90%] text-center">
              <p className="m-0 text-fluid-base md:text-fluid-md font-normal text-white font-sans tracking-wide [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
