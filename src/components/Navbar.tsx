import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenInquiry: (topic?: string) => void;
}

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'gloss-nav'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single wordmark */}
        <a
          href="#top"
          className={`font-serif text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-200 hover:opacity-80 ${
            scrolled || mobileOpen ? 'text-[#2b2f1e]' : 'text-[#e9eae8]'
          }`}
        >
          {PROFILE.brandWordmark}
          <span className="sr-only"> home</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-8 font-poppins text-sm font-medium transition-colors duration-200 ${
            scrolled ? 'text-[#2b2f1e]/80' : 'text-[#e9eae8]/85'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#ff4800] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                scrolled ? 'hover:text-[#2b2f1e]' : 'hover:text-[#ffffff]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('AI Web App')}
            className={`hidden md:inline-flex items-center justify-center rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? 'gloss-btn-dark text-[#e9eae8] hover:text-white'
                : 'gloss-btn-accent text-white'
            }`}
          >
            <span className="relative z-10">Book a Call</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer ${
              scrolled || mobileOpen
                ? 'border-white/90 bg-white/75 text-[#2b2f1e] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_-4px_rgba(43,47,30,0.2)] hover:border-[#ff4800] hover:text-[#ff4800]'
                : 'border-white/35 bg-white/12 text-[#e9eae8] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:border-[#ff4800] hover:text-[#ff4800]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/70 bg-gradient-to-b from-white/88 to-[#e9eae8]/92 px-6 py-5 backdrop-blur-xl shadow-[0_18px_40px_-16px_rgba(43,47,30,0.22)]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex h-11 items-center font-poppins text-base font-medium text-[#2b2f1e] transition-colors hover:text-[#ff4800]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry('AI Web App');
              }}
              className="gloss-btn-accent mt-3 inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold text-white cursor-pointer"
            >
              <span className="relative z-10">Book a Call</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
