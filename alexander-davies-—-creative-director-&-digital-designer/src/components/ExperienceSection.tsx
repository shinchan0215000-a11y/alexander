import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HONORS = [
  { label: 'Awwwards Site of the Day', count: '08×' },
  { label: 'FWA of the Day', count: '06×' },
  { label: 'D&AD Graphite Pencil', count: '02×' },
  { label: 'Typewolf Site of the Day', count: '04×' },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.timeline-spine-fill', {
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '.experience-list',
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: true,
        },
      });

      gsap.from('.experience-row', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.experience-list',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#080808] border-b border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-8">
            <div>
              <p className="font-mono-data text-xs tracking-widest uppercase text-[#3B82F6] mb-3">
                05. Experience &amp; Recognition
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-5 [text-wrap:balance]">
                Nine years of studio leadership.
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                From Tokyo exhibition studios to London product teams and Swiss luxury houses,
                every chapter sharpened an obsession with tactile minimalism.
              </p>
            </div>

            {/* Recognition Tally Table */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] divide-y divide-white/[0.08]">
              {HONORS.map((honor) => (
                <div
                  key={honor.label}
                  className="px-5 py-4 flex items-center justify-between gap-4"
                >
                  <span className="text-xs sm:text-sm text-[#CBD5E1]">{honor.label}</span>
                  <span className="font-mono-data text-sm font-semibold text-[#60A5FA]">
                    {honor.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Animated Experience Timeline */}
          <div className="lg:col-span-8 relative">
            {/* Animated Vertical Spine */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-3 top-3 bottom-3 w-px bg-white/[0.08]"
            >
              <div className="timeline-spine-fill w-full h-full bg-gradient-to-b from-[#3B82F6] via-[#2563EB] to-white/20" />
            </div>

            <div className="experience-list space-y-8 sm:pl-12">
              {EXPERIENCE_TIMELINE.map((item) => (
                <article
                  key={item.id}
                  className="experience-row relative rounded-2xl border border-white/[0.08] bg-[#111114] p-7 md:p-8 hover:border-white/20 transition-colors"
                >
                  {/* Node Anchor on Spine */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[41px] top-9 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-4 ring-[#080808]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="font-mono-data text-xs text-[#60A5FA]">
                      {item.period}
                    </span>
                    <span className="text-xs text-[#94A3B8]">{item.location}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#CBD5E1] mb-4">{item.studio}</p>

                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                    {item.highlights.map((hl) => (
                      <p key={hl} className="text-xs text-[#E2E8F0]">
                        {hl}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
