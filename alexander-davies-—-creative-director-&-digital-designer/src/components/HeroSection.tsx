import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import HeroCanvas from './HeroCanvas';
import MagneticButton from './MagneticButton';
import { DESIGNER_PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-line-inner', {
        yPercent: 105,
        duration: 1.05,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseRef.current.x = nx;
    mouseRef.current.y = ny;

    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)`;
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] flex flex-col justify-between pt-24 pb-10"
    >
      {/* Interactive Three.js 3D Sculpture Layer */}
      <HeroCanvas mouseRef={mouseRef} />

      {/* Subtle Mouse-Following Radial Ambient Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 w-[640px] h-[640px] rounded-full opacity-25 transition-transform duration-300 ease-out will-change-transform hidden md:block"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(37,99,235,0.06) 45%, transparent 72%)',
        }}
      />

      {/* Contrast scrim on left side so typography stays razor sharp over 3D geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/70 to-transparent lg:w-3/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808] to-transparent"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 my-auto py-8 md:py-12">
        <div className="max-w-4xl">
          {/* Designer Name & Discipline Lockup (unboxed, clean typography) */}
          <div className="hero-stagger flex flex-wrap items-center gap-x-3 gap-y-1 text-sm md:text-base text-[#CBD5E1] mb-6 md:mb-8">
            <span className="font-semibold text-white tracking-tight">
              {DESIGNER_PROFILE.name}
            </span>
            <span aria-hidden="true" className="text-[#475569]">·</span>
            <span className="text-[#94A3B8]">{DESIGNER_PROFILE.title}</span>
            <span aria-hidden="true" className="text-[#475569]">·</span>
            <span className="font-mono-data text-xs text-[#60A5FA]">
              {DESIGNER_PROFILE.studios}
            </span>
          </div>

          {/* Monumental Kinetic Headline */}
          <h1 className="font-display font-bold tracking-[-0.035em] leading-[0.94] text-[clamp(2.85rem,7.2vw,6.5rem)] text-white mb-8 [text-wrap:balance]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block">DESIGNING</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner block text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E2E8F0] to-[#3B82F6]">
                DIGITAL
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-inner block">EXPERIENCES.</span>
            </span>
          </h1>

          {/* Editorial Intro Copy */}
          <p className="hero-stagger max-w-xl text-base md:text-lg text-[#94A3B8] leading-relaxed mb-10">
            Crafting high-precision spatial interfaces, bespoke 3D web flagships, and dark-luxury
            brand identities for visionary teams worldwide.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="hero-stagger flex flex-wrap items-center gap-5">
            <MagneticButton
              onClick={() => onNavigate('work')}
              cursorLabel="WORK"
              className="px-7 py-4 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold tracking-wide transition-colors duration-200 shadow-[0_0_32px_rgba(37,99,235,0.35)]"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigate('about')}
              className="px-7 py-4 rounded-full border border-white/15 hover:border-white/40 bg-white/[0.02] text-[#E2E8F0] hover:text-white text-sm font-medium transition-colors duration-200"
            >
              <span>About the Studio</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Scroll-Down Indicator & Availability Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="group inline-flex items-center gap-3 text-xs font-medium tracking-wider text-[#94A3B8] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
        >
          <span className="w-9 h-9 rounded-full border border-white/15 group-hover:border-[#3B82F6] flex items-center justify-center transition-colors">
            <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">Scroll to explore</span>
        </button>

        <div className="hidden sm:flex items-center gap-4 text-xs text-[#94A3B8]">
          <span>{DESIGNER_PROFILE.availability}</span>
          <span aria-hidden="true" className="text-[#475569]">·</span>
          <span className="font-mono-data text-[#CBD5E1]">47.3769° N / 35.6762° N</span>
        </div>
      </div>
    </section>
  );
}
