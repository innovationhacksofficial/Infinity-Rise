"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ShieldCheck, Sparkles, Layers } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroVisualWrapper } from "@/components/three/HeroVisualWrapper";

const HERO_PILLARS = [
  { icon: Sparkles, label: "Applied AI & Automation" },
  { icon: Layers, label: "Scalable SaaS & Cloud" },
  { icon: ShieldCheck, label: "Security-First Engineering" },
] as const;

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Clean white backdrop with architectural blue grid & atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-atmosphere"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2.5 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-4 py-1.5 shadow-2xs"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#2563EB]"
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#081B45]">
                Infinity Rise &bull; Rise Without Limits.
              </span>
            </div>

            <h1
              data-hero-stagger
              className="mt-6 font-display text-4xl font-extrabold tracking-[-0.035em] text-[#081B45] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              Infinite Possibilities.{" "}
              <span className="bg-gradient-to-r from-[#081B45] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent">
                Limitless Growth.
              </span>
            </h1>

            <p
              data-hero-stagger
              className="mt-6 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg"
            >
              We transform ambitious ideas into intelligent digital solutions,
              empowering businesses to innovate, scale and rise beyond
              boundaries.
            </p>

            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact?intent=start#enquiry-form" size="lg" withArrow>
                Start Your Journey
              </Button>
              <Button href="/#services" variant="secondary" size="lg">
                <span>Explore Our Services</span>
                <ArrowDownRight aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
              </Button>
            </div>

            {/* Verified Capability Strip */}
            <div
              data-hero-stagger
              className="mt-10 grid grid-cols-1 gap-3 border-t border-[#DBEAFE]/80 pt-7 sm:grid-cols-3"
            >
              {HERO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-2.5 text-xs font-semibold text-[#081B45]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#F5F8FF] text-[#2563EB]">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="leading-snug">{pillar.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 3D Metallic Infinity Visual */}
          <div className="lg:col-span-6">
            <HeroVisualWrapper />
          </div>
        </div>
      </div>
    </section>
  );
}
