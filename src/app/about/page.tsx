import type { Metadata } from "next";
import { Award, Quote } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  VERIFIED_RECOGNITION,
  VERIFIED_TESTIMONIALS,
} from "@/config/site-content";

export const metadata: Metadata = {
  title: "About Infinity Rise",
  description:
    "Infinity Rise is built on the belief that technology has limitless potential—combining creativity, intelligence, and engineering to move businesses into the future.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Infinity Rise"
        title="Innovation Without Boundaries."
        description="Infinity Rise is built on the belief that technology has limitless potential. We unite creative product design, applied intelligence, and disciplined systems engineering to help organizations rise beyond boundaries."
        breadcrumbLabel="About"
        ctaLabel="Start Your Journey"
        ctaHref="/contact#enquiry-form"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaHref="/services"
      />

      <AboutSection />
      <VisionMissionSection />
      <WhyChooseSection />

      {/* Configurable Verified Testimonials (renders only when verified entries exist) */}
      {VERIFIED_TESTIMONIALS.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Client Perspectives"
              title="Verified Partner Feedback"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {VERIFIED_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]/60 p-8"
                >
                  <Quote aria-hidden="true" className="h-6 w-6 text-[#2563EB]" />
                  <p className="mt-4 text-base leading-relaxed text-[#081B45]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-5 text-sm font-semibold text-[#081B45]">
                    {t.authorName}{" "}
                    <span className="font-normal text-[#64748B]">
                      &mdash; {t.authorRole}, {t.companyName}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Configurable Verified Recognition (renders only when verified entries exist) */}
      {VERIFIED_RECOGNITION.length > 0 && (
        <section className="border-t border-[#DBEAFE]/70 bg-[#F5F8FF]/50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Verified Recognition"
              title="Published Accreditations & Milestones"
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_RECOGNITION.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-2xl border border-[#DBEAFE] bg-white p-5"
                >
                  <Award aria-hidden="true" className="mt-0.5 h-5 w-5 text-[#2563EB]" />
                  <div>
                    <div className="font-display text-base font-bold text-[#081B45]">
                      {item.title}
                    </div>
                    <div className="mt-1 text-xs text-[#64748B]">
                      {item.issuer} &bull; {item.year}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
    </>
  );
}
