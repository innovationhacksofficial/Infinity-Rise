import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Projects & Reference Architectures",
  description:
    "Explore Infinity Rise's Reference Solution Architectures and verified published deliveries across AI automation, multi-tenant SaaS, cloud web platforms, and enterprise systems.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Architecture"
        title="Verified Work & Reference Solution Blueprints"
        description="Transparency matters. We publish third-party client case studies strictly with explicit client consent, alongside open Reference Solution Architectures that demonstrate our technical standards."
        breadcrumbLabel="Projects"
        ctaLabel="Build With Infinity Rise"
        ctaHref="/contact#enquiry-form"
        secondaryCtaLabel="View Technology Stack"
        secondaryCtaHref="/solutions#technologies"
      />

      <ProjectsSection showAllLink={false} />
      <ContactSection />
    </>
  );
}
