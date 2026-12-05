import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_STATS, DESIGNER_PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // Masked image reveal
      gsap.fromTo(
        '.about-image-mask',
        { clipPath: 'inset(16% 0% 16% 0%)', scale: 1.08 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          clearProps: 'transform,clipPath',
          scrollTrigger: {
            trigger: '.about-image-mask',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Staggered text reveal
      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });

      // Animated numeric counters
      ABOUT_STATS.forEach((stat) => {
        const el = document.getElementById(`stat-num-${stat.id}`);
        if (!el) return;
        const counter = { val: 0 };
        const isDecimal = stat.value % 1 !== 0;

        gsap.to(counter, {
          val: stat.value,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#about-stats-row',
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = isDecimal
              ? counter.val.toFixed(1)
              : Math.round(counter.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = portraitCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 10,
      rotateX: -y * 10,
      duration: 0.45,
      ease: 'power2.out',
      transformPerspective: 1000,
    });
  };

  const handlePortraitLeave = () => {
    const card = portraitCardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#080808] border-b border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="about-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="font-mono-data text-xs tracking-widest uppercase text-[#3B82F6] mb-3">
              01. Profile &amp; Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Precision meets emotional atmosphere.
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-sm">
            Independent Creative Director · Zurich &amp; Tokyo
          </p>
        </div>

        {/* Asymmetric Editorial 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-16 md:mb-20">
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div
              ref={portraitCardRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              data-cursor="PORTRAIT"
              className="relative flex-1 min-h-[420px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111114] will-change-transform"
            >
              <div className="about-image-mask w-full h-full">
                {!imgError ? (
                  <img
                    src={DESIGNER_PROFILE.portraitImage}
                    alt="Editorial studio portrait of Creative Director Alexander Davies"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full min-h-[420px] flex flex-col items-center justify-center bg-gradient-to-br from-[#111114] via-[#18181f] to-[#080808] p-8 text-center">
                    <span className="font-display text-3xl font-bold text-white/90">AD</span>
                    <span className="text-xs text-[#94A3B8] mt-2">
                      {DESIGNER_PROFILE.name} · Portrait
                    </span>
                  </div>
                )}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#CBD5E1]">
                <span>{DESIGNER_PROFILE.name}</span>
                <span className="font-mono-data text-[#94A3B8]">Studio Portrait · 35mm</span>
              </div>
            </div>
          </div>

          {/* Biography Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div className="space-y-7">
              <p className="about-reveal font-display text-2xl sm:text-3xl md:text-[2.1rem] font-medium leading-[1.28] tracking-tight text-[#F8FAFC] [text-wrap:balance]">
                {DESIGNER_PROFILE.bioLead}
              </p>

              <p className="about-reveal text-base md:text-lg text-[#94A3B8] leading-[1.75] max-w-2xl">
                {DESIGNER_PROFILE.bioBody}
              </p>

              {/* Philosophy Pull-Quote separated cleanly with hairline & whitespace */}
              <div className="about-reveal pt-7 border-t border-white/[0.08]">
                <p className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6] mb-3">
                  Design Ethos
                </p>
                <blockquote className="text-lg md:text-xl text-[#E2E8F0] font-normal leading-relaxed max-w-2xl">
                  &ldquo;{DESIGNER_PROFILE.philosophy}&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Studio Practice Highlights */}
            <div className="about-reveal pt-8 mt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-[#94A3B8] mb-1">Primary Focus</p>
                <p className="text-sm font-medium text-white">
                  Spatial Web &amp; Brand Systems
                </p>
              </div>
              <div>
                <p className="text-xs text-[#94A3B8] mb-1">Partner Profile</p>
                <p className="text-sm font-medium text-white">
                  Series A–C Tech &amp; Luxury Houses
                </p>
              </div>
              <div>
                <p className="text-xs text-[#94A3B8] mb-1">Collaboration Model</p>
                <p className="text-sm font-medium text-white">
                  Principal-Led End-to-End Craft
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Animated Statistics Strip */}
        <div
          id="about-stats-row"
          className="grid grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl bg-[#0D0D10] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]"
        >
          {ABOUT_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`p-6 md:p-8 flex flex-col justify-between ${
                idx % 2 === 1 ? 'border-l border-white/[0.08] lg:border-l-0' : ''
              }`}
            >
              <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums mb-3">
                <span id={`stat-num-${stat.id}`}>{stat.value}</span>
                <span className="text-[#3B82F6]">{stat.suffix}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#E2E8F0]">{stat.label}</p>
                <p className="text-xs text-[#94A3B8] mt-0.5">{stat.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
