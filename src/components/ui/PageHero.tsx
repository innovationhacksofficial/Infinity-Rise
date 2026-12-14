import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#DBEAFE]/70 bg-white pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-atmosphere"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-[#64748B]"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#2563EB]"
          >
            Home
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[#94A3B8]" />
          <span className="text-[#081B45] font-semibold">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-3.5 py-1 text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-[#2563EB]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#081B45] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            {title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#64748B] sm:text-lg">
            {description}
          </p>

          {(ctaLabel || secondaryCtaLabel) && (
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {ctaLabel && ctaHref && (
                <Button href={ctaHref} size="lg" withArrow>
                  {ctaLabel}
                </Button>
              )}
              {secondaryCtaLabel && secondaryCtaHref && (
                <Button href={secondaryCtaHref} variant="secondary" size="lg">
                  {secondaryCtaLabel}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
