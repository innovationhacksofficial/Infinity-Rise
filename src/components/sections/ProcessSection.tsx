"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DEVELOPMENT_PROCESS } from "@/config/site-content";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !progressRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "bottom 72%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Development Process"
          title="From Strategic Discovery to Continuous Evolution"
          description="A disciplined six-phase delivery framework engineered to keep scope transparent, architecture resilient, and launches predictable."
        />

        {/* Animated Progress Rail */}
        <div
          aria-hidden="true"
          className="mt-10 hidden h-1 w-full overflow-hidden rounded-full bg-[#DBEAFE] lg:block"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#081B45] via-[#2563EB] to-[#38BDF8]"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DEVELOPMENT_PROCESS.map((step) => (
            <article
              key={step.number}
              className="group flex flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]/45 p-6 sm:p-7 transition-all duration-300 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-[0_18px_44px_-20px_rgba(37,99,235,0.2)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#081B45] font-mono text-xs font-semibold text-white transition-colors group-hover:bg-[#2563EB]">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-[#DBEAFE]" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#081B45]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {step.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#DBEAFE]/70 pt-4">
                {step.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-[#DBEAFE] bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#081B45]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
