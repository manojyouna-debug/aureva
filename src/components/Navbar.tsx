import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'obstetrics', label: 'Obstetrics', href: '#obstetrics' },
  { id: 'gynecology', label: 'Gynecology', href: '#gynecology' },
  { id: 'general-opd', label: 'General OPD', href: '#general-opd' },
  { id: 'doctor', label: 'Our Doctor', href: '#doctor' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, y / docHeight)));
      }

      // Active section scroll-spy
      const offset = y + 120;
      let current = 'home';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none sticky top-0 z-50 -mb-[74px] sm:-mb-[82px] px-3 pt-2.5 sm:px-5 sm:pt-3 lg:px-6">
      <div className="relative mx-auto max-w-[1320px]">
        <div
          className={`pointer-events-auto relative flex h-[64px] sm:h-[70px] items-center justify-between gap-2 sm:gap-4 rounded-2xl border px-3.5 sm:px-5 lg:px-6 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ${
            scrolled
              ? 'border-white/75 bg-white/80 ring-1 ring-[#28166D]/12 shadow-[0_18px_44px_-14px_rgba(40,22,109,0.34),0_4px_14px_-4px_rgba(123,44,255,0.14)]'
              : 'border-white/60 bg-white/74 ring-1 ring-white/25 shadow-[0_16px_42px_-12px_rgba(18,8,54,0.48),0_2px_10px_rgba(255,53,184,0.12)]'
          }`}
        >
          {/* Clipped Glass Layer: Specular Rim, Subtle Ambient Glow & Scroll Progress */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
            <div className="absolute -left-10 -top-12 h-28 w-44 rounded-full bg-[#7B2CFF]/12 blur-2xl" />
            <div className="absolute -right-8 -top-12 h-28 w-44 rounded-full bg-[#FF35B8]/12 blur-2xl" />
            <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#28166D]/8">
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-[#28166D] via-[#7B2CFF] to-[#FF35B8] transition-transform duration-75"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>
          </div>

          {/* Zone 1: Jewel-Framed Original Logo & Royal Purple Wordmark */}
          <a
            href="#home"
            onClick={() => handleLinkClick('home')}
            className="group relative z-10 flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 rounded-xl py-1 pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]"
          >
            <span className="relative flex h-11 w-11 sm:h-[48px] sm:w-[48px] xl:h-[52px] xl:w-[52px] shrink-0 overflow-hidden rounded-xl bg-[#2B2372] shadow-[0_8px_20px_-6px_rgba(40,22,109,0.55)] ring-1 ring-white/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_12px_24px_-6px_rgba(123,44,255,0.48)] group-hover:ring-[#FF35B8]/65">
              <img
                src={CLINIC_INFO.logoSrc}
                alt="Aureva Healthcare – Multispeciality Clinics logo"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.08] object-cover object-center"
              />
            </span>
            <span className="font-display-heading text-[17px] sm:text-lg xl:text-[20px] font-bold tracking-tight text-[#28166D] transition-colors duration-150 group-hover:text-[#7B2CFF] whitespace-nowrap shrink-0">
              {CLINIC_INFO.shortName}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="relative z-10 hidden lg:flex items-center gap-0.5 xl:gap-1 text-[12.5px] xl:text-[13.5px] font-semibold"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-xl px-2 py-2 xl:px-3 whitespace-nowrap shrink-0 transition-all duration-150 after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#7B2CFF] after:to-[#FF35B8] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF] ${
                    isActive
                      ? 'bg-[#7B2CFF]/10 text-[#28166D] after:w-5'
                      : 'text-[#433372] hover:bg-[#28166D]/[0.06] hover:text-[#28166D] after:w-0 hover:after:w-5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="relative z-10 flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="btn-neon-magenta inline-flex items-center gap-2 rounded-xl px-3.5 py-2 sm:px-4.5 sm:py-2.5 text-xs sm:text-[13px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28166D]"
            >
              <Calendar className="h-3.5 w-3.5 hidden sm:inline-block lg:hidden xl:inline-block" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#28166D]/12 bg-white/60 text-[#28166D] shadow-sm hover:border-[#FF35B8]/55 hover:bg-[#EADFFF]/65 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Floating Glass Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="pointer-events-auto lg:hidden absolute inset-x-0 top-full mt-2 rounded-2xl border border-white/75 bg-white/88 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-[#28166D]/10 px-4 py-4 shadow-[0_24px_48px_-14px_rgba(40,22,109,0.35)]"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#7B2CFF]/12 text-[#28166D] border border-[#FF35B8]/40 shadow-sm'
                        : 'text-[#433372] hover:bg-[#EADFFF]/45 hover:text-[#28166D] border border-transparent'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
