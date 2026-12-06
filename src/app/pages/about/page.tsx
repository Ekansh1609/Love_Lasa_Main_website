import { Metadata } from "next";
import { StoryContent } from "@/components/editorial/StoryContent";

export const metadata: Metadata = {
  title: "Our Story | Love Lasa",
  description:
    "To the girl who yearns for connection — the story and craft philosophy behind Love Lasa.",
};

export default function AboutPage() {
  return <StoryContent />;
}
