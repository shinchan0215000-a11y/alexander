import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  MessageCircle,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  Send,
} from 'lucide-react';
import { DESIGNER_PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const SCOPES = [
  'Web Architecture',
  '3D & WebGL',
  'UI/UX Product',
  'Brand Identity',
  'Motion Direction',
];

const BUDGETS = ['€15k – €30k', '€30k – €60k', '€60k – €120k+'];

interface ContactSectionProps {
  preselectedScope: string;
}

export default function ContactSection({ preselectedScope }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedScope, setSelectedScope] = useState<string>('Web Architecture');
  const [selectedBudget, setSelectedBudget] = useState<string>('€30k – €60k');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedScope) {
      setSelectedScope(preselectedScope);
      setSubmitted(false);
    }
  }, [preselectedScope]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.from('.contact-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${DESIGNER_PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg('Please enter your name so I know who to address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 12) {
      setErrorMsg('Please share a brief overview of your project (at least 12 characters).');
      return;
    }

    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${DESIGNER_PROFILE.whatsappNumber}?text=${encodeURIComponent(
    `Hello Alexander, I would like to discuss a ${selectedScope} engagement.`
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#080808] overflow-hidden"
    >
      {/* Animated Ambient Architectural Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.22), transparent 45%), radial-gradient(circle at 15% 80%, rgba(148, 163, 184, 0.08), transparent 40%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Channels & Socials */}
          <div className="lg:col-span-5 space-y-10">
            <div className="contact-reveal space-y-4">
              <p className="font-mono-data text-xs tracking-widest uppercase text-[#3B82F6]">
                06. Initiate Collaboration
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.02] [text-wrap:balance]">
                Let&apos;s craft your next flagship.
              </h2>
              <p className="text-base text-[#94A3B8] leading-relaxed max-w-md pt-2">
                Available for select product direction, WebGL flagships, and brand identity
                commissions. Direct response within 24 hours.
              </p>
            </div>

            {/* Primary Direct Buttons: Email & WhatsApp */}
            <div className="contact-reveal space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`mailto:${DESIGNER_PROFILE.email}?subject=Project%20Inquiry`}
                  className="px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors shadow-[0_0_28px_rgba(37,99,235,0.3)]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Directly</span>
                </MagneticButton>

                <MagneticButton
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full border border-white/15 hover:border-[#3B82F6] bg-[#111114] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>WhatsApp Studio</span>
                </MagneticButton>
              </div>

              {/* Copyable Email Address Bar */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-white/[0.08] bg-[#111114] max-w-md">
                <span className="font-mono-data text-xs sm:text-sm text-[#CBD5E1] truncate">
                  {DESIGNER_PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="contact-reveal pt-4 border-t border-white/[0.08]">
              <p className="font-mono-data text-xs uppercase tracking-widest text-[#94A3B8] mb-4">
                Platforms &amp; Socials
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#3B82F6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="contact-reveal lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-7 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/40 flex items-center justify-center text-[#60A5FA]">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Inquiry received, {name}.
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] max-w-md mx-auto leading-relaxed">
                    Thank you for sharing your brief for{' '}
                    <span className="text-white font-medium">{selectedScope}</span> (
                    {selectedBudget}). I will review your notes and reply to{' '}
                    <span className="text-white">{email}</span> within one business day.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="px-6 py-3 rounded-full border border-white/15 hover:border-white/40 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Scope Selection */}
                  <div>
                    <label className="block font-mono-data text-xs uppercase tracking-widest text-[#94A3B8] mb-3">
                      Discipline Focus
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SCOPES.map((scope) => {
                        const active = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#2563EB] border-[#3B82F6] text-white'
                                : 'bg-[#0B0B0D] border-white/[0.08] text-[#94A3B8] hover:text-white hover:border-white/25'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Selection */}
                  <div>
                    <label className="block font-mono-data text-xs uppercase tracking-widest text-[#94A3B8] mb-3">
                      Estimated Investment
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {BUDGETS.map((budget) => {
                        const active = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => setSelectedBudget(budget)}
                            className={`px-4 py-2.5 rounded-lg font-mono-data text-xs border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#2563EB]/20 border-[#3B82F6] text-white'
                                : 'bg-[#0B0B0D] border-white/[0.08] text-[#94A3B8] hover:text-white hover:border-white/25'
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#CBD5E1] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rostova"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-white/[0.1] text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#3B82F6] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#CBD5E1] mb-2"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@company.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-white/[0.1] text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#3B82F6] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#CBD5E1] mb-2"
                    >
                      Project Overview &amp; Timeline
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, product vision, and target launch window..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-white/[0.1] text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#3B82F6] transition-colors resize-none"
                    />
                  </div>

                  {/* Validation Error Message (Icon + Text) */}
                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-200"
                    >
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#94A3B8]">
                      Protected by NDA upon request.
                    </span>
                    <MagneticButton
                      type="submit"
                      className="px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold transition-colors shadow-[0_0_28px_rgba(37,99,235,0.3)]"
                    >
                      <span>Send Inquiry</span>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
