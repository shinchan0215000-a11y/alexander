import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.process-step-card', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.process-line-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#0A0A0D] border-b border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p className="font-mono-data text-xs tracking-widest uppercase text-[#3B82F6] mb-3">
              04. Creative Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              From thesis to shipped reality.
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#94A3B8] max-w-md">
            Six disciplined phases designed to eliminate guesswork and preserve craft fidelity
            from first discovery workshop through production release.
          </p>
        </div>

        {/* Animated Horizontal Timeline Spine */}
        <div className="hidden lg:block relative mb-8">
          <div className="h-px w-full bg-white/[0.08]" />
          <div className="process-line-fill absolute top-0 left-0 h-px w-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-white/40" />
        </div>

        {/* 6 Interactive Workflow Steps */}
        <div className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-10">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`process-step-card text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                  isActive
                    ? 'bg-[#13151C] border-[#3B82F6]/60 shadow-[0_0_28px_rgba(37,99,235,0.14)]'
                    : 'bg-[#111114] border-white/[0.08] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`font-mono-data text-xs font-medium ${
                      isActive ? 'text-[#60A5FA]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="font-mono-data text-[11px] text-[#64748B]">
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                  {step.craftFocus}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Phase Spotlight Drawer */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3 text-xs text-[#60A5FA] font-mono-data">
              <span>Phase {activeStep.number}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStep.duration}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {activeStep.title}
            </h3>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
              {activeStep.summary}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8 space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-widest text-[#94A3B8]">
              Phase Deliverables
            </p>
            <ul className="space-y-2.5">
              {activeStep.deliverables.map((deliv, i) => (
                <li key={deliv} className="flex items-center gap-3 text-sm text-white">
                  <span className="font-mono-data text-xs text-[#3B82F6]">
                    0{i + 1}
                  </span>
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
