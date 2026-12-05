import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onInquire: (discipline: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onSelectProject,
  onInquire,
}: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && overlayRef.current && contentRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        contentRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
      contentRef.current.scrollTop = 0;
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    FEATURED_PROJECTS[
      (currentIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    ];
  const nextProject =
    FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length];

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-3 sm:p-6 md:p-10"
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0E0E11] text-white shadow-2xl"
      >
        {/* Sticky Top Bar inside Modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#0E0E11]/95 border-b border-white/[0.08]">
          <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
            <span className="font-mono-data text-[#60A5FA]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.client}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline font-mono-data">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 hover:border-white/50 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Hero Visual */}
        <div className="relative aspect-[16/9] w-full bg-[#080808] overflow-hidden">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#16161d] to-[#080808] p-8 text-center">
              <span className="font-display text-3xl font-bold">{project.title}</span>
              <span className="text-sm text-[#94A3B8] mt-2">{project.client}</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E0E11] to-transparent"
          />
        </div>

        {/* Case Study Body */}
        <div className="p-6 sm:p-10 space-y-10">
          {/* Header & Meta */}
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#60A5FA]">
              {project.disciplineLine}
            </p>
            <h2
              id="modal-project-title"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-3xl">
              {project.shortDescription}
            </p>
          </div>

          {/* Quantitative Impact Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-white/[0.08] bg-[#141418] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label} className="p-5 sm:p-6">
                <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums mb-1">
                  {outcome.value}
                </p>
                <p className="text-xs text-[#94A3B8]">{outcome.label}</p>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-2.5">
              <h3 className="font-mono-data text-xs uppercase tracking-widest text-[#94A3B8]">
                The Challenge
              </h3>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2.5">
              <h3 className="font-mono-data text-xs uppercase tracking-widest text-[#94A3B8]">
                Design Architecture
              </h3>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables & Palette */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.08]">
            <div className="space-y-3">
              <h3 className="font-mono-data text-xs uppercase tracking-widest text-[#94A3B8]">
                Deliverables
              </h3>
              <ul className="space-y-2">
                {project.deliverables.map((d) => (
                  <li key={d} className="text-sm text-white">
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono-data text-xs uppercase tracking-widest text-[#94A3B8]">
                Chromatic System &amp; Location
              </h3>
              <div className="flex items-center gap-3">
                {project.palette.map((hex) => (
                  <div key={hex} className="flex items-center gap-2">
                    <span
                      className="w-6 h-6 rounded-full border border-white/20"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="font-mono-data text-[11px] text-[#94A3B8]">
                      {hex}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#94A3B8] pt-1">
                Location: {project.location}
              </p>
            </div>
          </div>

          {/* CTA & Prev/Next Navigation */}
          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <MagneticButton
              onClick={() => {
                onClose();
                onInquire(project.category);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold transition-colors"
            >
              <span>Inquire About Similar Scope</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
