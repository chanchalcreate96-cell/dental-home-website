import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface QuickConnectBarProps {
  onBookClick: () => void;
}

export function QuickConnectBar({ onBookClick }: QuickConnectBarProps) {
  return (
    <>
      {/* Desktop Floating WhatsApp Quick Connect */}
      <aside className="hidden md:flex fixed bottom-7 right-7 z-40 group items-center justify-end">
        <a
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Dr. Soniya's Clinic"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-container text-on-primary shadow-xl hover:bg-tertiary hover:scale-105 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        </a>
        <div className="mr-3 order-first hidden group-hover:flex items-center px-3.5 py-1.5 rounded-full bg-primary text-on-primary text-xs font-medium shadow-md whitespace-nowrap pointer-events-none">
          Quick Connect · Dr. Soniya Clinic
        </div>
      </aside>

      {/* Mobile Compact Thumb-Zone Action Bar (height 56px + 56px top bar <= 15% viewport height) */}
      <nav
        aria-label="Mobile Quick Actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-outline-variant/35 px-4 h-14 flex items-center justify-between gap-2.5"
      >
        <a
          href={CLINIC_INFO.phoneHref}
          className="flex-1 h-10 rounded-full bg-secondary-container text-primary text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-full bg-surface-container text-primary text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="flex-[1.3] h-10 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Book Visit</span>
        </button>
      </nav>
    </>
  );
}
