import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onOpenInquiry: (topic?: string) => void;
  onNotify: (message: string) => void;
}

export function ContactSection({ onOpenInquiry, onNotify }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(`Copied ${PROFILE.email} to clipboard.`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  return (
    <footer
      id="contact"
      className="olive-studio-bg relative scroll-mt-20 overflow-hidden border-t border-white/15 pt-24 pb-10 md:pt-32"
    >
      {/* Subtle burnt-orange warmth rising from bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96"
        style={{
          background:
            'radial-gradient(58% 68% at 50% 100%, rgba(255, 72, 0, 0.16), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10">
        <p className="font-poppins text-xs font-medium tracking-[0.14em] uppercase text-[#ff6a2e]">
          Contact
        </p>

        <h2 className="mx-auto mt-3 max-w-3xl font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#e9eae8]">
          Have an app, website, or AI idea you want to{' '}
          <span className="italic text-[#ff4800]">bring to life?</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#c0c2b9] sm:text-base">
          Available for select freelance builds, MVP sprints, and product partnerships. Reach out
          directly or send a quick project brief.
        </p>

        {/* Dual primary contact actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="gloss-btn-accent inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
          >
            <span className="relative z-10 inline-flex items-center gap-2.5">
              {copied ? <Check className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
              <span>{PROFILE.email}</span>
              {!copied && <Copy className="h-3.5 w-3.5 opacity-80" />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenInquiry('AI Web App')}
            className="gloss-btn-glass-dark inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-medium text-[#e9eae8] whitespace-nowrap cursor-pointer"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>Send an Inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* Social links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#c0c2b9]">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 hover:text-[#ff4800]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      {/* Quiet bottom bar */}
      <div className="relative z-10 mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#808278]/35 px-6 pt-8 text-xs text-[#b5b7ae] sm:flex-row md:px-10">
        <p>© 2026 {PROFILE.fullName}. Engineered with AI, directed by a human.</p>
        <a href="#top" className="transition-colors hover:text-[#ff4800]">
          Back to top
        </a>
      </div>
    </footer>
  );
}
