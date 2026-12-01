import { useEffect, useState } from 'react';
import { Menu, Phone, X, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'doctor', label: 'Doctor' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/92 backdrop-blur-xl border-b border-outline-variant/30">
        <div className="max-w-7xl mx-auto h-14 md:h-20 px-5 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Mobile Menu Trigger + Brand Wordmark (single-line) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-full text-primary hover:bg-secondary-container/70 transition-colors focus-visible:outline-2 focus-visible:outline-primary"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-lg md:text-2xl font-semibold tracking-tight text-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded"
            >
              {CLINIC_INFO.brandName}
            </a>
          </div>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 relative focus-visible:outline-2 focus-visible:outline-primary rounded ${
                    isActive
                      ? 'text-primary font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CLINIC_INFO.phoneHref}
              aria-label="Call The Dental Home"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-secondary-container text-primary hover:bg-secondary-fixed-dim transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs md:text-sm font-semibold tracking-wide hover:bg-tertiary transition-all duration-200 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
        />
        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 left-0 bottom-0 w-4/5 max-w-xs bg-surface-container-lowest flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-16 px-5 flex items-center justify-between border-b border-outline-variant/30">
            <div className="flex flex-col">
              <span className="font-serif text-base font-semibold text-primary">
                {CLINIC_INFO.brandName}
              </span>
              <span className="text-[11px] font-medium text-secondary">
                {CLINIC_INFO.subBrand} · {CLINIC_INFO.shortLocation}
              </span>
            </div>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-on-surface hover:bg-secondary-container transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="w-full text-left flex items-center justify-between min-h-[48px] px-4 rounded-xl text-sm font-medium text-on-surface hover:bg-surface-container transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-secondary" />
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onBookClick();
              }}
              className="mt-4 w-full min-h-[48px] px-4 rounded-full bg-primary-container text-on-primary text-sm font-semibold flex items-center justify-center gap-2 shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </nav>

          <div className="p-4 border-t border-outline-variant/30 bg-surface-container-low/60 space-y-2">
            <div className="flex items-start gap-2 text-xs text-on-surface-variant">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <a
              href={CLINIC_INFO.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-primary pt-1"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
