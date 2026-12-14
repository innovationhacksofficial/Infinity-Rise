import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhyChooseSection />
      <VisionMissionSection />
      <IndustriesSection />
      <ProjectsSection />
      <TechnologiesSection />
      <ProcessSection />
      <InsightsSection />
      <CareersSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
