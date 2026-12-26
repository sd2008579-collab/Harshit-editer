import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkGallerySection } from './components/WorkGallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoLightboxModal } from './components/VideoLightboxModal';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './data/portfolioData';

export default function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [selectedService, setSelectedService] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      window.history.replaceState(
        null,
        '',
        `/harshit-editer${window.location.search}${window.location.hash}`
      );
    }
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToSection('contact');
  };

  const handleWatchShowreel = () => {
    setActiveProject(PORTFOLIO_PROJECTS[0]);
  };

  return (
    <div className="min-h-screen bg-[#060409] text-zinc-100 cinema-glow-ambient">
      <Navbar onHireClick={() => scrollToSection('contact')} />

      <main>
        <HeroSection
          onWatchShowreel={handleWatchShowreel}
          onExploreWork={() => scrollToSection('work')}
        />
        <AboutSection />
        <SkillsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WorkGallerySection onWatchProject={setActiveProject} />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />

      <VideoLightboxModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={handleSelectService}
      />
    </div>
  );
}
