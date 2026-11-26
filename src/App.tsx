import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { AmbientBackground } from "./components/ui/AmbientBackground";
import { IntroSplash } from "./components/IntroSplash";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ContactSection } from "./components/sections/ContactSection";
import { Footer } from "./components/Footer";

export function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-rose-50">
        <AmbientBackground />
        <IntroSplash visible={showSplash} onFinish={() => setShowSplash(false)} />
        <Navbar />

        <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <ServicesSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
