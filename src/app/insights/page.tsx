import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { InsightsCatalog } from "@/components/sections/InsightsCatalog";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Insights & Engineering Playbooks",
  description:
    "Explore Infinity Rise articles and engineering playbooks covering production AI, multi-tenant SaaS architecture, WebGL performance, and web security.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Engineering Playbooks & Digital Strategy"
        description="Practical perspectives from Infinity Rise on architecting resilient AI workflows, scalable SaaS products, high-speed web platforms, and secure cloud infrastructure."
        breadcrumbLabel="Insights"
        ctaLabel="Discuss Your Architecture"
        ctaHref="/contact#enquiry-form"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsCatalog />
        </div>
      </section>

      <ContactSection />
    </>
  );
}
