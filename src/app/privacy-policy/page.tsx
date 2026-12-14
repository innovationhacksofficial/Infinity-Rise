import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY_CONFIG } from "@/config/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Infinity Rise collects, protects, and processes enquiry and website information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Transparency and data stewardship at ${COMPANY_CONFIG.name}.`}
        breadcrumbLabel="Privacy Policy"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#334155]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              1. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you submit an enquiry through {COMPANY_CONFIG.name}, we
              collect the contact and project details you voluntarily provide:
              your full name, business email address, phone number, company
              name, required service, estimated budget, and project description.
              To protect our services from automated abuse and spam, we process
              a cryptographic one-way hash of request network metadata strictly
              for rate limiting.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              2. How We Use Information
            </h2>
            <p className="mt-2.5">
              Enquiry details are used solely to respond to your consultation
              request, evaluate project scope, communicate via your preferred
              contact channel, and maintain operational security. We do not sell,
              rent, or trade personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              3. Data Protection &amp; Storage
            </h2>
            <p className="mt-2.5">
              All communications are transmitted over encrypted HTTPS
              connections. Server-side validation, sanitization, and access
              controls protect stored enquiry records against unauthorized
              access or alteration.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#081B45]">
              4. Your Rights &amp; Contact
            </h2>
            <p className="mt-2.5">
              You may request access to, correction of, or deletion of your
              submitted enquiry data at any time by contacting{" "}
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
