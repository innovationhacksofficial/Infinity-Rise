import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlobalConnectivityVisual } from "@/components/sections/GlobalConnectivityVisual";

const ABOUT_HIGHLIGHTS = [
  "Creativity, intelligence, and systems engineering unified under one roof",
  "Modern, maintainable architectures designed for long-term ownership",
  "Global digital delivery standards with security and usability at the core",
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Visual Column */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <GlobalConnectivityVisual />
          </Reveal>

          {/* Editorial Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionHeader
              eyebrow="About Infinity Rise"
              title="Innovation Without Boundaries."
              description="Infinity Rise is built on the belief that technology has limitless potential. We bring creativity, intelligence and engineering together to build meaningful digital experiences and help businesses move confidently into the future."
            />

            <Reveal delay={0.1}>
              <ul className="mt-7 space-y-3.5">
                {ABOUT_HIGHLIGHTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#081B45]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/about" withArrow>
                  Discover Our Philosophy
                </Button>
                <Button href="/solutions" variant="secondary">
                  Explore Solutions
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
