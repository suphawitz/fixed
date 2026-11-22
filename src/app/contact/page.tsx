import type { Metadata } from "next";
import ContactSection from "@/components/home/contact-section";

export const metadata: Metadata = {
  title: "Fixed™ — Contact",
  description: "Get in touch with Fixed™ Studio.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection />
    </main>
  );
}
