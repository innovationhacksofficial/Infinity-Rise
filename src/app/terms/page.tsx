import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY_CONFIG } from "@/config/company";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of the Infinity Rise website, reference materials, and enquiry channels.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms of use for the ${COMPANY_CONFIG.name} corporate website and digital resources.`}
        breadcrumbLabel="Terms & Conditions"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#334155]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By accessing or using this website operated by{" "}
              {COMPANY_CONFIG.name}, you agree to comply with these Terms &amp;
              Conditions and all applicable laws.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              2. Intellectual Property
            </h2>
            <p className="mt-2.5">
              The {COMPANY_CONFIG.name} name, emblem, tagline (&ldquo;
              {COMPANY_CONFIG.tagline}&rdquo;), visual design system, editorial
              articles, and architectural documentation published on this site
              are the intellectual property of {COMPANY_CONFIG.name} unless
              explicitly stated otherwise.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              3. Informational &amp; Reference Materials
            </h2>
            <p className="mt-2.5">
              Service descriptions, insights articles, and Reference Solution
              Architectures are provided for informational purposes. Formal
              project deliverables, pricing, timelines, and intellectual
              property assignments are governed exclusively by executed
              statement-of-work agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              4. Acceptable Use
            </h2>
            <p className="mt-2.5">
              You agree not to attempt automated scraping, denial-of-service
              attacks, unauthorized API probing, or abusive form submissions
              against our infrastructure.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              5. Contact
            </h2>
            <p className="mt-2.5">
              Questions regarding these Terms &amp; Conditions may be directed
              to{" "}
              <a
                href={`mailto:${COMPANY_CONFIG.contactEmail}`}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                {COMPANY_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
