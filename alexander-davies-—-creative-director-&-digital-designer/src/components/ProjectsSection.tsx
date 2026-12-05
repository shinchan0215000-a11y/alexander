import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ProjectCategory[] = [
  'All',
  '3D & Spatial',
  'Digital Product',
  'Web Architecture',
  'Brand Identity',
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const wrapper = trackWrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const totalScrollWidth = track.scrollWidth - wrapper.clientWidth;
      if (totalScrollWidth <= 20) {
        gsap.set(track, { x: 0 });
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 1 });
        }
        return;
      }

      const horizontalTween = gsap.to(track, {
        x: -totalScrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 14%',
          end: () => `+=${totalScrollWidth + 240}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
          },
        },
      });

      // Subtle parallax inside each project image frame while scrolling horizontally
      const images = track.querySelectorAll<HTMLElement>('.project-parallax-img');
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 14%',
              end: () => `+=${totalScrollWidth + 240}`,
              scrub: true,
            },
          }
        );
      });

      return () => {
        horizontalTween.kill();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.from('.project-card-mobile', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [filteredProjects]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#080808] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 mb-10 md:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="font-mono-data text-xs tracking-widest uppercase text-[#3B82F6] mb-3">
              03. Selected Flagships
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#111114] border border-white/[0.08]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pinned Horizontal Track on Desktop / Vertical Stack on Mobile */}
      <div ref={trackWrapperRef} className="relative w-full">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div
            ref={trackRef}
            className="flex flex-col lg:flex-row gap-8 lg:gap-10 lg:w-max"
          >
            {filteredProjects.map((project) => {
              const hasFailed = Boolean(failedImages[project.id]);
              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  data-cursor="VIEW"
                  className="project-card-mobile group relative w-full lg:w-[760px] xl:w-[860px] shrink-0 rounded-2xl border border-white/[0.08] bg-[#111114] overflow-hidden cursor-pointer transition-colors duration-300 hover:border-[#3B82F6]/45"
                >
                  {/* Large Visual Preview with Parallax */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0C0C0F]">
                    {!hasFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="project-parallax-img w-[108%] max-w-none h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#16161c] to-[#080808] p-8 text-center">
                        <span className="font-display text-2xl font-bold text-white">
                          {project.title}
                        </span>
                        <span className="text-xs text-[#94A3B8] mt-2">
                          {project.client} · {project.year}
                        </span>
                      </div>
                    )}

                    {/* Contrast Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-black/15 to-transparent"
                    />

                    {/* Corner Index */}
                    <div className="absolute top-5 left-5 font-mono-data text-xs text-white/80 bg-black/55 px-3 py-1.5 rounded-lg border border-white/10">
                      {project.index} / 0{FEATURED_PROJECTS.length}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-2.5 max-w-xl">
                      {/* Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                        <span className="text-[#60A5FA] font-medium">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-data">{project.year}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-[#E2E8F0] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#94A3B8] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <MagneticButton
                        onClick={() => onSelectProject(project)}
                        cursorLabel="OPEN"
                        className="px-5 py-3 rounded-full border border-white/15 group-hover:border-[#3B82F6] group-hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors duration-200"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </MagneticButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Horizontal Scroll Progress Indicator (Desktop) */}
          <div className="hidden lg:flex items-center justify-between gap-6 mt-8">
            <div className="flex-1 h-[2px] bg-white/[0.08] rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#93C5FD] origin-left scale-x-[0.15] transition-transform duration-100"
              />
            </div>
            <span className="font-mono-data text-xs text-[#94A3B8] whitespace-nowrap">
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'Flagship' : 'Flagships'} · Scroll to traverse
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
