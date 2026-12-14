import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project or consultation with Infinity Rise. Share your goals via our secure enquiry form or reach us via email and WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Infinity Rise"
        title="Let's Architect Your Next Digital Leap"
        description="Whether you are launching an AI-powered platform, modernizing enterprise infrastructure, or crafting a flagship digital presence, share your vision with our team."
        breadcrumbLabel="Contact"
      />

      <ContactSection />
      <FaqSection />
    </>
  );
}
