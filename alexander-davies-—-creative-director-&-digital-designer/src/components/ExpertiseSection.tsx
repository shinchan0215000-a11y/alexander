import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Layers,
  PenTool,
  Hexagon,
  Globe,
  Box,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { EXPERTISE_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, typeof Layers> = {
  'ui-ux': Layers,
  'graphic-design': PenTool,
  'brand-identity': Hexagon,
  'web-design': Globe,
  '3d-design': Box,
  'motion-graphics': Sparkles,
};

interface ExpertiseSectionProps {
  onInquireDiscipline: (discipline: string) => void;
}

export default function ExpertiseSection({ onInquireDiscipline }: ExpertiseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCardId, setActiveCardId] = useState<string>('ui-ux');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.expertise-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.expertise-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#080808] border-b border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="font-mono-data text-xs tracking-widest uppercase text-[#3B82F6] mb-3">
              02. Core Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Multidisciplinary craft under one direction.
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#94A3B8] max-w-md leading-relaxed">
            Every engagement merges strategy, tactile identity, spatial 3D, and production
            engineering so vision never degrades between concept and launch.
          </p>
        </div>

        {/* 6 Animated Expertise Cards */}
        <div className="expertise-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {EXPERTISE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.id] || Layers;
            const isSelected = activeCardId === item.id;

            return (
              <div
                key={item.id}
                onPointerMove={handleCardPointerMove}
                onClick={() => setActiveCardId(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveCardId(item.id);
                  }
                }}
                className={`expertise-card spotlight-card rounded-2xl p-7 md:p-8 flex flex-col justify-between text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                  isSelected
                    ? 'border-[#3B82F6]/50 shadow-[0_0_40px_rgba(37,99,235,0.12)]'
                    : ''
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono-data text-xs text-[#94A3B8] group-hover:text-[#3B82F6] transition-colors">
                      {item.index}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#2563EB]/15 border-[#3B82F6]/40 text-[#60A5FA]'
                          : 'bg-white/[0.03] border-white/[0.08] text-[#CBD5E1] group-hover:border-[#3B82F6]/40 group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <p className="text-xs font-medium text-[#60A5FA] mb-1.5">
                    {item.subtitle}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white mb-3 group-hover:translate-x-1 transition-transform duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-7">
                    {item.description}
                  </p>
                </div>

                {/* Unboxed Capabilities & Inquiry Action */}
                <div className="pt-5 border-t border-white/[0.08] space-y-4">
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    {item.capabilities.join(' · ')}
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-data text-[11px] text-[#94A3B8]">
                      {item.metric}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInquireDiscipline(item.title);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Discuss scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
