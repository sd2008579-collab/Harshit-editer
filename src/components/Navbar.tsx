import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onHireClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onHireClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#060409]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand logo + wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 rounded-sm"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-25_at_1.41.31_PM_1475d14d.jpeg"
            alt="Harshit Editer Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-fuchsia-400/70 shadow-[0_0_16px_-2px_rgba(236,72,153,0.65)] shrink-0"
          />
          <span>Harshit Editer</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-purple-400 after:via-pink-500 after:to-orange-400 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onHireClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_0_24px_-6px_rgba(236,72,153,0.75)] transition-all duration-150 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 hover:shadow-[0_0_28px_-4px_rgba(168,85,247,0.8)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[40px]"
          >
            Hire Me
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2.5 text-zinc-200 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0b0711]/95 backdrop-blur-xl px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onHireClick();
              }}
              className="mt-2 w-full rounded-lg bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-4 py-3 text-sm font-semibold text-white min-h-[44px]"
            >
              Hire Me
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
