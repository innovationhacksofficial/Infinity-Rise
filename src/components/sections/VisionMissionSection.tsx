import { Compass, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VISION_MISSION } from "@/config/site-content";

export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Vision & Mission"
          title="Purposeful Technology Guided by Long-Term Clarity"
          description="Our vision defines the horizon we build toward; our mission anchors every sprint, architectural review, and client partnership."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Vision Card — Deep Navy Luxury */}
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#081B45] bg-gradient-to-br from-[#081B45] via-[#061333] to-[#050E26] p-8 sm:p-10 text-white shadow-[0_24px_60px_-20px_rgba(8,27,69,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#2563EB]/25 blur-3xl"
              />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-[#93C5FD]">
                  <Compass aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{VISION_MISSION.vision.label}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                  {VISION_MISSION.vision.headline}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                  {VISION_MISSION.vision.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Mission Card — Crisp White */}
          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]/75 p-8 sm:p-10 text-[#081B45] shadow-[0_14px_40px_-20px_rgba(8,27,69,0.1)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-[#2563EB]">
                <Target aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{VISION_MISSION.mission.label}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-[#081B45] sm:text-3xl">
                {VISION_MISSION.mission.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                {VISION_MISSION.mission.description}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Core Engineering Principles */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VISION_MISSION.principles.map((principle, idx) => (
            <Reveal key={principle.title} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-[#DBEAFE] bg-white p-5 transition-colors hover:border-[#2563EB]/45">
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  0{idx + 1}
                </span>
                <h4 className="mt-2 font-display text-base font-bold text-[#081B45]">
                  {principle.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  {principle.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
