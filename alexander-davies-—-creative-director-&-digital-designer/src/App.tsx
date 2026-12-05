import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeRibbon from './components/MarqueeRibbon';
import AboutSection from './components/AboutSection';
import ExpertiseSection from './components/ExpertiseSection';
import ProjectsSection from './components/ProjectsSection';
import ProcessSection from './components/ProcessSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import { type ProjectItem } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preselectedScope, setPreselectedScope] = useState<string>('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: sectionId === 'hero' ? 0 : -20,
        duration: 1.1,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInquireDiscipline = useCallback(
    (discipline: string) => {
      const mapping: Record<string, string> = {
        'UI/UX Design': 'UI/UX Product',
        'Graphic Design': 'Brand Identity',
        'Brand Identity': 'Brand Identity',
        'Web Design': 'Web Architecture',
        '3D Design': '3D & WebGL',
        'Motion Graphics': 'Motion Direction',
        '3D & Spatial': '3D & WebGL',
        'Digital Product': 'UI/UX Product',
        'Web Architecture': 'Web Architecture',
      };
      setPreselectedScope(mapping[discipline] || 'Web Architecture');
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-[#080808] text-[#F8FAFC] relative">
      <CustomCursor />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <MarqueeRibbon />
        <AboutSection />
        <ExpertiseSection onInquireDiscipline={handleInquireDiscipline} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ProcessSection />
        <ExperienceSection />
        <ContactSection preselectedScope={preselectedScope} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onInquire={handleInquireDiscipline}
      />
    </div>
  );
}
