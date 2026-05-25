"use client";

import CustomCursor from "./CustomCursor";
import GrainOverlay from "./GrainOverlay";
import NavBar from "./NavBar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ExperienceSection from "./ExperienceSection";
import ProjectsSection from "./ProjectsSection";
import ContactSection from "./ContactSection";
import BackToTop from "./BackToTop";

export default function Portfolio() {
  return (
    <>
      <CustomCursor />
      <GrainOverlay />
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <BackToTop />
    </>
  );
}
