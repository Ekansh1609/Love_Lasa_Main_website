import { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us | LOVE LASA",
  description: "Get in touch with the LOVE LASA atelier and flagship showroom.",
};

export default function ContactUsPage() {
  return <ContactContent />;
}