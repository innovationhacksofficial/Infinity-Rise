import { Suspense } from "react";
import { ArrowUpRight, Globe2, Mail, MessageCircle, Phone } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { COMPANY_CONFIG, buildWhatsAppUrl } from "@/config/company";

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Infinity Rise team, I would like to discuss a new project."
  );

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Contact Us"
              title="Ready to Build Without Limits?"
              description="Tell us about your vision, timeline, and technical landscape. We partner with ambitious teams globally to architect and ship resilient digital products."
            />

            <div className="mt-8 space-y-4">
              {/* Direct Email Channels */}
              <div className="rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF]/65 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#081B45] text-white">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                      Direct Email Channels
                    </div>
                    <div className="font-display text-sm font-bold text-[#081B45]">
                      Reach the right team directly
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-[#DBEAFE]/70 pt-3.5">
                  {COMPANY_CONFIG.emails.map((item) => (
                    <a
                      key={item.address}
                      href={`mailto:${item.address}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-transparent bg-white/80 px-3.5 py-2.5 text-sm transition-all hover:border-[#2563EB]/40 hover:bg-white"
                    >
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#64748B]">
                        {item.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-display font-bold text-[#081B45] hover:text-[#2563EB]">
                        <span>{item.address}</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#2563EB]" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Optional Configured Phone */}
              {COMPANY_CONFIG.contactPhone && (
                <a
                  href={`tel:${COMPANY_CONFIG.contactPhone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF]/65 p-5 transition-all hover:border-[#2563EB]/50 hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                      <Phone aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                        Direct Line
                      </div>
                      <div className="mt-0.5 font-display text-sm font-bold text-[#081B45]">
                        {COMPANY_CONFIG.contactPhone}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
                </a>
              )}

              {/* Optional Configured WhatsApp */}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF]/65 p-5 transition-all hover:border-[#2563EB]/50 hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                      <MessageCircle aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                        WhatsApp Consultation
                      </div>
                      <div className="mt-0.5 font-display text-sm font-bold text-[#081B45]">
                        Message Infinity Rise on WhatsApp
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
                </a>
              )}

              {/* Delivery Presence */}
              <div className="flex items-center gap-4 rounded-2xl border border-[#DBEAFE] bg-white p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F8FF] text-[#2563EB]">
                  <Globe2 aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                    Operating Model
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-[#081B45]">
                    {COMPANY_CONFIG.location}
                  </div>
                </div>
              </div>
            </div>

            {COMPANY_CONFIG.socialProfiles.length > 0 && (
              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                  Connect With Us
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {COMPANY_CONFIG.socialProfiles.map((profile) => (
                    <a
                      key={profile.key}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-4 py-2 text-xs font-semibold text-[#081B45] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <span>{profile.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[560px] animate-pulse rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]" />
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
