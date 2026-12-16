import { AboutSection } from "@/components/AboutSection";
import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { ScrollEffects } from "@/components/ScrollEffects";
import { SkillsSection } from "@/components/SkillsSection";
import { SvgPixelFilters } from "@/components/SvgPixelFilters";

export default function HomePage() {
  return (
    <>
      <SvgPixelFilters />
      <Navbar />
      <HeroSection />
      <main>
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <PortfolioGallery />
        <ContactSection />
      </main>
      <footer>Zul Fahmi Hafizd · @zoel_je</footer>
      <BackToTop />
      <ScrollEffects />
    </>
  );
}
