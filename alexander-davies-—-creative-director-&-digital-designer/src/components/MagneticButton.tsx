import { useRef, useEffect, type ReactNode } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
  cursorLabel?: string;
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  strength = 0.32,
  ariaLabel,
  cursorLabel,
  disabled = false,
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer || disabled) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    const innerXTo = gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' });
    const innerYTo = gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
      innerXTo(relX * strength * 0.4);
      innerYTo(relY * strength * 0.4);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
      innerXTo(0);
      innerYTo(0);
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, disabled]);

  const innerContent = (
    <span ref={innerRef} className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap">
      {children}
    </span>
  );

  if (href) {
    return (
      <div ref={wrapperRef} className="inline-block will-change-transform">
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={cursorLabel}
          onClick={onClick}
          className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] ${className}`}
        >
          {innerContent}
        </a>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className="inline-block will-change-transform">
      <button
        type={type}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        disabled={disabled}
        className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {innerContent}
      </button>
    </div>
  );
}
