import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight, Globe2 } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { COMPANY_CONFIG, buildWhatsAppUrl } from "@/config/company";
import { SERVICES } from "@/config/site-content";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Infinity Rise", href: "/about" },
  { label: "Solutions & Stack", href: "/solutions" },
  { label: "Featured Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Insights & Blog", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Infinity Rise team, I would like to discuss a digital solution."
  );

  return (
    <footer className="relative overflow-hidden bg-[#050E26] text-white">
      {/* Subtle royal-blue atmospheric glow at top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" size="lg" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              {COMPANY_CONFIG.description}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 text-sm text-[#CBD5E1]">
              {COMPANY_CONFIG.emails.map((item) => (
                <a
                  key={item.address}
                  href={`mailto:${item.address}`}
                  className="inline-flex w-fit items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-[#38BDF8]" />
                  <span>{item.address}</span>
                </a>
              ))}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4 text-[#38BDF8]" />
                  <span>WhatsApp Direct Consultation</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-70" />
                </a>
              )}

              <div className="inline-flex items-center gap-2.5 text-[#94A3B8]">
                <Globe2 aria-hidden="true" className="h-4 w-4 text-[#38BDF8]" />
                <span>{COMPANY_CONFIG.location}</span>
              </div>
            </div>

            {COMPANY_CONFIG.socialProfiles.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {COMPANY_CONFIG.socialProfiles.map((profile) => (
                  <a
                    key={profile.key}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB]/20 hover:text-white"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              Services
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#94A3B8]">
            <span>
              &copy; {currentYear} {COMPANY_CONFIG.name}. All rights reserved.
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">
              |
            </span>
            <span className="font-semibold tracking-wide text-[#93C5FD]">
              {COMPANY_CONFIG.tagline}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#CBD5E1]">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/contact"
              className="text-[#93C5FD] transition-colors hover:text-white"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
