import { Metadata } from "next";
import { ArtisansContent } from "@/components/editorial/ArtisansContent";

export const metadata: Metadata = {
  title: "Artisans | Love Lasa",
  description:
    "Discover the Srikalahasti pen Kalamkari artisans behind Love Lasa's first collection, Birth.",
};

export default function ArtisansPage() {
  return <ArtisansContent />;
}
