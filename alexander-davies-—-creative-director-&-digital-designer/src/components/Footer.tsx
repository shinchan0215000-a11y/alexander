import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [zurichTime, setZurichTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Zurich',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setZurichTime(formatted);
      } catch {
        setZurichTime('');
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer className="border-t border-white/[0.08] bg-[#060608] py-12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <p className="font-display text-base font-bold text-white">
            {DESIGNER_PROFILE.name}
          </p>
          <p className="text-xs text-[#94A3B8]">
            &copy; {new Date().getFullYear()} {DESIGNER_PROFILE.name}. All rights reserved.
            {zurichTime ? ` · Zurich ${zurichTime} CET` : ''}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#94A3B8]">
          {['about', 'expertise', 'work', 'process', 'experience'].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="capitalize hover:text-white transition-colors cursor-pointer"
            >
              {id}
            </button>
          ))}
        </nav>

        <MagneticButton
          onClick={() => onNavigate('hero')}
          ariaLabel="Back to top"
          className="px-4 py-2.5 rounded-full border border-white/15 hover:border-[#3B82F6] text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </MagneticButton>
      </div>
    </footer>
  );
}
